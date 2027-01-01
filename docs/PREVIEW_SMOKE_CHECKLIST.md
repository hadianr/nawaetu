# Journal smoke checks for Vercel previews

Before requesting review, open the PR’s Vercel preview for the latest commit. Use a test profile with no entry for today, finish onboarding if prompted and stay in the same browser session. Use sample text only. Open **DevTools → Network**, filter by `/api/intentions/` and keep the log across navigation.

Run these checks in order. Both forms are on the home page (`/`). You can reflect as soon as the intention is saved. The success message can appear before the server responds, so verify each POST returns HTTP 2xx with `success: true` and check the saved data after reloading.

## 1. Morning intention

- [ ] On `/`, select today and tap **Set Intent / Mulai Niatkan**. Enter “Read one page after breakfast” and save.
- [ ] Verify `POST /api/intentions/daily` succeeds. Reload the home page. Today’s card should show the same text and offer **Reflection / Refleksi**.

## 2. Evening reflection

- [ ] On that card, open **Reflection / Refleksi**. Choose 4 out of 5, enter “Read one page” and select **Complete Reflection / Selesai Muhasabah**.
- [ ] Verify `POST /api/intentions/reflect` succeeds. Open **History / Riwayat** (`/journal`) and reload. Today’s entry should show the original intention, the note and **Met Target / Tercapai Baik** together, with no duplicate entry.

## 3. Journal streak at 375 px (NWT-11)

- [ ] Set the viewport width to **375 CSS pixels**. Check `/journal` in English and Bahasa Indonesia, switching languages in `/settings`. Reload the journal after each switch.
- [ ] Compare **Intention Streak / Streak Niat** with `data.stats.current_streak` from `GET /api/intentions/history?limit=20&offset=0`. Today’s saved intention should give at least one day. **Best / Terbaik** should show `longest_streak` even when it equals `current_streak`.
- [ ] In both languages, verify the count, encouragement and milestone labels fit without clipping, overlap, horizontal scrolling or untranslated keys. If checking a fresh profile before step 1, zero should show **Start your journey today! / Mulai perjalanan Anda hari ini!**

## Record results in the PR

Copy this block into the PR. Replace each dash with **PASS** or **FAIL** after testing. If a check cannot run, mark it **BLOCKED** and explain why. **Request review only when all three pass.** For failures, include the failing step, expected and actual behavior, and HTTP status if relevant. Omit tokens and personal data. Retest on the updated preview after a fix.

```markdown
Preview URL and commit SHA —
Browser and device —

| Flow | Result | Notes |
| --- | --- | --- |
| Morning intention | — | |
| Evening reflection | — | |
| Journal streak at 375 px | — | EN — / ID — |
```
