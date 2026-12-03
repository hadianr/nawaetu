import { describe, expect, it } from "vitest";
import { HADITH_LIBRARY } from "@/data/hadiths";
import { YOUTH_LIFE_HADITHS } from "@/data/hadiths/youth-life";

// Mirrors the hadith page search: a query matches when any search field contains it.
const search = (q: string) =>
    HADITH_LIBRARY.filter((h) =>
        [h.title, h.titleEn, h.translation, h.translationEn, ...(h.searchTerms || [])]
            .some((f) => f?.toLowerCase().includes(q.toLowerCase())),
    );

describe("youth-life hadiths", () => {
    it("ship every entry in both Indonesian and English, credited to HadeethEnc", () => {
        expect(YOUTH_LIFE_HADITHS.length).toBe(29);
        for (const h of YOUTH_LIFE_HADITHS) {
            expect(h.title && h.titleEn, h.id).toBeTruthy();
            expect(h.translation && h.translationEn, h.id).toBeTruthy();
            expect(h.explanation && h.explanationEn, h.id).toBeTruthy();
            expect(Number.isInteger(h.hadeethEncId), h.id).toBe(true);
        }
    });

    it("never repeats a HadeethEnc text already in the library", () => {
        const ids = HADITH_LIBRARY.map((h) => h.hadeethEncId).filter((id) => id !== undefined);
        expect(new Set(ids).size).toBe(ids.length);
    });

    it("groups the disaster hadiths under their own topic", () => {
        expect(HADITH_LIBRARY.filter((h) => h.topics?.includes("disaster")).length).toBeGreaterThanOrEqual(8);
    });

    it.each([
        "bully", "perundungan", "body shaming", "roasting", "spill", "kepo", "sadap", "doxxing",
        "quarter life crisis", "overthinking", "burnout", "PHK", "fresh graduate",
        "gempa", "banjir", "relawan", "donasi",
    ])("finds a hadith for the term %s", (term) => {
        expect(search(term).length).toBeGreaterThan(0);
    });
});
