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


import { notFound } from "next/navigation";
import { AnswerPageShell, AnswerSection, arabicText } from "@/components/answer/AnswerPageShell";
import { HADITH_PAGES, getHadithPage } from "@/data/answer-pages";
import { hadeethEncUrl } from "@/data/history/chapters";
import type { HadithItem } from "@/data/hadiths/types";
import { formatHadithGrade, formatHadithSource, hadithSourceLinks } from "@/lib/hadith/format";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
    return HADITH_PAGES.map(({ slug }) => ({ slug }));
}

function describe(item: HadithItem): string {
    const meaning = item.translation.length > 120 ? `${item.translation.slice(0, 117).trimEnd()}...` : item.translation;
    return `Hadits ${item.title} (${formatHadithSource(item)}, ${formatHadithGrade(item)}): "${meaning}"`;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const page = getHadithPage(slug);
    if (!page) notFound();
    return pageMetadata(`Hadits ${page.item.title} (${formatHadithSource(page.item)})`, describe(page.item), `/hadith/${slug}`);
}

export default async function HadithAnswerPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const page = getHadithPage(slug);
    if (!page) notFound();
    const { item } = page;
    const topic = item.topics?.[0];
    const related = HADITH_PAGES
        .filter((p) => p.slug !== slug && topic && p.item.topics?.includes(topic))
        .slice(0, 6)
        .map((p) => ({ title: p.item.title, href: `/hadith/${p.slug}` }));

    return (
        <AnswerPageShell
            parent={{ name: "Kumpulan Hadits", path: "/hadith" }}
            path={`/hadith/${slug}`}
            title={item.title}
            description={describe(item)}
            eyebrow={<>{formatHadithSource(item)} · {formatHadithGrade(item)}{item.narrator && ` · Diriwayatkan oleh ${item.narrator}`}</>}
            related={related}
            relatedTitle="Hadits lainnya"
        >
            <AnswerSection title="Teks Arab">
                <p dir="rtl" lang="ar" className={arabicText}>{item.arabic}</p>
            </AnswerSection>
            {item.latin && (
                <AnswerSection title="Bacaan latin">
                    <p className="italic">{item.latin}</p>
                </AnswerSection>
            )}
            <AnswerSection title="Terjemahan">
                <p className="whitespace-pre-line">{item.translation}</p>
            </AnswerSection>
            {item.translationEn && (
                <AnswerSection title="Terjemahan bahasa Inggris">
                    <p lang="en" className="whitespace-pre-line">{item.translationEn}</p>
                </AnswerSection>
            )}
            {item.explanation && (
                <AnswerSection title="Penjelasan">
                    <p>{item.explanation}</p>
                </AnswerSection>
            )}
            <AnswerSection title="Sumber">
                <p>
                    {formatHadithSource(item)}, derajat {formatHadithGrade(item)}
                    {item.bookName && `, ${item.bookName}`}
                    {item.chapterName && `, ${item.chapterName}`}.
                </p>
                {hadithSourceLinks(item).length > 0 && (
                    <p className="text-sm text-[rgb(var(--color-text-muted))]">
                        Cek sumber:{" "}
                        {hadithSourceLinks(item).map((link, i) => (
                            <span key={link.url}>
                                {i > 0 && " · "}
                                <a
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline underline-offset-2 hover:text-[rgb(var(--color-primary-strong))]"
                                >
                                    {link.label} ({link.site})
                                </a>
                            </span>
                        ))}
                    </p>
                )}
                {item.hadeethEncId && (
                    <p className="text-sm text-[rgb(var(--color-text-muted))]">
                        <a
                            href={hadeethEncUrl(item.hadeethEncId, "id")}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline underline-offset-2 hover:text-[rgb(var(--color-primary-strong))]"
                        >
                            Teks & terjemahan: HadeethEnc.com
                        </a>
                        {item.explanation && ". Penjelasan di atas ditulis oleh Nawaetu, bukan bagian dari HadeethEnc."}
                    </p>
                )}
            </AnswerSection>
        </AnswerPageShell>
    );
}
