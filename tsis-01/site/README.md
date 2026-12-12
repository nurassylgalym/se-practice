# Nurassyl Galym — personal website (TSIS 01)

A small static portfolio in **Kazakh, Russian and English**: hero, lineup, projects & awards,
gallery page, a small truck game, contact form, privacy page and a 404 page. Design: the "Berlin" poster-wall concept.

## Structure

```
index.html            home page (all sections)
gallery.html          all gallery photos, oldest first
game.html             Truck Run: change lanes, dodge the cars
privacy.html          privacy statement + how the site was made
404.html              not-found page (absolute paths: it is served for any missing URL)
.htaccess             HTTPS redirect, ErrorDocument 404, security headers (InfinityFree/Apache)
lang/kk.js ru.js en.js   all visible texts, one object per language, same keys
assets/css/style.css  the only stylesheet
assets/js/i18n.js     picks the language, fills [data-i18n] elements, builds the KK/RU/EN links
assets/js/main.js     gallery rendering; contact form: validation, sending through FormSubmit, mailto/Gmail fallback
assets/js/gallery.js  the list of gallery photos (src, alt, caption per language)
assets/js/game.js     the Truck Run game (canvas; best distance kept in localStorage)
assets/img/           compressed photos (no EXIF)
tools/check-i18n.js   checks that the three language files have the same keys
```

## Run locally

No build step and no dependencies. Serve the folder with any static server, for example:

```
python -m http.server 8000      # then open http://localhost:8000
```

(Opening `index.html` directly also works, except the 404 page, which uses absolute paths.)

## Check

```
node tools/check-i18n.js        # same keys in kk / ru / en, every data-i18n key exists
```

## Deploy (InfinityFree)

1. Control panel → *Online File Manager* → `htdocs/`.
2. Upload everything in this folder (including `.htaccess`), keeping the folders.
3. Control panel → *SSL Certificates* → issue the free certificate; then open the `https://` address.

## Add a gallery photo

1. Resize to max 1600 px on the long side, JPG quality ~80, under 350 KB.
2. Remove metadata (EXIF/GPS), e.g. `exiftool -all= photo.jpg`.
3. Put it in `assets/img/gallery/` and fill its entry in `assets/js/gallery.js` (alt + caption in kk, ru, en).

## Licences of reused parts

- Fonts: Rubik Mono One, Rubik, IBM Plex Mono — Google Fonts, SIL Open Font License 1.1.
- No template, CSS framework, icon set or JS library. Code and texts: © 2026 Nurassyl Galym.
