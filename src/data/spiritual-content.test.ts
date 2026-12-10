import { describe, expect, it } from "vitest";
import { SETTINGS_EN } from "./translations/en";
import { SETTINGS_ID } from "./translations/id";
import { SPIRITUAL_CONTENT, getSpiritualItemOfDay, normalizeSpiritualCategory } from "./spiritual-content";

describe("spiritual content categories", () => {
    it("uses translation keys instead of raw source aliases", () => {
        for (const item of SPIRITUAL_CONTENT) {
            expect(SETTINGS_ID[item.category as keyof typeof SETTINGS_ID]).toBeTruthy();
            expect(SETTINGS_EN[item.category as keyof typeof SETTINGS_EN]).toBeTruthy();
            expect(item.category).toBe(normalizeSpiritualCategory(item.category));
        }
    });
});

describe("getSpiritualItemOfDay", () => {
    const days = Array.from({ length: 366 }, (_, i) => new Date(2026, 0, 1 + i));

    it("never shows women's fiqh to a man or an unknown gender", () => {
        for (const day of days) {
            expect(getSpiritualItemOfDay("male", day).topics ?? []).not.toContain("women");
            expect(getSpiritualItemOfDay(null, day).topics ?? []).not.toContain("women");
        }
    });

    it("includes women's fiqh in the rotation for women", () => {
        expect(days.some(day => getSpiritualItemOfDay("female", day).topics?.includes("women"))).toBe(true);
    });

    it("shows a Friday reading on Fridays, rotating week by week, and never on other days", () => {
        const fridays = days.filter(d => d.getDay() === 5);
        const isFridayReading = (item: { content: { title?: string }; id: string }) => item.id.startsWith("hadith_jumat_") || item.id === "hadith_kahfi_cahaya_jumat";
        for (const day of fridays) expect(isFridayReading(getSpiritualItemOfDay("male", day))).toBe(true);
        expect(new Set(fridays.map(day => getSpiritualItemOfDay("male", day).id)).size).toBeGreaterThan(5);
        for (const day of days.filter(d => d.getDay() !== 5)) {
            expect(isFridayReading(getSpiritualItemOfDay("male", day))).toBe(false);
        }
    });

    it("shows the adab of attending Jumu'ah to men only", () => {
        const fridays = days.filter(d => d.getDay() === 5);
        const jumuah = new Set(["hadith_jumat_simak_khutbah", "hadith_jumat_berangkat_awal", "hadith_jumat_diam_khutbah", "hadith_jumat_mandi_wangi"]);
        expect(fridays.some(day => jumuah.has(getSpiritualItemOfDay("male", day).id))).toBe(true);
        for (const day of fridays) {
            expect(jumuah.has(getSpiritualItemOfDay("female", day).id)).toBe(false);
            expect(jumuah.has(getSpiritualItemOfDay(null, day).id)).toBe(false);
        }
    });

    it("shows Jumu'ah for women to women only", () => {
        const fridays = days.filter(d => d.getDay() === 5);
        const women = new Set(["hadith_jumat_wanita_tidak_wajib", "hadith_jumat_wanita_ke_masjid"]);
        expect(fridays.some(day => women.has(getSpiritualItemOfDay("female", day).id))).toBe(true);
        for (const day of fridays) {
            expect(women.has(getSpiritualItemOfDay("male", day).id)).toBe(false);
            expect(women.has(getSpiritualItemOfDay(null, day).id)).toBe(false);
        }
        for (const day of days.filter(d => d.getDay() !== 5)) {
            expect(women.has(getSpiritualItemOfDay("female", day).id)).toBe(false);
        }
    });
});
