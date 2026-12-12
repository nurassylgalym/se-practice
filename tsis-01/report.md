# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Galym Nurassyl
**Group:** CSCI2208
**Date:** 2026-12-08

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Claude desktop app, Cowork mode (agentic: it writes files, runs a shell and a headless browser, commits through the GitHub connector). Plan: Claude Pro/Max subscription (paid; held before this course, not bought for this TSIS); see the note below |
| Assistant (tool) | Claude (Anthropic), Cowork mode; one review sub-agent of the same model (§8.2) |
| Exact model (with its version, or `not displayed`) | claude-opus-5-5 |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Static HTML5 + one CSS file + vanilla JavaScript (no framework, no build step, no npm packages); Apache `.htaccess` on the host; fonts Rubik Mono One, Rubik and IBM Plex Mono from Google Fonts |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (`kk`), Russian (`ru`), English (`en`) |
| Hosting (InfinityFree, the subdomain) | InfinityFree free plan, subdomain `nurassyl-galym.infinityfreeapp.com` (no student ID in it), free SSL |

Plan note: I already had a paid Claude subscription and used it as my platform instead of the free
tokens of Bolt.new. I did not buy it for this TSIS, and no host or domain was bought. Because the
plan is not a free one, check L1 stays FAIL and is reported in §9.3. The design concept was made
earlier on a Claude Design canvas (variant "Berlin", chosen by me and approved by the teacher in
Teams on 7 Dec).

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Teachers and classmates at KBTU SITE; recruiters and internship coordinators; students from CIS countries who know my Guide For Applicants project |
| User goals | Find out in one screen who I am and what I study; see my projects, roles and years; read it in Kazakh, Russian or English; contact me without needing my phone number |
| Scope | A one-page portfolio (hero, lineup, projects and awards, gallery, contact) plus a privacy page and a 404 page, in three languages, desktop and mobile, on a free InfinityFree subdomain over HTTPS |
| Constraints | Free tools only; static hosting (InfinityFree: no Node, PHP `mail()` disabled on the free plan); no student ID, phone, address, grades or documents; deadline 11 Dec 2026; the Berlin design already approved |
| Risks | Machine-like translations; oversharing in photos (faces of other people, EXIF location); Kazakh letters missing in a display font; InfinityFree SSL delay; AI inventing achievements I do not have |
| Exclusions | No login, no blog, no CMS, no database, no analytics or cookies, no comments, no downloadable CV or certificates |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The home page shows my full name, a one-paragraph introduction, my motto sticker and the languages I speak in the first screen |
| FR-02 | A "Lineup" section lists my roles: study, work and student leadership |
| FR-03 | A "Projects & Awards" section shows 6 cards, each with a number, type and years, title and a one-sentence description |
| FR-04 | A gallery page (`gallery.html`) shows my photographs with a caption in the current language; the home page shows three photos I chose (childhood, Paris, Berlin) and a button to the gallery; a photo that fails to load leaves a labelled frame, not a broken icon |
| FR-05 | A "Contact" section gives my GitHub and public e-mail, and a contact form (name, e-mail, message) that validates the input and sends the message to my e-mail (through FormSubmit since 12 Dec; at launch it opened the visitor's mail app); if sending fails, it offers the mail app and Gmail with the message prefilled |
| FR-06 | A KK / RU / EN switch is on every page and keeps the visitor on the same page and section |
| FR-07 | A privacy page states what the site publishes and collects (nothing) and how the site was made with AI |
| FR-08 | The chosen language is remembered for the next visit, and a link with `?lang=kk|ru|en` opens that language directly |
| FR-09 | A missing address shows a custom 404 page in the current language with a link back home |
| FR-10 | The main navigation links to every section; a "skip to content" link is the first focusable element |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | No horizontal scrolling at any width from 320 px to 1920 px; at ≤ 760 px the grids become one column and the navigation wraps |
| NFR-02 | Accessibility | WCAG 2.1 AA: text contrast ≥ 4.5:1, every function usable by keyboard with a visible focus, every image with `alt`; axe-core reports 0 serious or critical violations |
| NFR-03 | Usability | A first-time visitor reaches any section in ≤ 2 clicks and changes language in 1 click; touch targets ≥ 44 × 44 px |
| NFR-04 | Privacy | No student ID, phone, home address, grades or documents anywhere in `site/` or the URL; photographs published without EXIF/GPS data; no cookies, analytics or third-party trackers |
| NFR-05 | Security | HTTPS only (HTTP redirects to HTTPS); security headers set (Content-Security-Policy, X-Content-Type-Options, Referrer-Policy, X-Frame-Options); no secrets in the repository; no `innerHTML` with user input |
| NFR-06 | Performance | The home page without photographs weighs < 300 KB of own files; each photograph ≤ 350 KB and lazy-loaded; Lighthouse performance ≥ 85 on mobile |
| NFR-07 | Maintainability | All visible texts live in `lang/kk.js`, `lang/ru.js`, `lang/en.js` with identical keys; no build step; `AGENTS.md` documents scope, commands and conventions; an automated script checks that the three language files have the same keys |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a recruiter I want to see who Nurassyl is in the first screen so that I can decide quickly whether to read further |
| US-02 | As a Kazakh-speaking visitor I want to switch the site to Kazakh without losing my place so that I can read it in my language |
| US-03 | As a visitor on a phone I want the site to fit my screen so that I do not have to zoom or scroll sideways |
| US-04 | As a student from a CIS country I want to see Nurassyl's projects with his role and years so that I know what he has really done |
| US-05 | As a visitor I want to write to Nurassyl from the site so that I can contact him without searching for his details |
| US-06 | As a keyboard or screen-reader user I want to move through the site without a mouse so that I can use it like everyone else |
| US-07 | As Nurassyl (the owner) I want a clear privacy page so that visitors know what is and is not published or collected |
| US-08 | As a visitor who follows a broken link I want a helpful error page so that I can get back to the site |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | the home page at 1440 × 900 in any language | it finishes loading | my name, "KBTU · Information Systems" in the introduction and the motto sticker are visible without scrolling |
| AC-02 | US-02 | `privacy.html` open in English, scrolled down | I click "KK" | the same page reloads in Kazakh, `<html lang="kk">`, the title is in Kazakh and the URL still points to `privacy.html` |
| AC-03 | US-03 | a 375 × 812 phone viewport | I scroll the whole home page | the page is never wider than the screen and every navigation link can be reached |
| AC-04 | US-04 | the Projects & Awards section | I read it in any language | there are 6 cards and each one shows a number, a type with years, a title and a description |
| AC-05 | US-05 | the contact form | I submit it with an empty name or an invalid e-mail | an error message in the current language appears next to the field, focus moves to it and no mail app opens |
| AC-06 | US-05 | the contact form filled with a valid name, e-mail and a message of 10+ characters | I submit it | the message is sent to my public e-mail and a confirmation appears; if sending fails, "Mail app" and "Gmail" links with the subject and message prefilled appear instead |
| AC-07 | US-06 | the home page and only a keyboard | I press Tab from the top | the first focus is "Skip to content", every link and button receives a visible focus in order, and the form can be sent |
| AC-08 | US-07 | any page | I open "Privacy" from the footer | the privacy page opens in the current language and says what is published, that nothing is collected and how AI was used |
| AC-09 | US-08 | a non-existent address on the site | I open it | a 404 page in my language explains the error and links back to the home page |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Requirements, privacy decisions, design and UML | all | must | 1 | done |
| Page skeleton: hero, lineup, projects, contact, footer (semantic HTML) | US-01, US-04, FR-01–FR-03, FR-10 | must | 1 | done |
| Three language files and the switch that keeps the page | US-02, FR-06, FR-08, NFR-07 | must | 1 | done |
| Responsive layout down to 320 px | US-03, NFR-01 | must | 1 | done |
| Contact form with validation in three languages | US-05, FR-05 | must | 2 | done |
| Privacy page and 404 page | US-07, US-08, FR-07, FR-09 | must | 2 | done |
| Accessibility pass (skip link, focus, contrast, reduced motion) | US-06, NFR-02, NFR-03 | must | 2 | done |
| Tests, automated checks, agentic review and its corrections | NFR-02, NFR-05, NFR-07 | must | 2 | done |
| Gallery page with my own photos (EXIF removed) | FR-04, NFR-04, NFR-06 | should | 3 | done (20 photos, in time order) |
| Truck Run mini game on its own page (owner request after launch) | NFR-01, NFR-02 | could | after launch | done (T-27) |
| Deployment on InfinityFree with HTTPS and security headers | NFR-05 | must | 3 | done |
| Extra language (Turkish) | — | could | later | not planned |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-08 | 1540766 | — | Baseline, 10 FR, 7 NFR, 8 stories with 9 Given/When/Then criteria, backlog in 3 iterations; content inventory, 13 personal details classified, five risks, contact method |
| CP2 Design | 2026-12-08 | 3d55509, 15efacb | — | Sitemap, desktop and mobile wireframes (SVG), sequence diagram of the language switch and component diagram (PlantUML), architecture, 4 design decisions, licences; fonts changed to ones with all Kazakh letters |
| CP3 Prototype | 2026-12-08 | 4f74af6 | Teacher (Teams, 7 Dec): is a portfolio design OK as a personal site? — "Example you provided is okay" | First AI output committed unchanged: 3 pages, CSS, i18n engine, kk/ru/en texts, contact form, README, AGENTS.md; §5 first prompt |
| CP4 Quality | 2026-12-08 | 5b675bc .. 21f1fb2 | — | 21 executed tests (16/18 on the first output → 21/21), axe 0 violations, html-validate clean, Lighthouse 100/100/96/100; agentic review with 5 accepted, 2 corrected, 3 rejected; §6–§8 and ai-evidence.md with 6 exchanges |
| CP5 Launch | 2026-12-08 | 6957110 | — | Deployed to https://nurassyl-galym.infinityfreeapp.com (InfinityFree, HTTPS, headers working); deployed tests T-22–T-26; launch and language screenshots; §9 launch record, §9.3 known fails, reflection; then the user test (§7.4) and its fixes in f50d681 .. 9d11445, cache fixes 94187ce .. 03ca1eb (NG logo, Info/Contacts, Latin VDU/KBTU, better kk/ru, always-moving ticker, favicon), redeployed; then the owner's second round in 30f4cb2 .. 37896dc (gallery as its own page with my photos in time order, 20 after the last batch, Mail app + Gmail links instead of a mailto that did nothing on Windows, "Диспетчер" / "Перспективный инженер" in ru/kk, Astana captions, the Truck Run game on game.html with T-27, then made easier after my own play test: smaller cars and truck, about a second between rows, never two blocked lanes twice in a row; home gallery shows childhood, Paris and Berlin; on 12 Dec the contact form sends through FormSubmit and the diagrams got rendered SVG and Mermaid copies), redeployed; release tag tsis-01-release |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Hero: name, introduction, motto sticker, spoken languages | yes | yes | yes | Written by me (Nurassyl Galym); the motto is a well-known phrase, quoted without attribution to a character | My own text; a short common phrase |
| Running ticker (name, major, languages, Astana → Kaunas → Almaty) | yes | yes | yes | My own facts | My own text |
| Lineup: VDU & KBTU student, Amazon dispatch, DevOps, Head of SITE Senate, … | yes | yes | yes | My own roles | My own text |
| Projects & Awards: SAT, IELTS, Elbasy Medali, MCG Education, Guide For Applicants, Horrors of Innocent | yes | yes | yes | My own results and projects | My own text; no certificate files published |
| Gallery: 20 photographs in time order (childhood, KTL years, friends, Almaty, trips, KBTU) | n/a | n/a | n/a | Photos of me from my own phone, chosen by me | My own photos; strangers only small in the background; the group photo with four friends is published because they agreed; the photo with one friend is not, until he agrees |
| Gallery captions (what · where) and alt texts | yes | yes | yes | Written with Claude from my list of places, checked by me | My own text |
| Contact: GitHub username and public e-mail; contact form labels and messages | yes | yes | yes | My own accounts | My own text |
| Privacy page and "How this site was made" | yes | yes | yes | Written with Claude, checked by me | My own text |
| Fonts: Rubik Mono One, Rubik, IBM Plex Mono | n/a | n/a | n/a | Google Fonts (Hubert & Fischer; IBM) | SIL Open Font License 1.1 |
| Icons (arrow →, ✕) | n/a | n/a | n/a | Unicode characters, no icon set | no licence needed |
| Design: Berlin poster-wall variant | n/a | n/a | n/a | Made with Claude Design on 6–7 Dec 2026, chosen and edited by me | My own design, not a template |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Full name Nurassyl Galym | public | It is a portfolio; the name is what people search for |
| University, major, previous university (VDU, Kaunas) | public | Education is the core of the site |
| Cities: Astana, Kaunas, Almaty | public | Only cities, no address; they explain my path |
| E-mail (Gmail) | public | One contact channel I control; I can change it if spam appears |
| GitHub username | public | Shows my code, already public |
| SAT and IELTS scores, Elbasy Medali | public | Standardised results I chose to share; they are not university grades and no certificate file is published |
| Student ID | omitted | Forbidden by the brief; it is also not in the subdomain |
| Phone number | omitted | Not needed: e-mail and the form are enough |
| Home address | omitted | Not needed, a safety risk |
| University grades, GPA, transcripts, certificates as files | omitted | Forbidden by the brief |
| Date of birth, age | omitted | Not needed for a portfolio |
| Photo with one friend | omitted | Sent for the gallery, but not published until he agrees (§3.2 rule: permission first). The group photo with four friends was published after all four said yes |
| Location data inside photos (EXIF/GPS) | omitted | Removed from every photo before upload |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | A photo shows a document, a street sign near home or a friend's face; EXIF keeps GPS coordinates | Only photos I choose; nobody else recognisable; EXIF stripped before upload (and checked again on the processed files); no phone, address, ID or grades anywhere; the checker's W3 passes |
| Copyright | Using a photo or icon from the internet, or a font without a licence | Only my own photos; fonts under OFL 1.1 from Google Fonts; no template; Unicode arrows instead of an icon set |
| False claims | The AI "improves" my profile with an award, a skill level or a job I do not have | Every sentence checked against my real CV; the AI was told "no invented facts"; the agentic review searched for unsupported claims (§8.3) |
| Bias in generated text | Generated text sounds like a generic boastful ad, or the Kazakh text is a weak calque from English | Texts kept short and factual, with no adjectives about myself that I would not say out loud; the Kazakh and Russian versions are reviewed by me, line by line, before launch (§6.2) |
| Account security | Someone takes over my InfinityFree, GitHub or e-mail account and changes the site | Unique passwords and two-factor sign-in for GitHub, Gmail and InfinityFree; no credentials in the repository; the site has no login of its own, so there is nothing to brute-force |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

A public e-mail link and a contact form, plus a link to my GitHub profile. At launch the form opened
the visitor's own mail app (`mailto:`). On 12 Dec, at my request, it started sending the message
straight to my e-mail through FormSubmit (formsubmit.co: free, no account, no API key, the address
in the request is the public one anyway); the mail app and Gmail links stay as the fallback. There is
still no server-side script of my own, so the site stores nothing about the visitor and has no
database to leak; the privacy page names FormSubmit as the service that carries the message. My phone number and address are not
needed for any of this. The e-mail is one I control and can replace if it attracts spam.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
/                       index.html  (one long page, anchors)
├── #top                hero: name, introduction, motto sticker, spoken languages
├── #info               roles (study, work, leadership); was #lineup until the user test
├── #projects           Projects & Awards: 6 cards
├── #gallery            preview: 3 photographs + button "Open the gallery"
└── #contact            "door policy" text, contact form, GitHub, e-mail
/gallery.html           all photographs with captions (added after the user test)
/game.html              Truck Run, a small lane game (added at the owner's request after launch)
/privacy.html           privacy statement + how this site was made (AI disclosure)
/404.html               not found (served by .htaccess ErrorDocument)
every page: ?lang=kk | ?lang=ru | ?lang=en  (the same page in another language)
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | `design/wireframe-desktop.svg` (1440 px wide) |
| Mobile | `design/wireframe-mobile.svg` (375 px wide) |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | sequence | `design/language-switch-sequence.puml`; rendered: `language-switch-sequence.svg` and Mermaid in `design/README.md` |
| Behaviour | sequence | `design/contact-form-sequence.mmd`; rendered: `contact-form-sequence.svg` and Mermaid in `design/README.md` (added with FormSubmit) |
| Structure | component | `design/components.puml`; rendered: `components.svg` and Mermaid in `design/README.md` |

GitHub does not draw PlantUML, so every diagram also has a Mermaid copy in `design/README.md` (GitHub
draws it on the page) and an SVG made with Mermaid CLI.

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | Five static HTML pages (`index.html`, `gallery.html`, `game.html`, `privacy.html`, `404.html`) that share one stylesheet `assets/css/style.css`, one translation engine `assets/js/i18n.js`, the page behaviour `assets/js/main.js` (contact form, gallery) and the gallery data `assets/js/gallery.js` (file, size, alt and caption per language) and the game `assets/js/game.js` (canvas, keys, buttons and taps) |
| Navigation | A top bar with anchor links to the four sections of the home page, a skip link, a footer link to the privacy page; inner pages link back to the home sections (`index.html#projects`) |
| Language switching | Every text element carries `data-i18n="key"`; `lang/kk.js`, `lang/ru.js`, `lang/en.js` hold one object each with the same keys. `i18n.js` picks the language (`?lang=` → saved choice → browser language → English), fills the texts, sets `<html lang>`, the title and the meta description, and rewrites the KK / RU / EN links to the same path and `#hash` with another `?lang=`, so the visitor stays on the same page and section |
| Storage | No database and no server code. Only the chosen language code and the best game distance are kept in the visitor's own `localStorage`; the contact form stores nothing: it hands the message to FormSubmit, which e-mails it to me, and falls back to the visitor's mail app or Gmail (`mailto:`) |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | One HTML file per page with all texts in `lang/*.js` objects, filled in by JavaScript | Three copies of every page (`/kk/`, `/ru/`, `/en/`) | One place to change each text and identical structure in all languages; but without JavaScript the visitor sees only the English fallback text written in the HTML, and search engines index English first |
| 2 | Contact form that opens the visitor's mail app (`mailto:`) | A PHP form that sends mail from the server | No server code, no spam relay, no stored messages and nothing to secure; but the visitor needs a configured mail app, and InfinityFree's free plan blocks PHP `mail()` anyway. Revised on 12 Dec: the form now sends through FormSubmit (`fetch` POST, `connect-src` allows only formsubmit.co, a hidden honeypot field against bots), `mailto:`/Gmail kept as the fallback |
| 3 | Static HTML/CSS/JS with no framework and no build step | React + Vite, or Bootstrap | Tiny, fast, every line explainable at the defence and uploadable as is to InfinityFree; but repeated header/footer markup in three pages and no component reuse |
| 4 | Fonts with every Kazakh letter: body text in IBM Plex Mono instead of the JetBrains Mono of the design canvas; headings in Rubik Mono One, but on Kazakh pages in Rubik Black (900). Loaded from Google Fonts | Keep JetBrains Mono and Rubik Mono One everywhere, or self-host the files | Checked the font files: JetBrains Mono lacks ә ғ қ ң ұ һ and Rubik Mono One lacks ә ғ қ ң ө ұ ү һ, so Kazakh words would mix two fonts. Plex Mono and Rubik have them all; the price is a slightly different look on Kazakh headings, and the visitor's browser contacts Google (stated on the privacy page) |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| Rubik Mono One (Google Fonts) | headings, numbers, sticker | SIL Open Font License 1.1 |
| Rubik, weight 900 (Google Fonts) | headings on Kazakh pages | SIL Open Font License 1.1 |
| IBM Plex Mono (Google Fonts) | body text, navigation, form | SIL Open Font License 1.1 |
| Berlin design concept (Claude Design canvas, my own project) | the whole visual style | my own design, made with Claude; no third-party template |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** 4f74af6

The exact initial prompt:

```text
[attached: TSIS_01.zip, TSIS_01_Handout.docx; the Berlin design canvas open in the Claude app]

TSIS 01: Personal Website
Due December 11, 2026 11:59 PM•Multiple submissions allowed
TSIS (8%)
[... the full assignment text from Teams, pasted unchanged: see ai-evidence.md, Exchange 2 ...]
Reference materials
у тебя есть доступ к компу и гитхабу
ты должен сам все сделать и уже вернуться ко мне с ссылкой на PR и сайт
дизайн мы уже придумали, делай разработку

скажи кстати какого форматы фотки нужны в часть галереи
```

Context the assistant had with this prompt: the approved Berlin design canvas (`Berlin.dc.html`, with
all my texts), the TSIS README and checker from the zip, and my report §2–§4 (requirements, privacy
decisions, design) written before any code. Follow-up in the same turn: "делай максимально просто …
чтобы код был максимально чистым и простым … пусть будет readable".

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Read every file; `site/.gitkeep` left over from the template removed; `aria-live` on the three field-error paragraphs removed (focus already moves there, errors were announced twice); the unused `maxlength="120"` on the name field removed (the code limit is 80) |
| Placeholder text | Searched for "Lorem", "John Doe", "[", "TODO", "+ PHOTO", "[public e-mail]": the design canvas placeholders "+ PHOTO" and "[Caption · place · year]" were not carried over; the empty gallery frames stay until my photos arrive; the line "Photos are being added." was removed after the user test |
| Fabricated claims | Every card and lineup role compared with my CV; the review agent flagged the lineup wording (finding #2), which I check myself before launch (§9.1 known limitations) |
| Exposed secrets | `grep -riE "key|token|secret|password"` in `site/`: none; no `.env`; the checker's W2 key scan passes |
| Unnecessary packages | None: no `package.json`, no `node_modules`, no framework or library on the site; Playwright and axe-core are used only by the test script on the developer machine and are not in `site/` |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Menu: projects | navigation | Жобалар мен марапаттар | Проекты и награды | Projects & Awards |
| Menu: contacts | navigation | Байланыс | Контакты | Contacts |
| Menu: info | navigation | Ақпарат | Инфо | Info |
| Skip link | navigation | Мазмұнға өту | Перейти к содержимому | Skip to content |
| Footer link | navigation | Құпиялылық және сайт қалай жасалды | Конфиденциальность и как сделан сайт | Privacy & how this site was made |
| Form button | button | Хатты дайындау | Подготовить письмо | Prepare the message |
| Empty name | validation | Атыңызды жазыңыз. | Введите ваше имя. | Please enter your name. |
| Wrong e-mail | validation | Дұрыс e-mail жазыңыз, мысалы name@example.com. | Введите корректный e-mail, например name@example.com. | Enter a valid e-mail, for example name@example.com. |
| Short message | validation | Хабарлама тым қысқа (кемінде 10 таңба). | Сообщение слишком короткое (минимум 10 символов). | The message is too short (at least 10 characters). |
| Home page title | metadata | Нұрасыл Ғалым — ҚБТУ студенті, жобалар және байланыс | Нурасыл Галым — студент КБТУ, проекты и контакты | Nurassyl Galym — student, builder, KBTU |
| Meta description | metadata | Нұрасыл Ғалым Алматыдағы ҚБТУ-да ақпараттық жүйелерді оқиды. … | Нурасыл Галым изучает информационные системы в КБТУ, Алматы. … | Nurassyl Galym studies information systems at KBTU in Almaty. … |
| Introduction | content | Алматыдағы ҚБТУ-да ақпараттық жүйелерді оқимын. … | Изучаю информационные системы в КБТУ, в Алматы. … | I study information systems at KBTU in Almaty. … |
| Motto sticker | content | Үлкен күш — үлкен жауапкершілік / күш, ықпал, әдеп | С большой силой приходит большая ответственность / сила, влияние, этика | With great power comes great responsibility / strength, influence, ethics |
| 404 heading | content | Бет табылмады | Страница не найдена | Page not found |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Claude (claude-opus-5-5) drafted all three files from my English and Russian texts; I read `lang/kk.js` and `lang/ru.js` line by line against `lang/en.js` before launch. `tools/check-i18n.js` proves the three files have the same keys (83 at launch, 103 now), no empty value, and that every `data-i18n` key in the pages exists |
| How the switch keeps the visitor on the same page | `i18n.js` rewrites each KK / RU / EN link to `location.pathname + "?lang=xx" + location.hash`, so `privacy.html#…` stays `privacy.html#…`; the hash is updated on `hashchange`; tests T-02, T-03 |
| `lang` attribute per language | `<html lang="kk">`, `<html lang="ru">`, `<html lang="en">` set on every page by `i18n.js` (English in the static HTML); each switch link also has `lang` and `hreflang` |
| UTF-8 and Kazakh letters checked on the deployed site | `<meta charset="utf-8">` on every page; files saved as UTF-8; Kazakh letters ә ғ қ ң ө ұ ү һ і render in Rubik and IBM Plex Mono (font coverage checked with fontTools); on the public URL: see §9.2 |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, NFR-01 | T-07 | PASS |
| AC-02 | FR-06, FR-08 | T-02, T-03, T-04, T-25 | PASS |
| AC-03 | NFR-01, FR-10 | T-05, T-06, T-21, T-26 | PASS |
| AC-04 | FR-03 | T-08 | PASS |
| AC-05 | FR-05, NFR-02 | T-09, T-10 | PASS |
| AC-06 | FR-05 | T-11, T-20 | PASS |
| AC-07 | FR-10, NFR-02, NFR-03 | T-13, T-12 | PASS |
| AC-08 | FR-07, FR-06 | T-19 | PASS |
| AC-09 | FR-09 | T-15, T-20, T-23 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

All tests are automated in `site/tools/e2e-tests.js` (Playwright + axe-core) and were run with
`node tools/e2e-tests.js`. The first run on the unchanged first output gave **16/18 PASS**: T-11 and
T-12 failed (see §8.3 and ai-evidence Exchanges 4–5). The table shows the run after the corrections. T-22–T-26 were run on the public URL after the launch, from my own browser (Chrome on Windows and the Claude desktop browser), with the checks written as JavaScript in the page.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Click Info, Projects & Awards, Contacts, then Gallery in the top bar | Sections scroll to the top; Gallery opens gallery.html | 3/3 sections at top (< 5 px); gallery.html with 20 photos | PASS | local, Chromium 158, 1440×900 |
| T-02 | language switching | Open privacy.html?lang=en, click KK | Same page, lang="kk", Kazakh title | /privacy.html?lang=kk, lang="kk", "Құпиялылық және сайт қалай жасалды — Нұрасыл Ғалым" | PASS | local, Chromium 158 |
| T-03 | language switching | Open index.html#projects, click RU | Link keeps #projects, heading in Russian | href /index.html?lang=ru#projects, "Проекты и награды" | PASS | local, Chromium 158 |
| T-04 | language switching | Choose kk, then open privacy.html with no ?lang | Opens in Kazakh | lang="kk" | PASS | local, Chromium 158 |
| T-05 | responsive layout | iPhone 13 (390 px): index, privacy, 404 in kk/ru/en | No sideways scroll; 4 nav links on screen | 9/9 pages fit; 4/4 links visible | PASS | local, Chromium 158, iPhone 13 profile |
| T-06 | responsive layout | 320 px and 1920 px, index in kk/ru/en | No sideways scroll | fits at both widths | PASS | local, Chromium 158 |
| T-07 | responsive layout | 1440×900, index in kk/ru/en | Name, intro, sticker above the fold | all three inside 900 px | PASS | local, Chromium 158 |
| T-08 | navigation | Read the 6 project cards in kk/ru/en | 6 cards, 4 filled parts each | 6 × 4 filled in all languages | PASS | local, Chromium 158 |
| T-09 | forms | Kazakh page, submit the empty form | Kazakh error, focus on Name, no mail app | "Атыңызды жазыңыз.", focus #name | PASS | local, Chromium 158 |
| T-10 | forms | Russian page: e-mail "not-an-email", message of 1001 characters | Two Russian errors | "Введите корректный e-mail…" / "Сообщение слишком длинное…" | PASS | local, Chromium 158 |
| T-11 | forms | Valid name, e-mail, message; submit (FormSubmit answered by a test route: first success, then an error) | Success: name, e-mail, message sent, "Message sent", form cleared. Error: "Mail app" (mailto:) and "Gmail" links with my address, subject and body | sent {name, email, message}; "Message sent. I will reply…"; form empty; then mailto:nurassylg123@gmail.com?subject=…&body=Hello%2C… and the Gmail link (first output: FAIL, URL not observable; after launch: the mail app did not open on Windows → the two links; on 12 Dec: direct sending; this test also found that `.send-choice { display: flex }` beat the `hidden` attribute, so the links had been visible all the time → `.send-choice[hidden]` rule) | PASS | local, Chromium 158 |
| T-12 | accessibility | axe-core 4.14.1 on 3 pages × 3 languages | 0 serious/critical | 0 violations of any level (first output: 9 × serious label-content-name-mismatch) | PASS | local, Chromium 158 |
| T-13 | accessibility | Keyboard only: Tab from the top to the submit button | Skip link first, visible focus | skip link first; 13 stops with outline; submit reached | PASS | local, Chromium 158 |
| T-14 | links | Request every internal href/src of index and privacy | 200; externals only GitHub, mailto, Google Fonts | 15 internal URLs → 200 | PASS | local, Chromium 158 |
| T-15 | error handling | Choose ru, open /no/such/page | HTTP 404, Russian 404 page, link home | 404, "Страница не найдена", /index.html | PASS | local server imitating .htaccess |
| T-16 | error handling | Gallery entry with a missing file | Frame with a text, no broken-image icon | "This photo could not be loaded." | PASS | local, Chromium 158 |
| T-17 | browser compatibility | JavaScript disabled, open index | English fallback, form hidden, links usable | "Projects & Awards", lang="en", form hidden | PASS | local, Chromium 158, JS off |
| T-18 | accessibility | privacy.html (ru) with prefers-reduced-motion on | Ticker keeps moving slowly (90 s), is aria-hidden, has no button (owner's choice after the user test) | animation "ticker" 90s; aria-hidden; no button | PASS | local, Chromium 158 |
| T-19 | navigation | Footer Privacy link from index in kk/ru/en | privacy.html in the same language | three headings in kk, ru, en | PASS | local, Chromium 158 |
| T-20 | forms | Kazakh text in the form with no connection to FormSubmit; then 404 → home link | Fallback links appear; Kazakh survives encoding; home in kk | subject and body intact; home in "kk" | PASS | local, Chromium 158 |
| T-21 | browser compatibility | iPhone 13 and Pixel 7 profiles: layout + switch | Fits; switch works | both OK (engine is Chromium only) | PASS | local, Chromium 158 |
| T-27 | game | game.html (ru): Start, ← and → , let a car hit the truck, reload | Start screen closes; crash shows the distance; best distance kept after reload; no page errors | "Авария! Ты проехал 0.2 км.", best 0.2 km after reload, 0 page errors | PASS | local, Chromium 158 |
| T-22 | deployed-site | Open http://nurassyl-galym.infinityfreeapp.com/privacy.html | Ends on HTTPS, same page | https: /privacy.html | PASS | public URL, Chrome on Windows (my laptop) |
| T-23 | deployed-site | Fetch every page and asset on the public URL; /no/such/page | 200 for each file; 404 for the missing page | 5 pages + 7 assets → 200; /no/such/page → 404 with the 404 page | PASS | public URL, Chrome on Windows |
| T-24 | deployed-site | Read the response headers of /index.html | HSTS, CSP, nosniff, DENY, Referrer-Policy, Permissions-Policy present | all six present with the values of .htaccess | PASS | public URL, Chrome on Windows |
| T-25 | deployed-site | ?lang=kk, ?lang=ru#projects, ?lang=en on the public URL; submit the empty form in kk | lang and title per language; Kazakh letters in the right fonts; Kazakh error | kk/ru/en lang + titles correct; document.fonts.check for ә қ in Rubik 900 and IBM Plex Mono = true; "Атыңызды жазыңыз." | PASS | public URL, Chrome on Windows, 1440 px |
| T-26 | deployed-site | Public URL in a 375×812 phone viewport (ru); every nav link; console | No sideways scroll, links on screen, no console errors | width 375, no sideways scroll, 4/4 links, 0 console errors; nav links scroll to their sections on desktop | PASS | public URL, Claude desktop browser, mobile emulation |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| Playwright e2e (`site/tools/e2e-tests.js`) | 22 local tests above (T-01–T-21, T-27) | 22/22 PASS (first output: 16/18; T-27 added with the game) |
| axe-core 4.14.1 (inside T-12) | WCAG rules on every page × 3 languages (4 pages + 404 since the gallery and game pages) | 0 violations (first output: 9 serious) |
| html-validate 10 (recommended rules) | HTML of index, privacy, 404 | first run 3 errors (`doctype-style`: lowercase doctype), fixed; second run 0 problems |
| Lighthouse 13 (mobile and desktop presets), index.html?lang=kk, local | performance, accessibility, best practices, SEO | mobile 100 / 100 / 96 / 100; desktop 100 / 100 / 96 / 100 |
| `tools/check-i18n.js` | same keys in kk, ru, en; no empty texts; page keys exist | OK: 83 keys at launch; 103 after the gallery and game pages |

```text
$ node tools/check-i18n.js
OK: 103 keys in kk, ru, en; all page keys exist      (83 at launch)

$ npx html-validate index.html privacy.html 404.html      (first run)
index.html    1:1  error  DOCTYPE should be uppercase  doctype-style
privacy.html  1:1  error  DOCTYPE should be uppercase  doctype-style
404.html      1:1  error  DOCTYPE should be uppercase  doctype-style
✖ 3 problems (3 errors, 0 warnings)
$ npx html-validate index.html privacy.html 404.html      (after the fix)
(no output, exit code 0)

$ npx lighthouse http://localhost:8765/index.html?lang=kk
mobile  Performance 100 | Accessibility 100 | Best Practices 96 | SEO 100
desktop Performance 100 | Accessibility 100 | Best Practices 96 | SEO 100
Best Practices 96: errors-in-console — the test machine cannot reach Google Fonts, so the font
requests failed; total page weight 48 KiB, LCP 1.4 s (mobile)

$ node tools/e2e-tests.js
22/22 PASS   (local server, Chromium 158.0.8127.107)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| A classmate (KBTU student) | Opened the public URL on a Windows laptop, read every section in English, Russian and Kazakh, used the menu, looked at the browser tab | The moving line at the top did not move at all; the Pause button next to it looked strange; "Lineup" and "Door policy" were unclear as section names; KBTU and VDU were written in Cyrillic in the ru/kk versions; some Russian and Kazakh phrases sounded like a translation; "Photos are being added." looked unfinished; the dot after "NG" in the logo; the site had no tab icon | Cause of the ticker: Windows "animation effects" off = `prefers-reduced-motion`, which my CSS used to stop it; now it always moves slowly (90 s) and the button is gone. "Lineup" → "Info", "Door policy" → "Contacts" (kk/ru translated); university names always Latin (VDU, KBTU); kk/ru texts rewritten more naturally; the "being added" line removed; "NG." → "NG"; favicon "NG" (yellow on black) added. Tests T-01, T-18 updated, 21/21 PASS; redeployed |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | done | `.htaccess`: redirect HTTP → HTTPS (checks `HTTPS` and `X-Forwarded-Proto`), HSTS header; on the public URL http:// ends on https:// and the headers are present (T-22, T-24) |
| Input validation | done | `main.js` `validate()`: name 1–80 chars, e-mail pattern, message 10–1000 chars, errors per field in the visitor's language (T-09, T-10, T-20); the values are sent as JSON to FormSubmit or URL-encoded into the fallback `mailto:`, never inserted as HTML |
| Secret handling | no secrets exist | no server code, no keys, no `.env`; checker W2 passes; hosting and GitHub passwords are only in my password manager |
| Authentication (`none`, or the threat model) | none | the site is public and read-only, nothing private is behind it; no login means nothing to attack there |
| Graceful failure | done | broken photo → labelled frame (T-16); unknown URL → 404 page (T-15); JavaScript off → English text, form hidden, mail/GitHub links still work (T-17); localStorage blocked → language still works, just not remembered (`try/catch` in `i18n.js`) |
| Backup of source files | done | the whole source is in Git on GitHub (`tsis-01` branch + tag); InfinityFree holds only a copy |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | report.md §2–§3 were written first; the review agent got the path to §2.2–§2.3 and the IDs FR-01..FR-10, NFR-01..NFR-07, AC-01..AC-09; the testing prompt (Exchange 3) listed every AC |
| Repository map | the TSIS README §3 folder tree; the review prompt listed every file to read; `site/README.md` documents the structure for later prompts |
| Constraints | InfinityFree static hosting (no Node, PHP mail() off), no frameworks/build step, three languages, privacy rules, "maximally simple and readable" code — stated in each prompt and in `site/AGENTS.md` |
| Relevant files | the approved design file `Berlin.dc.html`; for debugging and refactoring only the failing test output and the exact snippet (Exchanges 4–5), so the answer stayed focused |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
You are a code reviewer. Review the personal website in /home/claude/repo/tsis-01/site/ (read-only: do not modify any file). Read: index.html, privacy.html, 404.html, .htaccess, assets/css/style.css, assets/js/i18n.js, assets/js/main.js, assets/js/gallery.js, lang/en.js (kk.js and ru.js have the same keys), AGENTS.md. The requirements and acceptance criteria are in /home/claude/repo/tsis-01/report.md §2.2–§2.3 (FR-01..FR-10, NFR-01..NFR-07, AC-01..AC-09).

Review the code against:
1. the requirements (FR/NFR/AC): anything not met or only partly met;
2. security (NFR-05: HTTPS, headers/CSP in .htaccess, DOM injection, mailto handling, third-party requests);
3. accessibility (NFR-02/NFR-03: semantics, labels, focus, contrast, motion, language attributes);
4. maintainability (NFR-07: separation of texts from markup, duplication, readability — the owner wants the code "maximally simple and readable").
Also flag any invented or unverifiable claim in the visible texts (false-claims risk) and any privacy risk (NFR-04).

Constraints: static hosting on InfinityFree (Apache, .htaccess, no Node, PHP mail() disabled), no frameworks, no build step, three languages kk/ru/en.

Output: at most 10 findings, most important first, each as: `#n [area] file:line — problem — concrete fix — severity (high/medium/low)`. Only report what you verified in the files; say "verified" or "unsure" per finding. Then one short paragraph on what is already good. Maximum 500 words.
```

The full response is in `ai-evidence.md`, Exchange 6. I checked each finding in the files and in a
browser before deciding.

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Review #1: without JavaScript the form does a GET and puts the message in the URL and server logs | accepted | Verified: with JS off, submit went to `index.html?name=…`; that contradicts my privacy page | form has `hidden`, `main.js` shows it; T-17 checks the form is hidden without JS |
| 2 | Review #3: the ticker moves forever; reduced-motion alone does not satisfy WCAG 2.2.2 | rejected | I first added a Pause / Play button, but in the user test the ticker did not move at all on Windows with "animation effects" off (reduced motion) and the button looked like clutter. I decided: a slow (90 s) ticker that always moves, hidden from screen readers, no button. The WCAG 2.2.2 risk stays and is listed in §9.1 | T-18; `style.css` `.ticker__track` |
| 3 | Review #7: add HSTS, Permissions-Policy, `form-action 'none'` | accepted | Cheap and correct for a site with no form submission | `.htaccess` headers; checked on the host in §9.2 |
| 4 | Review #9 and #10: footer link under 44 px; name limits disagree; errors announced twice | accepted | Verified in CSS/HTML | `.footer a { min-height: 44px }`; `maxlength` and `aria-live` removed |
| 5 | Debugging agent: start the logo's aria-label with "NG" (label-in-name) | corrected | The fix was right, but its claim that this axe rule is "experimental, so you must have turned it on" is wrong for axe 4.14.1 (not tagged experimental, runs by default) | T-12: 9 serious → 0; `axe.getRules(['experimental'])` does not list the rule |
| 6 | Review #4: move gallery captions into lang files | corrected | Kept photos and their three captions together in `gallery.js` (easier to add a photo), but added the English fallback it asked for and a check | `local()` in `main.js`; `check-i18n.js` now fails if a photo lacks alt/caption in kk, ru or en |
| 7 | Refactoring agent: open the mailto through `window.open(url, "_self")` and a `buildMailto()` function | accepted | Same behaviour for visitors, and the URL becomes testable | T-11 FAIL → PASS |
| 8 | Review #6: self-host the fonts instead of Google Fonts | rejected | The visitor's request to Google is disclosed on the privacy page; self-hosting adds binary font files for a small gain; decision 4 in §4.4 | privacy page text "The fonts come from Google Fonts…" |
| 9 | Review #8: remove the repeated header/footer markup in the three pages | rejected | Without a build step the only way is JavaScript templating, which would hide the navigation when JS is off; three short static pages are simpler to read | design decision 3 in §4.4; T-17 needs static navigation |
| 10 | Review #5: render only filled gallery frames | rejected | The frame wall is the approved design; later the gallery moved to its own page with my 20 photos, so the empty frames are gone | `gallery.html`, `gallery.js`; FR-04 |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://nurassyl-galym.infinityfreeapp.com |
| Final commit | 37896dc (the site files in `htdocs/` are exactly `tsis-01/site/` of this commit, without `tools/`, `README.md`, `AGENTS.md`) |
| Release tag | tsis-01-release |
| Launch date | 2026-12-08 |
| Hosting limitations | InfinityFree free plan: a JavaScript anti-bot check on the first visit (adds `?i=1` to the address), so command-line tools like curl get no page; no server e-mail (the form sends through FormSubmit, with `mailto:` as the fallback); new subdomains can take up to 72 h to resolve everywhere; the host sends `max-age` of 30 days for every file, so CSS/JS/icons carry `?v=2` and `.htaccess` adds `no-cache` for pages (found after the first redeploy, when a cached `en.js` showed the raw key `nav.info`) |
| Known limitations | Photo captions have no years; one photo with a friend waits for his permission; the ticker always moves (no pause control: a WCAG 2.2.2 risk I accepted for the design); automated tests ran in Chromium only; fonts come from Google |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | kk, ru, en on the public URL: `<html lang>`, titles and texts switch, the switch keeps the page and #hash (T-25); screenshots `evidence/lang-kk.jpg`, `lang-ru.jpg`, `lang-en.jpg` |
| Every navigation path | PASS | 4 menu anchors scroll to their sections, privacy link, 404 → home, http → https (T-22, T-26) |
| Every asset (images, fonts, styles) | PASS | 4 pages, CSS, 4 JS files, 3 language files, 2 icons and 14 gallery photos → 200; Google Fonts load (Kazakh letters checked) (T-23, T-25) |
| Every form | PASS | the contact form shows the Kazakh error on empty submit on the public URL; sending and the fallback links were tested locally with a test route (T-11, T-20); the first real message on the public URL triggers FormSubmit's one-time activation e-mail, which I confirm in my inbox |
| Mobile layout | PASS | 375×812 on the public URL: no sideways scroll, menu wraps to two rows (T-26); `evidence/launch-mobile.jpg` |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L1 | My Claude plan is paid (I had it before the course; nothing was bought for this TSIS), so section 1 cannot say "free". Reported honestly instead of hiding it |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->

When I started, I thought the hard part would be the code. It wasn't. The site is three HTML pages, one CSS file and a bit of JavaScript, and the first version worked almost right away. The hard part was everything around it: deciding what I'm actually willing to put on a public page, making three languages say the same thing, and proving the site works.

The first big change happened before any code. In the design we picked, the fonts looked great, but when I checked the font files, JetBrains Mono and Rubik Mono One simply don't have ә, ғ, қ, ң, ұ, һ. A Kazakh page would mix two fonts in one word. So the body text moved to IBM Plex Mono, and Kazakh headings use Rubik Black. It's a small thing, but nobody would have noticed it from the English version, and the Kazakh one is the version that matters most to me.

The second change came from the tests. The first output passed 16 of 18. The axe check found that my "NG." logo had a label that didn't contain "NG", so voice-control users couldn't say "click NG". The mailto test failed because the code set location.href, which a test can't see. Both fixes were tiny once I understood the problem. The review agent found the most serious bug: with JavaScript off, the form sent my visitor's message straight into the URL, which means into the server logs. My privacy page said the site sends nothing to a server, so the page was lying in that case. I reproduced it and now the form only appears when JavaScript works. I also learned not to trust the AI blindly in the other direction: the debugging answer said the axe rule was experimental, and that was simply wrong for the version I used.

What I verified myself: every fact on the page, the three translations, the language switch on the public URL, the 404 page, the headers and HTTPS on InfinityFree. I checked the site at phone width on the live address, not only locally.

The user test was humbling. A classmate opened it on a Windows laptop and the moving line at the top just stood still. My own CSS stopped it, because Windows had animation effects off. They also didn't get what "Lineup" and "Door policy" meant, so they became Info and Contacts.

What's still not good enough. The gallery got my photos only at the very end, the captions have no years, and one photo with a friend waits until he says yes. The tests run in Chromium only, so Firefox and Safari are checked by hand at most. Google Fonts means every visitor's browser talks to Google, which I disclosed but don't love. And I used a paid Claude plan instead of free tokens. I had it before the course and bought nothing for this, but it's still not what the brief asked, so I report it as a fail instead of hiding it.

The next improvement is obvious: my own photos with captions in three languages, with location data stripped. After that I'd self-host the fonts and run the tests in more browsers. And I'd write the Kazakh text first next time, not translate into it.

