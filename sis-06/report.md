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
| Environment (OS, browser, editor, runtime versions) | to be completed at the end |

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

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | | |
| Core logic | | |
| User-facing output | | |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
(paste here)
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | |
| Plan (`free` and its name) | |
| Built-in AI used? (`no` / `yes`: what it generated) | |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | |
| Rules | |
| Outputs | |
| Sample data | |
| Expressions | |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| | |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | | | | | | | |
| T2 | | | | | | | |
| T3 | | | | | | | |
| T4 | | | | | | | |
| T5 | | | | | | | |
| T6 | | | | | | | |
| T7 | | | | | | | |
| T8 | | | | | | | |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
