# Changelog

All notable changes to Nawaetu will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).


## [1.17.0] - 2026-12-11

### Added
- **Licensed adhan recordings, same in web preview and Android alerts**
- **Add detail content for the 19 missions without it**
- **Personalize Daily Reflection by gender and Friday**
- **Show disputed grades as disputed**
- **Link every mission hadith to the library**
- **Add hadith and dua shortcuts to quick access**
- **Link every hadith to a source readers can check**
- **Add hadiths on bullying, privacy, quarter life crisis and disasters**
- **Add five civic hadiths on public money and accountable leadership**
- **Show the book source under every sirah section**
- **Give every dua and hadith its own page**
- **Link the Chrome extension and GitHub repo as Nawaetu profiles**
- **Submit changed URLs to IndexNow**
- **Serve qibla, dhikr and mentor pages to crawlers with FAQs**
- **Give the profile dialog an identity and one account card**
- **Summarise the journey in one row and leave detail to stats**
- **Name levels by journey stage on stats and profile**
- **Turn global impact into worship together**
- **Add last-ten-nights guidance during haid or nifas**
- **Add udzur mode to prayer check-in, missions and stats**
- **Add hadiths on haid, nifas and istihadah**
- **Add missions for days of haid and nifas**
- **Add flower, shower head, calendar heart and headphones**
- **Pause prayer alerts and streak reminders during udzur**
- **Sync excused dates and rebuild the server streak**
- **Add user_excused_days table**
- **Let excused days bridge the streak**
- **Add haid and nifas period logic**
- **Animate the check mark on check-in**
- **Use Muslim and hijab icons for gender choices**
- **Add an Islamic icon set and remap mission icons**
- **Ramadan-aware markers, month card and day notes**
- **Fasting cautions for late Sya'ban and Friday alone**
- **Theme colour slots and a hilal animation**
- **Track sign-up, login and infaq conversions**
- **Add an English About page at /en/about**
- **Tag push notification links with UTM**
- **Replace the social card with a 1200x630 brand card**
- **Generate all icons from one flat vector mark**
- **Load a two-font system with next/font**
- **Default new users to a warm Daylight theme**

### Performance
- **Load the animation player after first paint**

### Improved
- **Bump protobufjs from 7.6.5 to 7.6.6 (#357)**
- **Bump framer-motion from 14.14.0 to 15.0.1**
- **Bump eslint-config-next**
- **Bump the production-dependencies group with 17 updates**
- **Bump minimatch from 11.0.8 to 11.0.10**
- **Replace the CLA bot with a pull request checkbox**
- **Add hadith:verify to check the library against sunnah.com**
- **Bump the production-dependencies group with 6 updates**
- **Bump websocket-driver from 0.7.5 to 0.8.3**
- **Bump fast-xml-parser from 5.12.0 to 5.12.1**
- **Bump terser from 5.49.2 to 5.51.4**
- **Bump the development-dependencies group with 7 updates**
- **Keep the CLA check out of the maintainer's way**
- **Add contributor license agreement**
- **Bump cross-spawn from 7.0.6 to 7.1.2**
- **Bump glob from 14.0.5 to 14.0.7**
- **Sign release bundles from environment variables**
- **Prepare release 1.16.0 with versionCode 3 and assetlinks**
- **Drop the old title feature leftovers**
- **Bump the production-dependencies group with 5 updates**
- **Bump @testing-library/jest-dom from 7.0.1 to 8.0.0**
- **Bump the development-dependencies group with 2 updates**
- **Drop hasanah previews from prayer check-in tiles**
- **Drop the reward chip from mission list rows**
- **Release 1.10.0 and correct the README**
- **Remove dead and duplicated rules from globals.css**
- **Route every Lucide import through one reviewed list**
- **Bump the production-dependencies group across 1 directory with 11 updates**
- **Bump jsdom from 30.1.3 to 31.0.1**
- **Bump the development-dependencies group across 1 directory with 2 updates**
- **Remove the unused journey_done_dates key**
- **Update the README version badge whatever its colour**
- **Move switch, select and mission styling into components**
- **One card radius and one label letter-spacing**
- **One elevation scale, no decorative glows or pulses**
- **Remove decorative glow blobs and gradient headings**
- **Stop repainting text in daylight and use the real app icon**
- **Drop daylight overrides for classes no longer used**
- **Match TWA colours to the light default theme**

### Fixed
- **Compact mission dialog on mobile**
- **Keep the 100-day habit checked after a sync**
- **Name the next prayer Jumat on Friday for men**
- **Link mission dalil to the hadith library**
- **Pair each book with its own number when linking a dalil**
- **Add verified numbers to remaining hadith citations**
- **Correct Ramadhan evidence and remove munkar hadith**
- **Match dua citations to their sources**
- **Correct library citations, grades and weak entries**
- **Cite verified hadith and drop fabricated virtues**
- **Give long dhikr room and a full-text view on small phones**
- **Stack the journey action under its text on narrow cards**
- **Keep the journey action beside its text on small phones**
- **Show surahs as one-row list items on phones**
- **Compact surah and journey cards on small screens**
- **Stop cutting off journey and surah text at large font sizes**
- **Show chat date and time in the app language**
- **Raise minSdk to 24 and trust the Play app signing key**
- **Put the period-ended action in the banner's title row**
- **Translate the Qibla note, load-more and Zen Mode labels**
- **Fit small phones (320 px) without cutting content off**
- **Call donors Pendukung Nawaetu instead of Muhsinin**
- **Count udzur days fairly and say what the numbers mean**
- **Correct hadith number for Tirmidzi collection and update tests**
- **Name both books for hadiths in two collections**
- **Cite the haid hadith as Bukhari 304**
- **Let tab callers set the selected colour in dark mode**
- **Use one theme colour scheme for ruling badges**
- **Size the counter to tablet screens**
- **Load the whole month when navigating past the loaded window**
- **Keep bottom nav labels on one line**
- **One completion signal instead of check then sparkles**
- **Show long dhikr in full and let it scroll**
- **Fix dialog issues found by clicking through every dialog**
- **Localize the dhikr stats dialog and fix its contrast**
- **Name the journey ring and streak milestone progress bars**
- **Raise text contrast flagged by the axe re-sweep**
- **Show mission lock reasons in the user's language**
- **Remove leftover em dashes, tracked uppercase and decorative Sparkles**
- **Replace class-matching CSS patches with card shadow classes**
- **Translate leftover single-language messages**
- **Translate the donation and payment-success dialogs**
- **Stop replacing page titles with the home title**
- **Translate the credits label, intro and name fallback**
- **Recover settings encoded by the old storage adapter**
- **Label the edit controls and keep focus on logout confirm**
- **Name icon buttons and make chat history a dialog**
- **Accept only id or en as the stored locale**
- **Drop the unused storage permission and dead options call**
- **Make surah rows and category cards real buttons**
- **Expose which range toggle is selected**
- **Show a wait cursor only while the form is sending**
- **Make the story share sheet a real dialog**
- **Let one Escape close Jump to Verse and Display Settings**
- **Ask for location instead of retrying without one**
- **Match the manifest theme color to the app canvas**
- **Name glyph buttons and follow the language toggle**
- **Use the app palette, a 12px floor and no looping motion**
- **Translate the daily prayer tracker and name its toggles**
- **Translate the Sirah context banner and correct its text**
- **Give native selects the strong control border**
- **Set the document language before first paint**
- **Name the action on generic "Start now" buttons**
- **Drop decorative emoji from toasts, greetings and push titles**
- **Stop restyling components by theme name in globals.css**
- **Use normal case for labels, keep caps for metadata chips**
- **Reserve the Sparkles icon for virtue and reward**
- **Remove decorative backdrop blur**
- **Name icon controls and make focus and keyboard use work**
- **Make settings labels and the closing line readable**
- **Give every route a main landmark and one h1**
- **Keep header and rank row readable at 320px**
- **Replace em dashes in interface text**
- **Replace off-palette and invalid color values with tokens**
- **Meet AA in every theme and repair the dark variant**
- **Raise small text to 12px and use opaque strong text colors**
- **Build when the last deployed commit is outside Vercel's clone**
- **Give the manifest a stable id and a tagged start URL**
- **Link a dalil only to the hadith or dua it cites**
- **Label the Quran recitation dalil as Muslim 804**
- **State AGPLv3 as the only licence**
- **Shorter link-preview description for the home page**
- **Skip Vercel builds only when nothing but docs changed since the last deploy**
- **Keep the counter inside its space on short screens**
- **Visible keyboard focus in light themes**
- **No Emerald frame for unonboarded users with a legacy theme**
- **Escape values serialised into the pre-paint script**
- **Use primary-strong for primary-light text**
- **Repair invalid colour syntax and accent text on tints**
- **Add accentStrong so accent text passes AA in light themes**
- **Readable text on primary fills and in light status colours**


## [1.16.0] - 2026-10-16

### Added
- **Serve the concise sirah and timeline in English at /en**
- **Name, describe and credit the sirah pages for search and AI**
- **Add "Memahami Lebih Dalam" notes to every concise sirah part**
- **Give both editions of the concise sirah the same pages**
- **Keep the complete sirah a place for reading history**
- **Add "Memahami Lebih Dalam" notes to the concise sirah's s03**
- **Read the concise sirah in short pages**
- **End the timeline at the Prophet's passing and rename it**
- **Remove the daily sirah quiz and highlight**
- **Open the sirah as three learning paths**
- **Add Shaykh Haytham Sarhan's concise sirah in two languages**
- **Let readers choose the language of sirah text**
- **Clamp long hadiths in history chapters**
- **Make nawaetu.com the brand line on story cards**
- **Drop the HadeethEnc credit from hadith story cards**
- **Tell Islamic history as chapters built from sourced hadiths**
- **Add an Islamic history page**
- **Show events from the sirah for the current month**
- **Add four sirah hadiths on leadership from HadeethEnc**
- **Add a daily mission to pray for leaders and the country**
- **Add civic Quran verses to the daily reflection**
- **Understand Gen Z political slang**
- **Add a civic life topic sourced from HadeethEnc**
- **Answer political questions with principles, not sides**
- **Credit the book and datasets behind the sirah text**
- **One row of theme swatches, light first**
- **Compact theme picker now that every theme is free**
- **Bind a guest's account to a secret only the device holds**
- **Invite guests at 7, 14 and 30 day streaks, not at 3**
- **Invite guests to sign in when they have something to protect**
- **Clean up the data guests leave behind**
- **Guests get prayer alerts in their own language**
- **Remove the old full-state upload**
- **Store the days a freeze protected**
- **Take the Ramadan hub page out until the month**
- **Take the taraweh tracker off the Ramadan page for now**
- **Fasting days reach a second device through the pull**
- **Guest journal follows the account; an offline intention is kept**
- **Server prices prayers by gender, trackers use the queue, accounts do not mix**
- **Send only what changed, and pick up other devices' changes**
- **Server prices non-mission awards and writes mission completions in one batch**
- **Accept 30 days of activity and warn before data ages out**
- **Rate-limit sync, account-data, payment-link and intention routes**
- **Animate the first-run flow and personalise it by gender**
- **Pay women 75 Hasanah for on-time prayer**
- **Add onboarding animations with licence credits**
- **Load animations without an icon flash and fall back safely**
- **Compact Home card with fasting row, and matching dialogs**
- **Add the fasting guide, auto-ticked habits and clearer phases**
- **Redesign the dalil popup, with copy and share as story**
- **Build story cards from the app themes**
- **Show the streak on the card instead of keeping a second record**
- **Ground the 100-day journey in dalil and clarify its phases**
- **Add sparkles and a drawn check to the target-reached dialog**
- **Use the Lottie flame in the streak dialog**
- **Share one streak-days source and add the flame to streak toasts**
- **Add Lottie milestones and streak flame to the journey**
- **Redesign journey card with ring, 7-day strip and a11y**
- **Add 100 Days to Ramadan journey card**
- **Remove infaq perks, unlock themes and set 10 chats/day for all**
- **Report ai_referral event on landing**
- **Add AI referral detection helper**
- **Add English FAQ to about page**
- **Add English crawler intro to home shell**
- **Add BreadcrumbList and Article JSON-LD to surah and sirah pages**
- **Include hijri-calendar in public content routes**
- **Server-render hadith and dua pages**
- **Server-render crawler intro in home entry shell**
- **Add FAQ section with FAQPage JSON-LD to about page**
- **Render public content routes before onboarding gate**
- **Add llms.txt route**
- **Allow AI search crawlers explicitly in robots.txt**
- **Update link preview title, description and og image**

### Performance
- **Run Vercel functions in Singapore, next to the database and Redis**
- **Read only the subscriptions whose alert is due**
- **Send prayer alerts in batches and record them in one statement**
- **Ask Aladhan once per place per month, not once per place per minute**
- **Keep the free tier's 500k commands for the limits that need it**
- **Write bookmark saves in one statement**
- **Record evidence in one transaction and undo it on the server**
- **Stop probing localStorage on every access and write the Quran timer every 10s**
- **Share Aladhan calls across 0.1° location cells**
- **Query user locales lazily in prayer-alert**

### Improved
- **Bump TWA version to 1.16.0 (versionCode 2)**
- **Try rotation workarounds on the viewport debug page**
- **Add a static viewport debug page for rotation issues**
- **Drop the unused isMuhsinin prop from the profile header and card**
- **One daily limit with the server, drop the Muhsinin quota**
- **Remove isPremium now that every theme is free**
- **Remove Royal, Ocean and Lavender themes**
- **Bump the development-dependencies group across 1 directory with 7 updates**
- **Bump postgres from 3.4.9 to 4.1.0**
- **Bump the production-dependencies group across 1 directory with 6 updates**
- **Bump reviewdog/action-eslint**
- **Load the sync engine on demand; record the home bundle size**
- **Declare dotlottie-web as a direct dependency**
- **Drop the Sya'ban fasting missions the journey card owns**
- **One streak toast hook instead of two copies**
- **Keep the README.id.md version badge in sync**
- **Bump the production-dependencies group with 5 updates**
- **Bump the development-dependencies group across 1 directory with 7 updates**
- **Update fast-uri, serialize-javascript, and undici to latest versions**
- **Update AGENTS.md and modify package dependencies**
- **Bump firebase from 12.19.0 to 13.0.0**
- **Bump framer-motion from 13.4.0 to 14.3.0**
- **Bump the production-dependencies group with 17 updates**

### Fixed
- **Force a reflow after rotation on iOS**
- **Drop content-visibility from the fixed pattern overlay**
- **Update orientation settings to 'default' for better compatibility style(globals): adjust body overflow properties to prevent layout issues on iOS fix(onboarding): ensure proper width and overflow handling in onboarding overlay**
- **Count the app's answers over a rolling 24 hours like the server**
- **Hold the server to 10 answers a day and count only delivered ones**
- **Log a failed prayer calendar fetch as a warning**
- **Skip Firebase messaging on browsers without push support**
- **Keep the bottom nav the same height on first launch**
- **Redirect duplicate and removed sirah URLs**
- **Hide the prayer consistency scrollbar with the existing class**
- **Sanitize Indonesian tafsir before rendering it as HTML**
- **Escape every field in the Telegram HTML message**
- **Rate limit the AI insight per user**
- **Key the shared sirah cache on the whole question and language**
- **Translate the remaining hard-coded Indonesian messages**
- **Show Sirah screens' labels in the user's language**
- **Keep reader icons on the same line as their text**
- **Show the source once on the sirah index, not on every section**
- **Keep pages working when a browser translates them**
- **Name the Prophet in full as Nabi Muhammad SAW**
- **Write the Prophet's honorific as SAW in Nawaetu's own text**
- **Remove a reflection quote with no traceable source**
- **Remove Quran links that don't match their sections**
- **No link to the Ramadan page while it is switched off**
- **Look again when a dialog is in the way of the sign-in invitation**
- **Close the open glob, minimatch and fast-xml-parser advisories**
- **Bound awards, align the window, protect in-flight pulls and fasting edits**
- **Keep guest device tokens out of URLs**
- **Keep in-flight changes, clear accounts without queueing undos, pull past failed entries**
- **No link points at the hidden Ramadan page**
- **An entry that failed for good still counts as unsent**
- **Enforce the AI daily allowance on the server**
- **Read back JSON the storage layer already parsed; settle donations atomically**
- **Count an intention's points and streak day in the ledger**
- **Hand a device over cleanly at login and logout**
- **Never resolve a push token to a real account; cap guest accounts**
- **Merge daily activity instead of overwriting it**
- **Derive the server streak from history only**
- **Stop caching account data by URL**
- **Credit a donation once and read Mayar statuses one way**
- **Close open notification routes and restrict synced settings**
- **Import guest missions through the ledger; send prayer alerts to guests**
- **Keep fasting edits until the server confirms them**
- **Show the server's streak beyond 30 days**
- **File missions and intentions under the user's own day**
- **Keep guest progress when a new Google account signs in**
- **Accept every prayer reward a gender can earn**
- **Center align button content in location refresh button**
- **Bound function duration to 30 s, or 60 s where a route waits on other services**
- **Process entries one at a time and cap a request at 200**
- **Run multi-query routes one query at a time**
- **Read the global totals with one query instead of three**
- **Stop the intention widget from loading forever**
- **Stop reporting fetch timeouts to Sentry**
- **Return 502 when Mayar rejects payment creation**
- **Stop reporting transient 5xx subscribe timeouts to Sentry**
- **Compute daily highlight after mount to avoid hydration mismatch**
- **Use an ASCII slug for the Hijrah chapter and fix a dead quiz link**
- **Show the correct revelation place on the surah list**
- **Use real links for surah rows and render them in server HTML**
- **Return real 404 status for blocked debug routes**
- **Activate debug-route blocking by moving middleware to src/proxy.ts**
- **Drop fake lastModified from sitemap**


## [1.15.7] - 2026-10-16

### Added
- **Feat(payment): enhance webhook handling with V2 transaction hydration**
- **Feat(payment): update Mayar API endpoints to v2 and adjust transaction handling**
- **Feat(privacy): update support and payment details, and revise effective date**
- **Feat(android): add Nawaetu TWA project**
- **Feat(seo): add dhikr landing copy**
- **Feat(brand): center niat and sourced guidance**
- **Feat(seo): add feature metadata and sitemap routes**

### Performance
- **Perf(sentry): narrow production source maps**
- **Perf(vercel): skip Sentry upload in previews**

### Improved
- **Chore(nwt-9): add integration test guard and first journal tests**
- **Chore(deps): upgrade eslint to 10.12.0**
- **Chore(deps): upgrade @sentry/nextjs to 11.6.0**
- **Chore(deps): bump fast-uri from 3.1.7 to 3.1.8**
- **Chore(deps-dev): bump the development-dependencies group across 1 directory with 5 updates**
- **Chore(deps): bump the production-dependencies group across 1 directory with 17 updates**
- **Chore(deps): bump brace-expansion**
- **Chore(deps): bump reviewdog/action-eslint**
- **Chore(deps): bump @fastify/busboy from 3.2.0 to 3.2.2**
- **Chore(deps): bump sharp from 0.35.4 to 0.35.5**
- **Chore(deps): bump source-map-js from 1.2.1 to 1.2.2**
- **Chore(build): clean up Vercel warnings**

### Fixed
- **Fix: use Hasanah wording instead of XP in remaining UI copy and comments**
- **Fix(sentry): handle reported client failures**
- **Fix(infra): harden Vercel runtime setup**


## [1.15.6] - 2026-09-26

### Performance
- **Perf(pwa): defer workbox client bootstrap**
- **Perf(layout): defer background data sync**
- **Perf(onboarding): gate first entry before home**
- **Perf(home): defer non-critical client work**
- **Perf(home): unblock initial paint**
- **Perf(web): trim initial client bundle**
- **Perf(home): defer journal motion chunk**
- **Perf(home): lazy load mission dialogs**
- **Perf(telemetry): defer noncritical SDKs**
- **Perf(sentry): lazy load server logger**
- **Perf(sentry): defer client runtime**
- **Perf(home): defer offscreen widgets**

### Improved
- **Chore(deps): bump framer-motion from 12.43.0 to 13.4.0 (#163)**
- **Chore(deps): bump lucide-react from 0.563.0 to 1.47.0 (#164)**
- **Chore(deps): bump the production-dependencies group across 1 directory with 12 updates (#192)**
- **Chore(deps-dev): bump the development-dependencies group across 1 directory with 8 updates (#177)**
- **Chore(deps): bump reviewdog/action-eslint**

### Fixed
- **Fix(perf): stabilize homepage layout shifts**


## [1.15.5] - 2026-09-23

### Performance
- **Perf(home): defer below-fold widgets**

### Fixed
- **Fix(observability): capture early client errors**
- **Fix(analytics): preserve early activity events**


## [1.15.4] - 2026-09-23

### Performance
- **Perf(css): split route styles**
- **Perf(i18n): defer mission translations**
- **Perf(observability): defer analytics and Sentry**
- **Perf(home): trim first paint work**

### Fixed
- **Fix(a11y): label controls and headings**


## [1.15.3] - 2026-09-23

### Added
- **Feat(audio): add close button functionality to AudioPlayerBar**

### Improved
- **Style(nav): adjust bottom padding for better layout on mobile**

### Fixed
- **Fix(notification): improve error handling in toggleNotifications function**


## [1.15.2] - 2026-09-21

### Improved
- **Style(pages): widen tablet layouts**
- **Style(dhikr): widen tablet controls**
- **Style(home): widen tablet content**
- **Style(nav): compact desktop navigation**
- **Refactor(db): switch database provider to Supabase**


## [1.15.1] - 2026-09-20

### Added
- **Feat(pattern): use themed SVG overlays**
- **Feat(theme): add glass surface system**

### Fixed
- **Fix(home): compact quick access row**
- **Fix(layout): align mobile navigation**
- **Fix(notifications): handle foreground FCM**
- **Fix(notifications): preserve subscription errors**
- **Fix(release): dispatch publication after merge (#168)**


## [1.15.0] - 2026-09-19

### Added
- **Feat(theme): implement glass surface effect for navigation and components**
- **Feat: add favicon route and refactor home component entry**

### Improved
- **Refactor(ui): consolidate design system**
- **Refactor(theme): unify semantic design system**
- **Refactor: update FCMHandler logic and remove unused component**
- **Refactor: simplify font loading and improve PWA handling**

### Fixed
- **Fix(missions): improve dark theme contrast**
- **Fix(onboarding): persist completion reliably**
- **Fix: issue streak reset**
- **Fix: push notif prayer redirect not found**


## [1.14.1] - 2026-09-10

### Improved
- **Chore(deps): ignore unsupported TypeScript 7**
- **Chore(deps-dev): bump vitest from 4.1.11 to 5.0.0**
- **Chore(runtime): require Node 24.15+**
- **Chore(deps): bump the production-dependencies group across 1 directory with 6 updates**
- **Chore(deps-dev): bump @types/node from 20.19.43 to 26.4.1**
- **Chore(deps): bump actions/cache from 5 to 6**
- **Chore: ci commit validation in commitlint config**
- **Chore: optimize cicd proccess**
- **Chore: simplify release versioning upgrade**

### Fixed
- **Fix(security): address code scanning alerts**
- **Fix(test): align Vitest coverage adapter**
- **Fix: handle service worker registration errors in SWUpdatePrompt**
- **Fix: for pull request finding 'CodeQL / Incomplete URL substring sanitization'**
- **Fix: issue cannot read properties of undefined reading waiting**
- **Fix: audit runtime build production ci/cd**


## [1.14.0] - 2026-09-09

### Performance
- **Perf(sync): batch legacy imports**
- **Perf: defer seasonal home widgets**

### Improved
- **Chore(deps): simplify dependabot configuration and reduce open pull request limits**
- **Chore(deps): bump isomorphic-dompurify from 3.19.0 to 4.1.0 (#140)**
- **Chore(deps-dev): bump the development-dependencies group with 2 updates (#137)**
- **Chore(deps): bump actions/checkout from 4 to 7 (#135)**
- **Chore(deps): bump actions/upload-artifact from 4 to 7 (#134)**
- **Chore: update dependsbot (#133)**
- **Chore(deps): bump firebase-admin from 14.2.0 to 14.3.0 (#132)**
- **Chore(deps): bump zod from 4.4.3 to 4.5.4 (#131)**
- **Chore(deps-dev): bump jsdom from 24.1.3 to 30.0.1 (#128)**
- **Chore(deps): bump next from 16.3.0 to 16.3.4 (#122)**
- **Chore(deps): bump github/codeql-action from 3 to 4 (#129)**
- **Chore(deps): bump @vercel/speed-insights from 1.3.1 to 2.0.0 (#127)**
- **Chore(deps): bump reviewdog/action-eslint from 1.33.2 to 1.34.0 (#125)**
- **Chore(deps): bump actions/setup-node from 4 to 7 (#126)**
- **Chore(deps): bump actions/dependency-review-action from 4 to 5 (#124)**
- **Chore(deps): bump softprops/action-gh-release from 1 to 3 (#123)**
- **Chore(deps): bump @vitest/mocker and vitest (#121)**
- **Chore(deps-dev): bump js-yaml from 4.3.1 to 4.3.2 (#120)**
- **Chore(deps): bump fast-uri from 3.1.5 to 3.1.7 (#119)**
- **Chore(deps): bump sharp from 0.35.3 to 0.35.4**
- **Chore: fix yml worklflow ci cd**
- **Chore: add depth ci**
- **Chore(repo): enforce commit checks**
- **Refactor: type analytics storage keys**
- **Refactor: type tafsir cache keys**
- **Refactor: type bookmark adapter input**
- **Refactor: type Quran audio segments**
- **Refactor: harden Quran API adapter**
- **Refactor: clean VerseItem bindings**
- **Refactor: tighten guest sync flow**
- **Refactor: tighten Mentor AI client state**
- **Refactor: tighten Ramadhan card types**
- **Refactor: stabilize seasonal countdown**
- **Refactor: tighten page and dialog types**
- **Chore(lint): remove unused bindings**
- **Chore(lint): reduce safe lint debt**
- **Chore(deps): update fast-uri lock**
- **Chore(lint): reduce safe lint debt**
- **Chore(scripts): remove obsolete Sirah tooling**
- **Chore(scripts): archive Sirah tooling**
- **Chore(pwa): stop tracking generated workers**
- **Chore(repo): prune generated and dead code**

### Fixed
- **Fix: remove localStorage usage for user location and sanitize translation text**
- **Fix(ui): resolve lint lifecycle issues**
- **Fix(hooks): stabilize client state lifecycles**
- **Fix(sync): harden typed data boundaries**
- **Fix: escape rendered quote entities**
- **Fix: clean Quran browser lint errors**
- **Fix: validate Ramadhan insight input**
- **Fix: narrow mentor AI errors**
- **Fix: narrow notification errors**


## [1.13.3] - 2026-09-03

### Added
- **Feat(dua): enrich discovery and dhikr**
- **Feat(hadith): add topic discovery**
- **Feat(rewards): add support page**
- **Feat(notifications): localize push copy**

### Fixed
- **Fix: ava intermittent load**
- **Fix(rewards): route support to telegram**


## [1.13.2] - 2026-09-01

### Added
- **Feat(qa): add safe onboarding reset**
- **Feat(pwa): add mobile install fallback**
- **Feat(notifications): add logging for FCM subscription and test send processes**

### Improved
- **Refactor: remove unused docs**
- **Refactor(db): remove archetype schema**
- **Refactor(onboarding): remove archetype gating**
- **Chore: fix issue console warning**
- **Refactor: update page rendering strategy to force dynamic content loading**
- **Chore: update the background service**
- **Chore: fix the issue build worker**
- **Chore: fix build webpack**
- **Refactor: code structure for improved readability and maintainability**
- **Refactor: code structure for improved readability and maintainability**

### Fixed
- **Fix(sync): preserve local progress**
- **Fix(onboarding): protect returning sessions**
- **Fix(notifications): prevent deactivation of previous tokens for the same user and device type**
- **Fix(fcm): push notif cannot send**
- **Fix(fcm): restore web push delivery**
- **Fix(sync): persist account settings**
- **Fix(sync): coordinate login hydration**


## [1.13.1] - 2026-09-01

### Fixed
- **Fix(pwa): correct import path for Firebase messaging in service worker**


## [1.13.0] - 2026-09-01

### Added
- **Feat(streak): improve share achievement story**
- **Feat(notifications): harden FCM reminders**
- **Feat(streak): add gamified UI and sharing**
- **Feat(streak): add canonical progression**
- **Feat(calendar): add Hijri calendar page**

### Performance
- **Perf(home): dedupe prayer requests**
- **Perf(home): reuse valid prayer cache**
- **Perf(home): defer guest sync until idle**
- **Perf(home): remove startup Quran prefetch**

### Improved
- **Refactor(missions): simplify widget derivation**
- **Refactor(home): consolidate prayer overview**
- **Refactor(home): remove obsolete widgets**
- **Chore: keep home audit docs local**
- **Chore: exclude the agent.md**
- **Chore(db): standardize drizzle migrations**
- **Refactor(home): simplify header**

### Fixed
- **Fix(journal): compact intention widget**
- **Fix(tooling): scope minimatch dependency override**
- **Fix(i18n): normalize locale and spiritual labels**
- **Fix(home): position mentor CTA above nav**
- **Fix(home): add terminal prayer states**
- **Fix(home): keep shell visible during onboarding**
- **Fix(stats): align data and theme behavior**
- **Fix(streak): protect account hydration**
- **Fix(journal): improve action accessibility**
- **Fix: following active theme in section card stats**
- **Fix(missions): remove overlapping card reference**


## [1.12.17] - 2026-08-28

### Fixed
- **Fix(mentor-ai): enforce scoped AI responses**


## [1.12.16] - 2026-08-26

### Fixed
- **Fix(auth): align guest sync streak payload with StreakData schema**
- **Fix(habits): safely normalize streak data and handle undefined milestones**


## [1.12.15] - 2026-08-24

### Added
- **Feat(client): sync sirah, hasanah xp, streaks, and hydration**
- **Feat(sync): implement full domain sync handlers and unify sync endpoint**
- **Feat(storage): add sirah keys, sync types, and cross-tab broadcast**

### Fixed
- **Fix(sync): import missing SyncEntityType in sync route**
- **Fix(ramadhan): resolve DOM unmount error in LailatulQadrGuideModal**
- **Fix(prayer): prevent false location prompt on refresh and preserve cached coordinates**


## [1.12.14] - 2026-08-16

### Added
- **Feat(settings): add compact share app card to settings page**
- **Feat(share): attach complete UTM parameters to social and story share links**

### Improved
- **Style(typography): make Sirah reader prose utilities theme-aware**
- **Refactor(storage): streamline local-storage adapter implementation**
- **Refactor(db): standardize on the HTTP serverless database driver with full type safety**

### Fixed
- **Fix(ui): prevent mobile viewport auto-zoom on input focus**
- **Fix(quran): adapt Sirah context banner to active theme colors**
- **Fix(sirah): style interactive quiz with active theme variables**
- **Fix(sirah): apply theme colors to Quran bridge modal**
- **Fix(sirah): integrate dynamic theme primary colors in reader view**
- **Fix(sirah): make chapter detail view reactive to active theme**
- **Fix(sirah): adapt hub dashboard to active theme colors**
- **Fix(analytics): preserve query params and optimize script loading for GA4 attribution**
- **Fix(sentry): ignored warning metamask**


## [1.12.13] - 2026-08-13

### Added
- **Feat(sirah): enhance reader view with rich text formatting and EN notice**
- **Feat(mentor-ai): add Sirah Nabawiyah knowledge boundary support**
- **Feat(sirah): add Sirah Nabawiyah module, reader view, quiz, and Quran bridge**

### Improved
- **Style(typography): add Lora font and theme-aware Sirah reader prose styles**
- **Refactor(sirah): migrate section content from string to string array**
- **Chore(sirah): add paragraph migration and text annotation scripts**

### Fixed
- **Fix(sirah): generate unique React keys for inline formatted elements**
- **Fix(sirah): resolve nested markdown formatting inside dialog quotes**
- **Fix(sirah): add defensive array fallbacks for section content**
- **Fix(auth): add exception handling and fallback for session user validation**


## [1.12.12] - 2026-08-11

### Improved
- **Refactor(share): unify story sharing and add canvas auto-fit**


## [1.12.11] - 2026-08-11

### Improved
- **Refactor(ponytail): fix getMany bug, cleanup unused storage abstractions & drop deprecated DB columns**

### Fixed
- **Fix: validation fcm not sent**


## [1.12.10] - 2026-08-10

### Fixed
- **Fix(cache): bump TUNE_VERSION to v5 to invalidate stale prayer cache**


## [1.12.9] - 2026-08-10

### Fixed
- **Fix(notif): remove double Maghrib ikhtiyath correction**


## [1.12.8] - 2026-08-10

### Added
- **Feat(analytics): integrate event tracking across app features**
- **Feat(analytics): add non-blocking feature tracking and hasanah integration**

### Improved
- **Chore: update package npm library**
- **Chore(release): bump package-lock.json and README badge in release script**
- **Refactor(analytics): remove deprecated activity-tracker and unused dependencies**

### Fixed
- **Fix(build): disable standalone output and runtimeChunk override for Vercel deployment**
- **Fix(notifications): validate user existence on push subscribe to prevent 500 error**
- **Fix(analytics): resolve GA4 0 activity and CSP blocking**
- **Fix(missions): add missing sunnah_eid_fitri and sunnah_eid_adha mission objects**


## [1.12.7] - 2026-08-03

### Improved
- **Refactor(logs):  create standarize logger json for observability**


## [1.12.6] - 2026-08-03

### Added
- **Feat: add share icon to homepage daily reflection card**

### Improved
- **Refactor: simplify date utils, storage factory, and analytics**

### Fixed
- **Fix(notifications): resolve FCM adhan push alert delivery issues**
- **Fix(profile): resolve gender sync and validate PATCH profile**
- **Fix(dua): auto-clear target highlight focus when changing filter tabs or switching items**


## [1.12.5] - 2026-08-03

### Added
- **Feat(share): improve story modal responsiveness and enlarge canvas font scaling**

### Improved
- **Refactor(core): apply ponytail audit cleanup to fetch, qibla, and sync queue**
- **Refactor(dua): unify dua library with 50 bilingual duas and shared primitives**
- **Refactor(cards): optimize card header layout and move share/copy actions to expanded view**

### Fixed
- **Fix(i18n): ensure all modal popups follow active language for story share and verse dialogs**
- **Fix(i18n): ensure bilingual support for card action buttons and story share modal**


## [1.12.4] - 2026-08-03

### Added
- **Feat(missions): update mission content mappings and ramadhan tracker logs**
- **Feat(share): add native canvas 9:16 story share card generator with webp export**
- **Feat(hadith-dua): expand hadith library to 100 items and restrict card collapse to icon**

### Improved
- **Chore(cleanup): remove unreferenced useBookmarksRepository and useNetworkStatus hooks**
- **Refactor(lib): remove top-level proxy re-export modules**
- **Refactor(api): simplify JSON body parsing in sync-guest route**
- **Refactor(notifications): simplify FCM service worker setup**
- **Refactor(mentor-ai): inline askMentor retry and remove retry-helper**
- **Refactor(components): remove AdvancedDataSyncer component**
- **Chore: update library version for fix vulnerabilities**

### Fixed
- **Fix: recharts initializes warning**
- **Fix: the service worker activation race condition in fcm-init**
- **Fix: validation error request with an empty body**


## [1.12.3] - 2026-07-29

### Added
- **Feat(ui): unify evidence source card with compact alignment and dual badges**
- **Feat(quran): add reference parser and surah registry for interactive verse links**
- **Feat(i18n): localize prayer mission guides, dalil, and intentions**

### Improved
- **Refactor(missions): standardize evidence dalil tags and Hadith citations**
- **Refactor(hasanah): centralize Hasanah calculation and range formatting**
- **Refactor(missions): DRY prayer mission definitions with factory function**
- **Refactor(missions): simplify localized mission content lookup**
- **Refactor(missions): remove duplicate legacy mission content entries**

### Fixed
- **Fix(missions): filter Hijri-restricted missions out of main mission list**
- **Fix(stats): support English prayer mission IDs in statistics tracking**
- **Fix(ui): display Hasanah point range for mission options**
- **Fix(missions): sync prayer completion state across widgets**


## [1.12.2] - 2026-07-27

### Fixed
- **Fix: initialiaze firebase admin for push notif issue cron**


## [1.12.1] - 2026-07-27

### Added
- **Feat(prayer): replace Dhuhr with Jumu'ah for males on Friday**

### Fixed
- **Fix(notifications): enhance cross-platform FCM push and global prayer calculation**


## [1.12.0] - 2026-07-24

### Added
- **Feat(security): Phase 3 & 4 — global rate limiter + CSP hardening**

### Improved
- **Refactor: Phase 5 — split 5 god-component files into focused sub-components**
- **Chore: Phase 1 & 2 — git hygiene + complete lib domain refactor**

### Fixed
- **Fix(ui): add defensive null checks for translation keys in MosqueFinderModal (Fixes JAVASCRIPT-NEXTJS-22)**
- **Fix(security): conditionally allow 'unsafe-eval' in dev mode for React stacktrace debugging**
- **Fix(fcm): graceful rrror handling in fcm setup**
- **Fix: add error pattern to sentry ignore list**


## [1.11.0] - 2026-07-22

### Added
- **Feat: add new section card user feedback**
- **Feat: add env telegram bot**
- **Feat(db): add schema table user_feedback**

### Improved
- **Chore:  replace canvas-confetti with native HTML5 canvas**
- **Refactor: group domain modules under src/lib/{quran,analytics,habits}**
- **Chore: simple inmemory rate limiter using native map**
- **Chore: remove sdk groq and change using fetch api**
- **Chore: update packagelock json**
- **Chore: remove unused code and library**


## [1.10.0] - 2026-07-21

### Performance
- **Perf(qibla): lazy load compass client-side API to bypass SSR hydration**

### Improved
- **Style: apply global eslint auto-formatting and cleanup**
- **Chore(clean): remove unreachable calculations, dead measureFetchTime utility, and unused constants**
- **Refactor(sync): isolate database synchronization pattern to repository tier and harden with Promise.allSettled and Zod**
- **Refactor(quran): extract complex karaoke word-sync and audio engine into reusable hook**


## [1.9.6] - 2026-07-20

### Added
- **Feat: Add new Privacy Policy and Terms of Service pages.**
- **Feat: Add EidCard component to display Eid al-Fitr greetings and Sunnah practices, along with new translations.**
- **Feat: Add Ramadhan daily and Taraweh log tables, including new enums, foreign key constraints, and indexes.**
- **Feat: implement comprehensive Ramadhan daily log, summary, and tracking features with new API routes, UI components, and data schema.**
- **Feat: Implement dynamic database driver selection for supported Postgres connections.**
- **Feat: Implement Tilawah/Focus Mode with session tracking, stats, and i18n support across Quran components.**

### Improved
- **Chore: remove leftover console.log from Mayar webhook**
- **Chore: remove leftover console.log in mayar webhook**
- **Chore: remove leftover console.log in Mayar webhook**
- **Chore: remove leftover console.log from payment webhook route**

### Fixed
- **Fix: upgrade core dependencies and stabilize notifications (#88)**
- **Fix: Ignore Firefox-specific reference errors in client instrumentation and ensure its loading via the WebVitals component.**
- **Fix: Add client-side mounting checks to Quran components to ensure proper hydration.**


## [1.9.5] - 2026-03-15

### Added
- **Feat: Introduce Quran reading time tracking with hasanah rewards and update daily activities schema.**
- **Feat: Associate push subscriptions with user IDs and add latitude/longitude fallback for prayer alerts.**
- **Feat: Implement Quran focus mode with niyyah screen, active badge, exit confirmation, and associated styling to hide navigation and scrollbars.**
- **Feat: Implement Quran reading time tracking with daily stats, progress banner, and API integration.**
- **Feat: Implement Zakat Fitrah calculator with recipient management, price presets, and intention display, including new translations and data.**
- **Feat: Introduce Ibadah tracker and multi-tabbed spiritual content views for Quran, Doa, and Hadith.**
- **Feat: Implement a new prayer times popup UI with background service worker, geolocation, and notification support.**
- **Feat: add real-time word-by-word audio highlighting (karaoke mode) feature description to READMEs.**
- **Feat: Allow immediate reciter switching for audio and word-level highlighting, gracefully handling segment availability.**
- **Feat: Implement word-by-word audio highlighting (Karaoke Mode) for Quran verses using segment API data.**

### Performance
- **Perf: migrate NextAuth to JWT strategy + cache OG images**
- **Perf: full Vercel CPU optimization**

### Improved
- **Refactor: Replace `p` tags with `div` tags in DalilBadge, IntentionCard, and ZakatFitrahCard components.**
- **Chore: remove leftover console.log in sync guest test**
- **Refactor: remove debugging console.log in payment webhook**
- **Style: refine tooltip appearance and update backdrop styles for daylight theme**

### Fixed
- **Fix: Clear prayer times cache only after successful location retrieval and robustly handle calculation method and adjustment settings.**
- **Fix: update API calls to include word_translation_language parameter for improved localization**
- **Fix: update word position comparison in VerseCard and clamp negative start times in fetchSurahSegments**
- **Fix: GuestSyncManager now silently handles 404 and 5xx API responses and includes the status in fetch error messages.**
- **Fix: resolved React hydration mismatches in ISR pages**
- **Fix: handle 401 race condition in GuestSyncManager after JWT migration**


## [1.9.4] - 2026-03-05

### Added
- **Feat: Add Vercel Speed Insights for performance monitoring.**
- **Feat: Dispatch custom event on last read storage updates and standardize verse anchor link format.**
- **Feat: implement Quran search modal and add word-by-word display option in settings.**
- **Feat: Introduce a new tooltip component and integrate it into various UI elements, along with translation updates.**
- **Feat: Introduce verse memorization mode and auto-scroll to current audio playback.**

### Improved
- **Refactor: add promise-based error handling for audio playback in loop modes**


## [1.9.3] - 2026-03-04

### Added
- **Feat: Remove vibration feedback functionality from the DhikrCounter component.**
- **Feat: add CSS ripple animation and utility class to globals.css**
- **Feat: Add Zen Mode with full-screen counter, ripple effect, and updated control grid layout.**
- **Feat: Add dhikr milestones, lifetime count, and statistics tracking with sync functionality.**
- **Feat: Implement dhikr library, custom presets, and dhikr sequence functionality with persistence.**
- **Feat: Add vibration support detection and dynamically adjust feedback mode options based on device capabilities.**
- **Feat: Prevent future date selection in prayer check-in and intention journal widgets.**
- **Feat: Improve date picker interaction with `showPicker` fallback and relax prayer time location cache expiry to prevent empty screens.**
- **Feat: Update iframe source URL in popup script to include timestamp and enhance middleware regex for asset handling**
- **Feat: Enhance iframe security and loading experience with improved sandboxing and error handling in popup and service worker components.**
- **Feat: Add Chrome Extension support with declarativeNetRequest rules and robust localStorage error handling for iframe embedding.**

### Improved
- **Refactor: Portalize FastingDayModal for improved rendering and apply various UI and styling refinements.**


## [1.9.2] - 2026-03-02

### Added
- **Feat: Implement a dismissible voting banner for the homepage and a permanent voting link for the settings page, including new localization strings.**
- **Feat: Implement `PresetGuard` for conditional page rendering based on user intention and update onboarding titles.**
- **Feat: Introduce feature presets and refactor user archetype to usage intention with new values.**
- **Feat: Optimize Webpack chunking configuration and prevent infinite reloads on chunk loading errors.**
- **Feat: update Quran verses per page options and default value**
- **Feat: Enhance ChunkErrorHandler to detect resource loading failures for Next.js chunks and provide more detailed logging.**
- **Feat: Add ChunkErrorHandler to automatically reload the page on chunk loading failures and improve chart component null safety.**
- **Feat: Add `worker-src` directive to Content Security Policy to allow workers from 'self' and 'blob:'.**
- **Feat: Implement a comprehensive fasting tracker for Ramadhan and refactor XP to Hasanah across the application.**
- **Feat: rename database factor**

### Improved
- **Refactor: Standardize date handling for daily activity and mission completion using `DateUtils` helper functions.**
- **Refactor: centralize date utilities and enhance date input UI in prayer and intention widgets.**


## [1.9.1] - 2026-03-01

### Added
- **Feat: Release version 1.9.1, introducing a new Ibadah Statistics Dashboard, Spiritual Rank System, Prayer Consistency tracker, Sunnah Prayer Missions, Zakat Fitrah Calculator, and security hardening.**
- **Feat: Enhance location data with city, country, and country code via reverse geocoding and update schema to store these details.**
- **Feat: implement a comprehensive statistics page featuring various insights, XP trend charts, prayer consistency, and a detailed insight modal.**
- **Feat: Add a new insights section for detailed user statistics and update worship category labels.**
- **Feat: Introduce daily repeatable Sunnah prayers with seasonal visibility and expand prayer mission content.**
- **Feat: Add sunnah prayer missions and related translations, including undo functionality.**
- **Feat: Remove default location fallbacks and enforce user-specific coordinates for accurate prayer times and notifications.**
- **Feat: Implement a player ranking system, expand prayer and XP statistics to 14 days, and enhance daily activity tracking with date-specific recording.**
- **Feat: Implement dynamic XP rewards for intentions, reflections, and prayers, reducing XP for backdated entries.**
- **Feat: Display historical titles for Prayer Check-In and Intention Journal widgets and add corresponding translations.**
- **Feat: Implement date selection for intentions and prayer check-ins, and support date-specific mission completion.**
- **Feat: Add i18n support to GlobalStatsWidget with new English and Indonesian translation keys.**
- **Feat: add AGPLv3 license header to all source files.**
- **Feat: Introduce mission management hook and daily mission card, and refactor Ramadhan data structure.**
- **Feat: Add new components for user profile editing, header, authentication actions, and gamification statistics, alongside utility scripts, and modify the `UserProfileDialog` for integration.**
- **Feat: add Quran audio player, settings, and verse display components, and refactor Ramadhan data structure with new scripts.**
- **Feat(security): add Zod schema validation to mentor-ai history POST route**

### Performance
- **Perf: Stagger popular surah prefetching, sanitize web vital metrics for analytics, and refine gtag argument handling.**

### Improved
- **Refactor: centralize `getServerSession` logic in `lib/auth` and update API route and tests to use it.**
- **Refactor: rename 'niat' to 'intention' across the database schema, API, UI, and translations.**
- **Refactor: Consolidate Ramadhan and Stats translations into main settings and modularize Ramadhan data structure.**
- **Refactor: modularize Ramadhan data, extract profile translations, and add a variable renaming script.**
- **Refactor: Centralize Quran-related translations into dedicated files and update components to use them, while also adding scripts for Ramadhan data splitting and variable renaming.**
- **Refactor: Rename Ramadhan data types and constants for improved clarity and modularity.**
- **Refactor: split Ramadhan and mission data into structured, typed modules.**
- **Refactor: unify translation files into a new `src/data/translations` directory and update consumers to use the new structure.**
- **Refactor: Rename several mission translation keys and adjust UI element sizing and padding in MissionDetailDialog.**
- **Style: Adjust button padding and text size for improved responsiveness in MissionDetailDialog**
- **Refactor: Simplify loading state handling in ClientEntryGate component**
- **Refactor: Replace usePrayerTimes hook with usePrayerTimesContext for improved context management**

### Fixed
- **Fix: move user_token from query parameter to authorization header in /api/intentions/today**
- **Fix: resolve typescript error on result.error.errors**
- **Fix: validate coordinates in reverse geocoding proxy**
- **Fix: Ensure locale persistence across sessions and refresh on locale change**


## [1.9.0] - 2026-02-27

### Added
- **Feat: Enhance health check API to include application version, environment, uptime, memory usage, and response time.**
- **Feat: implement Zakat Fitrah feature with calculator and dedicated UI card**
- **Feat: Implement dynamic page titles based on the current route and localization.**
- **Feat: Add global statistics widget, i18n for statistics, and smart defaults for locale and prayer calculation method.**
- **Feat: Add package overrides and update `drizzle-kit` and `vitest` dependencies.**
- **Feat: introduce browser extension with web app iframe and update CSP to permit framing.**
- **Feat: implement proper Isha end time logic in MissionsWidget**
- **Feat(perf): Optimize prayer alert notifications by grouping location fetches**

### Performance
- **Perf: make firebase-admin initialization asynchronous and lazy**

### Improved
- **Refactor: refine FCM error handling to selectively report known environment issues as Sentry warnings instead of exceptions.**
- **Refactor checkAvailableModels to use REST API for listing models**
- **Refactor guest sync to use batch inserts for intentions**
- **Chore: Update various components, API routes, utilities, and pages across the application.**
- **Chore:  add error handling to Firebase Messaging Service Worker initialization.**

### Fixed
- **Fix: Correctly pass all arguments to the gtag dataLayer push.**
- **Fix(security): update CSP and cache headers to support browser extension iframe**


## [1.8.17] - 2026-02-26

### Fixed
- **Fix: Improve FCM service worker registration and token retrieval robustness**


## [1.8.16] - 2026-02-26

### Improved
- **Refactor: Streamline FCM initialization and notification error handling, and update app version.**


## [1.8.15] - 2026-02-26

### Improved
- **Refactor: improve error messages in NotificationSettings and enhance service worker registration logic**


## [1.8.14] - 2026-02-26

### Improved
- **Refactor: decouple service worker registration from PWA cache for improved FCM handling**


## [1.8.13] - 2026-02-26

### Improved
- **Refactor: Enhance notification settings and FCM token retrieval with improved error handling and user feedback**


## [1.8.12] - 2026-02-25

### Improved
- **Chore: Remove manual cache clearing logic, as Workbox now handles it automatically.**


## [1.8.11] - 2026-02-25

### Changed
- Updates and improvements


## [1.8.10] - 2026-02-25

### Improved
- **Refactor: Improve FCM service worker initialization logic to ensure an active worker and update app version to 1.8.10.**


## [1.8.9] - 2026-02-25

### Fixed
- **Fix: Update FCM service worker activation and registration logic for improved reliability and iOS compatibility.**
- **Fix: Target the waiting service worker for `SKIP_WAITING` messages to ensure proper updates and add error handling.**


## [1.8.8] - 2026-02-25

### Fixed
- **Fix: Ensure an active service worker for FCM initialization and update the application version to 1.8.8.**


## [1.8.7] - 2026-02-25

### Fixed
- **Fix: Improve FCM service worker registration by prioritizing `getRegistrations` and correctly registering `/sw.js` in production to prevent conflicts.**


## [1.8.6] - 2026-02-25

### Added
- **Feat: Add Sentry error capturing for FCM initialization and notification toggle failures.**


## [1.8.5] - 2026-02-25

### Added
- **Feat: Implement reflection functionality with new dalils, API, and UI components, and enhance modal responsiveness.**
- **Feat: Enhance intention input form with dynamic Islamic dalils and improve user token resolution in intention API endpoints.**
- **Feat: Migrate intention dates to timestamps, update API queries, and integrate NextAuth sessions for user identification.**
- **Feat: Implement Service Worker notifications with a fallback to standard browser notifications across all notification triggers.**
- **Feat: Reduce AI daily usage limits, improve AI usage tracking and Muhsinin upgrade logic, and refine Gemini chat history handling.**
- **Feat: Add theme-based styling and update query rate limits on the Mentor AI page.**
- **Feat: Implement day/night mode styling for the muadzin selection UI.**
- **Feat: enhance NotificationSettings UI with updated styling and grid layout for prayer times**
- **Feat: Add Imsak prayer time support to notifications, preferences, and translations, including specific notification logic for Ramadhan.**
- **Feat: Improve notification permission request and error handling in `NotificationSettings.tsx` and update the GCM sender ID in `_manifest.ts`.**

### Improved
- **Style: Apply conditional styling to login prompt and logout confirmation based on daylight mode, and update the Google login button icon.**
- **Refactor: Migrate local storage operations to a new storage service and enhance notification permission checks for SSR safety.**

### Fixed
- **Fix: Revert AI usage quota when LLM returns an error or an exception occurs, and update Groq model to `llama-3.1-8b-instant`.**


## [1.8.4] - 2026-02-24

### Added
- **Feat: Implement daylight theme, add health check API, and update database schema for user archetype and bookmark translations.**
- **Feat: hide the close button in UserProfileDialog**

### Improved
- **Refactor: Replace default dialog close buttons with custom X icons across various components.**


## [1.8.3] - 2026-02-23

### Added
- **Feat: Implement a Hadith and Dua content page with category filtering and add prayer check-in translations.**
- **Feat: Implement PrayerTimesContext for centralized prayer times data management and optimize deferred component loading.**
- **Feat: enhance Daily Spirit and Quote of the Day widgets with UI/UX improvements and localization support**
- **Feat: Introduce a daily spiritual content widget, add a new stats page with Quran reading activity tracking, and enhance AI context with daily spiritual items.**
- **Feat(stats): replace Coming Soon overlay with full ibadah dashboard**
- **Feat: add Prayer Check-in Widget to home screen**

### Fixed
- **Fix: Improve prayer times error handling and implement robust data sanitization for user settings on both client and server.**
- **Fix: implement strict time-locking for Prayer Check-in Widget**


## [1.8.2] - 2026-02-22

### Added
- **Feat: Implement coordinate-based Maghrib correction for Ramadhan calendar API requests, refine calendar styling, and ensure dialog close button visibility.**
- **Feat: Update Maghrib correction to use coordinate-based haversine distance instead of city name matching.**
- **Feat: Implement city-aware Maghrib prayer time correction for Kemenag method, applying +8 for Bandung and +3 for other cities.**
- **Feat: Reduce prayer notification window to 3 minutes and apply Kemenag RI tune to Aladhan API method 20.**


## [1.8.1] - 2026-02-22

### Added
- **Feat: Revamp user profile dialog with leveling system, stats display, and improved local data persistence.**
- **Feat: Block /api/debug and /api/notifications/debug in production middleware**
- **Feat: Introduce a server-side reverse geocoding proxy to enhance location resolution reliability and bypass client-side API restrictions.**
- **Feat: Force logout orphaned authenticated sessions during onboarding by importing and using `signOut`.**
- **Feat: Update Nominatim API call to use email for compliance and enhance fallback location naming with country name.**
- **Feat: Introduce `Switch` component and refine header button and dialog styling in `VerseList`.**
- **Feat: Implement basic localization for Ramadhan practices titles, descriptions, and tips in the list component.**
- **Feat: Add Sunnah Foods widget to the Ramadhan page, displaying Iftar and Sahur food options.**
- **Feat: Implement page transitions and a top loading bar, alongside general UI layout and styling refinements across various components.**
- **Feat: enhance payment webhook verification to support `x-callback-token` header and SHA512 hashing**
- **Feat: Add event type filtering and enhance status normalization in the payment webhook.**
- **Feat: Add dalil (religious references) to several existing Ramadhan Fiqh FAQs and introduce a new FAQ on eating during imsak.**
- **Feat: Extract `productId` from webhook data and add it as a transaction lookup condition.**
- **Feat: Enhance profile state management with local storage caching for optimistic UI, refine authentication checks, and improve local storage quota exceeded error handling with a multi-stage cleanup strategy.**
- **Feat: improve user profile data sourcing from session and local storage, add loading states, and fix location name caching issues.**
- **Feat: add Quote of the Day component to DeferredBelowFold and remove from PrayerTimesDisplay**
- **Feat: add Qibla navigation and update translations for Qibla label and subtitle**
- **Feat: add strict Content Security Policy and security headers in middleware**

### Performance
- **Perf: optimize sync-guest intentions insert**
- **Perf: parallelize user settings queries for ~80% latency reduction**
- **Perf: Optimize legacy intentions sync with bulk insert**
- **Perf: Optimize legacy missions sync with bulk insert**
- **Perf: Optimize guest bookmark sync with bulk insert**

### Improved
- **Refactor: Update FCM initialization and setup functions to throw specific errors instead of returning null or undefined on failure.**
- **Refactor: Unify modal header structure and enhance the Sunnah Foods widget's visual design and tab interaction.**
- **Refactor: overhaul Mayar webhook signature verification to support multiple header types and direct token matching, and add incoming header logging.**
- **Refactor: Strengthen payment webhook transaction fallback lookup by refining amount processing and type casting, and updating test payload.**
- **Refactor: Improve Mayar webhook transaction ID extraction, refine transaction lookup logic, and enhance fallback email and amount parsing.**
- **Chore: Update dependency lock file.**
- **Refactor useRamadhanCalendar to use Sentry instead of console.error**
- **Refactor UpdateChecker to separate component**
- **Refactor: types for useRamadhanCalendar hook**
- **Refactor: improve type safety in settings save logic**
- **Refactor VerseList to use global Tajweed CSS**
- **Refactor: Improve Mayar webhook robustness with enhanced error handling, detailed logging, and refined transaction lookup and status normalization logic.**
- **Refactor: Update profile card rendering to prioritize loading state, display a guest tag for unauthenticated users, and remove the explicit unauthenticated prompt.**
- **Refactor: Reordered Prayer Times List to appear before Daily Missions in DeferredBelowFold.**

### Fixed
- **Fix(missions): replace hardcoded intention ID with real data**
- **Fix: Prioritize BigDataCloud for reverse geocoding and ensure coordinate-based location names are properly cached to prevent location resets.**
- **Fix: Secure `checkAvailableModels` server action**
- **Fix: Enhance webhook email fallback to include `data.customerEmail` and add a debug log for the lookup process.**
- **Fix: Implement local storage cleanup and retry mechanism when a quota exceeded error occurs.**
- **Fix: Improve Mayar webhook robustness by handling 'testing' events, flexible payload structures, and refining payment status normalization.**
- **Fix: Update Next.js configuration for improved chunk management and add @babel/runtime dependency**
- **Fix(security): sanitize user context in LLM prompts to prevent injection**
- **Fix(security): prevent internal error details leakage in API response**
- **Fix: update locale handling in UserProfileDialog and improve type definition in LocaleContext**
- **Fix XSS vulnerability in AI message parser by escaping HTML input.**


## [1.8.0] - 2026-02-19

### Added
- **Feat: implement app sharing functionality and clean up unused code in UserProfileDialog**
- **Feat: add Ramadhan guide card component with Fiqh and FAQ modals**
- **Feat: add Ramadhan translations and calendar functionality**


## [1.7.3] - 2026-02-18

### Added
- **Feature: Hijri Date Adjustment**: Users can now adjust Hijri dates (Standard/Muhammadiyah alignment) to ensure accurate Ramadhan start dates.
- **System: Persistent Settings Sync**: Hijri adjustment settings are now stored in the database and synchronized across authenticated devices.
- **System: Smart Cache Validation**: Prayer times cache now automatically invalidates when calculation methods or Hijri adjustments are changed.

### Improved
- **UI: Ramadhan Countdown**: Optimized countdown logic for early/late moon sighting scenarios, ensuring "Days Left" and "Ramadhan Mode" are perfectly synchronized.
- **System: Data Synchronization**: Enhanced the `GuestSyncManager` and manual sync hooks to handle new Hijri preferences.

### Fixed
- **Hijri Logic**: Corrected an edge case where the API returned "1 Ramadhan" prematurely on February 18, 2026.
- **Character Encoding**: Fixed an issue with Arabic macrons (e.g., "Ramaḍān") that caused logic discrepancies in countdown calculations.

## [1.7.2] - 2026-02-13

### Changed
- **Refactor codebase**: Renamed folders, components, and logic to English for better maintainability.
- **Refactor translations**: Separated settings translations into individual files per language.

### Added
- **Feature: Profile Enhancements**: Added user gender and archetype to profile for a more personalized experience.
- **Feature: Online Status**: Introduced online status detection and an offline indicator.

### Fixed
- **Security**: Sanitized tajweed HTML to prevent potential XSS vulnerabilities in Quran view.

### Improved
- **UI: HomeHeader**: Refined the HomeHeader UI for better visual consistency.
- **System**: Updated Drizzle migrations for improved idempotency.
- **System**: Updated dependencies and general performance optimizations.

## [1.7.1] - 2026-02-12

### Performance
- **Perf: add database indexes for bookmark key**

### Improved
- **Refactor: move duplicated getHukumLabel to mission-utils.ts**
- **Chore: remove outdated documentation files**

### Fixed
- **Fix(security): remove sensitive PII logging to local file**


## [1.7.0] - 2026-02-12

### Added
- **Feat: implement Phase 2 **:  Enhanced DataSyncer with auto-sync triggers and exponential backoff retry

### Fixed
- **Fix: improve bookmark handling and editing functionality in VerseList and BookmarkEditDialog components**
- **Fix: enhance prefetching and loading performance in SurahList and VerseList components**
- **Fix: enhance accessibility and navigation for SurahList component**
- **Fix: add comprehensive error handling and logging to VerseList**
- **Fix: add error handling and logging to Quran detail page**
- **Fix: add comprehensive theme color safety checks**
- **Fix: prevent PatternOverlay undefined error with optional chaining**
- **Fix: restore bookmark functionality **:  fix event listener mismatch
- **Fix: improve debug console visibility and prevent update reload loop**


## [1.6.8] - 2026-02-12

### Improved
- **Style: make switch toggle colors theme-aware**
- **Chore: rename migrations with descriptive names and add documentation headers**
- **Chore: improve update process debug visibility and prevent reload loops**

### Fixed
- **Fix: add comprehensive theme color safety checks**
  - Added optional chaining and fallback to 'default' theme in ThemeContext
  - Added validation in setTheme() to prevent invalid theme IDs from being stored
  - Added defensive checks in theme application with fallback values
  - Prevents Sentry error: 'undefined is not an object (evaluating e.colors)'
  - Handles corrupted or missing theme data in storage gracefully
- **Fix: prevent PatternOverlay undefined error on theme without pattern**
  - Added optional chaining for safe theme.pattern access
  - Resolves Sentry error for users with 'default' theme
- **Fix: restore bookmark functionality in Quran reader**
  - Fixed event listener name mismatch (bookmarks_updated vs bookmarks-updated)
  - Bookmarks now properly trigger UI state updates on save/delete
  - Works for both logged-in and guest users
- **Fix: remove manual reset functionality and related UI elements**
- **Fix: update welcome toast logic to use localStorage and clear on logout**
- **Fix: improve MobileDebugConsole visibility with higher z-index**


## [1.6.7] - 2026-02-12

### Added
- **Feat: add MobileDebugConsole component for enhanced debugging capabilities**

### Fixed
- **Fix: remove unused location note from NotificationSettings component**
- **Fix: enhance service worker activation process with SKIP_WAITING message handling**
- **Fix: enhance logging and initialization checks in AppOverlays and UpdateChecker components**
- **Fix: improve PWA update process with detailed best practices and enhanced logging**
- **Fix: enhance logging and cleanup process during version updates in AppOverlays and UpdateChecker**
- **Fix: streamline session storage management for version checks to prevent redirect loops**
- **Fix: enhance session management for version checks to prevent redirect loops on iOS**
- **Fix: prevent redirect loop on iOS by ensuring hard refresh runs only once per session**
- **Fix: update CHANGELOG format and improve auto-generation script for better clarity and organization**


## [1.6.6] - 2026-02-12

### Performance
- **Qibla Compass Optimization**: Major performance improvements for smooth experience on low-end mobile devices:
  - React.memo implementation to prevent unnecessary re-renders of heavy visual elements
  - GPU-accelerated animations with translateZ(0) for 60fps smoothness
  - Passive event listeners to reduce event processing overhead
  - Maintained 30fps throttling cap to prevent excessive updates
  - Split UI components for better render optimization

### Improved
- **Qibla Page Translations**: Enhanced user guidance text and clarity across Indonesian and English languages
- **Compass Session Handling**: Improved compass reinitialization logic when app is reopened
- **Permission Flow**: Better handling of device orientation permission requests

### Fixed
- **Alignment Feedback**: Enhanced visual animations and added haptic response (vibration) when device aligns with Qibla direction
- **Rotation Accuracy**: Improved Qibla alignment detection and relative rotation calculations
- **Event Listener Cleanup**: Better cleanup of device orientation event listeners to prevent memory leaks

## [1.6.5] - 2026-02-11

### Fixed
- **Qibla Compass Accuracy**: Fixed Kaaba icon rotation calculation - now properly rotates based on actual qibla bearing relative to device heading
- **Permission Glitching**: Prevented duplicate compass initialization that caused permission re-prompts despite prior grant
- **Sensor Detection**: Increased timeout from 3s to 6s and added iOS-specific permission check on mount for better sensor reliability
- **Alignment Detection**: Improved qibla alignment logic with proper 360°/0° wraparound handling (±8° threshold)

## [1.6.4] - 2026-02-11

### Fixed
- **iOS PWA Version Persistence (Final)**: Implemented comprehensive fix for version reversion bug:
  - Dynamic manifest generation with versioned start_url (`/?v=1.6.4`)
  - iOS-specific hard refresh logic: detects version mismatch → unregister SW → clear caches → force reload
  - Added semver comparison in UpdateChecker to prevent downgrade prompts
  - No-cache headers for manifest and service worker files
  - Release script now atomically updates all version files before git operations

## [1.6.3] - 2026-02-11

### Fixed
- **iOS PWA Version Bug**: Updated service worker filename alignment and incremented manifest start_url version to break persistent cache

## [1.6.2] - 2026-02-11

### Refactored
- **Payment ID Consistency**: Introduced `paymentLinkId` in database to separately store the ID from Create Payment API and the Transaction ID from Webhooks. This eliminates ID mismatches permanently.
- **Enhanced Webhook & Sync**: Updated matching logic to support both Payment Link ID and Transaction ID, ensuring 100% reliable payment verification.

## [1.6.1] - 2026-02-11

### Fixed
- **Payment Verification Hotfix**: Implemented transaction lookup fallback by email/amount when Mayar webhook sends a Transaction ID that differs from our stored Payment Link ID.
- **Sync Logic**: Enhanced manual sync to also search transaction history if direct ID check fails.

## [1.6.0] - 2026-02-11

### Added
- **Infaq Integration**: Support the app mission with seamless Mayar.id payments.
- **Muhsinin Status**: Instantly unlock exclusive benefits (Gold Badge + 25 AI chats/day) upon donation.
- **Payment Verification**: Robust webhook handling with manual sync fallback for reliable status updates.

## [1.5.12] - 2026-02-11

### Fixed
- **iOS PWA Revert Bug (Definitive)**: Changed `start_url` to `/?v=1.5.12` to force a new App Shell and renamed Service Worker to `sw-v1512.js` to ensure a completely fresh registration, bypassing any lingering iOS caches.

## [1.5.11] - 2026-02-11

### Improved
- **Update UX**: The "Update Available" button in Settings now automatically cleans up old caches and Service Workers to ensure a clean update.
- **Troubleshooting UI**: Renamed "Reset Aplikasi" to "Bersihkan Cache" with friendlier language to reduce user anxiety.

## [1.5.10] - 2026-02-11

### Added
- **Manual Reset Button**: A "Pemecahan Masalah" section in Settings allows users to manually unregister Service Workers & clear caches if the app feels "stuck" on an old version.

## [1.5.9] - 2026-02-11

### Fixed
- **iOS PWA Revert Bug (Final)**: Renamed Service Worker to `sw-v158.js` to forcefully break persistent cache loops. Added smart cleanup to unregister old `sw.js` zombies while preserving the new worker.

## [1.5.8] - 2026-02-11

### Fixed
- **iOS PWA Revert Bug**: Added a "Nuclear Update" mechanism to force-clean old caches and Service Workers that were causing the app to revert to v1.5.3 after a restart.

## [1.5.7] - 2026-02-11

### Fixed
- **Notification Icons**: Forced icon refresh on Android by adding version query parameter to prevent stale caching.
- **Legacy Assets**: Replaced old `src/app/icon.png` to ensure consistent favicons across all devices.

## [1.5.6] - 2026-02-11

### Fixed
- **Qibla**: Persisted compass permission (no more repetitive asks) and added "No Sensor" fallback for unsupported devices.

## [1.5.5] - 2026-02-11

### Added
- **Update Checker**: Added a manual "Update Available" overlay in Settings to help users stuck on old versions upgrade easily.
- **System API**: Added `/api/system/version` endpoint for reliable version checking.

## [1.5.4] - 2026-02-11

### Changed
- **Notifications**: Updated prayer alert wording to be more mindful and varied (e.g., "Mari sejenak menghadap Sang Pencipta").

## [1.5.3] - 2026-02-11

### Security & DevOps
- **PWA**: Added strict `Cache-Control: no-cache` headers for `sw.js` to prevent stale service workers.

## [1.5.2] - 2026-02-11

### Added
- **PWA**: Added aggressive Service Worker update checks (Mount, Focus, Interval) to ensure users get the latest version automatically without reinstalling.

## [1.5.1] - 2026-02-11

### Fixed
- **Security**: Hidden "Developer Tools" section in Settings page for production environment.
- **Documentation**: Added `RELEASE_WORKFLOW.md` link to English README.

## [1.5.0] - 2026-02-11

### Added
- **High-Precision Notification System**:
  - **External Cron Support**: Optimized for high-frequency (1-minute) triggers using external services (e.g., cron-job.org).
  - **Smart Deduplication**: DB-level tracking (`lastNotificationSent`) prevents duplicate alerts even with 1-minute polling.
  - **Strict Prayer Window**: Logic (`0-15m strict`) prevents "False Early Adhan" and ensures accurate timing.
- **Visual Identity Update**:
  - **New App Icon**: Premium, opaque, full-bleed design for iOS/Android/Web to match native app standards.
  - **Standardized Assets**: Consistent branding across `manifest.json`, `apple-touch-icon`, and favicon.
- **Direct Hit Debugging**:
  - New `/notification-debug` features: Manual Token Input to test "Killed State" delivery on real devices.

### Changed
- **Notification Architecture**:
  - **Replaced**: GitHub Actions Cron (unreliable/delayed) with External Cron documentation.
  - **Secured**: Debug APIs (`/debug/send`, `/debug/check`) now return 404 in Production for security.
- **PWA Configuration**:
  - **iOS Optimization**: Explicit `apple-touch-icon-precomposed` link to fix 404 errors.
  - **Manifest**: Updated icons to use new opaque assets.

### Fixed
- **iOS Killed State**: Notifications now successfully arrive even when the app is swiped away (Force Quit).
- **Service Worker Conflict**: Removed aggressive lifecycle listeners in `firebase-messaging-sw.js` that caused reload loops.
- **Toggle State Sync**: Fixed optimistic UI glitches when toggling prayer alerts.
- **Location Data**: Fixed null `userLocation` in subscriptions, ensuring timezone-accurate prayer times.

---
## [1.4.0] - 2026-02-08

### Added
- **iOS Background Notifications Fix**: 
  - Reliable delivery of prayer alerts on iOS (Safari, Chrome, etc.)
  - Server-side notification triggering via Firebase Admin SDK
  - Scheduled delivery using Vercel Cron Jobs
  - APNS payload optimization for background wakeup and content-available
- **Hybrid Notification Approach**:
  - Daily server-side token sync (Vercel Hobby plan compatible)
  - Real-time client-side prayer time detection (every 5 seconds)
  - Seamless fallback between server-side health checks and client-side alerts
- **Advanced Notification Debugging**:
  - `scripts/test-notification.sh` for endpoint verification
  - Comprehensive documentation for iOS setup and troubleshooting
- **New Documentation**:
  - [IOS_NOTIFICATION_SETUP.md](docs/IOS_NOTIFICATION_SETUP.md)
  - [HYBRID_NOTIFICATION_APPROACH.md](docs/HYBRID_NOTIFICATION_APPROACH.md)
  - [VERCEL_CRON_WORKAROUND.md](docs/VERCEL_CRON_WORKAROUND.md)

### Changed
- **Cron Configuration**: Switched to daily sync schedule (0 4 * * *) to support Vercel Hobby plan
- **Prayer Alert API**: Refactored as a silent background sync job to keep tokens fresh
- **README**: Full update with iOS notification setup and versioning

### Technical
- Integrated `firebase-admin` SDK
- Implemented Base64 service account credential handling for secure Vercel deployment
- Configured dynamic `vercel.json` cron paths

---
## [1.3.0] - 2026-02-05

### Added
- **Smart Rate Limiting**: Limit pintar dengan auto-reset
  - Free users: 5 chat/hari
  - Muhsinin users: 25 chat/hari
  - **Instant Reset**: Upgrade ke Muhsinin langsung reset kuota ke 0 (dapat 25 chat baru) tanpa menunggu besok
- **Mentor AI Chat History**:
  - Riwayat chat kini tersimpan di local storage
  - Bisa melanjutkan percakapan antar sesi (refresh page tidak hilang)
  - Mendukung multi-session management
- **Streamlined AI Responses**:
  - Instruksi sistem baru untuk Gemini, Groq, dan OpenRouter
  - Jawaban lebih to-the-point tanpa basa-basi salam (kecuali disalamin duluan)
  - Tone lebih profesional namun tetap hangat sebagai "Mentor Spiritual"

### Changed
- **Translations**: Updated English & Indonesian settings translations to reflect new features
- **About Section**: Updated app improvements list in Settings page
- **README**: Detailed new feature capabilities and version bump

### Fixed
- Rate limit counter logic issue during tier upgrades

### Performance
- Optimized quota check logic to minimize unnecessary writes to storage

---
## [1.2.0] - 2026-02-05

### Added
- **Backend Architecture Readiness**:
  - **Drizzle ORM Integration**: Installed and configured for type-safe database access
  - **Database Schema**: Defined Users, Accounts (SSO), Sessions, and Bookmarks tables
  - **Repository Pattern**: Implemented `DbBookmarkRepository` for future migration from LocalStorage
  - **API Config**: Centralized external API constants to adhere to DRY principle
  - **NextAuth Preparation**: Schema ready for authenticating via Google/Apple
  
- **UX Polish & Performance**:
  - Hydration placeholders for Tasbih counter (prevents flash of default state)
  - Layout stabilization for HomeHeader (skeleton loading for profile data)
  - Shared bottom navigation padding utility (`pb-nav`) for consistent spacing across all pages
  - Reduced-motion support for users with motion sensitivity preferences


- **AI Assistant Rebranding**:
  - Renamed from "Tanya Ustadz" to "Nawaetu AI" (more inclusive & less sensitive)
  - Route updated: `/tanya-ustadz` → `/mentor-ai`
  - Function refactor: `askUstadz()` → `askMentor()`
  - System prompts updated to "Nawaetu AI - Asisten Muslim Digital"
  - Updated onboarding text and UI references

- **Cache & Storage Improvements**:
  - TTL + versioning for tafsir (7 days), last-read (7 days), prayer times (30 days)
  - Global cache cleanup in AppOverlays component
  - Comprehensive fetch timeout protection (15s default)

### Changed
- **Mobile UX**: 
  - Quote of the Day spacing reduced for better visual hierarchy
  - All page wrappers now use consistent `pb-nav` (6rem + safe-area-inset-bottom)
  - HomeHeader sections reserved minimum space to prevent layout shift
  
- **System Prompts**:
  - Removed "Jangan sebut dirimu Ustadz" instruction
  - Enhanced identity as "mentor spiritual"
  - Emphasis on educational support role

### Technical
- Added `prefers-reduced-motion` media query support
- Fetch timeout helper with AbortSignal.any() support
- Improved storage exception documentation for direct localStorage (Tasbih)
- NaN validation across Tasbih persistence layer
- Build: 0 errors, 9/9 tests passing, 4.6s compile time

### Fixed
- HomeHeader layout shifts during data hydration
- Tasbih counter flash before localStorage data loads
- Quote section spacing inconsistency
- Animation performance for users with motion sensitivity

### Performance
- No bundle size increase despite new features
- Decreased CLS (Cumulative Layout Shift) improvements
- Reduced paint operations with hydration guards

---

## [1.1.0] - 2026-02-05

### Added
- **Multi-language Support**: Full localization in Indonesian and English across all pages
  - All UI components now support language switching
  - Missions, settings, bookmarks, and Qibla pages fully localized
- **Enhanced Bookmark System**: 
  - Edit dialog with note-taking capability
  - Set verses as "Last Read" from bookmarks
  - Theme-aware UI with accent colors
- **About App Modal**: New informative modal in settings with:
  - Version information
  - What's New section
  - Feature highlights
  - App statistics
- **Theme System Improvements**:
  - All pages now respect active theme colors
  - Dynamic CSS variables for consistent theming
  - Quote of the Day card theme integration
  - Tasbih page full theme support
  - Settings page comprehensive theme alignment
  - Qibla page theme colors

### Changed
- **Mission System**: Complete localization with dynamic translation keys
  - All 28+ missions now support multiple languages
  - Hukum labels (Wajib, Sunnah) localized
  - Completion options text localized
- **Tasbih Counter**:
  - Presets now dynamically generated based on language
  - Changed from label-based to ID-based tracking
  - All action buttons localized
  - Streak icon uses theme accent color
- **Settings Page**: Redesigned About section with compact card + modal
- **Bookmark Page**: Full localization of all text elements

### Fixed
- Hydration error in About modal (nested h2 tags)
- Hardcoded color classes replaced with theme CSS variables
- Storage migration for Tasbih presets (backward compatible)

### Technical
- Updated package name from "ramadhan-app" to "nawaetu"
- Improved translation system with 150+ new keys
- Enhanced component architecture with better separation of concerns

## [1.0.0] - 2026-01-15

### Added
- Initial release
- Prayer times calculation
- Qibla direction finder
- Digital Quran reader with 114 surahs
- Daily missions system with gamification
- Tasbih counter with presets
- AI assistant (Tanya Ustadz)
- Multiple calculation methods
- Dark mode support
- Progressive Web App (PWA) capabilities
- Notification system for prayer times

---

[1.2.0]: https://github.com/hadianr/nawaetu/releases/tag/v1.2.0
[1.1.0]: https://github.com/hadianr/nawaetu/releases/tag/v1.1.0
[1.0.0]: https://github.com/hadianr/nawaetu/releases/tag/v1.0.0
