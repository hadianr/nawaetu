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

import { useState, useRef, useEffect } from "react";
import { Headphones, Volume2, Pause, Play, ChevronDown } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { MUADZIN_OPTIONS, getMuadzin } from "@/data/settings-data";

interface AudioCardProps {
    t: {
        audioTitle: string;
        muadzinLabel: string;
        a11yPlayPreview: string;
        audioSourceLabel: string;
    };
    muadzin: string;
    onMuadzinChange: (value: string) => void;
}

export default function AudioCard({ t, muadzin, onMuadzinChange }: AudioCardProps) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [playingId, setPlayingId] = useState<string | null>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const audioRequestRef = useRef(0);
    const isMountedRef = useRef(true);

    const currentMuadzin = getMuadzin(muadzin);
    // A saved choice that is no longer offered falls back to the first recording.
    const activeId = currentMuadzin.id;
    const canChoose = MUADZIN_OPTIONS.length > 1;

    const stopCurrentAudio = (bumpRequest: boolean = true) => {
        if (bumpRequest) {
            audioRequestRef.current += 1;
        }

        if (audioRef.current) {
            audioRef.current.onended = null;
            audioRef.current.onerror = null;
            audioRef.current.pause();
            audioRef.current.src = "";
            audioRef.current = null;
        }
        if (!isMountedRef.current) return;
        setIsPlaying(false);
        setPlayingId(null);
        setIsLoading(false);
    };

    useEffect(() => {
        isMountedRef.current = true;
        return () => {
            isMountedRef.current = false;
        };
    }, []);

    useEffect(() => {
        return () => {
            if (audioRef.current) {
                audioRef.current.onended = null;
                audioRef.current.onerror = null;
                audioRef.current.pause();
                audioRef.current.src = "";
            }
        };
    }, []);

    const toggleAudioPreview = (id: string) => {
        if (playingId === id && isPlaying) {
            stopCurrentAudio();
            return;
        }

        stopCurrentAudio(false);
        setIsLoading(true);
        setPlayingId(id);

        const selectedMuadzin = getMuadzin(id);
        if (!selectedMuadzin || !selectedMuadzin.audio_url) {
            stopCurrentAudio();
            return;
        }
        const audioUrl = selectedMuadzin.audio_url;

        const requestId = audioRequestRef.current + 1;
        audioRequestRef.current = requestId;

        const newAudio = new Audio(audioUrl);
        newAudio.preload = "auto";

        let loadingTimeout: ReturnType<typeof setTimeout> | null = null;
        const clearLoadingTimeout = () => {
            if (loadingTimeout) {
                clearTimeout(loadingTimeout);
                loadingTimeout = null;
            }
        };

        loadingTimeout = setTimeout(() => {
            if (audioRequestRef.current !== requestId) return;
            if (!isMountedRef.current) return;
            setIsLoading(false);
        }, 4000);

        const markPlayable = () => {
            if (audioRequestRef.current !== requestId) return;
            if (!isMountedRef.current) return;
            clearLoadingTimeout();
            setIsLoading(false);
        };

        const markPlaying = () => {
            if (audioRequestRef.current !== requestId) return;
            if (!isMountedRef.current) return;
            clearLoadingTimeout();
            setIsLoading(false);
            setIsPlaying(true);
        };

        newAudio.onloadeddata = markPlayable;
        newAudio.oncanplay = markPlayable;
        newAudio.onplaying = markPlaying;
        newAudio.onplay = markPlaying;

        newAudio.oncanplaythrough = markPlayable;

        newAudio.onpause = () => {
            if (audioRequestRef.current !== requestId) return;
            if (!isMountedRef.current) return;
            setIsPlaying(false);
        };

        newAudio.onended = () => {
            if (audioRequestRef.current !== requestId) return;
            if (!isMountedRef.current) return;
            clearLoadingTimeout();
            setIsPlaying(false);
            setPlayingId(null);
        };

        newAudio.onerror = () => {
            if (audioRequestRef.current !== requestId) return;
            if (!isMountedRef.current) return;
            clearLoadingTimeout();
            setIsLoading(false);
            setIsPlaying(false);
            setPlayingId(null);
            if (newAudio.src) {
                alert("Gagal memutar pratinjau suara.");
            }
        };

        audioRef.current = newAudio;
        // iOS allows sound only from play() called inside the tap itself, and it will not load the file before that.
        newAudio.play().catch(err => {
            const message = err instanceof Error ? err.message : "";
            if (err?.name === "AbortError" || message.includes("interrupted by a call to pause")) return;
            if (audioRequestRef.current !== requestId || !isMountedRef.current) return;
            clearLoadingTimeout();
            setIsPlaying(false);
            setIsLoading(false);
            setPlayingId(null);
        });
    };

    const handleMuadzinChange = (value: string) => {
        stopCurrentAudio();
        onMuadzinChange(value);
    };

    return (
        <div className="bg-[rgb(var(--color-surface))]/70 border border-[rgb(var(--color-border))]/20 rounded-2xl p-4 space-y-4 mb-6 shadow-[var(--shadow-card)]">
            <div className="flex items-center gap-2 text-[rgb(var(--color-primary-strong))]">
                <Headphones className="w-4 h-4" />
                <span className="text-sm font-semibold text-[rgb(var(--color-text-strong))]">{t.audioTitle}</span>
            </div>

            <div className="space-y-3">
                <div className={cn(
                    "relative group border rounded-xl p-3 flex items-center justify-between transition-all",
                    "bg-[rgb(var(--color-surface-subtle))] border-[rgb(var(--color-border))] hover:bg-[rgb(var(--color-surface))] shadow-[var(--shadow-card)]"
                )}>
                    <div className="flex items-center gap-3 flex-1 min-w-0 pointer-events-none">
                        <div className={cn(
                            "p-2 rounded-full shrink-0",
                            "bg-[rgb(var(--color-primary))]/15"
                        )}>
                            <Volume2 className={cn(
                                "w-4 h-4",
                                "text-[rgb(var(--color-primary-strong))]"
                            )} />
                        </div>
                        <div className="min-w-0">
                            <p className={cn(
                                "text-xs font-bold mb-0.5",
                                "text-[rgb(var(--color-text-muted))]"
                            )}>{t.muadzinLabel}</p>
                            <p className={cn(
                                "text-sm font-medium truncate",
                                "text-[rgb(var(--color-text-strong))]"
                            )}>{currentMuadzin.label}</p>
                            <p className="text-[11px] truncate text-[rgb(var(--color-text-muted))]">{currentMuadzin.description}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className={cn(
                                "h-8 w-8 rounded-full shrink-0 transition-all duration-300 relative z-20 border flex items-center justify-center",
                                isPlaying && playingId === activeId
                                    ? "bg-[rgb(var(--color-primary))] border-[rgb(var(--color-primary))] text-[rgb(var(--color-primary-foreground))] scale-110 shadow-[var(--shadow-card)]"
                                    : "bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-muted))] border-[rgb(var(--color-border))] hover:bg-[rgb(var(--color-surface-subtle))] hover:text-[rgb(var(--color-text-strong))] hover:border-[rgb(var(--color-primary))]/30 hover:scale-105"
                            )}
                            aria-label={t.a11yPlayPreview}
                            onPointerDown={(e) => e.stopPropagation()}
                            onClick={(e) => {
                                e.stopPropagation();
                                toggleAudioPreview(activeId);
                            }}
                            disabled={isLoading || !currentMuadzin.audio_url}
                        >
                            {isLoading && playingId === activeId ? (
                                <div className="w-3 h-3 border-2 border-[rgb(var(--color-primary))] border-t-transparent rounded-full animate-spin" />
                            ) : isPlaying && playingId === activeId ? (
                                <Pause className="w-3 h-3 fill-current" />
                            ) : (
                                <Play className="w-3 h-3 ml-0.5" />
                            )}
                        </Button>
                        {canChoose && (
                            <ChevronDown className="w-4 h-4 text-[rgb(var(--color-text-muted))] group-hover:text-[rgb(var(--color-primary-strong))] transition-colors" />
                        )}
                    </div>

                    {canChoose && (
                    <Select value={activeId} onValueChange={handleMuadzinChange}>
                        <SelectTrigger aria-label={t.muadzinLabel} className="w-full h-full absolute inset-0 opacity-0 cursor-pointer [&>svg]:hidden z-10">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-[rgb(var(--color-surface))] border-[rgb(var(--color-border))]/20">
                            {MUADZIN_OPTIONS.map((option) => (
                                <SelectItem key={option.id} value={option.id} className="text-[rgb(var(--color-text))] text-xs hover:bg-[rgb(var(--color-surface-subtle))] focus:bg-[rgb(var(--color-surface-subtle))] focus:text-[rgb(var(--color-text-strong))] cursor-pointer transition-colors">
                                    <span className="flex flex-col">
                                        <span>{option.label}</span>
                                        <span className="text-[11px] text-[rgb(var(--color-text-muted))]">{option.description}</span>
                                    </span>
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    )}
                </div>
                {/* Outside the card: the invisible select trigger covers it, so a link inside could not be tapped. */}
                <a
                    href={currentMuadzin.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center px-1 text-[11px] text-[rgb(var(--color-text-muted))] underline underline-offset-2 hover:text-[rgb(var(--color-primary-strong))]"
                >
                    {t.audioSourceLabel}: {currentMuadzin.description}
                </a>
            </div>
        </div>
    );
}
