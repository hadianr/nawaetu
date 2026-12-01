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
import { DUA_PAGES, getDuaPage } from "@/data/answer-pages";
import { DUA_OCCASIONS } from "@/data/duas";
import type { DuaItem } from "@/data/duas/types";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
    return DUA_PAGES.map(({ slug }) => ({ slug }));
}

function describe(item: DuaItem): string {
    const meaning = item.translation.length > 110 ? `${item.translation.slice(0, 107).trimEnd()}...` : item.translation;
    return `${item.title} lengkap dengan bacaan Arab, latin, dan artinya: "${meaning}" (${item.source.referenceText}).`;
}

const occasionLabel = (item: DuaItem) => DUA_OCCASIONS.find((o) => o.key === item.occasion)?.labelId;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const page = getDuaPage(slug);
    if (!page) notFound();
    return pageMetadata(`${page.item.title}: Arab, Latin, dan Artinya`, describe(page.item), `/dua/${slug}`);
}

export default async function DuaAnswerPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const page = getDuaPage(slug);
    if (!page) notFound();
    const { item } = page;
    const related = DUA_PAGES
        .filter((p) => p.slug !== slug && (p.item.occasion === item.occasion || p.item.additionalOccasions?.includes(item.occasion)))
        .slice(0, 6)
        .map((p) => ({ title: p.item.title, href: `/dua/${p.slug}` }));
    const label = occasionLabel(item);

    return (
        <AnswerPageShell
            parent={{ name: "Doa Harian", path: "/dua" }}
            path={`/dua/${slug}`}
            title={item.title}
            description={describe(item)}
            eyebrow={<>{label && `${label} · `}{item.source.referenceText}</>}
            related={related}
            relatedTitle="Doa lainnya"
        >
            <AnswerSection title="Bacaan Arab">
                <p dir="rtl" lang="ar" className={arabicText}>{item.arabic}</p>
            </AnswerSection>
            <AnswerSection title="Bacaan latin">
                <p className="italic">{item.latin}</p>
            </AnswerSection>
            <AnswerSection title="Arti">
                <p>{item.translation}</p>
            </AnswerSection>
            {item.translationEn && (
                <AnswerSection title="Terjemahan bahasa Inggris">
                    <p lang="en">{item.translationEn}</p>
                </AnswerSection>
            )}
            {item.virtue && (
                <AnswerSection title="Keutamaan">
                    <p>{item.virtue}</p>
                </AnswerSection>
            )}
            {item.recommendedCount && item.recommendedCount > 1 && (
                <p className="text-sm font-semibold">Dibaca {item.recommendedCount} kali.</p>
            )}
            <AnswerSection title="Sumber">
                <p>{item.source.referenceText}</p>
            </AnswerSection>
        </AnswerPageShell>
    );
}
