import { describe, expect, it } from "vitest";
import { DUA_EXCERPT_IDS, DUA_PAGES, HADITH_PAGES, toSlug } from "./answer-pages";
import { DUA_LIBRARY } from "@/data/duas";

describe("answer pages", () => {
    it("slugs titles", () => {
        expect(toSlug("Doa Ketika Sulit Tidur / Insomnia")).toBe("doa-ketika-sulit-tidur-insomnia");
        expect(toSlug("Tasbih, Tahmid, Takbir Pagi (33x)")).toBe("tasbih-tahmid-takbir-pagi-33x");
        expect(toSlug("Kesehatan & Afiat ")).toBe("kesehatan-afiat");
    });

    it.each([["dua", DUA_PAGES], ["hadith", HADITH_PAGES]] as const)("gives every %s page a unique, URL-safe slug", (_, pages) => {
        const slugs = pages.map((page) => page.slug);
        expect(new Set(slugs).size).toBe(slugs.length);
        for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    });

    it("leaves out excerpts, and every excluded id still exists", () => {
        expect(DUA_PAGES.some((page) => DUA_EXCERPT_IDS.has(page.item.id))).toBe(false);
        const ids = new Set(DUA_LIBRARY.map((item) => item.id));
        for (const id of DUA_EXCERPT_IDS) expect(ids.has(id)).toBe(true);
        expect(DUA_PAGES.length).toBe(DUA_LIBRARY.length - DUA_EXCERPT_IDS.size);
    });
});
