// Checks that kk.js, ru.js and en.js have exactly the same keys and no empty texts,
// and that every data-i18n key used in the HTML pages exists.
// Run: node tools/check-i18n.js   (from inside site/)
const fs = require("fs");
const vm = require("vm");

const sandbox = { window: {} };
for (const code of ["kk", "ru", "en"]) {
  vm.runInNewContext(fs.readFileSync(`lang/${code}.js`, "utf8"), sandbox);
}
const texts = sandbox.window.I18N;

// { a: { b: "x" } } -> ["a.b"]
function keys(obj, prefix = "") {
  return Object.entries(obj).flatMap(([k, v]) =>
    typeof v === "object" ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`]);
}
const get = (obj, key) => key.split(".").reduce((n, p) => (n ? n[p] : undefined), obj);

let problems = 0;
const reference = keys(texts.en);
for (const code of ["kk", "ru"]) {
  const own = keys(texts[code]);
  reference.filter((k) => !own.includes(k)).forEach((k) => { console.log(`${code}: missing ${k}`); problems++; });
  own.filter((k) => !reference.includes(k)).forEach((k) => { console.log(`${code}: extra ${k}`); problems++; });
}
for (const code of ["kk", "ru", "en"]) {
  keys(texts[code]).filter((k) => !String(get(texts[code], k)).trim())
    .forEach((k) => { console.log(`${code}: empty ${k}`); problems++; });
}
for (const page of ["index.html", "gallery.html", "game.html", "privacy.html", "404.html"]) {
  const html = fs.readFileSync(page, "utf8");
  const used = [...html.matchAll(/data-i18n="([^"]+)"/g), ...html.matchAll(/data-i18n-attr="[^:"]+:([^"]+)"/g)].map((m) => m[1]);
  used.filter((k) => get(texts.en, k) === undefined).forEach((k) => { console.log(`${page}: unknown key ${k}`); problems++; });
}

// Every gallery photo needs alt and caption in all three languages.
vm.runInNewContext(fs.readFileSync("assets/js/gallery.js", "utf8"), sandbox);
(sandbox.window.GALLERY || []).forEach((photo, i) => {
  if (!photo.src) return;
  for (const field of ["alt", "caption"]) {
    for (const code of ["kk", "ru", "en"]) {
      if (!photo[field]?.[code]?.trim()) { console.log(`gallery photo ${i + 1}: no ${field}.${code}`); problems++; }
    }
  }
});

console.log(problems ? `${problems} problem(s)` : `OK: ${reference.length} keys in kk, ru, en; all page keys exist`);
process.exit(problems ? 1 : 0);
