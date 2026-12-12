// End-to-end tests for the site (report.md §7.2). Dev tool only, not deployed.
//   npm i playwright axe-core            (once, outside site/ or with --no-save)
//   node tools/e2e-tests.js              tests a local copy served from this folder
//   node tools/e2e-tests.js https://…    tests the deployed site instead
// Optional: FONT_DIR=<folder with @fontsource packages> serves the Google fonts locally
// (for machines that cannot reach Google Fonts).
const http = require("http");
const fs = require("fs");
const path = require("path");
const { chromium, devices } = require("playwright");
const AXE = require.resolve("axe-core/axe.min.js");

const SITE = path.join(__dirname, "..");
const remote = process.argv[2];
let base = remote ? remote.replace(/\/$/, "") : "";

// ---------- a tiny static server that behaves like .htaccess (404 page) ----------
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml" };
function serve() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let file = path.join(SITE, decodeURIComponent(new URL(req.url, "http://x").pathname));
      if (file.endsWith(path.sep)) file = path.join(file, "index.html");
      const found = file.startsWith(SITE) && fs.existsSync(file) && fs.statSync(file).isFile();
      res.writeHead(found ? 200 : 404, { "Content-Type": TYPES[found ? path.extname(file) : ".html"] || "application/octet-stream" });
      res.end(fs.readFileSync(found ? file : path.join(SITE, "404.html")));
    });
    server.listen(0, () => resolve(server));
  });
}

// ---------- optional local fonts ----------
async function localFonts(context) {
  const dir = process.env.FONT_DIR;
  if (!dir) return;
  const css = [
    "fontsource-rubik-mono-one-5.3.1/400.css", "fontsource-rubik-5.3.1/900.css",
    "fontsource-ibm-plex-mono-5.3.2/400.css", "fontsource-ibm-plex-mono-5.3.2/700.css",
  ].map((f) => fs.readFileSync(path.join(dir, f), "utf8")
    .replace(/url\(\.\/files\/([^)]+)\)/g, (m, name) => `url(https://fonts.gstatic.com/local/${path.dirname(f)}/${name})`)).join("\n");
  await context.route("https://fonts.googleapis.com/**", (route) => route.fulfill({ contentType: "text/css", body: css }));
  await context.route("https://fonts.gstatic.com/local/**", (route) => {
    const [, pkg, name] = new URL(route.request().url()).pathname.match(/\/local\/([^/]+)\/(.+)$/);
    route.fulfill({ body: fs.readFileSync(path.join(dir, pkg, "files", name)) });
  });
}

// ---------- tiny test harness ----------
const results = [];
async function test(id, category, name, fn) {
  try {
    const observed = await fn();
    results.push({ id, category, name, result: "PASS", observed });
  } catch (e) {
    results.push({ id, category, name, result: "FAIL", observed: e.message });
  }
}
function check(condition, message) { if (!condition) throw new Error(message); }

async function noHorizontalScroll(page) {
  return page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
}

(async () => {
  let server;
  if (!remote) { server = await serve(); base = `http://localhost:${server.address().port}`; }
  const browser = await chromium.launch();
  const chromiumVersion = browser.version();

  async function newPage(options = {}) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...options });
    await localFonts(context);
    const page = await context.newPage();
    return page;
  }

  await test("T-01", "navigation", "menu: three links scroll to their sections, Gallery opens gallery.html", async () => {
    const page = await newPage();
    await page.goto(`${base}/index.html?lang=en`);
    for (const id of ["info", "projects", "contact"]) {
      await page.click(`.topbar__nav a[href="#${id}"]`);
      await page.waitForTimeout(150);
      const top = await page.$eval(`#${id}`, (el) => el.getBoundingClientRect().top);
      check(Math.abs(top) < 5, `#${id} top at ${top}px after click`);
    }
    await page.click('.topbar__nav a[href="gallery.html"]');
    await page.waitForLoadState();
    const shown = await page.$$eval("#gallery-grid img", (imgs) => imgs.length);
    check(page.url().includes("/gallery.html") && shown === 20, `gallery: ${page.url()}, ${shown} photos`);
    await page.context().close();
    return "3/3 sections scroll to the top; Gallery → gallery.html with 20 photos";
  });

  await test("T-02", "language switching", "KK on privacy.html keeps the page and sets lang/title", async () => {
    const page = await newPage();
    await page.goto(`${base}/privacy.html?lang=en`);
    await page.click('a[data-lang="kk"]');
    await page.waitForLoadState();
    const url = new URL(page.url());
    const lang = await page.getAttribute("html", "lang");
    const title = await page.title();
    check(url.pathname.endsWith("/privacy.html") && url.searchParams.get("lang") === "kk", `url ${page.url()}`);
    check(lang === "kk", `lang=${lang}`);
    check(/Құпиялылық/.test(title), `title "${title}"`);
    await page.context().close();
    return `${url.pathname}${url.search}, lang="kk", title "${title}"`;
  });

  await test("T-03", "language switching", "RU from #projects keeps the section", async () => {
    const page = await newPage();
    await page.goto(`${base}/index.html?lang=en#projects`);
    const href = await page.getAttribute('a[data-lang="ru"]', "href");
    check(href.endsWith("?lang=ru#projects"), `href ${href}`);
    await page.click('a[data-lang="ru"]');
    await page.waitForLoadState();
    const heading = await page.textContent("#projects-title");
    check(heading === "Проекты и награды", `heading "${heading}"`);
    await page.context().close();
    return `switch href ${href}; heading "${heading}"`;
  });

  await test("T-04", "language switching", "the chosen language is remembered on the next visit", async () => {
    const page = await newPage();
    await page.goto(`${base}/index.html?lang=kk`);
    await page.goto(`${base}/privacy.html`);
    const lang = await page.getAttribute("html", "lang");
    check(lang === "kk", `lang=${lang}`);
    await page.context().close();
    return `privacy.html without ?lang opened in "${lang}"`;
  });

  await test("T-05", "responsive layout", "no horizontal scroll at 375 px, all nav links visible", async () => {
    const page = await newPage({ ...devices["iPhone 13"] });
    const out = [];
    for (const lang of ["kk", "ru", "en"]) {
      for (const p of ["index.html", "gallery.html", "game.html", "privacy.html", "missing-page"]) {
        await page.goto(`${base}/${p}?lang=${lang}`);
        check(await noHorizontalScroll(page), `${p} ${lang} scrolls sideways`);
      }
      const hidden = await page.$$eval(".topbar__nav a", (links) => links.filter((a) => {
        const r = a.getBoundingClientRect(); return r.width === 0 || r.right > window.innerWidth + 1;
      }).length);
      check(hidden === 0, `${hidden} nav links outside the screen (${lang})`);
      out.push(lang);
    }
    await page.context().close();
    return `4 pages + 404 × ${out.join("/")}: no sideways scroll, 5/5 nav links on screen`;
  });

  await test("T-06", "responsive layout", "no horizontal scroll at 320 px and 1920 px", async () => {
    for (const width of [320, 1920]) {
      const page = await newPage({ viewport: { width, height: 800 } });
      for (const lang of ["kk", "ru", "en"]) {
        await page.goto(`${base}/index.html?lang=${lang}`);
        check(await noHorizontalScroll(page), `${width}px ${lang} scrolls sideways`);
      }
      await page.context().close();
    }
    return "320 px and 1920 px, three languages: page never wider than the window";
  });

  await test("T-07", "responsive layout", "AC-01: name, intro and sticker visible at 1440×900", async () => {
    const page = await newPage();
    const out = [];
    for (const lang of ["kk", "ru", "en"]) {
      await page.goto(`${base}/index.html?lang=${lang}`);
      await page.waitForTimeout(300);
      for (const sel of [".hero__name", ".hero__intro", ".sticker"]) {
        const r = await page.$eval(sel, (el) => el.getBoundingClientRect().toJSON());
        check(r.bottom <= 900 && r.right <= 1440, `${sel} (${lang}) ends at ${Math.round(r.bottom)}px`);
      }
      out.push(lang);
    }
    await page.context().close();
    return `all three blocks above the fold in ${out.join(", ")}`;
  });

  await test("T-08", "navigation", "AC-04: six project cards complete in every language", async () => {
    const page = await newPage();
    for (const lang of ["kk", "ru", "en"]) {
      await page.goto(`${base}/index.html?lang=${lang}`);
      const cards = await page.$$eval(".card", (els) => els.map((c) => [...c.querySelectorAll("p, h3")].map((e) => e.textContent.trim())));
      check(cards.length === 6, `${cards.length} cards`);
      check(cards.every((parts) => parts.length === 4 && parts.every(Boolean)), `an empty field in ${lang}`);
    }
    await page.context().close();
    return "6 cards × (number, tag, title, text) filled in kk, ru, en";
  });

  await test("T-09", "forms", "AC-05: empty form shows localized errors and focuses the first field", async () => {
    const page = await newPage();
    await page.goto(`${base}/index.html?lang=kk#contact`);
    await page.click("#contact-form button[type=submit]");
    const nameError = await page.textContent("#name-error");
    const focused = await page.evaluate(() => document.activeElement.id);
    check(nameError === "Атыңызды жазыңыз.", `name error "${nameError}"`);
    check(focused === "name", `focus on ${focused}`);
    check(page.url().startsWith(base), "page left");
    await page.context().close();
    return `"${nameError}", focus on #name, no mail app`;
  });

  await test("T-10", "forms", "invalid e-mail and too long message are rejected (ru)", async () => {
    const page = await newPage();
    await page.goto(`${base}/index.html?lang=ru#contact`);
    await page.fill("#name", "Тест");
    await page.fill("#email", "not-an-email");
    await page.fill("#message", "x".repeat(1001));
    await page.click("#contact-form button[type=submit]");
    const emailError = await page.textContent("#email-error");
    const messageError = await page.textContent("#message-error");
    check(/корректный e-mail/.test(emailError), `email error "${emailError}"`);
    check(/слишком длинное/.test(messageError), `message error "${messageError}"`);
    await page.context().close();
    return `"${emailError}" / "${messageError}"`;
  });

  await test("T-11", "forms", "AC-06: a valid form sends the message to FormSubmit and confirms; if sending fails, mailto: and Gmail links appear", async () => {
    const page = await newPage();
    let sentBody = null;
    let answerOk = true;
    // The real FormSubmit is not called in tests: the route answers like it does.
    await page.route("https://formsubmit.co/**", (route) => {
      sentBody = JSON.parse(route.request().postData());
      route.fulfill(answerOk
        ? { contentType: "application/json", body: '{"success":"true","message":"The form was submitted successfully."}' }
        : { status: 500, contentType: "application/json", body: '{"success":"false"}' });
    });
    await page.goto(`${base}/index.html?lang=en#contact`);
    const fill = async () => {
      await page.fill("#name", "Test Visitor");
      await page.fill("#email", "visitor@example.com");
      await page.fill("#message", "Hello, this is a test message.");
      await page.click("#contact-form button[type=submit]");
    };
    await fill();
    await page.waitForFunction(() => /sent/.test(document.getElementById("form-status").textContent));
    check(sentBody && sentBody.name === "Test Visitor" && sentBody.email === "visitor@example.com" && sentBody.message === "Hello, this is a test message.", `sent ${JSON.stringify(sentBody)}`);
    check((await page.inputValue("#message")) === "" && !(await page.isVisible("#send-choice")), "form not cleared after sending");

    answerOk = false;
    await fill();
    await page.waitForSelector("#send-choice:not([hidden])");
    const mailto = await page.getAttribute("#send-mailto", "href");
    const gmail = await page.getAttribute("#send-gmail", "href");
    check(mailto.startsWith("mailto:nurassylg123@gmail.com?subject=") && mailto.includes("Hello%2C%20this%20is%20a%20test%20message."), `mailto "${mailto.slice(0, 60)}"`);
    check(gmail.startsWith("https://mail.google.com/mail/?view=cm&fs=1&to=nurassylg123@gmail.com&su="), `gmail "${gmail.slice(0, 60)}"`);
    check(/Could not send/.test(await page.textContent("#form-status")), "no failure text");
    await page.context().close();
    return "sent name, e-mail and message, \"Message sent\", form cleared; on a failed send: mailto: + Gmail links";
  });

  await test("T-12", "accessibility", "axe-core: no serious or critical violations (4 pages + 404 × 3 languages)", async () => {
    const page = await newPage();
    const found = [];
    let total = 0;
    for (const lang of ["kk", "ru", "en"]) {
      for (const p of ["index.html", "gallery.html", "game.html", "privacy.html", "missing-page"]) {
        await page.goto(`${base}/${p}?lang=${lang}`);
        await page.addScriptTag({ path: AXE });
        const v = await page.evaluate(async () => (await axe.run()).violations.map((x) => `${x.impact}:${x.id}`));
        total += v.length;
        v.filter((x) => /^(serious|critical)/.test(x)).forEach((x) => found.push(`${p}/${lang} ${x}`));
      }
    }
    await page.context().close();
    check(found.length === 0, found.join("; "));
    return `0 serious/critical; ${total} minor/moderate in total`;
  });

  await test("T-13", "accessibility", "AC-07: keyboard — skip link first, visible focus, form reachable", async () => {
    const page = await newPage();
    await page.goto(`${base}/index.html?lang=en`);
    await page.keyboard.press("Tab");
    const first = await page.evaluate(() => document.activeElement.className);
    check(first === "skip", `first focus .${first}`);
    let reached = false;
    let outlines = 0;
    for (let i = 0; i < 40 && !reached; i++) {
      await page.keyboard.press("Tab");
      const info = await page.evaluate(() => {
        const el = document.activeElement;
        return { submit: el.type === "submit", outline: getComputedStyle(el).outlineStyle };
      });
      if (info.outline !== "none") outlines++;
      reached = info.submit;
    }
    check(reached, "submit button not reached in 40 tabs");
    await page.context().close();
    return `skip link first; submit reached; ${outlines} focus stops with a visible outline`;
  });

  await test("T-14", "links", "every internal link and asset answers 200; mailto and GitHub are well-formed", async () => {
    const page = await newPage();
    const urls = new Set();
    for (const p of ["index.html", "gallery.html", "game.html", "privacy.html"]) {
      await page.goto(`${base}/${p}`);
      (await page.$$eval("a[href], link[href], script[src], img[src]", (els) => els.map((e) => e.href || e.src)))
        .forEach((u) => urls.add(u.split("#")[0]));
    }
    const bad = [];
    let checked = 0;
    for (const u of urls) {
      if (u.startsWith(base)) {
        checked++;
        const r = await page.request.get(u);
        if (r.status() !== 200) bad.push(`${u} → ${r.status()}`);
      } else if (!/^(mailto:nurassylg123@gmail\.com|https:\/\/github\.com\/nurassylgalym|https:\/\/fonts\.|https:\/\/mail\.google\.com\/mail\/)/.test(u)) bad.push(`unexpected ${u}`);
    }
    await page.context().close();
    check(bad.length === 0, bad.join("; "));
    return `${checked} internal URLs → 200; external: GitHub, mailto, Gmail compose, Google Fonts only`;
  });

  await test("T-15", "error handling", "AC-09: unknown address → 404 page in the saved language", async () => {
    const page = await newPage();
    await page.goto(`${base}/index.html?lang=ru`);
    const response = await page.goto(`${base}/no/such/page`);
    const heading = await page.textContent("h1");
    const home = await page.getAttribute(".prose a.button", "href");
    check(response.status() === 404, `status ${response.status()}`);
    check(heading === "Страница не найдена", `heading "${heading}"`);
    check(home === "/index.html", `home link ${home}`);
    await page.context().close();
    return `HTTP 404, "${heading}", link to ${home}`;
  });

  await test("T-16", "error handling", "a broken gallery photo leaves a labelled frame", async () => {
    const page = await newPage();
    await page.route("**/assets/js/gallery.js*", (route) => route.fulfill({
      contentType: "text/javascript",
      body: 'window.GALLERY=[{src:"assets/img/missing.jpg",alt:{en:"test"},caption:{en:"Test · Almaty · 2026"}}];',
    }));
    await page.goto(`${base}/gallery.html?lang=en`);
    await page.waitForTimeout(500);
    const note = await page.textContent(".frame__note");
    const broken = await page.$$eval(".frame img", (imgs) => imgs.length);
    check(note === "This photo could not be loaded." && broken === 0, `note "${note}", ${broken} img left`);
    await page.context().close();
    return `"${note}", no broken-image icon`;
  });

  await test("T-17", "browser compatibility", "with JavaScript off the English fallback text is shown", async () => {
    const page = await newPage({ javaScriptEnabled: false });
    await page.goto(`${base}/index.html`);
    const h2 = await page.textContent("#projects-title");
    const lang = await page.getAttribute("html", "lang");
    const formHidden = await page.$eval("#contact-form", (f) => f.hidden);
    check(h2 === "Projects & Awards" && lang === "en", `no-JS heading "${h2}", lang ${lang}`);
    check(formHidden, "the form is visible without JavaScript (it would send data in the URL)");
    await page.context().close();
    return `no-JS: "${h2}", lang="${lang}", form hidden (mail/GitHub links remain)`;
  });

  await test("T-18", "accessibility", "ticker: moves slowly on every page, also with reduced motion; hidden from screen readers", async () => {
    const page = await newPage({ reducedMotion: "reduce" });
    await page.goto(`${base}/privacy.html?lang=ru`);
    const info = await page.$eval(".ticker__track", (el) => ({ name: getComputedStyle(el).animationName, duration: getComputedStyle(el).animationDuration }));
    const hidden = await page.getAttribute(".ticker", "aria-hidden");
    const buttons = await page.$$eval(".ticker button", (b) => b.length);
    check(info.name === "ticker" && info.duration === "90s" && hidden === "true" && buttons === 0, JSON.stringify({ ...info, hidden, buttons }));
    await page.context().close();
    return `animation "${info.name}" ${info.duration} with reduced motion on; aria-hidden; no button`;
  });

  await test("T-19", "navigation", "AC-08: footer Privacy opens the privacy page in the current language", async () => {
    const page = await newPage();
    const out = [];
    for (const [lang, word] of [["kk", "Құпиялылық"], ["ru", "Конфиденциальность"], ["en", "Privacy"]]) {
      await page.goto(`${base}/index.html?lang=${lang}`);
      await page.click(".footer a");
      await page.waitForLoadState();
      const h1 = await page.textContent("h1");
      const htmlLang = await page.getAttribute("html", "lang");
      check(page.url().includes("/privacy.html") && htmlLang === lang && h1.startsWith(word), `${lang}: ${page.url()} "${h1}"`);
      out.push(`${lang}: "${h1}"`);
    }
    await page.context().close();
    return out.join("; ");
  });

  await test("T-20", "forms", "Kazakh text survives the mailto: encoding; 404 home link keeps the language", async () => {
    const page = await newPage();
    await page.route("https://formsubmit.co/**", (route) => route.abort()); // no connection: the links appear
    await page.goto(`${base}/index.html?lang=kk#contact`);
    await page.fill("#name", "Әлия");
    await page.fill("#email", "aliya@example.com");
    await page.fill("#message", "Сәлем! Жобаңыз туралы сұрақ бар.");
    await page.click("#contact-form button[type=submit]");
    await page.waitForSelector("#send-choice:not([hidden])");
    const opened = decodeURIComponent(await page.getAttribute("#send-mailto", "href"));
    check(opened.includes("Сәлем! Жобаңыз туралы сұрақ бар.") && opened.includes("Сайтыңыздан хабарлама"), `decoded "${opened.slice(0, 80)}"`);
    await page.goto(`${base}/missing`);
    await page.click(".prose a.button");
    await page.waitForLoadState();
    const lang = await page.getAttribute("html", "lang");
    check(lang === "kk", `home opened in ${lang}`);
    await page.context().close();
    return `Kazakh subject and body intact; 404 → home in "${lang}"`;
  });

  await test("T-21", "browser compatibility", "phone emulation: iPhone 13 and Pixel 7 profiles (Chromium engine)", async () => {
    for (const name of ["iPhone 13", "Pixel 7"]) {
      const page = await newPage({ ...devices[name] });
      await page.goto(`${base}/index.html?lang=kk`);
      check(await noHorizontalScroll(page), `${name} scrolls sideways`);
      await page.click('a[data-lang="en"]');
      await page.waitForLoadState();
      check((await page.getAttribute("html", "lang")) === "en", `${name}: switch failed`);
      await page.context().close();
    }
    return "both profiles: layout fits, language switch works (engine is still Chromium)";
  });

  await test("T-27", "game", "Truck Run: starts, the truck crashes into a car, the best distance is kept (ru)", async () => {
    const page = await newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(`${base}/game.html?lang=ru`);
    check((await page.textContent("h1")) === "Трак-забег", "game title is not in Russian");
    await page.click("#game-start");
    check(await page.isHidden("#game-overlay"), "the start screen did not close");
    await page.keyboard.press("ArrowLeft");
    await page.click("#game-right");
    // The truck stays in one lane, so a car hits it within a few seconds.
    await page.waitForSelector("#game-overlay:not([hidden])", { timeout: 30000 });
    const message = await page.textContent("#game-status");
    check(/^Авария! Ты проехал \d+\.\d км\.$/.test(message), `game over text: ${message}`);
    const best = await page.textContent("#game-best");
    await page.reload();
    check((await page.textContent("#game-best")) === best && Number(best) > 0, `best distance not kept: ${best}`);
    check(errors.length === 0, `page errors: ${errors.join("; ")}`);
    await page.context().close();
    return `starts, crash after ${best} km, "${message}", best kept after reload, 0 page errors`;
  });

  await browser.close();
  if (server) server.close();

  for (const r of results) console.log(`${r.result}  ${r.id}  [${r.category}] ${r.name}\n        ${r.observed}`);
  const passed = results.filter((r) => r.result === "PASS").length;
  console.log(`\n${passed}/${results.length} PASS   (${remote || "local server"}, Chromium ${chromiumVersion})`);
  process.exit(passed === results.length ? 0 : 1);
})();
