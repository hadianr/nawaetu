/**
 * Nawaetu - Islamic Habit Tracker
 * Copyright (C) 2026 Hadian Rahmat
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published
 * by the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */

import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { db, transactionDb } from "@/db";
import { inSequence } from "@/lib/db-sequential";
import { users, bookmarks, intentions, pushSubscriptions, userReadingState } from "@/db/schema";
import { eq } from "drizzle-orm";
import { isLocale, unwrapSetting } from "@/lib/validations/sync";

export const maxDuration = 30;

export async function GET() {
    try {
        const session = await getServerSession();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const [
            user,
            readingState,
            userBookmarks,
            userIntentions,
            subscriptions
        ] = await inSequence([
            // 1. Fetch user settings
            db.query.users.findFirst({
                where: eq(users.id, session.user.id),
                columns: { settings: true }
            }),
            // 2. Fetch reading state
            db.query.userReadingState.findFirst({
                where: eq(userReadingState.userId, session.user.id)
            }),
            // 3. Fetch user bookmarks
            db.query.bookmarks.findMany({
                where: eq(bookmarks.userId, session.user.id)
            }),
            // 4. Fetch user intentions (journal)
            db.query.intentions.findMany({
                where: eq(intentions.userId, session.user.id)
            }),
            // 5. Fetch push subscriptions (for notification preferences check)
            db.query.pushSubscriptions.findMany({
                where: eq(pushSubscriptions.userId, session.user.id)
            })
        ]);

        const currentSettings = (user?.settings || {}) as Record<string, unknown>;
        const allowedSettings = ['theme', 'reciter', 'muadzin', 'calculationMethod', 'locale', 'hijriAdjustment', 'adhanPreferences', 'streakReminderEnabled', 'fajrIntentionReminderEnabled'];
        const sanitized: Record<string, unknown> = {};

        for (const key of allowedSettings) {
            if (key in currentSettings) {
                const val = unwrapSetting(currentSettings[key]);
                if (key === 'locale' && !isLocale(val)) continue;
                if (key === 'fajrIntentionReminderEnabled' && typeof val !== 'boolean') continue;
                if ((typeof val === 'string' || typeof val === 'number' || typeof val === 'boolean') && val.toString().length < 500) {
                    sanitized[key] = val;
                } else if (key === 'adhanPreferences' && typeof val === 'object' && val !== null && Object.keys(val).length < 20) {
                    sanitized[key] = val;
                }
            }
        }

        const settings = {
            ...sanitized,
            lastReadQuran: readingState ? {
                surahId: readingState.surahId,
                surahName: readingState.surahName,
                verseId: readingState.verseId,
                timestamp: readingState.lastReadAt?.getTime()
            } : null
        };

        return NextResponse.json({
            status: "success",
            data: {
                settings,
                bookmarks: userBookmarks,
                intentions: userIntentions,
                hasNotificationSubscription: subscriptions.length > 0
            }
        });

    } catch {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function PATCH(req: NextRequest) {
    try {
        const session = await getServerSession();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const { settings: incomingSettings } = body;

        if (!incomingSettings || typeof incomingSettings !== 'object') {
            return NextResponse.json({ error: "Invalid settings data" }, { status: 400 });
        }

        // --- Server-Side Sanitization (Final Defense) ---
        const allowedSettings = ['theme', 'reciter', 'muadzin', 'calculationMethod', 'locale', 'hijriAdjustment', 'adhanPreferences', 'streakReminderEnabled', 'fajrIntentionReminderEnabled'];
        const sanitizedIncoming: Record<string, unknown> = {};

        for (const key of allowedSettings) {
            if (key in incomingSettings) {
                const val = unwrapSetting(incomingSettings[key]);
                if (key === 'locale' && !isLocale(val)) continue;
                if (key === 'fajrIntentionReminderEnabled' && typeof val !== 'boolean') continue;
                // Primitive validation
                if (typeof val === 'string' || typeof val === 'number' || typeof val === 'boolean') {
                    if (val.toString().length < 500) {
                        sanitizedIncoming[key] = val;
                    }
                } else if (key === 'adhanPreferences' && typeof val === 'object' && val !== null) {
                    // Small object validation (count keys)
                    if (Object.keys(val).length < 20) {
                        sanitizedIncoming[key] = val;
                    }
                }
            }
        }

        // Ideally we fetch existing settings and merge, 
        // but for now we trust the client sends the relevant subset or full set
        // Let's first get existing to merge (safer)
        const user = await db.query.users.findFirst({
            where: eq(users.id, session.user.id),
            columns: { settings: true }
        });

        const currentSettings = (user?.settings || {}) as Record<string, unknown>;

        // Clean current settings too (if they are already corrupted)
        const sanitizedCurrent: Record<string, unknown> = {};
        for (const key of allowedSettings) {
            if (key in currentSettings) {
                const val = unwrapSetting(currentSettings[key]);
                if (key === 'locale' && !isLocale(val)) continue;
                if (key === 'fajrIntentionReminderEnabled' && typeof val !== 'boolean') continue;
                if ((typeof val === 'string' || typeof val === 'number' || typeof val === 'boolean') && val.toString().length < 500) {
                    sanitizedCurrent[key] = val;
                } else if (key === 'adhanPreferences' && typeof val === 'object' && val !== null && Object.keys(val).length < 20) {
                    sanitizedCurrent[key] = val;
                }
            }
        }

        // Extract lastReadQuran if present (outside core settings)
        const lastReadQuran = incomingSettings.lastReadQuran;

        const newSettings = {
            ...sanitizedCurrent,
            ...sanitizedIncoming
        };

        await transactionDb.transaction(async (tx) => {
            await tx.update(users)
                .set({ settings: newSettings })
                .where(eq(users.id, session.user.id));

            if ("fajrIntentionReminderEnabled" in sanitizedIncoming
                && sanitizedIncoming.fajrIntentionReminderEnabled !== sanitizedCurrent.fajrIntentionReminderEnabled) {
                await tx.update(pushSubscriptions).set({ nextAlertAt: null })
                    .where(eq(pushSubscriptions.userId, session.user.id));
            }

            if (lastReadQuran) {
                let qlr = lastReadQuran;

                // Robustness: If the data came as a string, parse it
                if (typeof qlr === 'string' && qlr.startsWith('{')) {
                    try { qlr = JSON.parse(qlr); } catch { }
                }
                await tx.insert(userReadingState)
                    .values({
                        userId: session.user.id,
                        surahId: qlr.surahId,
                        surahName: qlr.surahName,
                        verseId: qlr.verseId,
                        lastReadAt: new Date(qlr.timestamp || Date.now()),
                        updatedAt: new Date(),
                    })
                    .onConflictDoUpdate({
                        target: [userReadingState.userId],
                        set: {
                            surahId: qlr.surahId,
                            surahName: qlr.surahName,
                            verseId: qlr.verseId,
                            lastReadAt: new Date(qlr.timestamp || Date.now()),
                            updatedAt: new Date(),
                        }
                    });
            }
        });

        return NextResponse.json({
            status: "success",
            message: "Settings updated successfully",
            data: newSettings
        });

    } catch {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
