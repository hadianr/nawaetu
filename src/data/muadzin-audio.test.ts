import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { MUADZIN_OPTIONS, getMuadzin } from "@/data/settings-data";
import { prayerTag } from "@/lib/notifications/prayer-send";

const root = resolve(__dirname, "../..");
const java = readFileSync(resolve(root, "android/app/src/main/java/com/nawaetu/app/DelegationService.java"), "utf8");

describe("muadzin recordings", () => {
    it("lists the same muadzin ids, in the same order, in the web app and the Android app", () => {
        const javaIds = [...(java.match(/ADZAN_IDS = \{([^}]*)\}/)?.[1].matchAll(/"([a-z0-9_]+)"/g) ?? [])].map((m) => m[1]);
        expect(javaIds).toEqual(MUADZIN_OPTIONS.map((option) => option.id));
    });

    it("plays the very same file in the web preview and the Android notification", () => {
        for (const option of MUADZIN_OPTIONS) {
            const web = readFileSync(resolve(root, "public", option.audio_url.replace(/^\//, "")));
            const android = readFileSync(resolve(root, `android/app/src/main/res/raw/adzan_${option.id}.m4a`));
            expect(android.equals(web), option.id).toBe(true);
            expect(java).toContain(`R.raw.adzan_${option.id}`);
        }
    });

    it("names a source for every recording, so its license can be checked", () => {
        for (const option of MUADZIN_OPTIONS) expect(option.source_url).toMatch(/^https:\/\//);
    });

    it("falls back to the first recording for a choice that is no longer offered", () => {
        expect(getMuadzin("makkah").id).toBe(MUADZIN_OPTIONS[0].id);
        expect(getMuadzin(undefined).id).toBe(MUADZIN_OPTIONS[0].id);
    });
});

describe("prayerTag", () => {
    it("carries the user's muadzin for the Android app to pick the adhan", () => {
        expect(prayerTag("Fajr", "bagustris")).toBe("prayer-fajr@bagustris");
        // A recording that was removed (daSupremo, Dec 2026) falls back to the default.
        expect(prayerTag("Fajr", "dasupremo")).toBe(`prayer-fajr@${MUADZIN_OPTIONS[0].id}`);
        expect(prayerTag("Isha", "makkah")).toBe(`prayer-isha@${MUADZIN_OPTIONS[0].id}`);
        expect(prayerTag("Asr", { injected: true })).toBe(`prayer-asr@${MUADZIN_OPTIONS[0].id}`);
    });
});
