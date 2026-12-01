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


import { JsonLd, faqPage, type FaqItem } from "@/components/seo/JsonLd";

/** Server-rendered FAQ: visible questions and answers plus the matching FAQPage data, so search and answer engines can quote it. */
export function FaqSection({ title, items, className = "" }: { title: string; items: FaqItem[]; className?: string }) {
    return (
        <section aria-labelledby="faq-title" className={`space-y-4 ${className}`}>
            <h2 id="faq-title" className="text-lg font-semibold text-[rgb(var(--color-text-strong))]">
                {title}
            </h2>
            {items.map(({ q, a }) => (
                <div key={q} className="space-y-1">
                    <h3 className="font-semibold text-[rgb(var(--color-text-strong))]">{q}</h3>
                    <p>{a}</p>
                </div>
            ))}
            <JsonLd data={faqPage(items)} />
        </section>
    );
}
