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

export type HadithCollection =
    | "Bukhari"
    | "Muslim"
    | "Tirmidzi"
    | "Abu Dawud"
    | "Nasa'i"
    | "Ibn Majah"
    | "Ahmad"
    | "Bukhari (Al-Adab Al-Mufrad)"
    | "Abu Ya'la"
    | "Al-Hakim"
    | "Al-Baihaqi";

/** "Da'if" entries are mildly weak narrations kept with a grading note in their explanation. */
export type HadithAuthenticity = "Sahih" | "Hasan" | "Muttafaq 'Alaih" | "Da'if";

export type HadithTopic =
    | "emotional-wellbeing"
    | "digital-life"
    | "relationships"
    | "study-work"
    | "money-consumption"
    | "purpose"
    | "worship"
    | "gratitude"
    | "environment"
    | "civic-life"
    | "women"
    | "disaster";

export const HADITH_TOPIC_DEFINITIONS: { key: HadithTopic; labelId: string; labelEn: string }[] = [
    { key: "emotional-wellbeing", labelId: "Ketenangan Diri", labelEn: "Emotional Wellbeing" },
    { key: "digital-life", labelId: "Dunia Digital", labelEn: "Digital Life" },
    { key: "relationships", labelId: "Relasi & Akhlak", labelEn: "Relationships" },
    { key: "study-work", labelId: "Belajar & Kerja", labelEn: "Study & Work" },
    { key: "money-consumption", labelId: "Uang & Konsumsi", labelEn: "Money & Consumption" },
    { key: "purpose", labelId: "Makna & Tujuan", labelEn: "Purpose & Meaning" },
    { key: "worship", labelId: "Ibadah", labelEn: "Worship" },
    { key: "gratitude", labelId: "Syukur", labelEn: "Gratitude" },
    { key: "environment", labelId: "Lingkungan", labelEn: "Environment" },
    { key: "civic-life", labelId: "Amanah & Kepemimpinan", labelEn: "Civic Life & Leadership" },
    { key: "women", labelId: "Muslimah & Haid", labelEn: "Women & Menstruation" },
    { key: "disaster", labelId: "Musibah & Bencana", labelEn: "Hardship & Disasters" },
];

export interface HadithItem {
    id: string;
    collection: HadithCollection;
    hadithNumber: string | number;
    /** Book of the number after " / " in hadithNumber. Not needed for muttafaq 'alaih (Bukhari / Muslim). */
    secondCollection?: HadithCollection;
    bookName?: string;             // Kitab title, e.g., "Kitab al-Iman"
    chapterName?: string;          // Bab title
    narrator?: string;             // e.g., "Abu Hurairah RA"
    authenticity: HadithAuthenticity;
    /** Scholars differ on the grade; the explanation's grading note names each grader so readers can follow their own. */
    gradeDisputed?: boolean;
    category: string;              // Character, Worship, Faith, Social, Knowledge, Lifestyle, Ramadhan
    title: string;
    titleEn?: string;
    arabic: string;
    latin?: string;                // Omitted when no reviewed transliteration exists
    translation: string;           // Indonesian translation
    translationEn?: string;        // English translation
    explanation?: string;          // Comprehensive commentary / tadabbur (Indonesian)
    explanationEn?: string;        // Comprehensive commentary / tadabbur (English)
    searchTerms?: string[];        // Modern user language and synonyms; not part of the source text
    topics?: HadithTopic[];         // Daily-life discovery groups; not part of the source text
    hadeethEncId?: number;         // Arabic and translations copied unchanged from HadeethEnc.com; credit and link required
}

export const HADITH_COLLECTIONS: HadithCollection[] = [
    "Bukhari",
    "Muslim",
    "Tirmidzi",
    "Abu Dawud",
    "Nasa'i",
    "Ibn Majah",
    "Ahmad"
];
