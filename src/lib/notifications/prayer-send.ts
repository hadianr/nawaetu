import { and, asc, eq, inArray, isNull, lte, or, sql } from "drizzle-orm";
import type { Message, Messaging } from "firebase-admin/messaging";
import { db } from "@/db";
import { pushSubscriptions } from "@/db/schema";
import { logger } from "@/lib/logger";
import { getMuadzin } from "@/data/settings-data";

/** FCM accepts at most 500 messages in one sendEach call, and 500 ids keeps the SQL lists short. */
export const BATCH_SIZE = 500;

// Tagged so Analytics counts notification opens as push, not direct visits.
const PRAYER_ALERT_PATH = "/?utm_source=push&utm_medium=notification&utm_campaign=prayer_alert";

const INVALID_TOKEN_CODES = new Set(["messaging/invalid-registration-token", "messaging/registration-token-not-registered"]);

/**
 * The Android app reads the tag to pick the adhan: "prayer-<prayer>@<muadzin>" plays that muadzin's recording,
 * the same file as the web preview. An unknown or missing choice falls back to the first recording.
 */
export function prayerTag(prayer: string, muadzin?: unknown): string {
    return `prayer-${prayer.toLowerCase()}@${getMuadzin(typeof muadzin === "string" ? muadzin : null).id}`;
}

export function buildPrayerMessage(token: string, prayer: string, copy: { title: string; body: string }, origin: string, muadzin?: unknown): Message {
    const { title, body } = copy;
    return {
        token,
        notification: { title, body },
        data: { type: "prayer_alert", prayer, url: PRAYER_ALERT_PATH }, // open the home page
        // CRITICAL for iOS Safari PWA & macOS
        apns: {
            headers: { "apns-priority": "10", "apns-push-type": "alert" },
            payload: { aps: { alert: { title, body }, sound: "default", badge: 1 } },
        },
        // CRITICAL for cross-platform WebPush (Chrome, Edge, Firefox, mobile Safari PWA)
        webpush: {
            headers: { Urgency: "high", TTL: "86400" },
            notification: {
                title,
                body,
                icon: "/icon-192x192.png?v=1.5.7",
                badge: "/icon-192x192.png?v=1.5.7",
                tag: prayerTag(prayer, muadzin),
                requireInteraction: true,
                renotify: true,
                vibrate: [200, 100, 200],
                data: { url: PRAYER_ALERT_PATH },
            } as NonNullable<Message["webpush"]>["notification"],
            fcmOptions: { link: new URL(PRAYER_ALERT_PATH, origin).toString() },
        },
        android: {
            priority: "high",
            notification: { channelId: "prayer-alerts", priority: "max", visibility: "public", defaultSound: true, defaultVibrateTimings: true },
        },
    };
}

export interface SendOutcome {
    sent: string[];
    failed: string[];
    /** The subset of `failed` whose token FCM no longer knows: those subscriptions are switched off. */
    invalid: string[];
}

const chunks = <T>(items: T[]): T[][] => {
    const out: T[][] = [];
    for (let i = 0; i < items.length; i += BATCH_SIZE) out.push(items.slice(i, i + BATCH_SIZE));
    return out;
};

/**
 * Sends many alerts with a few calls instead of one call each. A call that fails as a whole (credentials, network)
 * counts all of its messages as failed but is NOT taken as proof that their tokens are dead.
 */
export async function sendAlerts(messaging: Messaging, items: Array<{ id: string; message: Message }>): Promise<SendOutcome> {
    const outcome: SendOutcome = { sent: [], failed: [], invalid: [] };
    for (const batch of chunks(items)) {
        try {
            const { responses } = await messaging.sendEach(batch.map((item) => item.message));
            batch.forEach((item, index) => {
                const response = responses[index];
                if (response?.success) {
                    outcome.sent.push(item.id);
                    return;
                }
                outcome.failed.push(item.id);
                const code = (response?.error as { code?: string } | undefined)?.code;
                if (code && INVALID_TOKEN_CODES.has(code)) outcome.invalid.push(item.id);
            });
        } catch (error) {
            logger.error("Prayer alert batch failed", error, { route: "/api/notifications/prayer-alert" });
            outcome.failed.push(...batch.map((item) => item.id));
        }
    }
    return outcome;
}

/**
 * Records, for every subscription that was just alerted, that this prayer was sent today. One statement per batch.
 * A value that is not a JSON object (older rows were stored double-encoded) is replaced rather than extended.
 */
export async function markSent(ids: string[], prayer: string, localDate: string): Promise<void> {
    for (const batch of chunks(ids)) {
        await db.update(pushSubscriptions).set({
            lastUsedAt: new Date(),
            lastNotificationSent: sql`(CASE WHEN jsonb_typeof(${pushSubscriptions.lastNotificationSent}) = 'object' THEN ${pushSubscriptions.lastNotificationSent} ELSE '{}'::jsonb END) || jsonb_build_object(${prayer}::text, ${localDate}::text)`,
        }).where(inArray(pushSubscriptions.id, batch));
    }
}

/**
 * The active subscriptions the job has to look at now: those whose stored time has come, and those never scheduled
 * (new, or location, timezone or preferences just changed). Backed by the partial index `ps_next_alert_idx`.
 */
export function dueSubscriptions(now: Date, limit: number) {
    return db
        .select()
        .from(pushSubscriptions)
        .where(and(eq(pushSubscriptions.active, 1), or(isNull(pushSubscriptions.nextAlertAt), lte(pushSubscriptions.nextAlertAt, now))))
        .orderBy(asc(pushSubscriptions.nextAlertAt))
        .limit(limit);
}

/**
 * Stores, for each subscription, when the job next needs to look at it. One statement per batch: the (id, time) pairs
 * are joined as a VALUES list instead of one UPDATE per row.
 */
export async function setNextAlerts(entries: Array<{ id: string; at: Date }>): Promise<void> {
    for (const batch of chunks(entries)) {
        const values = sql.join(batch.map((entry) => sql`(${entry.id}::uuid, ${entry.at.toISOString()}::timestamp)`), sql`, `);
        await db.execute(sql`UPDATE push_subscription AS p SET next_alert_at = v.at FROM (VALUES ${values}) AS v(id, at) WHERE p.id = v.id`);
    }
}

/** Switches off subscriptions whose token FCM no longer knows. */
export async function deactivate(ids: string[]): Promise<void> {
    for (const batch of chunks(ids)) {
        await db.update(pushSubscriptions).set({ active: 0 }).where(inArray(pushSubscriptions.id, batch));
    }
}
