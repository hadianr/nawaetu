"use client";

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

import { User, MessageCircle } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import { useLocale } from "@/context/LocaleContext";
import { ChatMessage } from "@/lib/chat-storage";
import { parseAIResponse, formatMarkdown } from "@/lib/message-parser";

interface ChatMessageBubbleProps {
    msg: ChatMessage;
}

export function ChatMessageBubble({ msg }: ChatMessageBubbleProps) {
    const { locale } = useLocale();
    const isUser = msg.role === 'user';
    return (
        <div className={cn("flex w-full animate-in slide-in-from-bottom-2 duration-300", isUser ? "justify-end" : "justify-start")}>
            <div className={cn(
                "flex gap-2 max-w-[85%]",
                isUser ? "flex-row-reverse" : "flex-row"
            )}>
                {/* Avatar */}
                <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1",
                    isUser
                        ? "bg-[rgb(var(--color-surface-subtle))]"
                        : "bg-[rgb(var(--color-primary))]/20"
                )}>
                    {isUser ? <User className="w-4 h-4 text-[rgb(var(--color-text-muted))]" /> : <MessageCircle className="w-4 h-4 text-[rgb(var(--color-primary-strong))]" />}
                </div>

                {/* Bubble */}
                <div className={cn(
                    "p-3 rounded-2xl text-sm leading-relaxed shadow-[var(--shadow-card)]",
                    isUser
                        ? "bg-[rgb(var(--color-primary))] text-[rgb(var(--color-primary-foreground))] rounded-tr-none px-4"
                        : "bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text))] rounded-tl-none border border-[rgb(var(--color-border))] shadow-[var(--shadow-card)]"
                )}>
                    {isUser ? (
                        <p>{msg.content}</p>
                    ) : (() => {
                        const parsed = parseAIResponse(msg.content);
                        return (
                            <div
                                className={cn(
                                    "prose prose-sm max-w-none [&_*]:text-[rgb(var(--color-text))] [&_strong]:text-[rgb(var(--color-primary-strong))] [&_strong]:font-bold"
                                )}
                                dangerouslySetInnerHTML={{ __html: formatMarkdown(parsed.mainMessage) }}
                            />
                        );
                    })()}
                    <span className={cn(
                        "text-xs mt-1 block text-right font-medium",
                        isUser
                            ? "text-[rgb(var(--color-primary-foreground))]"
                            : "text-[rgb(var(--color-text-muted))]"
                    )}>
                        {new Date(msg.timestamp).toLocaleTimeString(locale === 'id' ? 'id-ID' : 'en-US', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                </div>
            </div>
        </div>
    );
}
