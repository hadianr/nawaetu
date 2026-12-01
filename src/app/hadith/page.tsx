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


import HadithClient from "./HadithClient";
import { AnswerIndex } from "@/components/answer/AnswerIndex";
import { HADITH_PAGES } from "@/data/answer-pages";

export default function HadithPage() {
    return (
        <>
            <HadithClient />
            <aside className="bg-[rgb(var(--color-background))] px-4 pb-nav font-sans leading-relaxed text-[rgb(var(--color-text))] sm:px-6">
                <div className="mx-auto max-w-3xl">
                    <AnswerIndex title="Semua hadits" links={HADITH_PAGES.map(({ slug, item }) => ({ title: item.title, href: `/hadith/${slug}` }))} />
                </div>
            </aside>
        </>
    );
}
