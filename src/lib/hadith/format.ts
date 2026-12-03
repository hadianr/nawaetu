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

export interface HadithSourceLike {
    collection: string;
    hadithNumber: string | number;
    authenticity: string;
    gradeDisputed?: boolean;
    /** Book of the number after " / ". Muttafaq 'alaih entries filed under Bukhari need none: it is Muslim. */
    secondCollection?: string;
}

/**
 * "HR. Bukhari No. 321 & Muslim No. 335" for a hadith in two books. Stored as "321 / 335", which read as
 * two Bukhari numbers, or as "one or the other". A second number whose book is unknown is left as stored.
 */
export function formatHadithSource(item: HadithSourceLike, locale: string = "id"): string {
    const prefix = locale === "en" ? "" : "HR. ";
    const parts = String(item.hadithNumber).split("/").map((part) => part.trim());
    const second = item.secondCollection
        ?? (item.authenticity === "Muttafaq 'Alaih" && item.collection === "Bukhari" ? "Muslim" : undefined);
    if (parts.length === 2 && parts[0] && parts[1] && second) {
        return `${prefix}${item.collection} No. ${parts[0]} & ${second} No. ${parts[1]}`;
    }
    return `${prefix}${item.collection} No. ${item.hadithNumber}`;
}

/** "Hasan", or "Hasan · diperselisihkan" when scholars differ, so no single grader's verdict reads as settled. */
export function formatHadithGrade(item: Pick<HadithSourceLike, "authenticity" | "gradeDisputed">, locale: string = "id"): string {
    if (!item.gradeDisputed) return item.authenticity;
    return `${item.authenticity} · ${locale === "en" ? "disputed" : "diperselisihkan"}`;
}

// Ahmad and Abu Ya'la link to hadithunlocked.com: sunnah.com carries only part of Musnad Ahmad.
const SOURCE_SITES: Record<string, { site: string; url: (n: string) => string }> = {
    Bukhari: { site: "sunnah.com", url: (n) => `https://sunnah.com/bukhari:${n}` },
    Muslim: { site: "sunnah.com", url: (n) => `https://sunnah.com/muslim:${n}` },
    Tirmidzi: { site: "sunnah.com", url: (n) => `https://sunnah.com/tirmidhi:${n}` },
    "Abu Dawud": { site: "sunnah.com", url: (n) => `https://sunnah.com/abudawud:${n}` },
    "Nasa'i": { site: "sunnah.com", url: (n) => `https://sunnah.com/nasai:${n}` },
    "Ibn Majah": { site: "sunnah.com", url: (n) => `https://sunnah.com/ibnmajah:${n}` },
    "Bukhari (Al-Adab Al-Mufrad)": { site: "sunnah.com", url: (n) => `https://sunnah.com/adab:${n}` },
    Ahmad: { site: "hadithunlocked.com", url: (n) => `https://hadithunlocked.com/ahmad:${n}` },
    "Abu Ya'la": { site: "hadithunlocked.com", url: (n) => `https://hadithunlocked.com/abuyaala:${n}` },
    "Al-Hakim": { site: "hadithunlocked.com", url: (n) => `https://hadithunlocked.com/hakim:${n}` },
};

export interface HadithSourceLink {
    label: string;
    site: string;
    url: string;
}

/** One link per book where the cited number can be read online, e.g. "Bukhari No. 444" on sunnah.com. */
export function hadithSourceLinks(item: HadithSourceLike): HadithSourceLink[] {
    const parts = String(item.hadithNumber).split("/").map((part) => part.trim());
    const second = item.secondCollection
        ?? (item.authenticity === "Muttafaq 'Alaih" && item.collection === "Bukhari" ? "Muslim" : undefined);
    const books = parts.length === 2 ? [item.collection, second] : [item.collection];
    return parts.flatMap((number, i) => {
        const book = books[i];
        const source = book ? SOURCE_SITES[book] : undefined;
        // Numbers like "5 (Muqaddimah)" have no stable URL; the text citation still names them.
        if (!book || !source || !/^\d+$/.test(number)) return [];
        return [{ label: `${book} No. ${number}`, site: source.site, url: source.url(number) }];
    });
}
