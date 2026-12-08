// Translation engine: fills every [data-i18n] element with the text of the chosen language.
// Texts live in lang/kk.js, lang/ru.js, lang/en.js (window.I18N.kk / .ru / .en).
(function () {
  const LANGS = ["kk", "ru", "en"];
  const DEFAULT = "en";
  const texts = window.I18N || {};

  // 1) ?lang= in the address, 2) the saved choice, 3) the browser language, 4) English.
  function chooseLanguage() {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(fromUrl)) return fromUrl;

    const saved = readSaved();
    if (LANGS.includes(saved)) return saved;

    const fromBrowser = (navigator.language || "").slice(0, 2).toLowerCase();
    return LANGS.includes(fromBrowser) ? fromBrowser : DEFAULT;
  }

  function readSaved() {
    try { return localStorage.getItem("lang"); } catch (e) { return null; }
  }

  function save(lang) {
    try { localStorage.setItem("lang", lang); } catch (e) { /* private mode: just don't remember */ }
  }

  // "nav.lineup" -> texts[lang].nav.lineup, falling back to English, then to the key itself.
  function t(key, lang) {
    const find = (code) => key.split(".").reduce((node, part) => (node ? node[part] : undefined), texts[code]);
    return find(lang) ?? find(DEFAULT) ?? key;
  }

  function apply(lang) {
    const page = document.body.dataset.page; // home | privacy | notfound

    document.documentElement.lang = lang;
    document.title = t(`meta.${page}.title`, lang);
    document.querySelector('meta[name="description"]').content = t(`meta.${page}.description`, lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n, lang);
    });

    // data-i18n-attr="aria-label:ui.navMain" sets an attribute instead of the text.
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      const [attr, key] = el.dataset.i18nAttr.split(":");
      el.setAttribute(attr, t(key, lang));
    });

    updateSwitch(lang);
  }

  // Each KK / RU / EN link points to the same page and section, only ?lang= changes.
  function updateSwitch(lang) {
    document.querySelectorAll("a[data-lang]").forEach((link) => {
      const code = link.dataset.lang;
      link.href = `${location.pathname}?lang=${code}${location.hash}`;
      if (code === lang) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  const lang = chooseLanguage();
  save(lang);
  apply(lang);
  window.addEventListener("hashchange", () => updateSwitch(lang));

  // Used by main.js for messages created later (form errors, gallery captions).
  window.i18n = { lang, t: (key) => t(key, lang) };
})();
