# SIS #06 — Report

**Name:** Nurassyl Galym
**Group:** CSCI2208
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Club Seat Desk: a desk tool where a club organizer reserves seats for club events |
| The feature (one line) | Reserve 1 to 4 seats for a named person at one event, with a clear accept or reject reason |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | JavaScript (ES modules), Node.js built-in test runner, a plain HTML page; no framework, no dependencies |
| Low-code platform and plan | Google Sheets, free Google account (formulas only, no Apps Script) |
| Assistant (tool) | Claude (agent session in the Claude desktop app, with access to my computer and Chrome) |
| Exact model (with its version, or `not displayed`) | Claude Sonnet 5.5 (claude-sonnet-5-5) |
| Environment (OS, browser, editor, runtime versions) | Code and tests ran in a Linux workspace (Ubuntu 24.04, Node.js v22.23.5, Python 3.13.18, git 2.43.0). The page was driven with Playwright on Chrome for Testing 158. The Google Sheet was built in Chrome 158 on Windows 10 with a free Google account. No editor: files were written by the assistant. |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

Club Seat Desk is a small desk tool for the organizer of a student club. Members ask the organizer to keep seats for club events, such as a hack night, a chess evening or an alumni talk. Today the organizer counts seats in a chat, so people end up with double reservations and events go over capacity. The feature is one action: reserve 1 to 4 seats for a named person at one event. The tool accepts or rejects the request, shows a clear reason, and keeps the number of seats left for each event. A request is rejected when the name is empty or longer than 30 characters, the event code is not in the catalog, the number of seats is not a whole number from 1 to 4, the event is closed, the same name already holds a reservation for that event, or fewer seats are left than were asked for. A rejected request never changes the seat count, and a request is never filled in part. In scope: three fixed fictional events, the list of reservations kept during one session, and the result message. Out of scope: logins, e-mail or payment, cancelling or editing a reservation, waiting lists, saving data between sessions, and any real person's data. All names and events are invented.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A valid request for an open event with enough seats shows CONFIRMED and the message "Reserved N seat(s). M left.", and the event's seats left drop by N. | normal | T1, T2, T7, T11 |
| AC2 | A seat count that is not a whole number from 1 to 4 (0, 5, "abc") shows REJECTED with "Choose 1 to 4 seats." and changes nothing. | invalid input | T3, T10, T12 |
| AC3 | An empty name, or an event code that is not in the catalog, shows REJECTED with the matching message and changes nothing. | invalid input | T4, T9 |
| AC4 | A request for a closed event shows REJECTED with "Registration for this event is closed." and the seats left stay at the full capacity. | failure | T6 |
| AC5 | A request for more seats than are left shows REJECTED with "Only N seat(s) left." and reserves nothing, not even part of the request. | failure | T7, T8 |
| AC6 | The same name asking again for the same event shows REJECTED as a duplicate and the seats left do not change. | failure | T5 |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `name`: text, trimmed, 1 to 30 characters. `event`: text, trimmed, case-insensitive, one of E1, E2, E3. `seats`: a whole number from 1 to 4 (a number, or text made only of digits). Catalog (fixed, fictional): E1 Hack Night capacity 10 open; E2 Chess Club capacity 4 open; E3 Alumni Talk capacity 20 closed. |
| Outputs | `status` (CONFIRMED or REJECTED), `code` (confirmed, invalid_name, unknown_event, invalid_seats, event_closed, duplicate, not_enough_seats), `message` (one sentence), `seats_left` (seats still free for that event after the request, or - when the event is unknown). A confirmed request is added to the reservation list. |
| Rules | Checked in this order, the first one that fails decides: 1 name is 1 to 30 characters after trimming; 2 event is in the catalog; 3 seats is a whole number from 1 to 4; 4 the event is open; 5 the same name (trimmed, case-insensitive) has no confirmed reservation for this event; 6 seats is not more than the seats left. If all pass: CONFIRMED and the seats left drop by `seats`. A rejected request changes nothing. |
| Error feedback | invalid_name: "Enter a name of 1 to 30 characters." unknown_event: "Unknown event. Choose E1, E2 or E3." invalid_seats: "Choose 1 to 4 seats." event_closed: "Registration for this event is closed." duplicate: "This name already has a reservation for this event." not_enough_seats: "Only N seat(s) left." Success: "Reserved N seat(s). M left." |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | name Aida, event E1, seats 2 (no reservations yet) | CONFIRMED, confirmed, "Reserved 2 seat(s). 8 left.", seats_left 8 |
| 2 | name Dana, event E1, seats 5 | REJECTED, invalid_seats, "Choose 1 to 4 seats.", nothing changes |
| 3 | name Saule, event E3, seats 1 | REJECTED, event_closed, "Registration for this event is closed.", seats_left 20 |
| 4 | name Aida, event E1, seats 1 (Aida already holds 2 seats there) | REJECTED, duplicate, "This name already has a reservation for this event.", seats_left unchanged |

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part.

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validate.js: validateRequest` | Trims the name, finds the event (trim, case-insensitive), accepts seats only as a whole number 1 to 4 (a number or digits-only text), returns the first failing code |
| Core logic | `code/logic.js: decide` | Applies rules 4 to 6 (open, duplicate, enough seats), keeps the reservation list and seats left, never changes anything on a rejection |
| User-facing output | `code/render.js: message, present` | Turns the decision into the one-sentence message and the status, code and seats left fields; `code/app.js` and `code/index.html` show them with textContent |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
cd sis-06/code
node run_cases.js
node --test
python -m http.server 8000
```

### 3.3 Demonstration

`evidence/code-demo.png` shows the page in a real browser after T1 to T5: the result box for the last request, the Events table with the seats left, and the Reservations table. `evidence/code-hostile-input.png` shows the same page after hostile text was typed as a name (an img tag with an onerror handler, a script tag): the text appears in the Reservations table as plain text and no dialog opened.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | Gave Claude the task files and one instruction: do the whole assignment on my computer and GitHub. Claude wrote validate.js, logic.js, render.js, app.js and the tests from the contract in 2.3 and the cases T1-T12. | The contract and the cases were written first, so the code had a fixed target. |
| 2 | edit | The first run of `node run_cases.js` gave 11/12: T4 (empty name, E1) returned seats left "-" instead of 4. validate.js was changed to find the event before the name check, so a known event keeps its seats left on every error. | The expected seats_left in T4 is 4. Only the new run showed 12/12. |
| 3 | decision | Kept three separate files for validation, logic and output, no framework and no dependencies. | Each rule can be tested without a page, and there is nothing third-party to scan or update. |
| 4 | decision | Seats are accepted only as a number or digits-only text, so "2.5", "1e3", "-1" and the Arabic digit "3" are invalid_seats. | The contract says whole number 1 to 4; a looser parser would let odd text through. |
| 5 | decision | The page writes everything with textContent and never innerHTML. | Names are typed by users and shown back in the tables. |

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets (tabs Events and Requests, formulas only) |
| Plan (`free` and its name) | free: a free Google account, no paid plan |
| Built-in AI used? (`no` / `yes`: what it generated) | no: no Gemini, no Apps Script, no add-ons. Every formula was typed by the assistant. |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `requests.csv` (the sheet's own CSV export of the Requests tab), `formulas.txt`, `hostile-input-check.txt` |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | Requests tab, columns A to D hold the id, name, event and seats typed for each request. Helper columns I to P clean them: `I=TRIM(B)`, `J=UPPER(TRIM(C))`. |
| Rules | Helper columns check each rule: `K` event known, `L` seats is a number and a whole number from 1 to 4, `N` event open (INDEX/MATCH into Events), `M` seats already confirmed for the event (SUMPRODUCT), `P` same name already confirmed for the event. Column `F` is one nested IF in the contract order: name, event, seats, open, duplicate, enough seats. |
| Outputs | `E` status, `F` code, `G` message, `H` seats left. The messages are the same sentences as in 2.3. |
| Sample data | Events tab A1:D4 holds the three fictional events (E1, E2, E3 with capacity and open yes or no). Requests rows 2 to 13 hold T1 to T12 in order. |
| Expressions | SUMPRODUCT with comparison, not COUNTIF, so a typed `*` is not a wildcard. `=IF(ISNUMBER(D),AND(D=INT(D),D>=1,D<=4),FALSE)` for seats. The sheet locale is United States, because the interface is Russian and formula names are localized. |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| A sheet has no form and no per-request state: a request is a row | State carries from row to row with SUMPRODUCT over the rows above, so T1 to T12 must be entered in order |
| The wildcard characters `*` and `?` work in COUNTIF and in MATCH | Used SUMPRODUCT and exact matches for the duplicate and seat counts; hostile rows S2 and S3 confirm it |
| Typed text that starts with `=` is evaluated as a formula | No safe workaround inside plain Sheets formulas; recorded as an issue in 7.2 |
| The browser saved a native download in a folder this session could not read | `requests.csv` was fetched from the sheet's own export address instead (same content) |

### 4.4 Incomplete, mocked or simulated

Nothing in the low-code version is mocked or simulated: all twelve results were read from the sheet's own CSV export. What is incomplete: there is no input form (requests are typed into rows), no persistence beyond the sheet itself, and no native file download of the sheet is in `lowcode/`, only the CSV export. The sheet is private to the owner.

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

The cases carry state from one to the next, starting from an empty list (see `tests/test_cases.md`). The code column is the output of `node run_cases.js` after the T4 fix in 3.4 (row 2); on its first run T4 was FAIL and the run was 11/12. The low-code column is read from `lowcode/requests.csv`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | Aida, E1, 2 | CONFIRMED; confirmed; "Reserved 2 seat(s). 8 left."; left 8 | CONFIRMED; confirmed; "Reserved 2 seat(s). 8 left."; left 8 | PASS | CONFIRMED; confirmed; "Reserved 2 seat(s). 8 left."; left 8 | PASS |
| T2 | boundary | Bek, E1, 4 | CONFIRMED; confirmed; "Reserved 4 seat(s). 4 left."; left 4 | CONFIRMED; confirmed; "Reserved 4 seat(s). 4 left."; left 4 | PASS | CONFIRMED; confirmed; "Reserved 4 seat(s). 4 left."; left 4 | PASS |
| T3 | boundary | Dana, E1, 5 | REJECTED; invalid_seats; "Choose 1 to 4 seats."; left 4 | REJECTED; invalid_seats; "Choose 1 to 4 seats."; left 4 | PASS | REJECTED; invalid_seats; "Choose 1 to 4 seats."; left 4 | PASS |
| T4 | invalid | empty name, E1, 1 | REJECTED; invalid_name; "Enter a name of 1 to 30 characters."; left 4 | REJECTED; invalid_name; "Enter a name of 1 to 30 characters."; left 4 | PASS | REJECTED; invalid_name; "Enter a name of 1 to 30 characters."; left 4 | PASS |
| T5 | repeated | Aida, E1, 1 | REJECTED; duplicate; "This name already has a reservation for this event."; left 4 | REJECTED; duplicate; "This name already has a reservation for this event."; left 4 | PASS | REJECTED; duplicate; "This name already has a reservation for this event."; left 4 | PASS |
| T6 | error | Saule, E3, 1 | REJECTED; event_closed; "Registration for this event is closed."; left 20 | REJECTED; event_closed; "Registration for this event is closed."; left 20 | PASS | REJECTED; event_closed; "Registration for this event is closed."; left 20 | PASS |
| T7 | boundary | Mira, E1, 4 | CONFIRMED; confirmed; "Reserved 4 seat(s). 0 left."; left 0 | CONFIRMED; confirmed; "Reserved 4 seat(s). 0 left."; left 0 | PASS | CONFIRMED; confirmed; "Reserved 4 seat(s). 0 left."; left 0 | PASS |
| T8 | error | Timur, E1, 1 | REJECTED; not_enough_seats; "Only 0 seat(s) left."; left 0 | REJECTED; not_enough_seats; "Only 0 seat(s) left."; left 0 | PASS | REJECTED; not_enough_seats; "Only 0 seat(s) left."; left 0 | PASS |
| T9 | invalid | Omar, E9, 1 | REJECTED; unknown_event; "Unknown event. Choose E1, E2 or E3."; left - | REJECTED; unknown_event; "Unknown event. Choose E1, E2 or E3."; left - | PASS | REJECTED; unknown_event; "Unknown event. Choose E1, E2 or E3."; left - | PASS |
| T10 | invalid | Omar, E2, abc | REJECTED; invalid_seats; "Choose 1 to 4 seats."; left 4 | REJECTED; invalid_seats; "Choose 1 to 4 seats."; left 4 | PASS | REJECTED; invalid_seats; "Choose 1 to 4 seats."; left 4 | PASS |
| T11 | boundary | Omar, E2, 1 | CONFIRMED; confirmed; "Reserved 1 seat(s). 3 left."; left 3 | CONFIRMED; confirmed; "Reserved 1 seat(s). 3 left."; left 3 | PASS | CONFIRMED; confirmed; "Reserved 1 seat(s). 3 left."; left 3 | PASS |
| T12 | boundary | Omar, E2, 0 | REJECTED; invalid_seats; "Choose 1 to 4 seats."; left 3 | REJECTED; invalid_seats; "Choose 1 to 4 seats."; left 3 | PASS | REJECTED; invalid_seats; "Choose 1 to 4 seats."; left 3 | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

The review was made inside the same Claude session that wrote the code, so it is a self-review by the same model (claude-sonnet-5-5), not an independent second tool. The prompt told it to change nothing. Before the review I saved a SHA-256 hash of every file in `code/` (16:29), and after it I checked all eight hashes again: all matched. The probes ran from a script kept in `/tmp`, outside the repository, so no file in `sis-06/` was touched. The assistant was given only the contents of `code/`, the contract in 2.3 and `tests/test_cases.md`.

What you sent, exactly:

```text
You are reviewing the Club Seat Desk code in code/ (validate.js, logic.js, render.js, app.js, index.html, cases.js, run_cases.js, test/cases.test.js) against the contract in report.md section 2.3 and the cases in tests/test_cases.md. This is a read-only review: do not modify, create, delete or rename any file, and do not apply any fix. You may read the files and run read-only probes from a script kept outside the repository. Review these five areas: correctness, security, maintainability, testing, and failure handling. Report at most eight findings. For each give a short title, the area, the file and function, what you looked at or ran, and your confidence (high, medium or low). Do not invent findings. If you are not sure of something, say so.
```

The answer, pasted unedited:

```text
Review of code/ (read-only; probes were run from /tmp/probe.mjs, outside the repository)

1. Name length is counted in UTF-16 units. [correctness, code/validate.js validateRequest]
   name.length counts an emoji as 2, so a name of 16 emoji (16 characters) is rejected as invalid_name although the contract says 1 to 30 characters.
   Probe P1: 16 emoji -> REJECTED invalid_name. P2: 15 emoji -> CONFIRMED. Confidence: high.

2. A name made only of an invisible character is accepted. [correctness, code/validate.js validateRequest]
   trim() does not remove U+200B, so a name of one zero-width space passes the 1 to 30 check and is stored as a blank-looking name.
   Probe P3: name U+200B -> CONFIRMED. Confidence: medium (the contract only says 1 to 30 characters after trimming).

3. Duplicate check does not treat canonically equal Unicode names as the same. [correctness, code/logic.js decide]
   "José" (one character) and "José" (e plus a combining accent) look identical but are two different names for the duplicate rule.
   Probe P4: both CONFIRMED for the same event. Confidence: medium (the contract only asks for trimmed, case-insensitive).

4. CATALOG is a shared mutable object. [maintainability, code/logic.js CATALOG and createDesk]
   createDesk() uses the exported CATALOG object itself, so changing one desk's catalog changes the global catalog and every later desk.
   Probe P5: Object.isFrozen(CATALOG) is false; setting open=false on a desk's catalog changed CATALOG.E1.open. Confidence: high.

5. seatsLeft() has no guard for an unknown event. [failure handling, code/logic.js seatsLeft]
   desk.catalog[event].capacity throws a TypeError for a code that is not in the catalog. decide() never calls it with an unknown event today, so this is latent.
   Probe P6: seatsLeft(desk, "E9") throws TypeError. Confidence: high that it throws, low that a user can reach it.

6. The user-facing text and the page wiring have no direct tests. [testing, code/test/cases.test.js, code/render.js, code/app.js]
   The tests check messages only for T1-T12. The default branch of message() ("Something went wrong...") and app.js are not tested.
   Probe P8 shows the default branch works when called by hand. Confidence: medium.

7. Seats "01" is accepted. [correctness, code/validate.js validateRequest]
   The pattern /^\d+$/ lets "01" through and it becomes 1. This may be a defect if only canonical numbers are allowed.
   Probe P7: seats "01" -> CONFIRMED. Confidence: low.

Not found: no innerHTML, eval or document.write in code/ (app.js uses textContent); no dependencies; no secrets.
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | A name of 16 emoji is rejected: length counted in UTF-16 units | correctness | Opened code/validate.js; ran probe P1 (16 emoji) and P2 (15 emoji) | confirmed | code/validate.js: name.length gave invalid_name for 16 characters. Fixed, see 6.3. |
| 2 | A name that is only a zero-width space is accepted | correctness | Ran probe P3 with U+200B as the name | plausible | The probe confirmed CONFIRMED, but the contract says only "1 to 30 characters after trimming", so it is not a proven contract violation. Not fixed. |
| 3 | "José" typed two ways (one character or e plus an accent) is not a duplicate | correctness | Ran probe P4 with both spellings for the same event | plausible | Both were CONFIRMED, but the contract asks only for trimmed, case-insensitive. A rule change, not a bug; left for later. |
| 4 | CATALOG is a shared mutable object that every desk reuses | maintainability | Opened code/logic.js; ran probe P5 (isFrozen, then set open=false on a desk catalog) | confirmed | code/logic.js: CATALOG.E1.open changed to false through a desk. Fixed, see 6.4. |
| 5 | seatsLeft() throws a TypeError for an event that is not in the catalog | failure handling | Opened code/logic.js; ran probe P6 with E9 | confirmed | code/logic.js: TypeError reproduced. decide() never reaches it with an unknown event, so it is latent; not fixed. |
| 6 | Message text and the page wiring are not tested directly | testing | Searched code/test/cases.test.js for the default message and for app.js; ran probe P8 | confirmed | code/test/cases.test.js has no test for render.js default branch or app.js; only T1-T12 reach render.js. Not fixed. |
| 7 | Seats "01" is accepted as 1 | correctness | Opened code/validate.js; ran probe P7 | unsupported | The contract in 2.3 says seats is a number or text made only of digits, so "01" is allowed. The review's concern is not a defect. |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:** In code/validate.js the name length is now counted with `[...name].length` (characters), not `name.length` (UTF-16 units), so a 16-emoji name is accepted and a 31-emoji name is still rejected. I added a regression test for both. Committed as "sis-06: fix finding 1".

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/code/test/cases.test.js b/code/test/cases.test.js
index b94763c..3f15dbb 100644
--- a/code/test/cases.test.js
+++ b/code/test/cases.test.js
@@ -54,3 +54,9 @@ test('hostile text is returned as data, never interpreted', () => {
   assert.equal(desk.reservations[0].name, name);
   assert.equal(seatsLeft(desk, 'E1'), 9);
 });
+
+test('finding 1: name length counts characters, not UTF-16 units', () => {
+  const desk = createDesk();
+  assert.equal(decide(desk, { name: '😀'.repeat(16), event: 'E1', seats: '1' }).status, 'CONFIRMED');
+  assert.equal(decide(desk, { name: '😀'.repeat(31), event: 'E1', seats: '1' }).code, 'invalid_name');
+});
diff --git a/code/validate.js b/code/validate.js
index 12054f9..e86fcce 100644
--- a/code/validate.js
+++ b/code/validate.js
@@ -7,7 +7,8 @@ export function validateRequest(raw, catalog) {
   const name = String(raw?.name ?? '').trim();
   const typed = String(raw?.event ?? '').trim().toUpperCase();
   const event = Object.hasOwn(catalog, typed) ? typed : undefined; // known events keep their seats_left on every error
-  if (name.length < 1 || name.length > NAME_MAX) return { ok: false, code: 'invalid_name', event };
+  const nameLength = [...name].length; // count characters (code points), not UTF-16 units
+  if (nameLength < 1 || nameLength > NAME_MAX) return { ok: false, code: 'invalid_name', event };
   if (!event) return { ok: false, code: 'unknown_event' };
 
   const text = String(raw?.seats ?? '').trim();
```

The re-test (the real output, or the T-cases run again and their results):

```text
16 emoji name: confirmed
31 emoji name: invalid_name

PASS T11: CONFIRMED | confirmed | Reserved 1 seat(s). 3 left. | left 3
PASS T12: REJECTED | invalid_seats | Choose 1 to 4 seats. | left 3
12/12 passed
ok 1 - T1-T12 in order on a fresh desk
ok 2 - a rejected request never changes the reservation list
ok 3 - name and event are trimmed, event is case-insensitive, duplicate ignores case
ok 4 - name length: 30 is accepted, 31 is not
ok 5 - seats that are not whole numbers are invalid
ok 6 - hostile text is returned as data, never interpreted
ok 7 - finding 1: name length counts characters, not UTF-16 units
# tests 7
# pass 7
# fail 0
```

### 6.4 The second fix

**Finding:** #4

**What I changed, and why:** In code/logic.js CATALOG and each event in it are now frozen, and createDesk() keeps its own copy with structuredClone, so changing one desk never changes CATALOG or another desk. The page still reads CATALOG for the event list, which is unchanged. I added a regression test. Committed as "sis-06: fix finding 4".

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/code/logic.js b/code/logic.js
index 6895bd1..0c33a9e 100644
--- a/code/logic.js
+++ b/code/logic.js
@@ -1,14 +1,14 @@
 // Core logic: decides one request against the catalog and the reservation list. No text, no DOM.
 import { validateRequest } from './validate.js';
 
-export const CATALOG = {
-  E1: { title: 'Hack Night', capacity: 10, open: true },
-  E2: { title: 'Chess Club', capacity: 4, open: true },
-  E3: { title: 'Alumni Talk', capacity: 20, open: false },
-};
+export const CATALOG = Object.freeze({
+  E1: Object.freeze({ title: 'Hack Night', capacity: 10, open: true }),
+  E2: Object.freeze({ title: 'Chess Club', capacity: 4, open: true }),
+  E3: Object.freeze({ title: 'Alumni Talk', capacity: 20, open: false }),
+});
 
 export function createDesk(catalog = CATALOG) {
-  return { catalog, reservations: [] };
+  return { catalog: structuredClone(catalog), reservations: [] }; // own copy: changing one desk never leaks into CATALOG or another desk
 }
 
 export function seatsLeft(desk, event) {
diff --git a/code/test/cases.test.js b/code/test/cases.test.js
index 3f15dbb..0b10b3c 100644
--- a/code/test/cases.test.js
+++ b/code/test/cases.test.js
@@ -60,3 +60,11 @@ test('finding 1: name length counts characters, not UTF-16 units', () => {
   assert.equal(decide(desk, { name: '😀'.repeat(16), event: 'E1', seats: '1' }).status, 'CONFIRMED');
   assert.equal(decide(desk, { name: '😀'.repeat(31), event: 'E1', seats: '1' }).code, 'invalid_name');
 });
+
+test('finding 4: a desk has its own catalog copy; CATALOG is frozen', () => {
+  const a = createDesk();
+  a.catalog.E1.open = false;
+  assert.equal(CATALOG.E1.open, true);
+  assert.equal(createDesk().catalog.E1.open, true);
+  assert.equal(Object.isFrozen(CATALOG) && Object.isFrozen(CATALOG.E1), true);
+});
```

The re-test (the real output, or the T-cases run again and their results):

```text
CATALOG.E1.open after editing a desk copy: true | frozen: true

PASS T11: CONFIRMED | confirmed | Reserved 1 seat(s). 3 left. | left 3
PASS T12: REJECTED | invalid_seats | Choose 1 to 4 seats. | left 3
12/12 passed
ok 1 - T1-T12 in order on a fresh desk
ok 2 - a rejected request never changes the reservation list
ok 3 - name and event are trimmed, event is case-insensitive, duplicate ignores case
ok 4 - name length: 30 is accepted, 31 is not
ok 5 - seats that are not whole numbers are invalid
ok 6 - hostile text is returned as data, never interpreted
ok 7 - finding 1: name length counts characters, not UTF-16 units
ok 8 - finding 4: a desk has its own catalog copy; CATALOG is frozen
# tests 8
# pass 8
# fail 0
```

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | The reservation list (names and seats), the seats left per event, and the correctness of the accept or reject decision. All data is fictional. |
| Trust boundaries | Between the person typing into the form (or the sheet row) and the validation code; between the page and the browser that shows the text; between the sheet owner and anyone the sheet could be shared with. |
| Attack surfaces | The three text fields (name, event, seats) in the page, the cells A to D of the Requests tab in the sheet, and the sharing setting of the sheet. |
| Likely misuse | Hostile text as a name (script or image tags, a formula starting with `=`), a very long name, odd seat values (2.5, 1e3, -1, text), a duplicate booking under another spelling, and filling an event with many small requests. |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | validate.js whitelist checks on name, event and seats; run hostile values in the page and in the sheet: a 31-character name, seats 2.5, 1e3, -1, abc | ok | Page: code/test/cases.test.js and the Playwright run (very long name, negative seats and 1e3 all REJECTED). Sheet: lowcode/hostile-input-check.txt rows S1 and S4. |
| Injection or XSS | Searched code/ for innerHTML, eval and document.write; typed an img tag with onerror and a script tag as names in the page; typed `=1+1` as a name in the sheet | issue | Page: no dialog fired and no element was injected (evidence/code-hostile-input.png). Sheet: `=1+1` was evaluated and the stored name became 2 (lowcode/hostile-input-check.txt S5, evidence/lowcode-hostile-input.jpg). |
| Permissions | Looked for logins, roles and any write path other than the form; checked who can edit the sheet | ok | No login or roles are in scope. The page has no server and keeps data in memory. The sheet has only its owner as editor. |
| Public sharing | Checked the sharing setting of the sheet and whether the page is hosted anywhere | ok | The sheet's general access is restricted (private to the owner). The page runs from a local folder only and was never published. |
| Secrets | Searched code/, lowcode/ and tests/ for keys, tokens and passwords; read the checker's secret scan | ok | The search for api key, secret, password, token, sk- and AIza patterns found nothing in code/ and lowcode/; there is no .env file and no config. |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Static analysis: reading or scanning the source without running it, to find risky code patterns | A search of code/ for dangerous sinks (innerHTML, outerHTML, insertAdjacentHTML, eval, new Function, document.write) and the manual code review in section 6 | The only match was a comment in code/app.js saying it never uses innerHTML. No dangerous sink in the code. The review found no security finding in the page code. |
| DAST | Dynamic analysis: attacking the running application from outside with hostile input and watching what it does | Playwright drove the real page in a browser with an img onerror text, a script tag, a 31-character name, seats -1 and 1e3, and I typed hostile rows into the sheet | Page: no dialog opened, 0 injected elements, bad seats rejected. One console error, a 404 for the missing favicon. Sheet: formula injection (`=1+1`), see 7.2. |
| SCA | Software composition analysis: checking third-party libraries for known vulnerable versions | Looked for a package.json, a lock file and imports of third-party code in code/ | n/a: there are no dependencies (Node built-ins and plain browser code only), so there is nothing to scan. |

### 7.4 Agent tool permissions and prompt-injection exposure

The coding assistant (Claude, in a desktop agent session) could read and write files in the working folder, run shell commands and a browser, and use my signed-in Chrome and GitHub page; it did the whole task. Its permissions were broader than the review needed, so the review prompt forbade changes and I compared file hashes before and after it. The application sends no text to any model, so what a user types never reaches a model as instructions. The only prompt-injection path was untrusted text read while working, for example the hostile test names, which were treated as data. A request to read my Downloads folder was denied and I did not retry it.

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 4 | 1 |
| Implementation | 3 | 2 |
| Debugging | 1 | 1 |
| Testing | 4 | 1 |

These are session clock times in minutes, rounded: the code-based work ran from 16:17 to 16:29 (about 12 minutes including the shared setup and the tests written first) and the low-code work from 16:23 to 16:28 (about 5 minutes). The split inside each total is my estimate from those stamps; the two builds partly overlapped.

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 12/12 (11/12 on the first run, then T4 fixed) | 12/12 | Section 5; `node run_cases.js` and lowcode/requests.csv |
| Customization | Any rule or message can change in a few lines; 4 files, one function per rule | Limited to what formulas can express; rules live in 8 helper columns and one long nested IF | code/validate.js and code/logic.js against lowcode/formulas.txt |
| Maintainability | Unit tests (8) and a diff-able history; findings 1 and 4 fixed with regression tests | No tests beyond the rows; changing a rule means editing a long formula in every row | code/test/cases.test.js; 6.3 and 6.4; lowcode/formulas.txt |
| Security controls | Whitelist validation and textContent, so hostile text stayed text | Typed `=1+1` was evaluated as a formula (issue); access is controlled by the sheet's sharing setting | 7.2; lowcode/hostile-input-check.txt S5; evidence/code-hostile-input.png |
| Portability / versioning | Plain files in git, runs anywhere with Node or a browser | Lives in a Google account; the CSV export has data but not formulas, formulas are kept in formulas.txt | `git log` of the branch; lowcode/README.md |
| Cost | Free; no dependencies | Free Google account; no paid features used | Section 4.1 and 7.3 (SCA n/a) |

### 8.3 My selection

**Selected:** code-based

The low-code sheet passed the same 12 cases in about 5 minutes against about 12, so it is the faster way to a first working version. For this feature I still select code-based. It has unit tests and regression tests that caught and then locked two defects (findings 1 and 4), its input handling kept hostile text as plain text, and the sheet evaluated `=1+1` as a formula, which no formula in the sheet could stop. A rule change is also a small diff in code, not a formula edited in every row.

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Findings 1 (name length counted in UTF-16 units, T-cases did not cover it), 4 (shared mutable CATALOG) and 5 (seatsLeft throws on an unknown event, latent); in the first run T4 also failed once (seats left "-"). The sheet evaluates a typed formula as a formula (7.2). |
| Fixes | Finding 1 fixed in code/validate.js and finding 4 fixed in code/logic.js, each with a regression test (6.3, 6.4); T4 fixed before the review. 8 unit tests and 12/12 cases pass. |
| Remaining limitations | Finding 5 left as is (not reachable from decide); findings 2 and 3 (invisible and canonically equal names) are not handled; render.js and app.js have no direct tests; data lives only in memory and nothing is saved; no cancel or edit. |
| Residual security risks | Formula injection in the low-code sheet if anyone types text starting with `=`; no limit on how many requests one person can send; the review was a self-review by the same model that wrote the code. |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

The code-based version passes T1 to T12 and its 8 unit tests, and the two confirmed defects that matter (findings 1 and 4) are fixed with regression tests. It is ready only as a small fictional club tool: the sheet must stay private and not be used with typed text that starts with `=` until that issue is handled, and the unfixed finding 5 and plausible findings 2 and 3 should be decided before any real use.

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

Claude (claude-sonnet-5-5) did most of the work here: the 12 cases, both versions, the review and the fixes. It was fastest on the routine parts. The whole sheet took about 5 minutes, the code about 12. But it was wrong in a few places, and I only know that because something was run. Its code failed T4 on the first run: an empty name gave seats left "-" instead of 4, because the event was looked up after the name check. In the sheet, a name typed as =1+1 became a formula and was stored as 2. T1 to T12 never touch this, only the hostile rows did. In its own review Claude called seats "01" a defect, but the contract allows digit-only text, so finding 7 is unsupported. I trust findings 1 and 4 because a script reproduced them before the fix, and each fix has a regression test. I did not write the code line by line. The review came from the same model that wrote the code, so it is not independent. Both versions pass 12 of 12, and those cases would not have found the formula problem.

**Next improvement:** Ask a different model or a person to review the code, and add a case to the sheet for names that start with =.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude (agent session in the Claude desktop app), 2026-12-06 |
| Exact model | Claude Sonnet 5.5 (claude-sonnet-5-5) |
| Prompt (summary) | The task files and one instruction: do the whole assignment on my computer and GitHub. Claude then wrote the contract, the test cases T1-T12 first, and the code in validate.js, logic.js, render.js, app.js and index.html. |
| Output I used | The three code parts, the page, run_cases.js and the 6 first unit tests, kept as written after the T4 fix. |
| Problems I found in it | T4 failed on the first run (11/12): an empty name with a known event returned seats left "-" instead of 4. The unit-test command `node --test code/test/` failed on Node 22 and the working form is `cd code && node --test`. |
| Changes I made | validate.js now finds the event before the name check; README commands use `cd code && node --test`. |
| Verification sources | `node run_cases.js` (12/12 after the fix), `node --test` (6 pass), a Playwright run on the real page with hostile names, and tests/test_cases.md written before the build (commits in `git log`). |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Claude (same agent session), 2026-12-06 |
| Exact model | Claude Sonnet 5.5 (claude-sonnet-5-5) |
| Prompt (summary) | The read-only review prompt in 6.1: five areas, no file changes, at most eight findings. Probes ran from /tmp. |
| Output I used | Findings 1 and 4 (fixed, with diffs in 6.3 and 6.4) and finding 5, 6 as recorded limitations. |
| Problems I found in it | Finding 7 (seats "01") was not a defect because the contract allows digit-only text. Findings 2 and 3 are real behaviour, but the contract does not forbid it, so only plausible. The review was done by the model that wrote the code. |
| Changes I made | Labelled each finding after running the probe, fixed two confirmed findings in a scratch git copy, added regression tests, and copied the files back. |
| Verification sources | Probes P1-P8, SHA-256 hashes of code/ before and after the review (all matched), `git diff` in a scratch repository, and `node run_cases.js` plus `node --test` after each fix. |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | The last run of `python tests/check_sis.py` gave 22 PASS, 0 FAIL and 0 ERROR. |
