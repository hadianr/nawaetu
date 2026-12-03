<p align="center">
  <img src="public/brand/mark.svg" width="96" alt="Nawaetu logo">
</p>

<h1 align="center">Nawaetu</h1>

<p align="center"><b>The Muslim app that starts with intention.</b><br>
Quran, prayer, hadith and Sirah you can check, and a daily habit built around <i>niat</i>.</p>

<p align="center">
  <a href="https://nawaetu.com"><b>Open nawaetu.com</b></a> ·
  <a href="https://chromewebstore.google.com/detail/elddliccajcidlimekafehldjjkdjima">Chrome extension</a> ·
  <a href="README.id.md">Baca dalam Bahasa Indonesia</a>
</p>

<p align="center">
  <a href="https://github.com/hadianr/nawaetu/releases"><img src="https://img.shields.io/badge/Version-v1.16.0-158057" alt="Version"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-AGPL_v3-blue.svg" alt="License: AGPL v3"></a>
  <a href="https://nawaetu.com"><img src="https://img.shields.io/badge/Live-nawaetu.com-158057" alt="Live at nawaetu.com"></a>
  <img src="https://img.shields.io/badge/Price-Free%2C_no_ads-D6AC56" alt="Free, no ads">
</p>

<p align="center">
  <img src="public/og-image.png" width="760" alt="Nawaetu: Aplikasi Muslim untuk Ibadah Harian. Mulai Langkah Baikmu Hari Ini, #NiatAjaDulu">
</p>

---

## Table of Contents
- [At a Glance](#at-a-glance)
- [Core Pillars & Features](#-core-pillars--features)
- [Content Sources](#-content-sources)
- [FAQ](#faq)
- [Tech Stack](#️-tech-stack)
- [Getting Started](#-getting-started)
- [Contributing](#-contributing)
- [Business Model](#business-model)
- [Support the Mission](#-support-the-mission)
- [License](#-license)
- [Roadmap](ROADMAP.md)

---

## At a Glance

| Area | Figure |
| :--- | :--- |
| **Quran** | All 114 surahs, verse-by-verse audio, tajweed colours, Indonesian and English translations |
| **Hadith and dua** | 122 selected sahih and hasan hadith (including hadith on menstruation and istihadah) and 50 duas, each with attribution and grade |
| **Sirah** | 3 formats: a 10-part concise book (with the author's permission), a 50-chapter complete Sirah, and a 13-chapter timeline |
| **Accessibility** | Button text, accent text and status colours meet WCAG AA in all 5 themes (automated test), with visible keyboard focus |
| **Languages** | English and Indonesian |
| **Platforms** | Web app (installable PWA), a [Chrome extension](https://chromewebstore.google.com/detail/elddliccajcidlimekafehldjjkdjima) on the Chrome Web Store, and an Android app wrapper in this repository. iOS App Store: coming soon |
| **Price** | Free, with no advertising |

---

## The Problem

1. **Worship tools are scattered.** Prayer times, Quran, dhikr and fasting usually live in separate apps or separate corners of one app, with nothing connecting them to a daily habit.
2. **Religious content often has no source.** Hadith and quotes circulate without attribution or grade, so readers cannot check what they share.
3. **AI answers without references.** General chatbots answer religious questions confidently, without pointing to the Quran or hadith they rely on.
4. **Motivation fades.** Counters track numbers, but not *why* someone worships.

## The Solution

Nawaetu builds the day around three ideas.

| Pillar | What it means in the app |
| :--- | :--- |
| **Intention (niat)** | Set an intention every morning and reflect every evening. Missions, forgiving streaks and seven journey stages (Memulai to Menebar Manfaat) reward consistency, not just counts. Stages name what you practise, never a spiritual title, and Hasanah is a record of effort, not a count of reward. |
| **Knowledge you can check** | Quran, hadith, duas and Sirah show their source, attribution and grade, and keep other publishers' text exactly as published. Tanya Nawaetu, the AI assistant, is designed to cite references and to say when a source cannot be confirmed. |
| **Everyday worship** | GPS prayer times with reminders, Qibla compass, Hijri calendar with recommended fasting days, tasbih with sequences and a focus mode, seasonal Ramadan tools, and an udzur mode for women during haid and nifas. |

---

## Product

Real screenshots of the app at [nawaetu.com](https://nawaetu.com) (small phone, 300 px wide, 27 November 2026, with a demo profile). Five themes are available; Daylight is the default and Emerald is the dark theme.

| Home: intention and prayer times | Quran with audio | Sirah in three formats |
| :---: | :---: | :---: |
| <img src="public/images/readme/home.png" width="240" alt="Home with the intention journal and today's prayer times"> | <img src="public/images/readme/quran.png" width="240" alt="Quran reader showing Al-Fatihah with transliteration and translation"> | <img src="public/images/readme/sirah.png" width="240" alt="Sirah hub with concise, complete and timeline formats"> |
| **Hadith with attribution and grade** | **Hijri calendar and fasting days** | **Tasbih (Emerald dark theme)** |
| <img src="public/images/readme/hadith.png" width="240" alt="Hadith library with collection numbers and grades"> | <img src="public/images/readme/hijri-calendar.png" width="240" alt="Hijri calendar marking recommended fasting days"> | <img src="public/images/readme/tasbih-emerald.png" width="240" alt="Digital tasbih counter in the dark Emerald theme"> |
| **Stats: a personal note and the journey stage** | **How levels work: seven stages** | **Udzur mode during haid** |
| <img src="public/images/readme/stats.png" width="240" alt="Stats page with a personal note naming the prayer missed most, and the Keeping the time stage at level 7"> | <img src="public/images/readme/stage-guide.png" width="240" alt="Guide listing the seven journey stages with the current stage marked and its hadith reminder"> | <img src="public/images/readme/udzur.png" width="240" alt="Prayer check-in in udzur mode with all five prayers marked excused on day 3"> |

---

## What Makes Nawaetu Different?

Many Islamic apps centre on utilities such as prayer schedules and tasbih counters. Nawaetu keeps those tools and builds around the intention behind each act of worship.

| Aspect | Utility-first apps (e.g. Muslim Pro) | Nawaetu |
| :--- | :--- | :--- |
| **Core focus** | Prayer times, counters, reminders | **Intention first**: the reason behind your worship |
| **Reflection** | Counters and passive reminders | **Muhasabah journal**: morning intention, evening reflection |
| **Religious content** | Varies by app | **Source shown with the text**: attribution, grade and a link, kept exactly as published |
| **Islamic Q&A** | Articles and text search | **Tanya Nawaetu**: AI assistant designed to cite Quran and hadith references and to say when a source cannot be confirmed |
| **Motivation** | Counters and streaks | **Journey stages**: seven stages named after the practice, with no spiritual titles, forgiving streaks, and an udzur mode so haid and nifas never count as missed |
| **Ads** | Varies by app and plan | No advertising |
| **Source code** | Typically closed | Open source (AGPLv3) |

---

## 🌟 Core Pillars & Features

### 1. 🎯 Intention-First Cultivation
*   **Intention Journal**: Set your "Niat" every morning and reflect in the evening (Soul-Muhasabah). The evening reflection includes verses on keeping trusts, justice, checking news before sharing it, and speaking gently (Quran 4:58, 5:8, 49:6, 20:44).
*   **Tanya Nawaetu**: An Islamic assistant designed to ground answers in the Quran, Sunnah, and Hadith with references, and to acknowledge its limits when a source cannot be confirmed.
    *   **Civic questions without taking sides**: political questions are answered with Islamic principles (trust, justice, consultation, checking news) and the main scholarly views. It never endorses or rejects a party, candidate, figure, law, or protest.
    *   **Speaks Gen Z**: understands everyday terms such as *privilege*, *ordal*, *bagi-bagi kue*, *cawe-cawe*, *buzzer*, *pencitraan*, *politik identitas*, *serangan fajar*, *apatis*, *oposisi*, and *rezim*.
*   **Missions and journey stages**: Earn Hasanah through daily missions, including an optional mission to pray for leaders and the country. Levels group into seven stages named after what you practise (Memulai, Membiasakan, Menjaga Waktu, Menambah, Memperdalam, Meneguhkan, Menebar Manfaat), each with an optional focus and a checked reminder from the Quran or hadith. Hasanah is a record of effort in the app, not a count of reward, and no stage is a spiritual title.

### 2. 📖 Spiritual Content Engine
*   **Digital Quran**: Mushaf & List mode with verse-by-verse audio, Tajweed colors, and authentic Kemenag standards.
*   **Hadith & Dua Hub**: Curated daily content with English and Indonesian translations, grouped by everyday topics.
    *   **Civic Life & Leadership (Amanah & Kepemimpinan)**: authentic hadith on responsibility, justice, speaking up, bribery, and corruption, searchable with the words young people use (for example *cawe-cawe*, *serangan fajar*, *buzzer*).
*   **Sirah Nabawiyah**: three ways to learn the life of Prophet Muhammad SAW, with a reading language you can set apart from the app language.
    *   **Concise Sirah**: Shaykh Haytham Sarhan's short book on the life and character of Prophet Muhammad SAW, in English and Indonesian. It is published unchanged with the author's permission and read part by part, with progress saved on the device.
    *   **Complete Sirah**: 50 chapters from *Ar-Rahiq al-Makhtum* (Indonesian translation), with its source and page references credited.
    *   **Timeline of Events**: 13 chronological chapters, from before prophethood to his passing. Each chapter links authentic hadith with short connecting lines, shows each hadith's attribution and grade, and is dated only where the Sirah text states the date.
*   **Spiritual Feed**: Daily Spirit, Quote of the Day, and Hadith-of-the-day widgets.

### 3. 🕌 Ritual Precision
*   **High-Precision Adhan**: GPS-based prayer times with < 60s notification accuracy.
*   **Qibla Compass**: Sensor-based high-accuracy direction finder.
*   **Hijri Calibration**: Flexible date adjustments to align with local moon sightings.

### 4. 📈 Consistency (Istiqamah) Tools
*   **Tasbih 2.0**: Advanced counter with Sequential (Berantai), Custom readings, and OLED Zen Mode.
*   **Prayer Check-in**: High-precision ritual tracker with mosque/solo options.
*   **Ibadah Stats**: Opens with a personal message and one next step, then the journey stage, 14-day prayer consistency, Hasanah trends and Quran time. A "Worship Together" card shows prayers kept, intentions set and people worshipping this week, with no leaderboard.
*   **Udzur Mode (haid & nifas)**: For women, start and end a period in two taps. Prayers in that window are marked excused instead of missed, the streak pauses instead of breaking, missions switch to dhikr, Quran listening and learning, prayer alerts pause, Ramadan days are noted for qadha, and the hadith library gains a Muslimah & Menstruation topic. Only dates are synced; period details stay on the device and can be deleted.

### 5. 🗓️ Fasting & Seasonal Companion
*   **Sunnah & Voluntary Fasting**: Track Monday/Thursday (Senin-Kamis), Ayyamul Bidh, and custom fasting with fiqh-based statuses and Hasanah rewards.
*   **Seasonal & Hijri Events**: Precision tracking for Islamic calendar milestones, moon sightings, and seasonal spiritual guides. The Hijri calendar also shows "This Month in the Sirah", such as Badr in Ramadan and Uhud, the Trench, and Hunayn in Shawwal.
*   **Ramadhan Mode**: Specialized Fiqh guides, Sahur/Iftar Sunnah recommendations, and countdown timers dynamically activated during the Holy Month.

---

## 📚 Content Sources

Religious content should be checkable. Nawaetu shows where each text comes from, and keeps text from other publishers exactly as they published it.

| Content | Source | Notes |
| :--- | :--- | :--- |
| Civic Life hadith, menstruation and istihadah hadith, Timeline of Events chapters | [HadeethEnc.com](https://hadeethenc.com) | Arabic, Indonesian, and English text, attribution, and grade shown unchanged, with a link to each hadith |
| Evening reflection verses | [QuranEnc.com](https://quranenc.com) | Ministry of Religious Affairs (Kemenag) Indonesian translation and Saheeh International, unchanged |
| Concise Sirah | *A Concise Biography of the Prophet and His Special Traits* by Shaykh Haytham Sarhan ([sarhaan.com](https://sarhaan.com/ab/a-concise-biography-of-the-prophet-peace-be-upon-him-and-his-special-traits/), [IslamHouse](https://islamhouse.com/id/books/2831882)) | English translation by Ibraheem Abu Tameem Al-Mubtasim; Indonesian translation by Abdul Aziz Firdaus and Mufassir Arif. Shown unchanged, with the author's written permission |
| Complete Sirah | Sirah Nabawiyah datasets ([Part 1](https://doi.org/10.17632/mwmzf8c2r5.1), [Part 2](https://doi.org/10.17632/zvn9cjn8nh.1), CC BY 4.0) | Based on *Ar-Rahiq al-Makhtum* by Shaykh Safiur Rahman al-Mubarakpuri (Indonesian translation) |
| Quran text and audio | [Quran.com](https://quran.com), Kemenag | Murattal by Mishary Rashid Al-Afasy |

Titles, reflections, chapter introductions, and connecting lines are written by Nawaetu, are labelled as such, and only summarise what their sources say. Hadith numbers in the library are being checked against [Sunnah.com](https://sunnah.com) and other references. Where a hadith is in two collections, both numbers are shown with the book name, for example "Bukhari No. 321 & Muslim No. 335".

Nawaetu's licence (AGPLv3) covers its own code and writing. Content from the publishers above remains under their own terms.

---

## FAQ

**What is Nawaetu?**
A free Islamic habit tracker that starts from intention (*niat*), with a Quran, prayer tools, hadith and dua with sources, Sirah, fasting and Ramadan tools, dhikr, and an AI assistant.

**Is Nawaetu free?**
Yes. Worship tools and religious content are free and will stay free, and the source code is open under AGPLv3. Planned paid options, such as extended AI use or organisation plans, never lock worship content.

**Isn't charging money "selling religion"?**
Nawaetu charges only for services and work, never for access to the Quran, hadith or worship. Most scholars permit payment for work connected to religion, such as printing a mushaf or teaching the Quran. See [Business Model](#business-model).

**Does it work offline?**
Some features are available without an internet connection.

**How does Tanya Nawaetu answer religious questions?**
It is designed to include references in religious answers and to acknowledge its limits when a source cannot be confirmed. It does not replace a qualified scholar.

**Which languages are supported?**
English and Indonesian.

**Where does the religious content come from?**
From published sources: hadith from HadeethEnc, Quran translations via QuranEnc, the Concise Sirah from Shaykh Haytham Sarhan's book (with his permission), and the Complete Sirah from a credited dataset based on *Ar-Rahiq al-Makhtum*. Each item shows its source. See [Content Sources](#-content-sources).

**Is Hasanah the same as pahala (reward from Allah)?**
No. Hasanah is a record of your effort in the app, used for levels and stages. Only Allah knows a person's reward and rank, so stages describe what you practise and never give a spiritual title.

**How does Nawaetu handle haid and nifas?**
Women can turn on udzur mode. Prayers during that time are marked excused, the streak is kept, missions change to acts that are still possible, such as dhikr and listening to the Quran, and stats leave those days out. Only the dates are synced to an account.

**Does Nawaetu take political sides?**
No. The civic content and Tanya Nawaetu teach principles from the Quran and Sunnah and never name or support a party, candidate, or official.

---

## 🛠️ Tech Stack

Versions are pinned in [`package.json`](package.json).

### Core Framework
*   **Next.js** (App Router)
*   **TypeScript** - Strict type-safe architecture
*   **React** - Server Components and concurrent features

### Backend & Database
*   **Drizzle ORM** - Type-safe SQL database queries
*   **PostgreSQL (Supabase)** - Serverless database via the transaction pooler
*   **NextAuth v5** - Authentication layer
*   **Upstash Redis & Rate Limiting** - Distributed API protection
*   **Firebase Admin SDK** - Push notification infrastructure
*   **cron-job.org** - Scheduled prayer-alert and streak notifications

### AI & External APIs
*   **Google Gemini** (`@google/generative-ai`)
*   **Groq (Llama)** - High-speed LLM inference
*   **OpenRouter** - Fallback model routing
*   **Aladhan API** (GPS Prayer Times)
*   **Quran.com API** (Uthmani Mushaf & Audio Recitations)

### UI, Styling & Experience
*   **Design system**: Lora (display) and Plus Jakarta Sans (UI) via `next/font`, Amiri for Arabic, 5 themes on shared tokens with a WCAG AA contrast test, and every icon generated from one vector mark (`npm run icons`, `npm run og-image`)
*   **Tailwind CSS v4** & **Shadcn UI** (Radix UI primitives)
*   **Framer Motion** & **dotLottie** - Animations & micro-interactions
*   **Recharts** - Analytics & Hasanah trends
*   **Lucide React**, **Hugeicons** (free icons, paths copied) & **Sonner** - Iconography & toast notifications
*   **Next PWA (`@ducanh2912/next-pwa`)** - Installable Progressive Web App

### Monitoring & Quality
*   **Sentry** - Error tracking & performance monitoring
*   **Vercel Speed Insights** - Real User Performance Monitoring
*   **Vitest** - Unit and integration testing

---

## 🚀 Getting Started

### Prerequisites
- Node.js 24.x
- npm (the repository uses `package-lock.json`)

### Installation

```bash
# Clone repository
git clone https://github.com/hadianr/nawaetu.git
cd nawaetu

# Install dependencies
npm ci

# Setup environment variables
cp .env.example .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## 📦 Release Workflow

Maintainers can publish releases using the automated release script:
```bash
./scripts/release.sh v1.x.x
```
This updates `package.json`, `package-lock.json`, `src/config/app-config.ts`, badges, and `CHANGELOG.md`. For full details, see the [Release Workflow Guide](docs/RELEASE_WORKFLOW.md).

---

## 🤝 Contributing

We welcome contributions from the global community! Whether it's bug fixes, new features, or translations.

Please review our [Code of Conduct](CODE_OF_CONDUCT.md) before contributing to ensure a welcoming and inclusive environment.
To report bugs or suggest new features, please submit an issue using our [Issue Templates](https://github.com/hadianr/nawaetu/issues/new/choose). For complete guidelines, read [CONTRIBUTING.md](CONTRIBUTING.md).

1. **Fork** the repository
2. **Create feature branch** (`git checkout -b feature/AmazingFeature`)
3. **Commit changes** (`git commit -m 'feat: add amazing feature'`)
4. **Push to branch** (`git push origin feature/AmazingFeature`)
5. **Open Pull Request**

**Content conventions:** in text Nawaetu writes itself, name the Prophet in full as "Prophet Muhammad SAW" (English) or "Nabi Muhammad SAW" (Indonesian), never the ligature ﷺ or "the Prophet SAW" alone. Text copied from licensed sources such as HadeethEnc and QuranEnc must stay exactly as published. A test (`src/data/honorific.test.ts`) and [AGENTS.md](AGENTS.md) enforce this.

> 💡 **AI coding assistants**: repository conventions for agents are in [AGENTS.md](AGENTS.md).


<a name="business-model"></a>
## Business Model and Sustainability

**Principle: worship stays free; Nawaetu charges only for services and work; support stays voluntary.** The Quran, hadith, prayer tools, dhikr, Sirah, intentions and streaks are free for everyone, permanently. Money pays for things that cost money to provide or take work to deliver, never for access to the religion itself.

Planned paid options are co-branded organisation plans (companies, schools, pesantren) and an optional Plus subscription for services with a running cost, such as extended AI use. Running costs are also supported by sponsors and voluntary donations ([Support the Mission](#-support-the-mission)).

### What Nawaetu will not do

- Lock the Quran, hadith, prayer times, dhikr, Sirah, intentions or streaks behind a payment.
- Sell spiritual reward: no paid boosts, ranks or streak repairs.
- Show advertising, or sell or share user data for targeting.
- Sell white-label versions that rebrand Nawaetu's curated content under another name. Organisation plans are co-branded, and source credits always stay.
- Take sponsors whose core business is riba or gambling.
- Collect zakat itself; zakat goes only through a licensed amil.

## ☕ Support the Mission

Nawaetu is an open-source project built for the Ummah. Your support helps cover server costs (database, hosting) and fuels further development.

### ☁️ Infrastructure Sponsor
We are incredibly grateful to be supported by **[Biznet Gio Cloud](https://www.biznetgio.com/)**, who generously provides the high-performance cloud server infrastructure powering Nawaetu.com.

[![Biznet Gio Cloud](https://img.shields.io/badge/Supported_by-Biznet_Gio_Cloud-00529B?style=for-the-badge&logo=icloud&logoColor=white)](https://www.biznetgio.com/)

### 🍎 Apple Developer Program Sponsor
Special thanks to **[Ngulik Data](https://ngulikdata.com/)**, who sponsored the US$99 Apple Developer Program fee that makes the Nawaetu App Store release possible.

[![Ngulik Data](https://img.shields.io/badge/Supported_by-Ngulik_Data-1f2937?style=for-the-badge&logo=apple&logoColor=white)](https://ngulikdata.com/)

*Is your company interested in supporting Islamic open-source tech? Become a sponsor to have your logo featured here and help us scale Nawaetu for the global Ummah! Reach out to [hadian.rahmat@gmail.com](mailto:hadian.rahmat@gmail.com).*

### 💖 Donation Platforms
| Platform | Link |
| :--- | :--- |
| **GitHub Sponsors** | [![GitHub Sponsors](https://img.shields.io/badge/Sponsor-GitHub-ea4aaa?style=flat-square&logo=github)](https://github.com/sponsors/hadianr) |
| **Trakteer** | [![Trakteer](https://img.shields.io/badge/Trakteer-Traktir-be1e2d?style=flat-square&logo=ko-fi&logoColor=white)](https://trakteer.id/hadianr) |
| **Ko-fi** | [![Ko-fi](https://img.shields.io/badge/Ko--fi-Support-F16061?style=flat-square&logo=ko-fi&logoColor=white)](https://ko-fi.com/hadianr) |
| **Buy Me a Coffee** | [![Buy Me a Coffee](https://img.shields.io/badge/Buy_Me_a_Coffee-FFDD00?style=flat-square&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/hadianr) |

### 🏢 For Organisations
Want a Nawaetu programme for your company, school, pesantren or mosque, such as a group Ramadan challenge or a shared khatam? Organisation plans are co-branded ("Nawaetu × your organisation") and are in development. We are looking for pilot partners: reach out to [hadian.rahmat@gmail.com](mailto:hadian.rahmat@gmail.com). See [Business Model](#business-model).

May Allah reward your generosity with goodness. Jazakumullah Khairan Katsiran! 🤲

---


<a name="license"></a>
## 📄 License

**Nawaetu** is licensed under **AGPLv3 (GNU Affero General Public License v3)**.
- ✅ Free to use, modify, and distribute.
- ⚠️ If you modify and distribute it (or run it as a service), **you must open-source your code** under AGPLv3.
- 🏷️ The licence covers the code, not the Nawaetu name and logo. Forks should use their own name. See [TRADEMARK.md](TRADEMARK.md).
- 📚 Content from other publishers stays under their own terms, which require their credits to stay in place. See [Content Sources](#-content-sources).

See the [LICENSE](LICENSE) file for the full AGPLv3 text.

---

## 👤 Author

**Hadian Rahmat**
- Email: [hadian.rahmat@gmail.com](mailto:hadian.rahmat@gmail.com)
- GitHub: [@hadianr](https://github.com/hadianr)

---

**"Start with intention, end with blessings."**

Let's make worship easier, one intention at a time. 🚀🌙
