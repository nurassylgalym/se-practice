"""Runs T1-T8 and the hostile inputs against the running code-based page (npm run dev). Prints what the page shows."""
import sys
from playwright.sync_api import sync_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:5173"
CASES = [("T1", "11:30", "60", "no"), ("T2", "10:30", "60", "no"), ("T3", "11:30", "60", "yes"), ("T4", "11:30", "0", "no"),
         ("T5", "11:30", "121", "no"), ("T6", "08:00", "30", "no"), ("T7", "13:00", "60", "no")]
HOSTILE = [("abc", "11:30", "abc"), ("-5", "11:30", "-5"), ("xss", "11:30", "<img src=x onerror=alert(1)>")]

def check(pg, start, dur, blocked, now="09:00"):
    pg.fill("#start", start); pg.fill("#duration", dur); pg.select_option("#blocked", blocked); pg.fill("#now", now)
    pg.click("#check")
    g = lambda f: pg.inner_text(f'[data-field="{f}"]')
    return g("isAvailable"), g("reasonCode"), g("message")

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1280, "height": 800})
    dialogs = []
    pg.on("dialog", lambda d: (dialogs.append(d.message), d.dismiss()))
    pg.goto(URL)
    bookings0 = pg.inner_text("#bookings")
    for cid, s, d, bl in CASES:
        a, c, m = check(pg, s, d, bl)
        print(f"{cid} input=({s}, {d} min, blocked={bl}) -> isAvailable={a} reasonCode={c} message={m!r}")
        if cid == "T1": pg.screenshot(path="evidence/code-desktop.png", full_page=True)
    bookings1 = pg.inner_text("#bookings")
    print("T8 bookings before:", bookings0.replace("\n", " | "))
    print("T8 bookings after T1-T7:", bookings1.replace("\n", " | "), "-> unchanged" if bookings0 == bookings1 else "-> CHANGED")
    for name, s, d in HOSTILE:
        a, c, m = check(pg, s, d, "no")
        injected = pg.locator("#result img").count()
        print(f"hostile {name}: isAvailable={a} reasonCode={c} message={m!r} img_elements_in_result={injected} dialogs={len(dialogs)}")
    print("alert dialogs fired in total:", len(dialogs))
    pg2 = b.new_page(viewport={"width": 375, "height": 800})
    pg2.goto(URL); check(pg2, "10:30", "60", "no")
    ow = pg2.evaluate("document.documentElement.scrollWidth - window.innerWidth")
    print("narrow 375px: horizontal overflow px =", ow)
    pg2.screenshot(path="evidence/code-narrow.png", full_page=True)
    b.close()
