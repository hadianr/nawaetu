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

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DhikrPreset } from "./types";
import { dhikrSequences } from "@/data/dhikrLibrary";
import type { TranslationTree } from "@/context/LocaleContext";

export interface DhikrDisplayProps {
    t: TranslationTree;
    activeSequence: typeof dhikrSequences[0] | null;
    sequenceIndex: number;
    activeDhikr: DhikrPreset | null;
    target: number | null;
    progress: number;
    count: number;
    hasHydrated: boolean;
    handleIncrement: (e?: React.MouseEvent | React.TouchEvent) => void;
}

export function DhikrDisplay({
    t,
    activeSequence,
    sequenceIndex,
    activeDhikr,
    target,
    progress,
    count,
    hasHydrated,
    handleIncrement
}: DhikrDisplayProps) {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [isClipped, setIsClipped] = useState(false);
    const [isReadOpen, setIsReadOpen] = useState(false);

    // Long dhikr (e.g. Sayyidul Istighfar) cannot fit beside the counter on small phones; offer the full text instead.
    useEffect(() => {
        const el = scrollRef.current;
        if (!el) { setIsClipped(false); return; }
        const check = () => setIsClipped(el.scrollHeight > el.clientHeight + 1);
        check();
        const observer = new ResizeObserver(check);
        observer.observe(el);
        Array.from(el.children).forEach(child => observer.observe(child));
        return () => observer.disconnect();
    }, [activeDhikr?.id]);

    return (
        <>
            {/* Top: Branding + Zikir Text */}
            <div className="w-full text-center z-10 pointer-events-none mt-1 xs:mt-6 min-h-0 flex flex-col relative">
                {activeSequence && (
                    <div className={cn(
                        "inline-flex items-center justify-center px-3 py-1 mb-2 rounded-full border text-xs font-bold tracking-wider uppercase shadow-[var(--shadow-card)]",
                        "bg-[rgb(var(--color-primary))]/10 text-[rgb(var(--color-primary-strong))] border-[rgb(var(--color-primary))]/25 shadow-[var(--shadow-card)]"
                    )}>
                        {activeSequence.label} ({sequenceIndex + 1}/{activeSequence.items.length})
                    </div>
                )}
                <div className="mb-0.5 xs:mb-2 shrink-0">
                    <h2 className={cn(
                        "text-lg xs:text-xl font-bold tracking-tight leading-tight",
                        "text-[rgb(var(--color-text-strong))]"
                    )}>{t.tasbihTitle}</h2>
                    <p className={cn(
                        "text-xs xs:text-xs",
                        "text-[rgb(var(--color-text-muted))]"
                    )}>{t.tasbihSubtitle}</p>
                </div>

                {activeDhikr ? (
                    <>
                    <div ref={scrollRef} className="flex min-h-0 flex-col items-center animate-in fade-in slide-in-from-top-2 duration-500 pb-6 overflow-y-auto overscroll-contain pointer-events-auto touch-pan-y [mask-image:linear-gradient(to_bottom,black_calc(100%-1.5rem),transparent)]">
                        <div className="px-4 pt-2 xs:pt-4 sm:pt-8 pb-0.5 xs:pb-1 bg-transparent">
                            <h2 className={cn(
                                "text-[clamp(1.35rem,5vw,2.75rem)] font-bold font-serif leading-[1.7] transition-colors",
                                "text-[rgb(var(--color-text-strong))]"
                            )}>
                                {activeDhikr.arab}
                            </h2>
                        </div>
                        <div className="mt-1 xs:mt-3 flex flex-col items-center">
                            <p className={cn(
                                "font-extrabold text-xs xs:text-base tracking-tight",
                                "text-[rgb(var(--color-primary-strong))]"
                            )}>
                                {activeDhikr.latin}
                            </p>
                            <p className={cn(
                                "text-xs xs:text-xs italic max-w-[90%] mt-0.5 xs:mt-1.5",
                                "text-[rgb(var(--color-text-muted))]"
                            )}>
                                {activeDhikr.tadabbur}
                            </p>
                        </div>
                    </div>
                    {isClipped && (
                        <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); setIsReadOpen(true); }}
                            className="pointer-events-auto mx-auto -mt-1 mb-1 min-h-9 shrink-0 rounded-full border border-[rgb(var(--color-primary))]/25 bg-[rgb(var(--color-primary))]/10 px-3 text-xs font-semibold text-[rgb(var(--color-primary-strong))] outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--color-ring))]"
                        >
                            {t.tasbihReadFull}
                        </button>
                    )}
                    <Dialog open={isReadOpen} onOpenChange={setIsReadOpen}>
                        <DialogContent className="w-[92%] max-w-md max-h-[85dvh] overflow-y-auto rounded-2xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] text-center text-[rgb(var(--color-text-strong))]">
                            <DialogHeader>
                                <DialogTitle className="text-center text-sm font-bold text-[rgb(var(--color-text-muted))]">{activeDhikr.label}</DialogTitle>
                            </DialogHeader>
                            <p dir="rtl" lang="ar" className="font-serif text-2xl font-bold leading-[1.9]">{activeDhikr.arab}</p>
                            <p className="text-sm font-semibold leading-relaxed text-[rgb(var(--color-primary-strong))]">{activeDhikr.latin}</p>
                            <p className="text-sm italic leading-relaxed text-[rgb(var(--color-text-muted))]">{activeDhikr.tadabbur}</p>
                        </DialogContent>
                    </Dialog>
                    </>
                ) : (
                    <p className={cn(
                        "text-xs italic",
                        "text-[rgb(var(--color-text-muted))]"
                    )}>{t.tasbihFreeMode}</p>
                )}
            </div>

            {/* Middle: Digital Counter - Responsive Size */}
            <div className="flex-1 flex items-center justify-center w-full pointer-events-none min-h-[28dvh] py-0.5 xs:py-4">
                <div className={cn(
                    "relative aspect-square h-44 xs:h-56 md:h-[min(28rem,55vw)] max-h-full [container-type:size] flex items-center justify-center pointer-events-auto rounded-full transition-all duration-300",
                    "shadow-[var(--shadow-floating)]"
                )}>

                    <div className="absolute inset-0 rounded-full border-[6px] md:border-[12px] border-[rgb(var(--color-border))]/60" />

                    {target && (
                        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                            <circle
                                cx="50" cy="50" r="46.5"
                                fill="transparent"
                                stroke="rgb(var(--color-primary))"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeDasharray="292"
                                strokeDashoffset={292 - (292 * progress) / 100}
                                className="transition-all duration-300 ease-out"
                            />
                        </svg>
                    )}

                    <button
                        onClick={(e) => { e.stopPropagation(); handleIncrement(e); }}
                        className={cn(
                            "absolute inset-1.5 md:inset-4 rounded-full active:scale-95 transition-all duration-75 flex flex-col items-center justify-center group z-20 shadow-[var(--shadow-floating)] border",
                            "bg-gradient-to-br from-[rgb(var(--color-primary))]/15 to-[rgb(var(--color-surface))] border-[rgb(var(--color-border))] shadow-[var(--shadow-floating)]"
                        )}
                    >
                        <span className={cn(
                            "text-xs md:text-base font-bold mb-0.5 xs:mb-1.5",
                            "text-[rgb(var(--color-primary-strong))]"
                        )}>
                            {activeDhikr ? activeDhikr.label : t.tasbihCounterLabel}
                        </span>
                        <span className={cn(
                            "text-[min(clamp(4.5rem,15vw,8rem),40cqh)] leading-none tabular-nums font-bold tracking-tighter transition-colors",
                            "text-[rgb(var(--color-text-strong))]"
                        )}>
                            {hasHydrated ? (
                                count
                            ) : (
                                <span className={cn(
                                    "inline-block w-12 xs:w-16 md:w-20 h-10 xs:h-12 md:h-14 rounded animate-pulse align-middle",
                                    "bg-[rgb(var(--color-border))]/30"
                                )} />
                            )}
                        </span>
                        <div className={cn(
                            "mt-1 text-xs md:text-base font-medium",
                            "text-[rgb(var(--color-primary-strong))]"
                        )}>
                            {t.tasbihTap}
                        </div>
                    </button>
                </div>
            </div>
        </>
    );
}
