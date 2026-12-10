/**
 * Nawaetu - Islamic Habit Tracker
 * Copyright (C) 2026 Hadian Rahmat
 *
 * Backward-Compatibility Adapter over HADITH_LIBRARY and DUA_LIBRARY.
 */

import { HADITH_LIBRARY, HadithItem } from "./hadiths";
import { DUA_LIBRARY, DuaItem } from "./duas";
import { FRIDAY_HADITHS, JUMUAH_HADITHS, WOMEN_FRIDAY_HADITHS } from "./hadiths/friday";
import type { HadithTopic } from "./hadiths/types";
import type { Gender } from "./missions/types";

export interface Reading {
    title?: string;
    titleEn?: string;
    arabic: string;
    latin?: string;
    translation: string;       // Indonesian
    translationEn?: string;    // English
    source: string;
}

export interface SpiritualItem {
    id: string;
    type: "dua" | "hadith";
    category: string;
    topics?: HadithTopic[];
    content: Reading;
}

const SPIRITUAL_CATEGORY_ALIASES: Record<string, string> = {
    spiritualCategoryCharacter: "spiritualCategoryAkhlak",
    spiritualCategoryWorship: "spiritualCategoryIbadah",
    spiritualCategorySocial: "spiritualCategorySosial",
    spiritualCategoryFaith: "spiritualCategoryIman",
    spiritualCategoryKnowledge: "spiritualCategoryIlmu",
    spiritualCategoryLifestyle: "spiritualCategoryGayaHidup",
    spiritualCategoryGratitude: "spiritualCategorySyukur",
    spiritualCategoryProtection: "spiritualCategoryPerlindungan",
};

export function normalizeSpiritualCategory(category: string): string {
    return SPIRITUAL_CATEGORY_ALIASES[category] ?? category;
}

/** Adapt HadithItem to SpiritualItem */
function adaptHadith(item: HadithItem): SpiritualItem {
    return {
        id: item.id,
        type: "hadith",
        category: normalizeSpiritualCategory(item.category),
        topics: item.topics,
        content: {
            title: item.title,
            titleEn: item.titleEn,
            arabic: item.arabic,
            latin: item.latin,
            translation: item.translation,
            translationEn: item.translationEn,
            source: `HR. ${item.collection} No. ${item.hadithNumber}${item.hadeethEncId ? " · HadeethEnc.com" : ""}`
        }
    };
}

/** Adapt DuaItem to SpiritualItem */
function adaptDua(item: DuaItem): SpiritualItem {
    return {
        id: item.id,
        type: "dua",
        category: normalizeSpiritualCategory(item.category),
        content: {
            title: item.title,
            titleEn: item.titleEn,
            arabic: item.arabic,
            latin: item.latin,
            translation: item.translation,
            translationEn: item.translationEn,
            source: item.source.referenceText
        }
    };
}

export const SPIRITUAL_CONTENT: SpiritualItem[] = [
    ...HADITH_LIBRARY.map(adaptHadith),
    ...DUA_LIBRARY.map(adaptDua)
];

export function getLocalizedContent(content: Reading, locale: string) {
    const isEn = locale === "en";
    return {
        title: (isEn && content.titleEn) ? content.titleEn : content.title,
        translation: (isEn && content.translationEn) ? content.translationEn : content.translation,
    };
}

/** Friday readings, kept out of the weekday rotation: a Friday reading on another day reads as off-key. */
const FRIDAY_IDS = ["hadith_kahfi_cahaya_jumat", ...FRIDAY_HADITHS.map(item => item.id)];
/** Jumu'ah is obligatory on men, so its adab (khutbah, going early, ghusl) is shown to men only. */
const JUMUAH_IDS = JUMUAH_HADITHS.map(item => item.id);
/** Jumu'ah as it applies to women: shown to women only. */
const WOMEN_FRIDAY_IDS = WOMEN_FRIDAY_HADITHS.map(item => item.id);

/** Women's fiqh (haid, istihadah) is shown only to women; Friday gets a Friday reading. */
export function getSpiritualItemOfDay(gender: Gender | null = null, now: Date = new Date()): SpiritualItem {
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now.getTime() - start.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);

    const pool = SPIRITUAL_CONTENT.filter(item => gender === "female" || !item.topics?.includes("women"));
    const isFriday = now.getDay() === 5;
    if (isFriday) {
        const fridayIds = gender === "male" ? [...FRIDAY_IDS, ...JUMUAH_IDS]
            : gender === "female" ? [...FRIDAY_IDS, ...WOMEN_FRIDAY_IDS]
                : FRIDAY_IDS;
        const friday = pool.filter(item => fridayIds.includes(item.id));
        // One step per week, so each Friday brings the next reading.
        return friday[Math.floor(dayOfYear / 7) % friday.length];
    }
    const weekday = pool.filter(item => ![...FRIDAY_IDS, ...JUMUAH_IDS, ...WOMEN_FRIDAY_IDS].includes(item.id));
    return weekday[dayOfYear % weekday.length];
}

export function getHadithOnly(): SpiritualItem[] {
    return HADITH_LIBRARY.map(adaptHadith);
}

export function getDuaOnly(): SpiritualItem[] {
    return DUA_LIBRARY.map(adaptDua);
}

export function getByCategory(category: string): SpiritualItem[] {
    return SPIRITUAL_CONTENT.filter(item => item.category === category);
}

export const SPIRITUAL_CATEGORIES = [
    { key: "all", labelId: "Semua", labelEn: "All" },
    { key: "spiritualCategoryRamadhan", labelId: "Ramadhan", labelEn: "Ramadhan" },
    { key: "spiritualCategoryAkhlak", labelId: "Akhlak", labelEn: "Character" },
    { key: "spiritualCategoryIbadah", labelId: "Ibadah", labelEn: "Worship" },
    { key: "spiritualCategorySosial", labelId: "Sosial", labelEn: "Social" },
    { key: "spiritualCategoryIman", labelId: "Iman", labelEn: "Faith" },
    { key: "spiritualCategoryIlmu", labelId: "Ilmu", labelEn: "Knowledge" },
    { key: "spiritualCategoryGayaHidup", labelId: "Gaya Hidup", labelEn: "Lifestyle" },
    { key: "spiritualCategorySyukur", labelId: "Syukur", labelEn: "Gratitude" },
    { key: "spiritualCategoryPerlindungan", labelId: "Doa", labelEn: "Duas" },
];
