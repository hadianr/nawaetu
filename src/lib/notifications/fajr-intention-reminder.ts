import { and, eq, gte, inArray, lt, sql } from "drizzle-orm";
import type { Message } from "firebase-admin/messaging";
import { db } from "@/db";
import { intentions, pushSubscriptions, users } from "@/db/schema";
import { zonedInstant } from "./prayer-schedule";

const PATH = "/?utm_source=push&utm_medium=notification&utm_campaign=fajr_intention#intention-journal";

export function fajrReminderExpiry(now: Date, localDate: string, timezone: string, fajr?: string): Date | null {
    const at = fajr && zonedInstant(localDate, fajr.trim().split(/\s+/)[0], timezone);
    if (!at) return null;
    const deadline = new Date(at.getTime() + 5 * 60_000);
    return now >= at && now < deadline ? deadline : null;
}

/**
 * Claim one attempt per device per local date before contacting FCM. Keep the
 * claim if delivery fails because an ambiguous FCM response may mean it accepted the push.
 */
export async function claimFajrReminders(ids: string[], localDate: string) {
    if (!ids.length) return [];
    // Journal timestamps encode the selected calendar date in UTC.
    const start = new Date(`${localDate}T00:00:00Z`);
    const end = new Date(start.getTime() + 86_400_000);
    const sent = sql`CASE WHEN jsonb_typeof(${pushSubscriptions.lastNotificationSent}) = 'object'
        THEN ${pushSubscriptions.lastNotificationSent} ELSE '{}'::jsonb END`;
    const optedIn = db.select({ id: users.id }).from(users).where(and(
        eq(users.id, pushSubscriptions.userId),
        sql`${users.settings}->'fajrIntentionReminderEnabled' = 'true'::jsonb`,
    ));
    const hasIntention = db.select({ id: intentions.id }).from(intentions).where(and(
        eq(intentions.userId, pushSubscriptions.userId),
        gte(intentions.intentionDate, start),
        lt(intentions.intentionDate, end),
    ));
    return db.update(pushSubscriptions).set({
        lastNotificationSent: sql`(${sent}) || jsonb_build_object('fajrIntention', ${localDate}::text)`,
    }).where(and(
        inArray(pushSubscriptions.id, ids),
        eq(pushSubscriptions.active, 1),
        sql`(${sent})->>'fajrIntention' IS DISTINCT FROM ${localDate}::text`,
        sql`EXISTS (${optedIn})`,
        sql`NOT EXISTS (${hasIntention})`,
    )).returning({ id: pushSubscriptions.id, token: pushSubscriptions.token, userId: pushSubscriptions.userId, locale: pushSubscriptions.locale });
}

export function buildFajrReminder(token: string, locale: unknown, origin: string, expiresAt: Date, now: Date): Message {
    const copy = locale === "en"
        ? { title: "Set your morning intention", body: "Fajr has begun. Open your journal to set your intention for today." }
        : { title: "Tetapkan niat pagi", body: "Waktu Subuh sudah tiba. Buka jurnal untuk menetapkan niat hari ini." };
    const ttl = expiresAt.getTime() - now.getTime();
    return {
        token,
        notification: copy,
        data: { type: "fajr_intention_reminder", url: PATH },
        webpush: {
            headers: { Urgency: "high", TTL: String(Math.floor(ttl / 1000)) },
            notification: { ...copy, icon: "/icon-192x192.png", tag: "fajr-intention", data: { url: PATH } },
            fcmOptions: { link: new URL(PATH, origin).toString() },
        },
        android: { ttl },
        apns: { headers: { "apns-expiration": String(Math.floor(expiresAt.getTime() / 1000)) } },
    };
}
