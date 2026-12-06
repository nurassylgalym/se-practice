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
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | `isAvailable=true`, `reasonCode=available`, "Room A-101 is available 11:30-12:30." | PASS | | |
| T2 | 10:30, 60 min | Unavailable · `overlap` | `false`, `overlap`, "Overlaps the booking 10:00-11:00." | PASS | | |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | `false`, `room_blocked`, "Room A-101 is blocked." | PASS | | |
| T4 | 11:30, 0 min | validation error · `invalid_time` | `false`, `invalid_time`, "Enter a duration from 1 to 120 minutes." | PASS | | |
| T5 | 11:30, 121 min | validation error · `too_long` | `false`, `too_long`, "A booking can last at most 120 minutes." | PASS | | |
| T6 | 08:00, 30 min | validation error · `past_time` | `false`, `past_time`, "Choose a start time later than now." | PASS | | |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | `true`, `available`, "Room A-101 is available 13:00-14:00." | PASS | | |
| T8 | run T1-T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | After T1-T7 the page still lists B1 10:00-11:00 and B2 14:00-15:00; unit test T8 compares the frozen array before and after: unchanged | PASS | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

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
