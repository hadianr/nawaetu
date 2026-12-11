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

// Muadzin / Adzan Sound Options
// Only recordings whose license allows bundling: the Android app plays the same files as its prayer
// alert sounds (android/app/src/main/res/raw/adzan_<id>.m4a, credits in android/AUDIO_CREDITS.md).
// Adding one also needs its raw file and an entry in DelegationService.ADZAN_SOUNDS.
export const MUADZIN_OPTIONS = [
    { id: "aaqib_azeez", label: "Aaqib Azeez", description: "CC0 · Wikimedia Commons", audio_url: "/audio/adzan-aaqib-azeez.m4a", source_url: "https://commons.wikimedia.org/wiki/File:The_Adhan_-_Muslim_Call_to_Prayer_-_Aaqib_Azeez.mp3" },
    // CC BY-SA 4.0: the author, source and license must stay visible wherever it is offered.
    { id: "dasupremo", label: "daSupremo", description: "daSupremo · CC BY-SA 4.0 · Wikimedia Commons", audio_url: "/audio/adzan-dasupremo.m4a", source_url: "https://commons.wikimedia.org/wiki/File:Athan_during_Ramadan_2.wav" },
    { id: "bagustris", label: "bagustris", description: "CC0 · Freesound", audio_url: "/audio/adzan-bagustris.m4a", source_url: "https://freesound.org/s/508441/" },
];

/** True for an id that is offered now; anything else is not stored. */
export function isMuadzinId(id: unknown): id is string {
    return typeof id === "string" && MUADZIN_OPTIONS.some(m => m.id === id);
}

/** The chosen muadzin, or the first one when the saved choice is no longer offered. */
export function getMuadzin(id: string | null | undefined) {
    return MUADZIN_OPTIONS.find(m => m.id === id) ?? MUADZIN_OPTIONS[0];
}

// Quran Reciter Options (using quran.com API identifiers)
export const QURAN_RECITER_OPTIONS = [
    { id: 7, label: "Mishary Rashid Alafasy", audio_url_format: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/{verse}.mp3" },
    { id: 2, label: "Abdul Rahman Al-Sudais", audio_url_format: "https://cdn.islamic.network/quran/audio/192/ar.abdurrahmaansudais/{verse}.mp3" },
    { id: 1, label: "Abdul Basit (Murattal)", audio_url_format: "https://cdn.islamic.network/quran/audio/192/ar.abdulbasitmurattal/{verse}.mp3" },
    { id: 5, label: "Maher Al Muaiqly", audio_url_format: "https://cdn.islamic.network/quran/audio/128/ar.mahermuaiqly/{verse}.mp3" },
    { id: 3, label: "Saud Al-Shuraim", audio_url_format: "https://cdn.islamic.network/quran/audio/64/ar.saoodshuraym/{verse}.mp3" },
];

// Prayer Time Calculation Methods (Aladhan API codes)
export const CALCULATION_METHODS = [
    { id: 4, label: "Umm Al-Qura (Makkah)", description: "Umm al-Qura University, Makkah" },
    { id: 20, label: "Kemenag RI", description: "Kementerian Agama Republik Indonesia" },
    { id: 3, label: "MWL", description: "Muslim World League" },
    { id: 2, label: "ISNA", description: "Islamic Society of North America" },
    { id: 5, label: "Egyptian", description: "Egyptian General Authority of Survey" },
    { id: 1, label: "Karachi", description: "University of Islamic Sciences, Karachi" },
];

// Language Options
export const LANGUAGE_OPTIONS = [
    { id: "id", label: "Bahasa Indonesia" },
    { id: "en", label: "English" },
];

// Default Settings
export const DEFAULT_SETTINGS = {
    muadzin: "aaqib_azeez",
    reciter: 7, // Mishary Rashid
    calculationMethod: 20, // Kemenag RI
    versesPerPage: 25,
    locale: "id", // Default Indonesian
};
