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


import { DUA_LIBRARY } from "@/data/duas";
import type { DuaItem } from "@/data/duas/types";
import { HADITH_LIBRARY } from "@/data/hadiths";
import type { HadithItem } from "@/data/hadiths/types";

/** "Doa Sebelum Makan" -> "doa-sebelum-makan". */
export function toSlug(title: string): string {
    return title
        .normalize("NFKD")
        .replace(/[̀-ͯ]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

/**
 * Entries whose Arabic is only part of the passage, or leaves out part of what the translation says.
 * Fine inside the /dua list, but a page of their own would present the excerpt as the full text.
 * Remove an id here once its entry holds the complete text.
 */
export const DUA_EXCERPT_IDS = new Set([
    "dua_pagi_ayat_kursi",
    "dua_petang_ayat_kursi",
    "dua_pagi_qulhu",
    "dua_petang_qulhu",
    "dua_sebelum_tidur_ayat",
    "dua_setelah_sholat_tasbih",
]);

export interface AnswerPage<T> {
    slug: string;
    item: T;
}

// shortcut: slugs come from titles, so renaming an entry moves its URL; add a redirect in next.config.ts when that happens.
export const DUA_PAGES: AnswerPage<DuaItem>[] = DUA_LIBRARY
    .filter((item) => !DUA_EXCERPT_IDS.has(item.id))
    .map((item) => ({ slug: toSlug(item.title), item }));

export const HADITH_PAGES: AnswerPage<HadithItem>[] = HADITH_LIBRARY.map((item) => ({ slug: toSlug(item.title), item }));

export const getDuaPage = (slug: string) => DUA_PAGES.find((page) => page.slug === slug);
export const getHadithPage = (slug: string) => HADITH_PAGES.find((page) => page.slug === slug);
