# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

How these exchanges happened: I gave the build to Claude in Cowork mode (an agent that writes
files, runs tests and starts sub-agents). Exchanges 1–2 are between me and that agent. Exchanges 3–6
are between the Cowork agent and sub-agents it started for one job each (testing, debugging,
refactoring, review); the agent wrote those prompts on my instruction, I read the answers, and the
decisions are recorded in report.md §8.3. Prompts and responses are pasted as sent and received; the
only change is that code fences inside them are written ~~~ so that this Markdown file stays valid.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Claude desktop app, Cowork mode — model claude-opus-5-5 |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | the Berlin design canvas (artifact link), 5 screenshots: the teacher’s answer in Teams and the four places to change |

### Prompt

```text
1. вот что профессор ответил 
2. гфа сделай 2023 - 2025 
3. сделай 9 фреймов в галерее 
4. в имейл впиши nurassylg123@gmail.com
5. вместо ноу эт кбту напиши "With great power comes great responsibility" и снизу "strength, influence, ethics" 

https://claude.ai/artifact/6jBosCxCnYxi9Wy4UBYoZX

[attached: 5 screenshots — the teacher's Teams reply ("Example you provided is okay"), the "05 Guide for Applicants" card, the 6-frame gallery, the "[public e-mail]" contact row, the "Now at KBTU" sticker]
```

### Response

```text
Всё внёс в вариант [Berlin](https://claude.ai/artifact/6jBosCxCnYxi9Wy4UBYoZX#artboard-Berlin). Профессор одобрил дизайн, так что можно спокойно доводить его.

- **Guide For Applicants**: теперь стоит «2023 – 2025».
- **Галерея**: стало 9 фреймов. Первые два ряда остались как были, третьим рядом добавил три одинаковых фрейма 07–09. Надпись в углу теперь «9 frames».
- **E-mail**: вписал nurassylg123@gmail.com. Ссылка рабочая, по клику откроется почта.
- **Жёлтый стикер**: вместо «Now at KBTU» теперь «With great power comes great responsibility», а под ним «strength, influence, ethics». Фраза длинная, поэтому я сделал стикер шире и шрифт чуть меньше, чтобы всё влезло.

Удачи на защите TSIS в субботу, кабинет 381a, с 11:00.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

Right: all five changes were made on the design canvas exactly as asked, and it noticed the long motto would not fit the sticker, so it widened the sticker and made the font smaller. This fixed the content plan for the site: Guide For Applicants 2023–2025, 9 gallery frames, the public e-mail, the motto with three values. Checked by opening the canvas myself. Nothing rejected.

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Claude desktop app, Cowork mode — model claude-opus-5-5 |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | TSIS_01.zip (README, checker), the handout, the approved design canvas, report §2–§4 written before any code; constraints: free InfinityFree static hosting, kk/ru/en, simple readable code |

### Prompt

```text
[attached: TSIS_01.zip, TSIS_01_Handout.docx; the Berlin design canvas open in the Claude app]

TSIS 01: Personal Website
Due December 11, 2026 11:59 PM•Multiple submissions allowed
TSIS (8%)
Instructions
TSIS #01 - VIBE-CODED PERSONAL WEBSITE (8 points, end-term)
Build and publish your own personal website through a documented vibe-coding workflow:
requirements, design, coding, testing, review and launch as one traceable process.
Kazakh, Russian and English; desktop and mobile; a free InfinityFree subdomain over HTTPS.
A website without verifiable engineering evidence is incomplete. The report is Markdown in
your repository (tsis-01/report.md). The PR link pasted here is the submission. No e-mail.
BOUNDARIES
   Truthful content, only what you want public. Never publish your student ID (not in the
   subdomain either), home address, phone number, grades or documents. Permission before
   publishing anyone else. Buy nothing: free hosting, free subdomain, free tokens.
   "Do not copy! Both authors of Identical/very similar personal websites will be failed
   from course." (course policy)
CHECKPOINTS (in this order; push each when it is ready; advice: message me in Teams with your PR link)
   CP1 requirements: open the PR; report sections 2-3
   CP2 design: sitemap, wireframes, two UML diagrams as source (section 4)
   CP3 prototype: first version in site/, the first prompt and output (section 5)
   CP4 quality: translations, traceability, 12+ tests, agentic review (6-8)
   CP5 launch: HTTPS URL, tag, deployed checks, reflection (9-10). THE DEADLINE, 11 Dec.
TASKS (README sections 5-12)
1. Requirements & Agile plan 5. Three-language experience
2. Content, privacy & ethics 6. Testing, security & quality
3. Design & UML 7. Repository, AI workflow & agentic review
4. Vibe-coded implementation 8. Deployment, launch & reflection (400-600 words)
Run python tests/check_tsis.py, fill submission.yml, run python tests/validate_submission.py.
DELIVERABLE
   Branch: tsis-01
   Folder: tsis-01/ at the top of your se-practice repository
   Files: report.md, ai-evidence.md, AI_USAGE.md, submission.yml, site/, design/,
             evidence/, tests/
   Commits: one or more per checkpoint, "tsis-01: CP<n> ...", authored by you
   PR title: TSIS 01 - Personal Website (the public URL in the description's first line)
   Leave the PR OPEN until it is graded. Do not merge it. No credentials anywhere.
DEFENCE (office hours, 11:00-14:00, about 5 minutes)
   Mon 7 Dec if you turned in by Sun 6 Dec, 23:59 - what you defend is what is graded
   Sat 12 Dec everyone else
   A task you cannot explain scores zero. No defence, no mark.
HOW TO SUBMIT
   Click + Add work -> Link -> paste your PULL REQUEST url, then Turn in.
DEADLINE
   Friday 11 December 2026, 23:59 (Almaty). Lateness is read from GitHub's push time.
AI policy: Level D. AI may generate code and text; you remain responsible for every claim and line and must explain them at the defence. All AI use is disclosed in AI_USAGE.md and ai-evidence.md. Undisclosed AI use, or fabricated prompts, responses, tests or claims, is an academic-integrity violation, not a style issue. Claude computer use and all other plugins are permitted.
Reference materials
у тебя есть доступ к компу и гитхабу
ты должен сам все сделать и уже вернуться ко мне с ссылкой на PR и сайт
дизайн мы уже придумали, делай разработку

скажи кстати какого форматы фотки нужны в часть галереи
```

### Response

```text
[An agentic turn: the assistant wrote files and sent me messages. The messages, verbatim:]

Начал разработку. Сначала про фотки для галереи, чтобы ты мог собирать их, пока я пишу код:

- **Формат:** JPG (подойдут и PNG/WebP/HEIC с телефона, я сам сконвертирую). Присылай оригиналы: я ужму до ~1600px и 200–300 КБ и **удалю EXIF с геолокацией** (это пойдёт в раздел privacy отчёта).
- **Пропорции (9 штук):** 01 и 06 — широкие горизонтальные (≈2:1), 02–05 — почти квадрат (≈1:1), 07–09 — обычные горизонтальные (4:3). Обрезка автоматическая (`object-fit: cover`), так что сойдёт любое фото, главное объект по центру.
- **К каждой:** короткая подпись «что · где · год» (например «Ратуша · Каунас · 2025»). Переведу на kk/ru/en.
- **Нельзя по правилам TSIS:** люди на фото без их согласия, документы/сертификаты, грейды, номер студенческого. Лучше всего города, места, проекты, ты сам.

Ещё скажу сразу, чтобы потом не было сюрпризов. Часть работы я сделать за тебя не могу по правилам курса (README §16, «Parts you write yourself»): **reflection на 400–600 слов** пишешь сам, без ИИ. **User test** проводит другой человек: попроси одногруппника потыкать сайт. И нужен твой **аккаунт InfinityFree**: зарегистрироваться можешь только ты. Всё остальное (код, дизайн-файлы, UML, тесты, review, коммиты по чекпоинтам, PR) делаю я.

[question card] В report §1 надо указать план платформы, и чекер требует слово «free» (README: «do not buy a subscription»). Я (Claude, Cowork) — твоя платформа для этого TSIS. Какой у тебя план Claude? → my answer: "Pro / Max (платный)". Аккаунт InfinityFree для деплоя: что с ним? → my answer: "Ещё нет, создам сам".

[... 1015 lines of code omitted: the files site/index.html, privacy.html, 404.html, .htaccess, README.md, AGENTS.md, assets/css/style.css, assets/js/i18n.js, main.js, gallery.js, lang/kk.js, ru.js, en.js, tools/check-i18n.js as committed unchanged in CP3_FIRST_OUTPUT]
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

The first output (commit 4f74af6) was usable at once: three static pages, one CSS file, texts in lang/kk.js, ru.js, en.js, a language switch that keeps the page. The photo advice was useful (formats, ratios, EXIF). It was honest that the reflection and the user test must be mine and that it cannot create my hosting account. Two defects were found later by tests (Exchanges 4–5). The fonts differ from the canvas because JetBrains Mono and Rubik Mono One lack Kazakh letters (§4.4, decision 4). I checked every fact on the page against my CV.

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | Claude Cowork sub-agent (Agent tool, answering without tools) — model claude-opus-5-5 |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | all nine acceptance criteria, the list of 18 existing tests, the nine required test categories, hosting facts |

### Prompt

```text
You are reviewing the test plan of a student's static personal website (HTML/CSS/vanilla JS, kk/ru/en, contact form that opens mailto:, privacy page, 404 page via Apache ErrorDocument, will be deployed on InfinityFree over HTTPS). Answer from the information below only; do not use tools. Reply in at most 350 words.

Acceptance criteria:
AC-01 name, intro and motto sticker visible at 1440x900 without scrolling. AC-02 KK on privacy.html (English) reloads the same page in Kazakh, <html lang="kk">, Kazakh title. AC-03 at 375x812 the page is never wider than the screen and every nav link is reachable. AC-04 six project cards each with number, type+years, title, description. AC-05 empty name/invalid e-mail → localized error next to the field, focus moves, no mail app. AC-06 valid form → mailto: to the owner with subject and body, confirmation shown. AC-07 keyboard: skip link first, visible focus, form can be sent. AC-08 footer "Privacy" opens the privacy page in the current language. AC-09 unknown URL → 404 page in the current language with a link home.

Automated Playwright tests so far (Chromium only):
T-01 nav links scroll to sections; T-02 KK on privacy.html keeps page, lang, title; T-03 RU from #projects keeps the hash; T-04 language remembered (localStorage); T-05 375 px no sideways scroll, 3 pages x 3 languages, nav links on screen; T-06 320 and 1920 px; T-07 AC-01 above the fold in 3 languages; T-08 six cards complete in 3 languages; T-09 empty form kk errors + focus; T-10 invalid e-mail + 1001-char message (ru); T-11 valid form mailto (window.open stub); T-12 axe-core 0 serious/critical on 3 pages x 3 languages; T-13 keyboard Tab order; T-14 internal links/assets 200, external links whitelisted; T-15 /no/such/page → HTTP 404 in saved language; T-16 broken gallery image shows a labelled frame; T-17 JavaScript off shows English fallback + Pixel 7 emulation; T-18 prefers-reduced-motion stops the ticker.

The course requires tests in nine categories: navigation, language switching, responsive layout, links, forms, accessibility, browser compatibility, error handling, deployed-site checks; every AC traced to a test.

Questions: 1) Which acceptance criterion is not covered by any test? 2) Which of the nine categories is missing or weak? 3) Propose at most 4 concrete additional tests (id, steps, expected), prioritised. 4) One thing in the list above you think is a weak test and why.
```

### Response

```text
**1) AC not covered:** AC-08, the footer "Privacy" link opening in the current language. T-14 only checks that links return 200. It never clicks the footer link or checks the language. AC-09 is only partly covered: T-15 checks the 404 status and language but not the link home. AC-06 is partly covered too: T-11 doesn't clearly check that the confirmation appears.

**2) Missing or weak categories:**
- **Deployed-site checks are missing.** Every test runs locally, and nothing hits the InfinityFree HTTPS URL.
- **Browser compatibility is weak.** Everything runs in Chromium only. The Pixel 7 emulation in T-17 is still Chromium, so it doesn't count as a second browser.

**3) Proposed tests (in priority order):**
- **T-19 Footer privacy link (AC-08).** Steps: for each of kk, ru and en, open the index in that language and click "Privacy" in the footer. Expected: the URL is privacy.html, `<html lang>` matches the language, and the title and h1 are in that language.
- **T-20 Deployed smoke test.** Steps: set BASE_URL to the live HTTPS site. Load index, privacy and /no/such/page, and request the http:// version. Expected: http redirects to https. The pages return 200 with no mixed-content or console errors. The unknown URL returns 404 with the Apache ErrorDocument page in the saved language.
- **T-21 Cross-browser run.** Steps: add Firefox and WebKit (iPhone 13) projects to the Playwright config. Run at least T-02, T-05, T-09, T-11 and T-13 in them. Expected: all pass in all three engines.
- **T-22 Closing the gaps in AC-09 and AC-06.** Steps: on the 404 page, click the home link. Then submit a valid form with Kazakh text in the fields. Expected: the home link leads to the index in the same language. The decoded mailto subject and body contain the exact Kazakh text, and the confirmation message is visible.

**4) Weak test: T-17.** It mixes two unrelated checks, JavaScript off and Pixel 7 emulation. If it fails, you can't tell which part broke. It also makes it look like browser compatibility is covered when it isn't, because Pixel 7 emulation is just Chromium at a phone size. Split it into a no-JavaScript test and a real WebKit/Firefox run (T-21).

A second, smaller weakness is T-11. It stubs `window.open`, so if the code opens the mailto link with `location.href` instead, the stub never sees it and the test checks nothing real.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

Useful: it found that AC-08 had no test at all and that AC-06/AC-09 were only partly covered; I added T-19 (footer privacy link in three languages) and T-20 (Kazakh text in mailto, 404 home link keeps the language), and split T-17. Its T-21 (Firefox and WebKit) could not be done on the test machine, so T-21 is phone emulation in Chromium and the limitation is written in §7.2. The deployed smoke test is done at launch on the public URL.

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | Claude Cowork sub-agent (Agent tool, answering without tools) — model claude-opus-5-5 |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | the failing T-12 output (axe-core), the logo markup and the three translation values of ui.home |

### Prompt

```text
You are helping debug a small static personal website (plain HTML/CSS/vanilla JS, three languages kk/ru/en, texts in lang/*.js filled into [data-i18n] elements; attributes via data-i18n-attr="attr:key"). Answer from the information below only; do not use tools. Reply in at most 250 words.

Failing test (axe-core 4.x run by Playwright on index.html, privacy.html and the 404 page, in kk, ru and en):
~~~
FAIL  T-12  axe-core: no serious or critical violations
  index.html/kk serious:label-content-name-mismatch; privacy.html/kk serious:label-content-name-mismatch; ... (same on all 9 page/language pairs)
~~~
The only element on all three pages with an aria-label on a link that has visible text is the logo:
~~~html
<a class="topbar__logo h" href="index.html" data-i18n-attr="aria-label:ui.home" aria-label="Nurassyl Galym, home page">NG.</a>
~~~
lang/en.js: `ui: { home: "Nurassyl Galym, home page" }`, ru.js: `"Нурасыл Галым, главная страница"`, kk.js: `"Нұрасыл Ғалым, басты бет"`.

Questions: 1) What exactly does this axe rule require and why does this element fail? 2) Give the smallest fix that keeps the visible "NG." logo and a meaningful accessible name in all three languages (show the changed HTML and the three translation values). 3) Is there any risk in your fix for screen-reader or voice-control users?
```

### Response

```text
**1) What the rule requires and why the logo fails**

`label-content-name-mismatch` checks WCAG 2.5.3 "Label in Name". When an interactive element, like a link, has visible text and also an `aria-label`, the visible text has to appear inside the accessible name. Before comparing, axe lowercases both strings, drops punctuation and collapses whitespace, then does a "contains" check.

- The visible text "NG." becomes `ng`.
- The name "Nurassyl Galym, home page" becomes `nurassyl galym home page`. It doesn't contain `ng`.
- The ru and kk names don't contain `ng` either.

So all 9 page/language pairs fail. axe marks this rule experimental, so your Playwright setup must have it turned on explicitly. That's why it shows up at all.

**2) Smallest fix**

Start the accessible name with the visible text. Only the strings change; the markup stays the same:

~~~html
<a class="topbar__logo h" href="index.html" data-i18n-attr="aria-label:ui.home" aria-label="NG, Nurassyl Galym, home page">NG.</a>
~~~

- en: `home: "NG, Nurassyl Galym, home page"`
- ru: `home: "NG, Нурасыл Галым, главная страница"`
- kk: `home: "NG, Нұрасыл Ғалым, басты бет"`

Also change the static fallback `aria-label` in the HTML of all three pages, not just the lang files. Otherwise the page fails whenever JS doesn't run.

**3) Risks**

- **Voice control:** this makes things better. Before the fix, a Voice Control or Dragon user saying "click NG" didn't match the link. Now it does.
- **Screen readers:** a Russian or Kazakh voice may spell out the Latin "NG" as "эн-гэ" or similar. That's small and still understandable. Users will hear "NG" first, then your name, which is a bit redundant but fine.
- **Punctuation:** I used a comma instead of a dash because some screen readers read "dash" aloud at higher verbosity.
- **Future edits:** if someone later changes the visible logo text, these strings have to change too.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

The diagnosis and the fix were right: the accessible name did not contain the visible text "NG". After changing the three translations and the HTML fallbacks, T-12 went from 9 serious violations to 0. One claim was wrong: axe-core 4.14.1 does not tag label-content-name-mismatch as experimental, it runs by default; checked with axe.getRules(["experimental"]). So the suggestion is recorded as corrected.

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | Claude Cowork sub-agent (Agent tool, answering without tools) — model claude-opus-5-5 |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | the failing T-11 output, the test stub, the exact 7 lines of the submit handler, the "simple and readable" rule |

### Prompt

```text
You are helping refactor a small vanilla-JS contact form on a static personal website (no server; the form opens the visitor's mail app with a mailto: link). Answer from the code below only; do not use tools. Keep the code simple and readable (the owner asked for "maximally simple, clean, readable"). Reply in at most 350 words including code.

Problem: an end-to-end Playwright test (AC-06: "a valid form opens a prefilled mailto: and confirms") cannot observe the mailto URL, because the code assigns `window.location.href`, which cannot be stubbed, and headless Chromium ignores mailto navigation. The test therefore fails with `opened ""`. Test stub used: `page.addInitScript(() => { window.open = (url) => { window.__opened = url; }; })`.

Current code (end of the submit handler in assets/js/main.js):
~~~js
      const subject = encodeURIComponent(t("contact.subject"));
      const body = encodeURIComponent(
        `${form.elements.message.value.trim()}\n\n— ${form.elements.name.value.trim()} <${form.elements.email.value.trim()}>`
      );
      status.textContent = t("contact.ok");
      status.className = "form__status form__status--ok";
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
~~~
Questions: 1) Propose a refactor that makes the mailto URL testable without test-only code paths in production, and keeps behaviour the same for real visitors. 2) Should building the URL be a separate function? Show the final code. 3) Any browser-compatibility caveat of the approach you choose?
```

### Response

```text
I'd send the URL through `window.open(url, "_self")` and move the URL building into its own small function. This is from reading the code only; I didn't run anything.

**1) Refactor**

Replace `window.location.href = …` with `window.open(url, "_self")`.
- **Visitors:** nothing changes. `"_self"` opens the link in the current tab, which is exactly what the `location.href` assignment did, so their mail app opens the same way.
- **Test:** your existing `addInitScript` stub replaces `window.open`, so `window.__opened` gets the real URL.
- **Production code:** there's no test-only branch. It's a single call that tests can swap out from the outside.

**2) Separate function: yes**

Building the URL doesn't touch the page, so a separate function can be unit-tested without a browser. It also keeps the submit handler short: read the inputs, show the status, open the link.

~~~js
function buildMailto(name, email, message) {
  const subject = encodeURIComponent(t("contact.subject"));
  const body = encodeURIComponent(`${message}\n\n— ${name} <${email}>`);
  return `mailto:${EMAIL}?subject=${subject}&body=${body}`;
}

// …end of submit handler
const { name, email, message } = form.elements;
status.textContent = t("contact.ok");
status.className = "form__status form__status--ok";
window.open(buildMailto(name.value.trim(), email.value.trim(), message.value.trim()), "_self");
~~~

The test can then check the whole URL, for example:

~~~js
expect(await page.evaluate(() => window.__opened))
  .toMatch(/^mailto:.+\?subject=.+&body=.+/);
~~~

**3) Browser-compatibility caveats**

- **Keep the call synchronous.** It has to run directly inside the submit handler, as it does now. If it ends up after an `await` or inside a `setTimeout`, some browsers (Safari especially) can treat it as a pop-up and block it. With `"_self"` that's unlikely but possible.
- **Always pass `"_self"`.** Without it, `window.open` opens a blank new tab and then hands off to the mail app, which looks broken.
- **No mail app.** If the visitor has no mail app set up, nothing visible happens, but the success message still shows. The old code behaved the same way, so this isn't a regression. If you want, change the message to something like "Opening your mail app…" rather than claiming it was sent.
- **Long messages.** Some clients (older Outlook, Windows) cut off very long `mailto:` URLs, roughly over 2,000 characters. A `maxlength` on the message field avoids this. The old code had the same limit.

Overall browser support for `window.open` with `"_self"` and a `mailto:` link is the same as for the `location.href` version in Chrome, Firefox, Safari and Edge.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

Accepted: window.open(url, "_self") plus a small buildMailto() function. Behaviour for visitors is the same, the handler is shorter, and T-11 now sees the real URL (FAIL → PASS). I kept the 1000-character limit in validation instead of adding maxlength, because a silent cut is worse than a clear error message (T-10). The call stays synchronous inside the submit handler, as it warned.

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | Claude Cowork review sub-agent (read-only file access) — model claude-opus-5-5 |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | read access to site/ and report.md §2.2–§2.3; the review dimensions (requirements, security, accessibility, maintainability, false claims, privacy) and the hosting constraints |

### Prompt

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

### Response

```text
**Review: tsis-01/site. Read-only, no files changed.**

#1 [privacy/security] index.html:127 — The form has no `action`/`method`. With JS off it does a GET to index.html, so name, e-mail and message land in the URL and in InfinityFree's access logs. That makes the privacy text "no forms that send data to a server" (en.js:352) false in that case. Fix: give the form `hidden` and have main.js `setupForm()` remove it, so the mailto/GitHub links are the no-JS fallback. — high — verified

#2 [false claims] lang/*.js lineup r2/r3/r5/r6, line 314 in the combined read (`lineup.r2`–`r6` in en.js) — "Amazon Dispatch" ("Диспетчер Amazon", "Amazon диспетчері") reads as being employed by Amazon. My notes say Relay dispatcher/logistics; I can't tell from the files whether it was at Amazon or a carrier on Relay. "Perspective Engineer" is not a real role, isn't translated in kk/ru, and the AI may have made it up. "DevOps Engineer", "Dispatch Developer" and "2018 – now" have no dates or employer. Fix: owner confirms each one; use exact wording, e.g. "Dispatcher, Amazon Relay carrier"; drop or rename r6. — high — unsure (needs the owner)

#3 [a11y] style.css:162 — The ticker auto-scrolls forever. `prefers-reduced-motion` only helps users who set that option, so WCAG 2.2.2 (Pause, Stop, Hide, level A) fails. Fix: add a pause control, or stop it on `:hover`/`:focus-within` plus a toggle. Simplest: make it static. — medium — verified

#4 [maintainability/NFR-07] gallery.js:1-9 + main.js:285,299 — Gallery alt texts and captions are planned for gallery.js, not lang/*.js. check-i18n won't see them, and a missing kk alt silently becomes `alt=""`. Fix: put captions/alt under `gallery.photos[n]` in lang files and keep only `src` in GALLERY, or at least fall back to `.en`. — medium — verified

#5 [requirements FR-04] index.html:116-119 — No photos yet. The page shows 9 empty striped frames (about 9×340px) and "9 frames", so FR-04/AC done-ness is only partial. Fix: render only filled entries and compute the count. — medium — verified

#6 [privacy/third-party NFR-04] index.html:8-10 (all 3 pages) — Google Fonts sends every visitor's IP to Google. It is disclosed, but it conflicts with "no third-party" and adds 2 CSP origins. Fix: self-host the woff2 files in assets/fonts and drop fonts.* from the CSP. — medium — verified

#7 [security NFR-05] .htaccess:16 — The CSP is good. Missing: `Strict-Transport-Security`, `Permissions-Policy`, `form-action 'none'` (the form never submits once #1 is fixed). I can't tell whether InfinityFree honours mod_headers; check with `curl -I` after deploy. — low — verified (headers) / unsure (host)

#8 [maintainability] index.html:18-19,24-35,155-158 copied into privacy.html and 404.html — The header, ticker (twice per page) and footer are repeated 3×. The e-mail is in 4 places (index.html:150, main.js:5, ok text in each lang). "©…", "GITHUB" and "E-MAIL" are not in the lang files. Fix: one `EMAIL` source, a check in check-i18n that the HTML fallback equals en.js, and fill the second ticker span from JS. — low — verified

#9 [usability NFR-03] style.css:253 — The footer privacy link is inline 14px text, well under the 44×44 target. Fix: `.footer a{display:inline-flex;min-height:44px;align-items:center}`. — low — verified

#10 [consistency] index.html:131 vs main.js:65 — `maxlength=120` but the code rejects names over 80. The textarea has no `maxlength` (the code limit is 1000). The error `<p>`s have `aria-live` and focus also moves there, so errors are announced twice. Fix: match the limits; drop `aria-live` on the field errors. — low — verified

Also unsure, not counted: the hero name in Rubik Mono One at 40px may overflow at 320px (NFR-01). Check it in the browser.

**Already good:** No `innerHTML` anywhere; all DOM is built with `createElement`/`textContent`. The mailto subject and body go through `encodeURIComponent`, and the address is a constant, so there is no header injection. The HTTPS redirect, nosniff, DENY, Referrer-Policy and a strict CSP with no inline scripts are all in place. The skip link comes first. Focus styles are visible (acid outline plus ink ring, which works on both backgrounds). Labels are tied to inputs, `aria-invalid` is set, focus moves to the first invalid field, and `role=status` is used. `lang` and the title update per language. `:lang(kk)` swaps in a font with the Kazakh letters. The language switch keeps the path and hash, with `?lang`, saved choice, then browser language. 404 uses absolute paths. The heading order is clean. The i18n engine is short and readable (~70 lines), and AGENTS.md is clear.

Memory note: the Amazon Relay context in #2 came from your stored profile, not from the repo.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

Ten findings, most verified: #1 was real and the most important (with JavaScript off the form put the message into the URL — reproduced with Playwright on the first output: index.html?name=Test&email=a%40b.co&message=private+message+text; now the form is hidden without JS). Accepted #1, #3, #7, #9, #10; corrected #4; rejected #5, #6, #8 with reasons in report §8.3. Finding #2 (lineup wording) is about how I describe my own roles; I decide it myself before launch.
