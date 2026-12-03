/**
 * Nawaetu - Islamic Habit Tracker
 * Copyright (C) 2026 Hadian Rahmat
 *
 * DRY Islamic Content Share Mappers & Reusable Helpers
 */

import { ShareableCardData } from "./story-card-renderer";
import { sanitizePlainText } from "@/lib/sanitize";
import { formatHadithGrade, formatHadithSource } from "@/lib/hadith/format";

export interface HadithLike {
    id: string;
    collection: string;
    hadithNumber: string | number;
    title: string;
    titleEn?: string;
    arabic: string;
    latin?: string;
    translation: string;
    translationEn?: string;
    explanation?: string;
    explanationEn?: string;
    authenticity: string;
    gradeDisputed?: boolean;
    secondCollection?: string;
}

export interface DuaLike {
    id: string;
    title: string;
    titleEn?: string;
    arabic: string;
    latin?: string;
    translation: string;
    translationEn?: string;
    virtue?: string;
    virtueEn?: string;
    source: {
        referenceText: string;
        referenceTextEn?: string;
    };
}

export interface QuranVerseLike {
    verse_key: string;
    text_uthmani?: string;
    text_indopak?: string;
    transliteration?: string;
    translations?: { resource_id?: number; text: string }[];
}

/**
 * Maps Hadith data structure to ShareableCardData
 */
export function mapHadithToShareData(item: HadithLike, locale: string = "id"): ShareableCardData {
    const isEn = locale === "en";
    return {
        id: item.id,
        title: isEn && item.titleEn ? item.titleEn : item.title,
        arabic: item.arabic,
        latin: item.latin,
        translation: isEn && item.translationEn ? item.translationEn : item.translation,
        explanation: isEn && item.explanationEn ? item.explanationEn : item.explanation,
        sourceText: `${formatHadithSource(item)} (${formatHadithGrade(item, locale)})`,
    };
}

export interface EvidenceLike {
    id: string;
    shortRef: string;
    shortRef_en?: string;
    arabic?: string;
    latin?: string;
    translation: string;
    translation_en?: string;
    source: string;
    source_en?: string;
}

/**
 * Maps a dalil (ayah or hadith evidence) to ShareableCardData. The reference is the card title.
 */
export function mapEvidenceToShareData(item: EvidenceLike, locale: string = "id"): ShareableCardData {
    const isEn = locale === "en";
    return {
        id: item.id,
        title: isEn && item.shortRef_en ? item.shortRef_en : item.shortRef,
        arabic: item.arabic ?? "",
        latin: item.latin,
        translation: isEn && item.translation_en ? item.translation_en : item.translation,
        sourceText: isEn && item.source_en ? item.source_en : item.source,
    };
}

/**
 * Maps Dua data structure to ShareableCardData
 */
export function mapDuaToShareData(item: DuaLike, locale: string = "id"): ShareableCardData {
    const isEn = locale === "en";
    return {
        id: item.id,
        title: isEn && item.titleEn ? item.titleEn : item.title,
        arabic: item.arabic,
        latin: item.latin,
        translation: isEn && item.translationEn ? item.translationEn : item.translation,
        explanation: isEn && item.virtueEn ? item.virtueEn : item.virtue,
        sourceText: isEn && item.source.referenceTextEn ? item.source.referenceTextEn : item.source.referenceText,
    };
}

/**
 * Maps Quran Verse structure to ShareableCardData
 */
export function mapQuranVerseToShareData(
    verse: QuranVerseLike,
    surahName: string,
    surahNumber: number
): ShareableCardData {
    const verseNum = verse.verse_key?.split(":")[1] || "1";
    const translationObj =
        verse.translations?.find((t) => t.resource_id === 33) ||
        verse.translations?.[0];
    const rawTranslation = translationObj?.text || "";
    const cleanTranslation = sanitizePlainText(rawTranslation)
        .replace(/(\d+)(?=\s|$|[.,;])/g, "")
        .replace(/(\w)(\d+)/g, "$1")
        .trim();

    const arabicText = verse.text_uthmani || verse.text_indopak || "";

    return {
        id: `qs-${surahNumber}-${verseNum}`,
        title: `QS. ${surahName}: ${verseNum}`,
        arabic: arabicText,
        latin: verse.transliteration || "",
        translation: cleanTranslation,
        sourceText: `QS. ${surahName} (${surahNumber}:${verseNum})`,
    };
}

export interface DailySpiritLike {
    id: string;
    content: {
        title?: string;
        arabic: string;
        latin?: string;
        translation: string;
        source: string;
    };
}

export interface StreakAchievementLike {
    currentStreak: number;
    longestStreak: number;
    hasanahEarned?: number;
    level?: number;
    milestoneLabel?: string;
    displayName?: string;
}

export function mapStreakAchievementToShareData(
    achievement: StreakAchievementLike,
    locale: string = "id",
): ShareableCardData {
    const isEnglish = locale === "en";
    const detail = [
        achievement.milestoneLabel,
        achievement.hasanahEarned ? `+${achievement.hasanahEarned} Hasanah` : undefined,
        achievement.level ? `Level ${achievement.level}` : undefined,
    ].filter(Boolean).join(" - ");

    return {
        kind: "achievement",
        id: `streak-${achievement.currentStreak}`,
        title: isEnglish
            ? `${achievement.currentStreak} day streak!`
            : `Streak ${achievement.currentStreak} hari!`,
        arabic: String(achievement.currentStreak),
        translation: isEnglish
            ? `${achievement.currentStreak} days of staying consistent in daily worship`
            : `${achievement.currentStreak} hari istiqamah dalam ibadah harian`,
        explanation: detail || (isEnglish ? `Longest streak: ${achievement.longestStreak} days` : `Streak terpanjang: ${achievement.longestStreak} hari`),
        sourceText: isEnglish ? "Nawaetu - Istiqamah Streak" : "Nawaetu - Jejak Istiqamah",
        displayName: achievement.displayName,
    };
}

/**
 * Maps DailySpirit item to ShareableCardData
 */
export function mapDailySpiritToShareData(
    item: DailySpiritLike,
    title: string,
    translation: string
): ShareableCardData {
    return {
        id: item.id,
        title: title || item.content.title || "Nawaetu",
        arabic: item.content.arabic,
        latin: item.content.latin,
        translation: translation || item.content.translation,
        sourceText: item.content.source,
    };
}
