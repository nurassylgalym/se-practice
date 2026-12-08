# Week 12 — Lab report

**Name:** Nurassyl Galym (Galym Nurassyl in the register)
**Group:** CSCI2208
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | 2a013ee (`week-12: baseline frozen`; it holds the Week 11 app and the Week_12 files; `app/.gitignore` is not in it, see §9.5) |
| Code-based stack (language, framework, test runner) | TypeScript, React 18 + Vite 5 + Tailwind, Vitest 3.2.4 |
| Low-code builder | Google Sheets (formulas, data validation, a separate Bookings tab), free personal account |
| Assistant (tool) | Claude (claude.ai app, session with access to my computer and browser) |
| Its exact model (with its version, or `not displayed`) | Claude Sonnet 5.5 (`claude-sonnet-5-5`) |
| Where the code build ran (Bolt.new / my computer / Codespace) | Claude's Linux cloud workspace (Node 22, headless Chrome for screenshots), not my computer |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | 3833ac0 (tip of `week-11`) |
| The availability function (file and name) | `app/src/booking.ts`, `availabilityReason` (and `canBook`); the message text comes from `app/src/availability.ts`, `evaluateAvailability` |
| The booking data the page holds now | Five fictional rooms in `sampleData.ts`, six bookings: Athena 101 09:00-10:00 and 14:00-15:30, Curie 202 11:00-12:00 and 13:00-14:00, Da Vinci 305 16:00-17:00, Feynman 220 10:00-11:30; Turing 110 is blocked. The page takes a start and an **end** (not a duration). Current time starts at 09:00. |
| The behaviour I expect, in one sentence | For a room, a start and an end, the page says Available or Unavailable with a reason, using the six codes in the order invalid_time, past_time, too_long, room_blocked, overlap, available, and it never changes the bookings. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
$ cd week-12/app && npx vitest run

 RUN  v3.2.4 /home/claude/work/wk/week-12/app

 ✓ src/explain.test.ts (32 tests) 109ms
 ✓ src/booking.test.ts (27 tests) 9ms

 Test Files  2 passed (2)
      Tests  59 passed (59)
   Start at  15:02:42
   Duration  612ms (transform 60ms, setup 0ms, collect 98ms, tests 118ms, environment 0ms, prepare 141ms)
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->
`evidence/baseline.png` is the Week 11 page before any change, desktop width: the title, a Room select with five rooms, Start time, End time and a Current time field set to 09:00, the grey hint "Pick a room and a start/end time", and an empty Room Details panel. It has an End time field, no Duration field, and no Room A-101 or B2 yet.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

<!-- One story both builds share: As a ..., I want ..., so that ... -->
As a student, I want to enter a start time and a duration for Room A-101 and see Available or Unavailable with a clear reason, so that I know before I try whether I can book it.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | Start field `start` (HH:MM) next to the `now` field (09:00). `past_time` when start is not after now: "Choose a start time later than now." | Cells `start` and `now` on the Check tab. A formula returns `past_time` when start is not after now, with the same message. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Field `durationMinutes` (text, so `abc` can be typed). 0, negative, not a whole number or past 24:00 gives `invalid_time`; over 120 gives `too_long`, each with its own message. | Cell `durationMinutes` with the same two formula branches: `invalid_time` for 0, negative, text or a fraction, `too_long` over 120. |
| SC3 | Overlapping bookings are unavailable. | Interval test `start < b.end && end > b.start` against B1 and B2; `overlap` and the message names the booking, e.g. "Overlaps the booking 10:00-11:00." | The same test as a formula over the Bookings tab (B1, B2); `overlap` with the booking times in the message. |
| SC4 | Blocked room is unavailable. | `roomBlocked` yes/no select; yes gives `room_blocked` ("Room A-101 is blocked.") after the time rules, before overlap. | `roomBlocked` cell with a yes/no dropdown (data validation); same position in the formula order. |
| SC5 | Display a clear decision without changing existing bookings. | A result box shows Available/Unavailable, the `reasonCode` and the message. B1 and B2 are a frozen constant; the check only reads them. | Output cells `isAvailable`, `reasonCode`, `message`. Bookings sit on their own tab and no formula writes to it. |
| SC6 | Invalid input receives understandable feedback. | Every invalid input gets a sentence under the form (no raw error, no blank), and the message is written as text, never as HTML. | Invalid input returns a sentence in `message`; the cells show text only and nothing is evaluated as markup. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | time `HH:MM`, same day | `<input type="time">` labelled Start | cell `Check!B3`, text `HH:MM` |
| `durationMinutes` | whole number of minutes (anything else is `invalid_time`) | text input labelled Duration (minutes) | cell `Check!B4` |
| `roomBlocked` | yes / no | select, default no | cell `Check!B5`, dropdown yes/no |
| `now` | time `HH:MM`, 09:00 in the tests | `<input type="time">` labelled Current time, default 09:00 | cell `Check!B6`, 09:00 |
| `bookings` | fixed list B1 10:00-11:00, B2 14:00-15:00, never changed | constant array in `app/src/check/data.ts` | tab `Bookings`, rows B1 and B2 |
| `isAvailable` | true / false | result box, Available / Unavailable | cell `Check!B8` |
| `reasonCode` | one of the six codes | result box, monospace code | cell `Check!B9` |
| `message` | sentence shown to the student | result box text | cell `Check!B10` |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `app/src/check/validation.ts` (`parseInput`) | Turns the typed text into numbers; rule 1: a duration that is not a whole number, is 0 or less, or ends after 24:00 gives `invalid_time` with a sentence. |
| Availability calculation | `app/src/check/rules.ts` (`decide`, `checkRoom`) | Rules 2-6 in the contract order through the unchanged `availabilityReason` in `app/src/booking.ts`; builds `isAvailable`, `reasonCode` and the message; reads B1 and B2 from `data.ts`, never writes. |
| UI display | `app/src/check/CheckPage.tsx` (`CheckPage`) | The form (Start, Duration, Room blocked, Current time), the Check button, the result box and the bookings list. Prints everything as React text. |

### 4.2 How to run it

```text
cd week-12/app
npm install
npx vitest run                          # 86 tests
npm run typecheck && npm run lint && npm run build
npm run dev                             # page on http://127.0.0.1:5173
python ../evidence/ui_cases.py          # T1-T8 and the hostile inputs against the running page (needs playwright)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my Week 11 project in week-12/app (React 18 + TypeScript, Vite, Tailwind, Vitest). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.

Contract (README section 3 of week-12): Room A-101, B1 10:00-11:00 and B2 14:00-15:00, now 09:00 as an input, blocked = no unless stated. Inputs start (HH:MM), durationMinutes, roomBlocked, now, bookings (never changed). Outputs isAvailable, reasonCode, message. Rules in this order: invalid_time, past_time, too_long, room_blocked, overlap, available (overlap is start < booking.end and end > booking.start). SC1-SC6 and T1-T8 as in section 3.4 and 3.5.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
I built the contract in week-12/app and left the Week 11 files in place. Changes:
- src/check/data.ts: Room A-101 and B1, B2 as a frozen array, so a check can only read them (SC5).
- src/check/validation.ts: parseInput turns the typed text into numbers. A duration that is not a whole number, is 0 or less, or ends after 24:00 gives invalid_time with a sentence (SC2, SC6).
- src/check/rules.ts: decide applies rules 2-6 through the existing availabilityReason in src/booking.ts (not edited), and builds isAvailable, reasonCode and the message.
- src/check/CheckPage.tsx and src/App.tsx: the form with Start, Duration, Room blocked and Current time, the result box and the bookings list. Messages are rendered as text, not HTML.
- src/check/check.test.ts: 27 tests for T1-T8, the rule order, the 24:00 and 120-minute edges and hostile durations.
Limitations: a start or current time that cannot be read as HH:MM is also reported as invalid_time, which section 3.3 does not list. The page is checked by a Playwright script, not by a vitest component test. availability.ts and explain.ts from Week 11 are still tested but the page no longer uses them.
Results: the first run of the new tests was 86 passed, 1 failed. The failure was my own wrong expectation (I expected overlap for 11:00 + 120 min, but 11:00-13:00 touches B1 and ends before B2). I fixed the test, not the rule. Second run: 86 passed (86). typecheck, lint and build are clean. I did not run the page in a real phone, only at 375 px in headless Chrome.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/check/data.ts` | new: Room A-101 and the frozen B1, B2 | accept | Matches README 3.1; `Object.freeze` makes T8 checkable. |
| `app/src/check/validation.ts` | new: `parseInput`, rule 1 | accept | Covers duration `abc`, `-5`, `1.5`, empty and past 24:00; one extension (unreadable start or now gives `invalid_time`) is listed as a limitation. |
| `app/src/check/rules.ts` | new: `decide` and `checkRoom`, messages | accept | Reuses the tested `availabilityReason` instead of a second copy of the rules (the duplicated-rule risk from Week 10). |
| `app/src/check/CheckPage.tsx` | new: the form, the result box, the bookings list | accept | Text inputs and `{text}` rendering, no `innerHTML`; checked at 1280 and 375 px. |
| `app/src/App.tsx` | replaced by a three-line page that renders `CheckPage` | accept | The Week 11 page took a room and an end time, the contract takes a start and a duration. The old page is still in the baseline commit. |
| `app/src/check/check.test.ts` | new: 27 tests (T1-T8 and edges) | modify | One test expected `overlap` for 11:00 + 120 min by mistake. I changed the test, not the rule. |
| `app/src/booking.ts` | no change | reject | Any change to `availabilityReason` would be a booking rule change (README 3.3), so it stays as in Week 11. |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->
`code-desktop.png` (1280 px) shows T1: Start 11:30, Duration 60, the green box with Available, `isAvailable: true`, `reasonCode: available` and "Room A-101 is available 11:30-12:30.", next to the bookings B1 and B2. `code-narrow.png` (375 px) shows T2 in one column: Unavailable, `overlap`, "Overlaps the booking 10:00-11:00." The grid is one column below the `md` breakpoint, so no change was needed for phone width. The page has no horizontal overflow at 375 px (measured: 0 px, `evidence/ui-run.txt`).

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Google Sheets: spreadsheet "Smart Campus Room A-101 - low-code (Week 12)" with tabs `Check` and `Bookings` |
| Plan (must be a free one: say so) | Free: a personal Google account, no paid plan (the "Сменить план" button is still on the screen, I did not touch it) |
| Built-in AI used (`no`, or `yes` and for what) | no. The builder offered its Gemini panel and I did not open it. The formulas were written by the session's assistant (Claude) and typed in by it, see AI_USAGE.md |
| Export (what is in `lowcode/`) | `lowcode/formulas.txt` (every cell and formula as typed) and `lowcode/README.md`. No .xlsx: "Download" saves it on my computer, not in the repo, and the sheet stays private |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | cell `Check!B3`, typed as HH:MM (Sheets stores it as a time value) |
| Duration control | cell `Check!B4`, a free cell with no validation, so 0, text and fractions can be typed on purpose |
| Room-status control | cell `Check!B5`, a dropdown `no` / `yes` (data validation, other input rejected) |
| Current-time control | cell `Check!B6`, 09:00 |
| Bookings data (where B1 and B2 live) | tab `Bookings`, rows 2-3: B1 10:00-11:00 and B2 14:00-15:00; `D:E` turn them into minutes. `Check` only reads them, no formula writes to this tab |
| Availability workflow (the rules, in order) | `B12:B17` convert the inputs to whole minutes and check them (`B17`); `B9` picks the reason code in the order invalid_time, past_time, too_long, room_blocked, overlap, available; `B8` is `B9="available"`; `B10` writes the message |
| Expressions or scripts (paste each one) | `B12` `=IF(ISNUMBER(B3);ROUND(B3*1440;0);"")`<br>`B13` `=IF(ISNUMBER(B4);IF(B4=INT(B4);B4;"");"")`<br>`B14` `=IF(ISNUMBER(B6);ROUND(B6*1440;0);"")`<br>`B15` `=IF(AND(ISNUMBER(B12);ISNUMBER(B13));B12+B13;"")`<br>`B16` `=IF(ISNUMBER(B15);IFERROR(MATCH(1;ARRAYFORMULA((B12<Bookings!$E$2:$E$3)*(B15>Bookings!$D$2:$D$3));0);0);0)`<br>`B17` `=AND(ISNUMBER(B12);ISNUMBER(B13);ISNUMBER(B14);B12>=0;B12<1440;B14>=0;B14<1440;B13>0;B15<=1440)`<br>`B9` `=IF(NOT(B17);"invalid_time";IF(B12<=B14;"past_time";IF(B13>120;"too_long";IF(B5<>"no";"room_blocked";IF(B16>0;"overlap";"available")))))`<br>`B8` `=B9="available"`<br>`B10` is the long message formula, in full in `lowcode/formulas.txt`. No scripts, no add-ons |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| SC2/SC6: a typed 1.5 minutes gets the duration message | Sheets turns the typed `1.5` into a date (1 May, the value 46143), before any formula runs. `reasonCode` is still `invalid_time`, but the message is "The booking must end by 24:00." (`evidence/lowcode-fractional-1.5.png`, `lowcode-fractional-cells.png`). The code build gives "Enter a duration from 1 to 120 minutes." for the same input (`evidence/code-fractional-1.5.txt`). I did not find a fix in the free sheet, so it stays an open defect |
| SC5: the bookings cannot be changed by a stray edit | I put them on their own tab and wrote no formula that touches it, and I looked at the tab after T1-T8. I set no protected range, so anyone with edit access could still overwrite a booking or a formula |
| A phone-width layout (README Part 4 asks for a narrow check) | None. A sheet has no responsive layout; `evidence/lowcode-sheet.jpg` is the desktop view only |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->
None of the T1-T8 results is simulated: every input was typed into the sheet and every result was read off the screen (`evidence/lowcode-T1.png` to `lowcode-T7.png`, `lowcode-T8-bookings.png`). Not done: protected ranges, a phone layout, a committed .xlsx. A cosmetic fault: the helper cells `B12:B16` show a currency format ("р.690,00") because I could not switch them to a plain number; the values are right.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | `isAvailable=true`, `reasonCode=available`, "Room A-101 is available 11:30-12:30." | PASS | `TRUE`, `available`, "Room A-101 is available 11:30-12:30." (`evidence/lowcode-T1.png`) | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | `false`, `overlap`, "Overlaps the booking 10:00-11:00." | PASS | `FALSE`, `overlap`, "Overlaps the booking 10:00-11:00." (`lowcode-T2.png`) | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | `false`, `room_blocked`, "Room A-101 is blocked." | PASS | `FALSE`, `room_blocked`, "Room A-101 is blocked." (`lowcode-T3.png`) | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | `false`, `invalid_time`, "Enter a duration from 1 to 120 minutes." | PASS | `FALSE`, `invalid_time`, "Enter a duration from 1 to 120 minutes." (`lowcode-T4.png`) | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | `false`, `too_long`, "A booking can last at most 120 minutes." | PASS | `FALSE`, `too_long`, "A booking can last at most 120 minutes." (`lowcode-T5.png`) | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | `false`, `past_time`, "Choose a start time later than now." | PASS | `FALSE`, `past_time`, "Choose a start time later than now." (`lowcode-T6.png`) | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | `true`, `available`, "Room A-101 is available 13:00-14:00." | PASS | `TRUE`, `available`, "Room A-101 is available 13:00-14:00." (`lowcode-T7.png`) | PASS |
| T8 | run T1-T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | After T1-T7 the page still lists B1 10:00-11:00 and B2 14:00-15:00; unit test T8 compares the frozen array before and after: unchanged | PASS | After T1-T7 and two more runs (text and 1.5 as the duration) the `Bookings` tab still reads B1 10:00-11:00, B2 14:00-15:00: unchanged (`lowcode-T8-bookings.png`) | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 5 | 2 |
| Implementation | 2 | 2 |
| Debugging | 1 | 1 |
| Testing | 1 | 2 |

These minutes are the assistant's session clock (file times and commit times), not my own hours at a keyboard, and the split between phases is rounded. Code-based debugging: one wrong test of mine (11:00 + 120 min expected `overlap`, but that slot is free), corrected without touching a rule. Low-code debugging: fighting the cell number format (still wrong), and changing the blocked-room rule so that anything other than `no` counts as blocked.

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 0 | 1 |

The one low-code defect is the typed `1.5` (§5.3). Not counted here: the 24 advisories in the code build's dev tooling (§8).

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | A diff in the pull request, line by line; `check.test.ts` shows each rule's expected result | No diff. A reviewer opens the sheet and reads each formula, or reads my text copy `lowcode/formulas.txt`; a rule change is a cell edit |
| How it is exported | The files themselves: `app/` is the build, runs with `npm run dev` | `lowcode/formulas.txt` (typed copy). No .xlsx in the repo; the sheet exists only in my Google account |
| How it is version-controlled | git: commits on `week-12` | Google Sheets keeps its own version history; I did not open or test it. The repo holds only the text copy |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Both builds pass 8/8 on T1-T8 (§6; `evidence/ui-run.txt`, `evidence/lowcode-T1.png` to `lowcode-T8-bookings.png`) | measured |
| The code build's unit tests: 86 passed (`evidence/code-vitest.txt`); `npm audit --omit=dev` finds 0 advisories, the whole tree 24 (`evidence/code-npm-audit.txt`) | measured |
| The sheet was quicker to start: no install, no build | impression |
| The long message formula is harder to read than `rules.ts` | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Hostile durations (`abc`, `-5`, `1.5`, empty, `1e3`, a long number, `<img src=x onerror=alert(1)>`) typed into both builds | ok | issue | Code: all `invalid_time` with a sentence, message written as text, 0 `<img>` elements and 0 dialogs (`evidence/ui-run.txt`, `check.test.ts`). Low-code: the `<img ...>` text stays text (`lowcode-hostile-text.png`) but a typed `1.5` is turned into a date and gets the wrong message (`lowcode-fractional-1.5.png`) |
| Permissions and public sharing | Code: looked for accounts, a backend, a deploy. Low-code: the sharing dialog and the formula cells | n/a | issue | Code: a static page with no login and no server, nothing to share. Low-code: general access is restricted, owner only (`lowcode-sharing.jpg`); but I set no protected range, so the formula cells can be overwritten by anyone with edit access |
| Secrets | Searched `app/` for `.env` files and key-like strings; read the sheet for anything key-like | ok | ok | `python tests/check_comparison.py` A2 is clean on the committed tree; no key, token or connector in the sheet (`lowcode/formulas.txt`) |
| Connector access | Code: searched `app/src` for `fetch`, `XMLHttpRequest`, `WebSocket`. Low-code: looked for add-ons, Apps Script and import functions | n/a | n/a | None found in the code build. The sheet uses none, and its AI panel was not opened |
| Dependency and platform updates (SCA) | `npm audit` and `npm audit --omit=dev` in `app/` | issue | n/a | `evidence/code-npm-audit.txt`: 24 advisories (3 critical, 12 high) in dev tooling, 0 in what ships to the browser. Low-code: no packages; the platform is updated by Google and I can see no version |
| Safe manual runtime checks (DAST) | Typed the hostile values above into my own local page and my own sheet | ok | ok | `evidence/ui-run.txt`; `lowcode-hostile-text.png`. The one miss on the sheet (`1.5`) is counted in the first row |

**Only my own builds and my own account were tested:** yes

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | §6; `evidence/ui-run.txt`, `evidence/lowcode-T1.png` to `lowcode-T8-bookings.png` |
| Build and repair time | 3 | 3 | §7.1: 2 + 1 minutes on the code side, 2 + 1 on the sheet (the assistant's clock) |
| Customization | Any rule or screen can change in TypeScript, and 86 unit tests guard the change | Limited to what formulas can express; the message is one nested formula, and the number format would not change | `app/src/check/rules.ts`; `lowcode/formulas.txt`; §5.3 |
| Security controls | Input parsed in `validation.ts`, text-only output, no backend; 24 advisories in dev tooling | Private sharing and a rejecting dropdown on one cell; no protected cells; the `1.5` coercion | §8; `evidence/code-npm-audit.txt`; `evidence/lowcode-sharing.jpg` |
| Versioning / portability | git history; plain files that run wherever Node runs | Version history inside Google (not tested); only a text copy of the formulas is in the repo, written with Google's function names | §7.3; `lowcode/README.md` |
| Ongoing cost | Free tooling; the cost is updating dependencies (24 advisories open in dev tooling) | A free personal account was enough for this lab; I did not read the plan limits | `evidence/code-npm-audit.txt`; `evidence/lowcode-sheet.jpg` |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.

[pasted with the prompt]
Contract: Smart Campus availability checker for Room A-101. Fields start, durationMinutes, roomBlocked, now (09:00), bookings B1 10:00-11:00 and B2 14:00-15:00. Result isAvailable, reasonCode, message. Rule order: invalid_time, past_time, too_long (over 120), room_blocked, overlap (start < b.end and end > b.start), available.
Code-based: TypeScript, React, Vite, Vitest. Rules in app/src/check/rules.ts and validation.ts, 86 unit tests passed, T1-T8 all PASS in the browser. npm audit: 24 advisories in the whole tree (3 critical, 12 high), 0 with --omit=dev. Typed 1.5 minutes: invalid_time, "Enter a duration from 1 to 120 minutes."
Low-code: Google Sheets, free personal account, tabs Check and Bookings, rules in nested IF formulas, T1-T8 all PASS on the screen. Sheet sharing: restricted, owner only. No protected ranges. Only the roomBlocked cell has data validation. Typed 1.5 minutes: Sheets turned it into a date; invalid_time, "The booking must end by 24:00."
The lowcode/ folder holds a text copy of the formulas, no .xlsx.
Phase minutes (code / low-code): setup 5/2, implementation 2/2, debugging 1/1, testing 1/2, taken from the assistant's session clock.
```

The answer, unedited:

```text
Correctness. Both builds pass T1-T8 (8/8) and return the same six reason codes, so on the shared contract they behave the same. The one difference is outside T1-T8: for a typed 1.5 minutes the sheet gives the right reason code but the wrong message ("The booking must end by 24:00."), because the spreadsheet silently converts 1.5 to a date. To verify: type 1.5, 1e3 and 25:00 into both builds and compare the message text.

Maintainability. In the code build the rules sit in two small files with unit tests, and a rule change appears as a diff in review. In the sheet the rules are nested IF formulas, the message formula is one very long expression, and a rule change is a cell edit. To verify: change one rule on each side and look at what a reviewer would see; for the sheet, open the revision history for that cell.

Portability. The code build is plain files in git. The sheet depends on Google Sheets functions, a second tab and the owner's account; lowcode/ holds a text copy of the formulas, not a runnable export. To verify: paste the formulas into another spreadsheet program and count what breaks.

Cost. Both were built on free tiers, which is an assumption: nothing in the evidence shows the limits of the free sheet, and the code build has a maintenance cost in dependencies. To verify: the plan limits page, and the hours spent updating the 24 dev-tooling advisories.

Security. Neither is secure by default. The code build has no backend and no advisory in what ships to the browser, but 24 in dev tooling. The sheet is private, yet its formula cells are not protected and only one cell has input validation. To verify: npm audit output, the sharing dialog, the protected ranges list, and the same hostile inputs on both.

Unsupported assumptions. That the minutes reported per phase are what a person would spend, because they come from the assistant's clock; that two typed sessions reflect real use; that the sheet's revision history is an adequate audit trail, which nobody opened.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| Both builds pass T1-T8 (8/8) and return the same six reason codes | I counted the PASS verdicts in §6 on each side and read the reason code in every screenshot and in `evidence/ui-run.txt` | confirmed |
| For a typed 1.5 minutes the sheet gives `invalid_time` with the message "The booking must end by 24:00.", and the spreadsheet converts 1.5 to a date | `evidence/lowcode-fractional-1.5.png` shows the message; `lowcode-fractional-cells.png` shows `B13` = 46143, a date value, and `B17` = FALSE. I ran the code build on the same input: `invalid_time` with the duration message (`evidence/code-fractional-1.5.txt`) | confirmed |
| The code build has no advisory in what ships to the browser, but 24 in dev tooling | `npm audit --omit=dev` found 0 and `npm audit` found 24 (`evidence/code-npm-audit.txt`) | confirmed |
| Only one cell of the sheet has input validation | The data validation panel listed one rule, on `B5`; I created no other | confirmed |
| Both were built on free tiers | The sheet uses a personal Google account and the code build uses free tools, but I never opened the plan or limits page, so I cannot rule out limits that matter | plausible |
| In the sheet, the revision history for a cell would show a rule change | Google Sheets has a version history button in the toolbar (`lowcode-sheet.jpg`); I did not open it or edit a rule to see what it records | plausible |
| The minutes per phase are what a person would spend | They are the assistant's session clock, rounded (§7.1). Nothing measures my own time | unsupported |

### 9.4 My recommendation

**Recommended:** code-based

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->
Both builds passed 8/8 and cost 3 minutes each to build and repair, so speed does not separate them. What does: the code build has 86 passing unit tests and no advisory in what ships (the 24 are dev tooling), while the sheet has 1 unresolved defect (the 1.5 date coercion), no protected formula cells, and a rule change is a silent cell edit with no reviewable diff. For a rule other people will rely on, I want diffs, tests and git.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | The checker is clean on the committed files. Two things the checker does not test: `app/.gitignore` is not in the repository (GitHub's web upload refuses hidden files), and the low-code export is a text copy, not an .xlsx (§5.1) |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
The assistant built both versions from one contract. Its own unit test was wrong first: it expected overlap for 11:00 plus 120 minutes, but that slot is free, so the test was corrected and the booking rule stayed untouched. On the sheet T1 to T8 all passed, including T7 (13:00, 60 minutes), which stays Available because the overlap test uses start < end. The surprise was typing 1.5 as the duration: Google Sheets turned it into a date, so the reason code was invalid_time but the message said the booking must end by 24:00. I kept that as an open defect. The phase minutes are the assistant's session clock, not my own hours, so I treat them as a rough measure only.
