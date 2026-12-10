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

import { cn } from "@/lib/utils";
import { useLocale } from "@/context/LocaleContext";
import { useSession } from "next-auth/react";
import { getStorageService } from "@/core/infrastructure/storage";
import { STORAGE_KEYS } from "@/lib/constants/storage-keys";
import type { Gender } from "@/data/missions";
import { AppIcon } from "@/components/ui/AppIcon";

interface PrayerTimeCardProps {
    hijriDate: string;
    gregorianDate: string;
    prayerTimes: Record<string, string>;
    nextPrayer?: string;
}

/** Men pray Jumat in place of Dhuhr on Friday; the list and the countdown both name it that way. */
export function useIsMaleFriday(gregorianDate: string): boolean {
    const { data: session } = useSession();
    const gender = (getStorageService().getOptional(STORAGE_KEYS.USER_GENDER) || session?.user?.gender) as Gender;
    if (gender !== "male" || !gregorianDate) return false;
    const d = new Date(gregorianDate);
    return !isNaN(d.getTime()) && d.getDay() === 5;
}

export default function PrayerTimeCard({
    gregorianDate,
    prayerTimes,
    nextPrayer,
}: PrayerTimeCardProps) {
    const { t } = useLocale();
    const isMaleFriday = useIsMaleFriday(gregorianDate);

    // Only show formal prayer times + Imsak as a fasting reference
    const prayers: { key: string; label: string; isReference?: boolean }[] = [
        { key: "Imsak", label: t.prayerImsak, isReference: true },
        { key: "Fajr", label: t.prayerFajr },
        { key: "Dhuhr", label: isMaleFriday ? (t.prayerJumuah || "Jumat") : t.prayerDhuhr },
        { key: "Asr", label: t.prayerAsr },
        { key: "Maghrib", label: t.prayerMaghrib },
        { key: "Isha", label: t.prayerIsha },
    ];

    return (
        <div className="bg-[rgb(var(--color-surface))] border-[rgb(var(--color-border))] w-full max-w-none rounded-2xl border px-3 py-3 shadow-[var(--shadow-card)] xl:max-w-md">
            <div className="flex flex-col gap-1">
                {prayers.map(({ key, label, isReference }) => {
                    const isNext = key === nextPrayer;
                    const time = prayerTimes[key] || "--:--";

                    if (isReference) {
                        // Imsak: shown as muted reference, not highlighted even if "next"
                        return (
                            <div
                                key={key}
                                className="flex items-center justify-between rounded-xl px-3 py-1.5 border border-dashed border-[rgb(var(--color-border))] shadow-[var(--shadow-card)]"
                            >
                                <span className="text-xs font-medium flex items-center gap-1.5 text-[rgb(var(--color-text-muted))]">
                                    <AppIcon name="moon" size="xs" tone="muted" />
                                    {label}
                                    <span className="text-xs font-normal text-[rgb(var(--color-text-muted))]">({t.prayerImsakRef})</span>
                                </span>
                                <span className="text-xs font-semibold tabular-nums text-[rgb(var(--color-text-muted))]">
                                    {time}
                                </span>
                            </div>
                        );
                    }

                    return (
                        <div
                            key={key}
                            className={cn(
                                "flex items-center justify-between rounded-xl px-3 py-2.5 transition-all duration-300",
                                isNext
                                    ? "bg-[rgb(var(--color-primary))]/20 ring-1 ring-[rgb(var(--color-primary))]/40"
                                    : "hover:bg-[rgb(var(--color-primary))]/10"
                            )}
                        >
                            <span
                                className={cn(
                                    "text-sm font-medium",
                                    isNext ? "text-[rgb(var(--color-primary-strong))] font-semibold" : "text-[rgb(var(--color-text))]"
                                )}
                            >
                                {label}
                            </span>
                            <span
                                className={cn(
                                    "text-sm font-bold tabular-nums",
                                    isNext ? "text-[rgb(var(--color-primary-strong))]" : "text-[rgb(var(--color-text-strong))]"
                                )}
                            >
                                {time}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
