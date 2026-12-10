/**
 * Nawaetu - Islamic Habit Tracker
 * Copyright (C) 2026 Hadian Rahmat
 *
 * Checks every hadith reference in src/data/hadiths against api.sunnah.com.
 * Read-only: prints a report and never changes the data. Needs SUNNAH_API_KEY in .env.local.
 * Run: npm run hadith:verify  (optionally: -- <hadith id> ...)
 */

import { HADITH_LIBRARY, type HadithCollection } from "../src/data/hadiths/index";

const SLUGS: Partial<Record<HadithCollection, string>> = {
    Bukhari: "bukhari",
    Muslim: "muslim",
    Tirmidzi: "tirmidhi",
    "Abu Dawud": "abudawud",
    "Nasa'i": "nasai",
    "Ibn Majah": "ibnmajah",
    Ahmad: "ahmad",
    "Bukhari (Al-Adab Al-Mufrad)": "adab",
};
/** Checked by hand against a trusted source the sunnah.com API lacks (Dec 2026). Re-check when the text changes. */
const VERIFIED_ELSEWHERE: Record<string, string> = {
    hadith_mendoakan_saudara_gaib: "https://hadithunlocked.com/muslim:2733",
    hadith_jumat_penghapus_dosa: "https://hadithunlocked.com/muslim:233",
    hadith_pertolongan_nasai: "https://hadithunlocked.com/ahmad:2803",
    hadith_akhlak_ahmad: "https://hadithunlocked.com/ahmad:8952",
    hadith_profesionalisme_itqan: "https://hadithunlocked.com/abuyaala:4386",
    hadith_menjaga_amanah: "https://hadithunlocked.com/ahmad:12383",
    hadith_syukur_nikmat_kecil: "https://hadithunlocked.com/ahmad:18449",
    hadith_patience: "https://hadithunlocked.com/muslim:223",
    hadith_tabayyun_hoax: "https://hadithunlocked.com/abudawud:4992",
    hadith_civic_jangan_bantu_kezaliman: "https://hadithunlocked.com/ahmad:23260",
    hadith_kahfi_cahaya_jumat: "https://hadithunlocked.com/hakim:3392",
    // HadeethEnc joins Bukhari 2829 / Muslim 1914 with the narration at Muslim 1915.
    hadith_youth_syahid_korban_bencana: "https://sunnah.com/muslim:1915a",
};
const OK = 0.6;
const REVIEW = 0.35;

try { process.loadEnvFile(".env.local"); } catch { /* fall back to the shell environment */ }
const key = process.env.SUNNAH_API_KEY;
if (!key) {
    console.error("SUNNAH_API_KEY is missing. Add it to .env.local.");
    process.exit(2);
}

/** Arabic letters only, without harakat and with common letter variants unified. */
function normalizeArabic(text: string): string[] {
    return text
        .replace(/<[^>]+>/g, " ")
        .replace(/[ً-ٰٟۖ-ۭـ]/g, "")
        .replace(/[إأآٱ]/g, "ا")
        .replace(/ى/g, "ي")
        .replace(/ة/g, "ه")
        .replace(/[^ء-ي\s]/g, " ")
        .split(/\s+/)
        .filter(word => word.length > 1);
}

/** Share of our words that also appear in sunnah.com's text (ours omits the isnad, so not the reverse). */
function overlap(ours: string, theirs: string): number {
    const words = normalizeArabic(ours);
    const theirWords = new Set(normalizeArabic(theirs));
    return words.length ? words.filter(word => theirWords.has(word)).length / words.length : 0;
}

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/** Returns the Arabic body, null on 404, and throws on other errors. Stays under the 5 requests/second limit. */
async function fetchArabic(slug: string, number: string, attempt = 0): Promise<string | null> {
    await sleep(400);
    const res = await fetch(`https://api.sunnah.com/v1/collections/${slug}/hadiths/${encodeURIComponent(number)}`, {
        headers: { "X-API-Key": key! },
    });
    if (res.status === 404) return null;
    if (res.status === 429 && attempt < 5) {
        await sleep((Number(res.headers.get("retry-after")) || 2 ** attempt * 2) * 1000);
        return fetchArabic(slug, number, attempt + 1);
    }
    if (!res.ok) throw new Error(`${slug}:${number} HTTP ${res.status}`);
    const data = (await res.json()) as { hadith?: { lang: string; body: string }[] };
    return data.hadith?.find(h => h.lang === "ar")?.body ?? "";
}

/** Sunnah.com splits some numbers into "1151 a", "1151 b"...; take the best-matching variant. */
async function bestMatch(slug: string, number: string, arabic: string) {
    const plain = await fetchArabic(slug, number);
    if (plain !== null) return { ref: number, score: overlap(arabic, plain) };
    // Some entries merge two numbers, e.g. "5641, 5642".
    const n = Number(number);
    for (const merged of Number.isInteger(n) ? [`${n}, ${n + 1}`, `${n - 1}, ${n}`] : []) {
        const body = await fetchArabic(slug, merged);
        if (body !== null) return { ref: merged, score: overlap(arabic, body) };
    }
    let best: { ref: string; score: number } | null = null;
    for (const letter of "abcdefgh") {
        const body = await fetchArabic(slug, `${number} ${letter}`);
        if (body === null) break;
        const score = overlap(arabic, body);
        if (!best || score > best.score) best = { ref: `${number}${letter}`, score };
    }
    return best;
}

const only = new Set(process.argv.slice(2));
const items = HADITH_LIBRARY.filter(item => !only.size || only.has(item.id));
let problems = 0;

for (const item of items) {
    const numbers = String(item.hadithNumber).split("/").map(part => part.trim());
    const collections: HadithCollection[] = numbers.length > 1
        ? [item.collection, item.secondCollection ?? (item.collection === "Muslim" ? "Bukhari" : "Muslim")]
        : [item.collection];

    const results = [];
    for (const [i, number] of numbers.entries()) {
        const slug = SLUGS[collections[i]];
        if (!slug) continue; // not on sunnah.com (e.g. Abu Ya'la); reported below
        const match = await bestMatch(slug, number, item.arabic);
        results.push({ slug, number, match });
    }

    const best = Math.max(...results.map(r => r.match?.score ?? 0));
    const auto = !results.length ? "NOT ON SUNNAH.COM" : results.some(r => !r.match) ? "NOT FOUND" : best >= OK ? "ok" : best >= REVIEW ? "REVIEW" : "MISMATCH";
    const status = auto !== "ok" && VERIFIED_ELSEWHERE[item.id] ? "ok*" : auto;
    if (!status.startsWith("ok")) problems++;
    const detail = results
        .map(r => `${r.slug}:${r.match?.ref ?? r.number} ${r.match ? `${Math.round(r.match.score * 100)}%` : "404"}`)
        .join("  ");
    console.log(`${status.padEnd(9)} ${item.id}  ${detail}${status === "ok*" ? `  (verified: ${VERIFIED_ELSEWHERE[item.id]})` : ""}`);
}

console.log(`\n${items.length} hadiths checked, ${problems} need a manual look (score = share of our Arabic words found on sunnah.com).`);
process.exit(problems ? 1 : 0);
