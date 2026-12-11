# 📦 Release Workflow & Versioning Guide

This document outlines the standard release procedure for Nawaetu maintainers.

## 🚀 How to Execute a Release

Releases are fully automated using the [`./scripts/release.sh`](../scripts/release.sh) script.

### Step 1: Checkout & Update Main Branch
Ensure you are on the `main` branch and synced with remote:
```bash
git checkout main
git pull origin main
```

### Step 2: Run the Release Script
Execute the release script with your target version:
```bash
./scripts/release.sh v1.X.Y
```

> **Note**: Always use `./scripts/release.sh v1.X.Y` directly. Do not use generic npm tools alone, because `release.sh` handles cross-file version synchronization across `package.json`, `package-lock.json`, `src/config/app-config.ts`, `README.md` and `README.id.md` badges, and `CHANGELOG.md`.

---

## 🤖 What the Release Script Does Automatically

1. **Version Validation**: Verifies semantic versioning format (`vX.Y.Z`) and confirms the tag does not already exist.
2. **File Version Synchronization**:
   - Updates version in `package.json` & `package-lock.json`
   - Updates `version` and `lastUpdated` date in `src/config/app-config.ts`
   - Updates release version badge in `README.md` and `README.id.md`
3. **Changelog Generation**: Auto-generates structured `CHANGELOG.md` entries from git commit messages since the last release tag.
4. **Release PR**: Creates `release/vX.Y.Z`, commits the release changes, pushes the branch, and opens a PR into protected `main`.
5. **Automatic Tagging**: After the PR is merged, GitHub Actions creates the annotated tag on the merged `main` commit.
6. **CI/CD Trigger**: The tag creates the GitHub Release; Vercel deploys production from the merged `main` commit.

---

## 🤖 Android App (Google Play)

The Android app in [`android/`](../android/) is a Trusted Web Activity that opens nawaetu.com, so most changes ship through the web release above. Build a new bundle only when the Android wrapper itself changes: icons, colours, shortcuts or SDK levels.

`DelegationService.java` is customised: a prayer alert tagged `prayer-<prayer>@<muadzin>` goes to that muadzin's "Adzan" channel, which plays the full adhan in `res/raw/adzan_<muadzin>.m4a`, the same file as the web preview `public/audio/adzan-<muadzin>.m4a` (credits in [`android/AUDIO_CREDITS.md`](../android/AUDIO_CREDITS.md)). `bubblewrap update` regenerates that file from its template, so re-apply the change after running it. Android keeps a channel's sound once it exists, so a changed recording needs a new channel id (`_v2`).

1. Raise `versionCode` (it must be higher than every bundle already uploaded) and `versionName` in `android/app/build.gradle`, and `appVersionCode` and `appVersion` in `android/twa-manifest.json`.
2. Build a bundle signed with the upload key. The keystore and its password are kept outside the repository; set their paths in the environment:
   ```bash
   cd android
   NAWAETU_KEYSTORE=/path/to/nawaetu-upload.jks \
   NAWAETU_KEYSTORE_PASSWORD="$(cat /path/to/keystore-password.txt)" \
   ./gradlew bundleRelease
   ```
   `NAWAETU_KEY_ALIAS` defaults to `nawaetu`, and `NAWAETU_KEY_PASSWORD` defaults to the keystore password. Without `NAWAETU_KEYSTORE` the bundle is built unsigned, and Play Console rejects it.
3. Check the signature: `keytool -printcert -jarfile app/build/outputs/bundle/release/app-release.aab` must show the upload key SHA-256 `71:09:90:…:F4:D9`.
4. Upload `app/build/outputs/bundle/release/app-release.aab` to a testing track in Play Console.

Google re-signs installs with the Play App Signing key. Both fingerprints are listed in `public/.well-known/assetlinks.json`; without them the app shows a browser address bar instead of running full screen.

---

## 📝 Recommended Commit Message Conventions

For the best auto-generated changelog entries, format commit messages as:
```text
<type>(<scope>): <title>
```

**Supported Types:**
- `feat`: New features (categorized under **Added**)
- `fix`: Bug fixes (categorized under **Fixed**)
- `perf`: Performance optimizations (categorized under **Performance**)
- `refactor` / `chore` / `style`: Code structure & maintenance (categorized under **Improved**)
