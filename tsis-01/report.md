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
| FR-04 | A "Gallery" section shows up to 9 photographs with a caption (what · where · year) in the current language; a photo that fails to load leaves a labelled frame, not a broken icon |
| FR-05 | A "Contact" section gives my GitHub and public e-mail, and a contact form (name, e-mail, message) that validates the input and opens the visitor's mail app with the message prefilled |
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
| AC-06 | US-05 | the contact form filled with a valid name, e-mail and a message of 10+ characters | I submit it | the mail app opens with a `mailto:` to my public e-mail, the subject and the message prefilled, and a confirmation appears |
| AC-07 | US-06 | the home page and only a keyboard | I press Tab from the top | the first focus is "Skip to content", every link and button receives a visible focus in order, and the form can be sent |
| AC-08 | US-07 | any page | I open "Privacy" from the footer | the privacy page opens in the current language and says what is published, that nothing is collected and how AI was used |
| AC-09 | US-08 | a non-existent address on the site | I open it | a 404 page in my language explains the error and links back to the home page |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Requirements, privacy decisions, design and UML | all | must | 1 | done |
| Page skeleton: hero, lineup, projects, contact, footer (semantic HTML) | US-01, US-04, FR-01–FR-03, FR-10 | must | 1 | in progress |
| Three language files and the switch that keeps the page | US-02, FR-06, FR-08, NFR-07 | must | 1 | in progress |
| Responsive layout down to 320 px | US-03, NFR-01 | must | 1 | in progress |
| Contact form with validation in three languages | US-05, FR-05 | must | 2 | to do |
| Privacy page and 404 page | US-07, US-08, FR-07, FR-09 | must | 2 | to do |
| Accessibility pass (skip link, focus, contrast, reduced motion) | US-06, NFR-02, NFR-03 | must | 2 | to do |
| Tests, automated checks, agentic review and its corrections | NFR-02, NFR-05, NFR-07 | must | 2 | to do |
| Gallery with my own photos (EXIF removed) | FR-04, NFR-04, NFR-06 | should | 3 | to do |
| Deployment on InfinityFree with HTTPS and security headers | NFR-05 | must | 3 | to do |
| Extra language (Turkish) | — | could | later | not planned |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | | | | |
| CP2 Design | | | | |
| CP3 Prototype | | | | |
| CP4 Quality | | | | |
| CP5 Launch | | | | |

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
| Gallery: up to 9 photographs | n/a | n/a | n/a | Taken by me / of me, chosen by me | My own photos; nobody else recognisable without permission |
| Gallery captions (what · where · year) | yes | yes | yes | Written by me | My own text |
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
| Photos of other people | omitted | Only photos where nobody else is recognisable, unless they agree |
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

A public e-mail link and a contact form that opens the visitor's own mail app with the message
prefilled (`mailto:`), plus a link to my GitHub profile. There is no server-side script, so the site
stores nothing about the visitor and has no database to leak. My phone number and address are not
needed for any of this. The e-mail is one I control and can replace if it attracts spam.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
/                       index.html  (one long page, anchors)
├── #top                hero: name, introduction, motto sticker, spoken languages
├── #lineup             roles (study, work, leadership)
├── #projects           Projects & Awards: 6 cards
├── #gallery            9 photographs with captions
└── #contact            "door policy" text, contact form, GitHub, e-mail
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
| Behaviour | sequence | `design/language-switch-sequence.puml` |
| Structure | component | `design/components.puml` |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | Three static HTML pages (`index.html`, `privacy.html`, `404.html`) that share one stylesheet `assets/css/style.css`, one translation engine `assets/js/i18n.js`, the page behaviour `assets/js/main.js` (contact form, gallery) and the gallery data `assets/js/gallery.js` |
| Navigation | A top bar with anchor links to the four sections of the home page, a skip link, a footer link to the privacy page; inner pages link back to the home sections (`index.html#projects`) |
| Language switching | Every text element carries `data-i18n="key"`; `lang/kk.js`, `lang/ru.js`, `lang/en.js` hold one object each with the same keys. `i18n.js` picks the language (`?lang=` → saved choice → browser language → English), fills the texts, sets `<html lang>`, the title and the meta description, and rewrites the KK / RU / EN links to the same path and `#hash` with another `?lang=`, so the visitor stays on the same page and section |
| Storage | No database and no server code. Only the chosen language code is kept in the visitor's own `localStorage`; the contact form sends nothing to a server, it opens the visitor's mail app (`mailto:`) |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | One HTML file per page with all texts in `lang/*.js` objects, filled in by JavaScript | Three copies of every page (`/kk/`, `/ru/`, `/en/`) | One place to change each text and identical structure in all languages; but without JavaScript the visitor sees only the English fallback text written in the HTML, and search engines index English first |
| 2 | Contact form that opens the visitor's mail app (`mailto:`) | A PHP form that sends mail from the server | No server code, no spam relay, no stored messages and nothing to secure; but the visitor needs a configured mail app, and InfinityFree's free plan blocks PHP `mail()` anyway |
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

**First usable output, committed unchanged:** (the commit hash)

The exact initial prompt:

```text
(paste here)
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
