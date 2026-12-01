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


import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "@/components/ui/icons";
import { JsonLd, article, breadcrumbList } from "@/components/seo/JsonLd";

const HOME = { name: "Nawaetu", path: "/" };

export const answerHeading = "text-base font-semibold text-[rgb(var(--color-text-strong))]";
export const arabicText = "text-right font-arabic text-2xl leading-[2.1] text-[rgb(var(--color-text-strong))]";

interface Props {
    /** The list this page belongs to, e.g. { name: "Doa Harian", path: "/dua" }. */
    parent: { name: string; path: string };
    path: string;
    title: string;
    description: string;
    /** Short line above the title, e.g. the source reference. */
    eyebrow: ReactNode;
    related: { title: string; href: string }[];
    relatedTitle: string;
    children: ReactNode;
}

/** One dua or hadith on its own server-rendered page, so search and answer engines can cite it directly. */
export function AnswerPageShell({ parent, path, title, description, eyebrow, related, relatedTitle, children }: Props) {
    return (
        <main className="min-h-screen bg-[rgb(var(--color-background))] px-4 py-4 pb-nav font-sans text-[rgb(var(--color-text))] sm:px-6 sm:py-6">
            <JsonLd data={breadcrumbList([HOME, parent, { name: title, path }])} />
            <JsonLd data={article(title, description, path)} />
            <article className="mx-auto w-full max-w-2xl space-y-6 leading-relaxed">
                <header className="flex items-start gap-3">
                    <Link
                        href={parent.path}
                        aria-label={parent.name}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface-subtle))] transition-colors hover:bg-[rgb(var(--color-primary))]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--color-primary))]"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div className="min-w-0 space-y-1">
                        <nav aria-label="Breadcrumb" className="text-xs text-[rgb(var(--color-text-muted))]">
                            <Link href={parent.path} className="font-semibold text-[rgb(var(--color-primary-strong))] underline-offset-2 hover:underline">{parent.name}</Link>
                        </nav>
                        <h1 className="text-xl font-extrabold tracking-tight text-[rgb(var(--color-text-strong))] sm:text-2xl">{title}</h1>
                        <p className="text-xs font-semibold text-[rgb(var(--color-text-muted))]">{eyebrow}</p>
                    </div>
                </header>

                <div className="space-y-6 rounded-2xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] p-5 shadow-[var(--shadow-card)]">
                    {children}
                </div>

                {related.length > 0 && (
                    <nav aria-labelledby="related-title" className="space-y-2">
                        <h2 id="related-title" className={answerHeading}>{relatedTitle}</h2>
                        <ul className="space-y-1">
                            {related.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="inline-flex min-h-11 items-center text-sm font-semibold text-[rgb(var(--color-primary-strong))] underline-offset-4 hover:underline">
                                        {link.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <Link href={parent.path} className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">
                            Lihat semua {parent.name.toLowerCase()}
                        </Link>
                    </nav>
                )}
            </article>
        </main>
    );
}

/** One labelled part of the answer, e.g. "Arti" with the translation. */
export function AnswerSection({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="space-y-2">
            <h2 className={answerHeading}>{title}</h2>
            {children}
        </section>
    );
}
