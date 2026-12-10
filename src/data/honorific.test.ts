import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// Fields copied unchanged from HadeethEnc/QuranEnc; their policy forbids altering the source text.
const COPIED_FIELDS: Record<string, string[]> = {
    "src/data/hadiths/civic-life.ts": ["translation", "translationEn", "arabic"],
    "src/data/hadiths/women-udzur.ts": ["translation", "translationEn", "arabic"],
    "src/data/hadiths/youth-life.ts": ["translation", "translationEn", "arabic"],
    "src/data/hadiths/worship-practice.ts": ["translation", "translationEn", "arabic"],
    "src/data/hadiths/friday.ts": ["translation", "translationEn", "arabic"],
    "src/data/history/content.ts": ["translation", "translationEn", "arabic"],
    "src/data/sirah/concise/notes.ts": ["translation", "translationEn", "textId", "textEn", "footnotesEn"],
};
// Whole files copied unchanged; the author's permission requires no edits.
const COPIED_FILES = ["src/data/sirah/concise/en.json", "src/data/sirah/concise/id.json"];

function files(dir: string): string[] {
    return readdirSync(dir).flatMap((name) => {
        const path = join(dir, name);
        if (statSync(path).isDirectory()) return files(path);
        return /\.(ts|tsx|json)$/.test(name) && !name.includes(".test.") ? [path] : [];
    });
}

describe("Prophet's honorific", () => {
    it("is written as Nabi/Prophet Muhammad SAW in Nawaetu's own text", () => {
        const offenders: string[] = [];
        for (const file of [...files("src/data"), ...files("src/components"), ...files("src/app")]) {
            const path = file.replaceAll("\\", "/");
            if (COPIED_FILES.includes(path)) continue;
            const copied = COPIED_FIELDS[path] ?? [];
            readFileSync(file, "utf8").split("\n").forEach((line, i) => {
                if (!line.includes("ﷺ") && !/\b(Nabi|Prophet) SAW/.test(line)) return;
                const key = line.match(/^\s*"?([A-Za-z_]+)"?\s*:/)?.[1];
                if (!key || !copied.includes(key)) offenders.push(`${file}:${i + 1}`);
            });
        }
        expect(offenders).toEqual([]);
    });
});
