import { describe, expect, it } from "vitest";
import { HADITH_LIBRARY } from "@/data/hadiths";
import { formatHadithGrade, formatHadithSource, hadithSourceLinks } from "./format";

describe("formatHadithSource", () => {
    it("names both books for a hadith in Bukhari and Muslim", () => {
        const item = { collection: "Bukhari", hadithNumber: "321 / 335", authenticity: "Muttafaq 'Alaih" };
        expect(formatHadithSource(item)).toBe("HR. Bukhari No. 321 & Muslim No. 335");
        expect(formatHadithSource(item, "en")).toBe("Bukhari No. 321 & Muslim No. 335");
    });

    it("uses the second book given in the data", () => {
        expect(formatHadithSource({ collection: "Tirmidzi", hadithNumber: "2969 / 1479", authenticity: "Sahih", secondCollection: "Abu Dawud" }))
            .toBe("HR. Tirmidzi No. 2969 & Abu Dawud No. 1479");
    });

    it("leaves a single number, or a second number of unknown book, as stored", () => {
        expect(formatHadithSource({ collection: "Muslim", hadithNumber: 334, authenticity: "Sahih" })).toBe("HR. Muslim No. 334");
        expect(formatHadithSource({ collection: "Tirmidzi", hadithNumber: "417 / 427", authenticity: "Sahih" })).toBe("HR. Tirmidzi No. 417 / 427");
    });

    it("leaves no slash behind in the library", () => {
        const ambiguous = HADITH_LIBRARY.filter((item) => formatHadithSource(item).includes("/")).map((item) => item.id);
        expect(ambiguous).toEqual([]);
    });
});

describe("hadithSourceLinks", () => {
    it("links each book of a muttafaq 'alaih hadith to sunnah.com", () => {
        expect(hadithSourceLinks({ collection: "Bukhari", hadithNumber: "444 / 714", authenticity: "Muttafaq 'Alaih" }).map((l) => l.url))
            .toEqual(["https://sunnah.com/bukhari:444", "https://sunnah.com/muslim:714"]);
    });

    it("sends Musnad Ahmad to hadithunlocked and skips numbers without a stable URL", () => {
        expect(hadithSourceLinks({ collection: "Ahmad", hadithNumber: 2803, authenticity: "Sahih" })[0].url).toBe("https://hadithunlocked.com/ahmad:2803");
        expect(hadithSourceLinks({ collection: "Muslim", hadithNumber: "5 (Muqaddimah) / 4992", secondCollection: "Abu Dawud", authenticity: "Sahih" }).map((l) => l.label))
            .toEqual(["Abu Dawud No. 4992"]);
    });

    it("gives every library hadith at least one source to check", () => {
        expect(HADITH_LIBRARY.filter((item) => hadithSourceLinks(item).length === 0).map((item) => item.id)).toEqual([]);
    });
});

describe("formatHadithGrade", () => {
    it("names a disputed grade as disputed instead of settling it", () => {
        expect(formatHadithGrade({ authenticity: "Hasan" })).toBe("Hasan");
        expect(formatHadithGrade({ authenticity: "Hasan", gradeDisputed: true })).toBe("Hasan · diperselisihkan");
        expect(formatHadithGrade({ authenticity: "Sahih", gradeDisputed: true }, "en")).toBe("Sahih · disputed");
    });
});

describe("disputed grades", () => {
    it("name every grader in both languages", () => {
        const disputed = HADITH_LIBRARY.filter((h) => h.gradeDisputed);
        expect(disputed.length).toBeGreaterThanOrEqual(8);
        for (const h of disputed) {
            expect(h.explanation, h.id).toContain("Catatan derajat:");
            expect(h.explanationEn, h.id).toContain("Grading note:");
        }
    });
});
