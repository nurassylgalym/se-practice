# AGENTS.md — instructions for AI assistants working on this site

## Scope

Personal portfolio of Nurassyl Galym (TSIS 01, KBTU). Static site: `index.html`, `gallery.html`, `game.html`,
`privacy.html`, `404.html`. Three languages: kk, ru, en. Hosted on InfinityFree (Apache, static files + `.htaccess`).
Out of scope: login, database, server-side code, analytics, cookies, frameworks, build tools.

## Commands

- Run locally: `python -m http.server 8000` inside `site/`, open http://localhost:8000
- Check translations: `node tools/check-i18n.js` (must print `OK`)
- Deploy: upload the folder content to InfinityFree `htdocs/` (see README.md)

## Conventions

- Plain HTML5 + one CSS file + vanilla JS. Keep it simple and readable; no dependencies.
- Every visible text has a key: `data-i18n="section.key"` in HTML, the value in **all three**
  `lang/*.js` files. Never hard-code a text only in one language. English text in the HTML is the
  no-JavaScript fallback and must equal `lang/en.js`.
- Attributes are translated with `data-i18n-attr="aria-label:key"`.
- Build DOM with `createElement` / `textContent`; never `innerHTML` with user input.
- Cache: InfinityFree caches CSS/JS/images for 30 days, so every changed asset needs a new `?v=N` in every page's links.
- CSS: BEM-like class names (`block__element--modifier`), colours only through the `:root` variables.
- Accessibility: semantic elements, labels for inputs, `alt` on every image, visible focus,
  touch targets ≥ 44 px, honour `prefers-reduced-motion`.
- Privacy: never add a student ID, phone number, home address, grades, documents, or a photo of
  another person without permission. Strip EXIF from photos.
- Facts: do not invent achievements, roles, dates or numbers. Only what the owner confirmed.

## Acceptance criteria (from report.md §2.3)

- AC-01 Name, KBTU / Information Systems intro and the motto sticker visible at 1440×900 without scrolling.
- AC-02 KK / RU / EN switch keeps the same page and section; `<html lang>` and the title change.
- AC-03 No horizontal scroll at 375 px; every nav link reachable.
- AC-04 Six project cards, each with number, type + years, title, description.
- AC-05 Invalid form input → localized error next to the field, focus moves there, no mail app.
- AC-06 Valid form → sent through FormSubmit, "Message sent" shown; on failure mailto:/Gmail links with subject and body.
- AC-07 Keyboard: skip link first, visible focus, the form can be sent.
- AC-08 Footer → privacy page in the current language.
- AC-09 Unknown URL → 404 page in the current language with a link home.
