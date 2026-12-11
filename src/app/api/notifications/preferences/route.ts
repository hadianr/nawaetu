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
import { db } from "@/db";
import { pushSubscriptions } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getServerSession } from "@/lib/auth";
import { isMuadzinId } from "@/data/settings-data";

export const maxDuration = 30;

export async function POST(req: NextRequest) {
    try {
        const { token, prayerPreferences, userLocation, timezone } = await req.json();

        if (!token) {
            return NextResponse.json({ error: "Token is required" }, { status: 400 });
        }

        // Update subscription with preferences
        const existing = await db
            .select()
            .from(pushSubscriptions)
            .where(eq(pushSubscriptions.token, token))
            .limit(1);

        // A subscription that belongs to an account can only be changed by that account.
        // A guest subscription (no owner) stays editable with its token, so guests keep prayer alerts.
        const owner = existing[0]?.userId;
        if (owner) {
            const session = await getServerSession();
            if (session?.user?.id !== owner) {
                return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
            }
        }

        if (existing.length > 0) {
            await db
                .update(pushSubscriptions)
                .set({
                    prayerPreferences: prayerPreferences || null,
                    latitude: userLocation?.lat || null,
                    longitude: userLocation?.lng || null,
                    city: userLocation?.city || null,
                    timezone: timezone || null,
                    // The stored time of the next alert depends on all of the above: have the job work it out again.
                    nextAlertAt: null,
                    updatedAt: new Date(),
                })
                .where(eq(pushSubscriptions.token, token));

            return NextResponse.json({ success: true, message: "Preferences updated" });
        } else {
            return NextResponse.json({ error: "Subscription not found" }, { status: 404 });
        }
    } catch {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

/**
 * Changes only the muadzin of one device, so the Android app plays the newly chosen adhan. Location,
 * timezone and prayer choices are left as they are.
 */
export async function PATCH(req: NextRequest) {
    try {
        const { token, muadzin } = await req.json();
        if (!token) return NextResponse.json({ error: "Token is required" }, { status: 400 });
        if (!isMuadzinId(muadzin)) return NextResponse.json({ error: "Unknown muadzin" }, { status: 400 });

        const [existing] = await db
            .select({ userId: pushSubscriptions.userId })
            .from(pushSubscriptions)
            .where(eq(pushSubscriptions.token, token))
            .limit(1);
        if (!existing) return NextResponse.json({ error: "Subscription not found" }, { status: 404 });

        // Same rule as POST: an account's subscription only by that account, a guest's with its token.
        if (existing.userId) {
            const session = await getServerSession();
            if (session?.user?.id !== existing.userId) {
                return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
            }
        }

        await db
            .update(pushSubscriptions)
            .set({ muadzin, updatedAt: new Date() })
            .where(eq(pushSubscriptions.token, token));
        return NextResponse.json({ success: true });
    } catch {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
