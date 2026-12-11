# Audio credits

Each adhan is bundled twice, byte for byte the same file: `public/audio/adzan-<id>.m4a` for the web
preview and `android/app/src/main/res/raw/adzan_<id>.m4a` for the Android "Adzan" notification channel
(`src/data/muadzin-audio.test.ts` checks this). All were re-encoded on 2026-12-11 with `afconvert` as
96 kbps mono AAC; the changes made are listed per file.

Only add recordings whose license allows bundling them in the app: CC0, public domain, or CC BY /
CC BY-SA with the attribution shown. Recordings ripped from broadcasts or YouTube videos the uploader
does not own do not qualify, whatever license label they carry.

## `aaqib_azeez`

[The Adhan - Muslim Call to Prayer - Aaqib Azeez](https://commons.wikimedia.org/wiki/File:The_Adhan_-_Muslim_Call_to_Prayer_-_Aaqib_Azeez.mp3),
uploaded to Wikimedia Commons by Atcovi as own work.
License: [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Changes: mixed to mono.

## `dasupremo`

[Athan during Ramadan 2](https://commons.wikimedia.org/wiki/File:Athan_during_Ramadan_2.wav)
by daSupremo, Wikimedia Commons, own work.
License: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes: mixed to mono,
0.7 s of silence trimmed from the start, volume raised (x4.65), 0.3 s fades at both ends.
These audio files are shared under CC BY-SA 4.0 as well. The settings page names the author,
license and source next to the player.

## `bagustris`

[adzan-forest.mp3](https://freesound.org/s/508441/) by bagustris, Freesound, performed and
recorded by the uploader (with forest, river and footstep sounds).
License: [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Made from the original upload
(192 kbps MP3). Changes: mixed to mono, silence trimmed (3.0 s at the start, 4 s at the end),
volume lowered (x0.87), 0.3 s fades at both ends.
