# Week 13 — Lab report

**Name:** Galym Nurassyl
**Group:** CSCI2208
**Date:** 8 December 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | 50a30b7 |
| Stack (language, framework, test runner) | TypeScript, React 18 + Vite 5, Vitest 3.2.4 |
| Test command | `npm test` (runs `vitest run`) in `week-13/app` |
| My GitHub username | nurassylgalym |
| My reviewer's GitHub username (reviews my PR) | asoevmuhammadjon8-cpu |
| The classmate whose PR I review (GitHub username) | asoevmuhammadjon8-cpu |
| AI chat for Parts 7–8 (tool) | Claude (Cowork, Claude desktop app) |
| Its exact model (with its version, or `not displayed`) | claude-opus-5-5 |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | `cd week-13/app && npm install` |
| Test command in `app/README.md` | `npm test` |
| What `app/.gitignore` excludes | `.env`, `.env.*`, `*.pem`, `*.key` (secrets); `node_modules/`, `dist/`, `coverage/`, `.vite/`, `*.log`, `.DS_Store` (generated) |

The output of `git check-ignore -v week-13/app/.env week-13/app/<your generated folder>`, from the
repository root:

```text
week-13/app/.gitignore:2:.env	week-13/app/.env
week-13/app/.gitignore:8:node_modules/	week-13/app/node_modules
```

(Run in a clone of the same files with the same `.gitignore`, from the repository root, with an empty `week-13/app/.env` created for the check and deleted afterwards.)

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
$ cd week-13/app && npm test
> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v3.2.4 /home/claude/repo/week-13/app

 ✓ src/explain.test.ts (32 tests) 114ms
 ✓ src/check/check.test.ts (27 tests) 6ms
 ✓ src/booking.test.ts (27 tests) 5ms

 Test Files  3 passed (3)
      Tests  86 passed (86)
   Start at  18:17:21
   Duration  740ms (transform 100ms, setup 0ms, collect 136ms, tests 125ms, environment 0ms, prepare 141ms)
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #19 | #20 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | 11:30, 121 min gives `too_long` with "A booking can last at most 120 minutes." - the limit only, not what was entered or what to do | no test pins the 121-minute message; T5 checks only the code and that the message is longer than 10 characters |
| Expected behaviour | `too_long` stays; the message names 121, the 120-minute limit and the next step (choose 120 or less, or split the booking) | a test that fails if C3's code stops being `too_long` or its message stops naming 120 and 121 |
| Acceptance criteria | AC2 duration is > 0 and <= 120 minutes (121 still `too_long`, 120 still `available`); AC6 invalid inputs show understandable feedback; AC5 bookings remain unchanged; C1-C7 codes identical | C3 checked: `too_long`, message contains 120 and 121; C2 still `available`; AC2 and AC6 quoted; `npm test` passes |
| Owner (assignee) | nurassylgalym | nurassylgalym |
| Labels | enhancement | test |
| Status (board column or open / closed) | open (in the issue list) | open (in the issue list) |
| Linked to | #20, PR #21 | Related to #19, PR #21 |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->
The GitHub issue list of nurassylgalym/se-practice (`is:issue`, 2 results): #20 "Add a regression test for 121 minutes" with the label `test` and #19 "Improve feedback for invalid duration > 120" with the label `enhancement`, both open, both assigned to nurassylgalym (avatar on the right). No Projects board was used; the list with labels shows the status.

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | fix/duration-feedback |
| Created from | week-13 at 50a30b7 (the baseline) |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| 32942b4 | Explain the 120-minute limit for long requests (#19) | #19 |
| 7823527 | Add C3 regression test for the 121-minute message (#20) | #20 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| app/src/check/rules.ts | line 20: the `too_long` message only, now built from the entered duration | #19 |
| app/src/check/check.test.ts | new describe block: C3 (code + exact message, contains 120 and 121) and C2 (120 still available) | #20 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | A booking can last at most 120 minutes. |
| After (branch) | 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split it into two bookings. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | `invalid_time` | `invalid_time` · Enter a duration from 1 to 120 minutes. | `invalid_time` · Enter a duration from 1 to 120 minutes. | PASS |
| C2 | 11:30, 120 min (ends 13:30) | `available` | `available` · Room A-101 is available 11:30-13:30. | `available` · Room A-101 is available 11:30-13:30. | PASS |
| C3 | 11:30, 121 min | `too_long` + new message | `too_long` · A booking can last at most 120 minutes. | `too_long` · 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split it into two bookings. | PASS |
| C4 | 10:30, 60 min | `overlap` | `overlap` · Overlaps the booking 10:00-11:00. | `overlap` · Overlaps the booking 10:00-11:00. | PASS |
| C5 | 11:30, 60 min, blocked = yes | `room_blocked` | `room_blocked` · Room A-101 is blocked. | `room_blocked` · Room A-101 is blocked. | PASS |
| C6 | 13:00, 60 min (ends when B2 starts) | `available` | `available` · Room A-101 is available 13:00-14:00. | `available` · Room A-101 is available 13:00-14:00. | PASS |
| C7 | run C1-C6, then look at the bookings | `unchanged` | `unchanged` · still exactly B1 10:00-11:00 and B2 14:00-15:00 | `unchanged` · still exactly B1 10:00-11:00 and B2 14:00-15:00 | PASS |

C1-C6 were run through `checkRoom` (the function the page calls) with now = 09:00, once on 50a30b7 and once on 7823527; C7 compares `JSON.stringify(BOOKINGS)` before and after C1-C6. C3 was also entered on the page (5.3).

### 5.2 The suite on the branch

The regression test (file and test name):

<!-- e.g. src/request.test.ts, "C3: 121 minutes is too_long and says the limit". Write below this line -->
`week-13/app/src/check/check.test.ts`, describe "Week 13 regression: the 121-minute message (#20)", test "C3: 121 minutes is too_long and says the limit" (plus "C2: 120 minutes, the limit, is still available").

The test command and its **real** output on the branch:

```text
$ cd week-13/app && npm test
> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v3.2.4 /home/claude/repo/week-13/app

 ✓ src/explain.test.ts (32 tests) 107ms
 ✓ src/check/check.test.ts (29 tests) 7ms
 ✓ src/booking.test.ts (27 tests) 6ms

 Test Files  3 passed (3)
      Tests  88 passed (88)
   Start at  18:17:20
   Duration  786ms (transform 95ms, setup 0ms, collect 153ms, tests 120ms, environment 0ms, prepare 158ms)
```

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->
Both are the page (`npm run dev`) with Start 11:30, Duration 121, Room blocked no, Current time 09:00, after "Check availability". before.png (baseline 50a30b7): Unavailable, reasonCode `too_long`, "A booking can last at most 120 minutes." after.png (fix/duration-feedback): Unavailable, reasonCode `too_long`, "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split it into two bookings." The bookings panel shows B1 10:00-11:00 and B2 14:00-15:00 in both.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/nurassylgalym/se-practice/pull/21 |
| Base ← compare | week-13 ← fix/duration-feedback |
| Title | Explain the 120-minute limit for 121-minute requests (#19, #20) |
| Issues linked | #19, #20 |

The description as it stands on GitHub, pasted:

```text
## Problem
Fixes #19 and #20 (closed by hand after a merge into `week-13`; GitHub auto-closes only on `main`).

- #19: for 11:30, 121 min the page says only "A booking can last at most 120 minutes." It gives the limit, not what was entered and not what to do.
- #20: no test pins that message, so its wording could regress silently.

The reason code stays `too_long`; no booking decision changes.

## Changed files
| File | Change | Issue |
| --- | --- | --- |
| `week-13/app/src/check/rules.ts` | the `too_long` message only: now "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split it into two bookings." (the number is the entered duration) | #19 |
| `week-13/app/src/check/check.test.ts` | new `describe` with `C3: 121 minutes is too_long and says the limit` and `C2: 120 minutes, the limit, is still available` | #20 |

2 files, +12 / -1. Nothing outside `week-13/app/src/check/`.

## Test evidence
`npm test` on this branch: 3 files, **88 passed** (baseline 50a30b7: 86 passed; +2 new tests).

| Case | Input | Before (50a30b7) | After (this branch) |
| --- | --- | --- | --- |
| C1 | 11:30, 0 | invalid_time | invalid_time |
| C2 | 11:30, 120 | available | available |
| C3 | 11:30, 121 | too_long, "A booking can last at most 120 minutes." | too_long, "121 minutes is too long: ... Choose 120 minutes or less, or split it into two bookings." |
| C4 | 10:30, 60 | overlap | overlap |
| C5 | 11:30, 60, blocked | room_blocked | room_blocked |
| C6 | 13:00, 60 | available | available |
| C7 | after C1-C6 | B1, B2 unchanged | B1, B2 unchanged |

Screenshots: `week-13/evidence/before.png` and `week-13/evidence/after.png` on `week-13`.

## Risks
- Low. Only the text of one message changes; `availabilityReason` and the rule order are untouched (C1-C7 codes identical).
- The number in the message comes from the parsed duration (`req.end - req.start`), which `parseInput` already limits to a whole number > 0, so no raw input is echoed.
- The regression test asserts the exact sentence: rewording the message later means updating the test on purpose.
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | asoevmuhammadjon8-cpu |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | (check.test.ts lines 73-74) These two `toContain` lines add nothing after the exact `toBe` on line 72, which already pins both numbers. On their own they would also be weak: `toContain('120')` passes for "1200" or "11:20", and `toContain('121')` passes for "1210". Either drop them, or make them word-bounded [...] e.g. `toMatch(/\b120 minutes\b/)` (the limit) and `toMatch(/^121 minutes\b/)` (what was typed). Not blocking. | Fair point, the exact `toBe` already pins both numbers. I kept them out of this PR so the merged commit stays the one you approved (7823527), and put the word-bounded version into the follow-up #24. | no - the merge is exactly the approved 7823527; moved to #24 |
| 2 | (check.test.ts lines 76-77) C2 is the boundary, and the part that matters is that 120 minutes still ends at 13:30. Here only the reason code, `isAvailable` and "message longer than 10 characters" are checked. [...] nothing in this test would catch an off-by-one in `end`. Could you pin the exact message here too, like the C3 test does? | Agreed, C2 only checks the code right now. It gives `Room A-101 is available 11:30-13:30.` on both branches, but nothing would catch an off-by-one in `end`. Not changing it here so the approved commit doesn't move; pinning the exact C2 message is the first item in #24. | no - tracked in #24 |
| 3 | (rules.ts line 20) [...] the limit is now written as `120` twice in this message, while the rule itself uses its own literal in `booking.ts` line 21 (`end - start > 120`). [...] if the limit ever changes in `availabilityReason`, the rule and the message would disagree and no test would notice. A shared `MAX_DURATION` constant used both here and in `booking.ts` would prevent that. Not blocking for #19, since it would touch the rule file. | Good catch, I didn't notice `booking.ts` has its own `120`. One `MAX_DURATION` for both is right, but it touches `availabilityReason`, which #19 deliberately didn't, so it is in #24 as its own change. | no - out of #19's scope, tracked in #24 |
| 4 | (summary) `'+121'` is `invalid_time` because `validation.ts` uses `/^-?\d+$/`, so a student who types `+121` is told "1 to 120" rather than getting the new message. That's the same as before the PR [...] Is it intended? If not, it's worth a separate issue. | Intended for this week: rule 1 says a whole number, and `+121` was `invalid_time` before the PR too. Changing it would change more than C3's message. Whether to accept a leading `+` is the last item in #24. | no - same code as the baseline; question kept open in #24 |

**Decision:** approve

<!-- The reviewer's justification, as written on PR #21. Write below this line -->
"**Decision: APPROVE.** All 88 tests pass, every C1–C7 reason code is identical before and after, and the diff is two focused files inside `week-13/app/src/check/` that change only the C3 message and add its regression test." (asoevmuhammadjon8-cpu, review on PR #21 at 7823527, 8 Dec 2026: https://github.com/nurassylgalym/se-practice/pull/21#pullrequestreview-6246896352)

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | https://github.com/asoevmuhammadjon8-cpu/se-practice/pull/14 |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | In `duration-feedback.test.js`, the two `assert.match` lines after the exact `assert.equal` on the message don't add anything — the equal already pins both numbers. Could drop them or keep them as documentation, either way. | Kept on purpose: they document which part is the limit (`120 minutes`) and which is what was typed (`^121 minutes`), and still guard #12 if the exact `equal` is loosened later; a new commit would also land after my approval at 031a1fa. | no |
| 2 | The base is `week-13`, so #12 and #13 won't auto-close — don't forget to close them by hand after the merge, like you wrote. | Agreed; both issues closed by hand with "Fixed by #14" right after the merge. | no code change; #12 and #13 closed after the merge |
| 3 | (my COMMENT review on his PR #15, week-13 -> main) `week-13/tests/__pycache__/check_workflow.cpython-313.pyc` is committed; `.gitignore` only lives in `week-13/app/`, so `week-13/tests/` isn't covered. `git rm --cached` it and add `__pycache__/` one level up. | Removed with `git rm --cached` and added `__pycache__/` to `week-13/.gitignore`; also renamed the package to `smart-campus-week-13` from my point 2 there. | yes (his commit ac086fc) |

**Decision:** approve

<!-- My justification, as I wrote it on the PR. Write below this line -->
"Pulled `fix/duration-feedback` and ran `npm test` in `week-13/app` on Node 22: 21 tests, 21 pass, 0 fail. [...] C2: 11:30 + 120 is still `available` 11:30–13:30, so the boundary didn't move. Rule order is untouched [...] Diff is small, focused, nothing outside `week-13/app/`. Approving." (review on PR #14 at 031a1fa: https://github.com/asoevmuhammadjon8-cpu/se-practice/pull/14#pullrequestreview-6246254731)

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.

[attached: week-13/evidence/fix.diff, pasted below]

diff --git a/week-13/app/src/check/check.test.ts b/week-13/app/src/check/check.test.ts
index cc72ca6..0f3c515 100644
--- a/week-13/app/src/check/check.test.ts
+++ b/week-13/app/src/check/check.test.ts
@@ -64,3 +64,14 @@ describe('SC6: hostile or broken input gets a sentence, never a crash', () => {
   });
   test('00:00 as now is a valid now', () => expectCode(run('00:30', '30', false, '00:00'), 'available', true));
 });
+
+describe('Week 13 regression: the 121-minute message (#20)', () => {
+  test('C3: 121 minutes is too_long and says the limit', () => {
+    const d = run('11:30', '121');
+    expectCode(d, 'too_long', false);
+    expect(d.message).toBe('121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split it into two bookings.');
+    expect(d.message).toContain('120');
+    expect(d.message).toContain('121');
+  });
+  test('C2: 120 minutes, the limit, is still available', () => expectCode(run('11:30', '120'), 'available', true));
+});
diff --git a/week-13/app/src/check/rules.ts b/week-13/app/src/check/rules.ts
index d6ee444..714a3c4 100644
--- a/week-13/app/src/check/rules.ts
+++ b/week-13/app/src/check/rules.ts
@@ -17,7 +17,7 @@ export function decide(req: ParsedRequest, bookings: readonly FixedBooking[] = B
   const messages: Record<ReasonCode, string> = {
     invalid_time: 'Enter a duration from 1 to 120 minutes.',
     past_time: 'Choose a start time later than now.',
-    too_long: 'A booking can last at most 120 minutes.',
+    too_long: `${req.end - req.start} minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split it into two bookings.`,
     room_blocked: `${ROOM_NAME} is blocked.`,
     overlap: clash ? `Overlaps the booking ${hhmm(clash.start)}-${hhmm(clash.end)}.` : 'Overlaps an existing booking.',
     available: `${ROOM_NAME} is available ${hhmm(req.start)}-${hhmm(req.end)}.`,
```

The answer, unedited:

```text
Read-only review of fix.diff (2 files: week-13/app/src/check/rules.ts, week-13/app/src/check/check.test.ts). No files modified.

SECURITY REVIEWER
S1 - low - week-13/app/src/check/rules.ts:20
The too_long message now interpolates a value derived from user input (`${req.end - req.start}`). If the duration field is not strictly validated, user-controlled text could be reflected into the page (injection / XSS risk). Evidence: the template literal on line 20 builds the message from the request.
S2 - low - week-13/app/src/check/rules.ts:20
Very large durations (e.g. 99999) would be echoed into the message, producing a long or misleading sentence. Evidence: no upper bound on the interpolated number is visible in the diff.
No secrets, keys, permissions or network calls were added. Only two files changed, both in app/src/check/.

PERFORMANCE REVIEWER
P1 - low - week-13/app/src/check/rules.ts:17-24
`decide` builds the whole `messages` record (six strings, three template literals) on every call, although only one entry is used; the diff adds one more interpolation to that eager work. Negligible at this size, but a switch or lazy lookup would avoid it.
No regression: availabilityReason and the rule order are untouched, the call count is unchanged.

TEST REVIEWER
T1 - medium - week-13/app/src/check/check.test.ts:68-77
Only 121 is tested. The message is now computed from the duration, so a second too_long value (e.g. 11:30 + 200) should be tested to prove the number is the entered duration, not a hard-coded 121.
T2 - low - week-13/app/src/check/check.test.ts:42
The existing rule-order test "121 minutes in a blocked room is too_long" (and T5 on line 26) still only assert the code and message length, not the new wording; the new message on that path is unpinned.
T3 - low - week-13/app/src/check/check.test.ts:72
`toBe` on the full sentence is brittle: any rewording fails the test. The two `toContain('120')` / `toContain('121')` assertions already capture the acceptance criteria; consider keeping only those plus a check for the next-step wording.
Positive: C2 (120 minutes still available) is pinned in the same describe block (line 76).
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | S1: interpolating the duration reflects user input (injection / XSS) | app/src/check/rules.ts:20 | low | unsupported | `validation.ts` accepts only `/^-?\d+$/` and the number is `req.end - req.start` of parsed integers; ran 11:30 + "121<b>x</b>" -> `invalid_time`, "Enter a duration from 1 to 120 minutes."; React escapes text anyway |
| security | S2: huge durations like 99999 are echoed into the message | app/src/check/rules.ts:20 | low | unsupported | ran 11:30 + 99999 -> `invalid_time`, "The booking must end by 24:00." - parseInput rejects any end after 24:00 before the too_long rule, so the number is at most 1440 minus the start |
| performance | P1: `messages` record builds all six strings on every call | app/src/check/rules.ts:17 | low | confirmed | read lines 17-24: the record is built eagerly, one more template literal than before; impact is microseconds, suite time unchanged (~7 ms for check.test.ts), not worth changing in this PR |
| tests | T1: only 121 is tested although the number is computed | app/src/check/check.test.ts:68 | medium | confirmed | grep for 200 in check.test.ts finds nothing; ran 11:30 + 200 -> `too_long`, "200 minutes is too long: ..." so the code is right but no test proves the number is not hard-coded |
| tests | T2: rule-order test with 121 in a blocked room does not assert the new wording | app/src/check/check.test.ts:42 | low | confirmed | line 42 uses `expectCode` only (code + length > 10); ran 11:30 + 121 blocked -> `too_long` with the new sentence, but no assertion on it |
| tests | T3: exact `toBe` on the sentence is brittle | app/src/check/check.test.ts:72 | low | confirmed | line 72 is `toBe(...)` on the whole sentence; intended: #20 asks for a test that fails if the message changes, so I keep it and note it under Risks in PR #21 |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Project files (week-13/app): package.json, package-lock.json, vite.config.ts, AGENTS.md, README.md, src/booking.ts, src/booking.test.ts, src/check/rules.ts, src/check/validation.ts, src/check/data.ts, src/check/check.test.ts, src/check/CheckPage.tsx, src/explain.ts, src/explain.test.ts, src/availability.ts
Test command: cd week-13/app && npm install && npm test   (vitest run)
```

The answer, unedited:

```text
Background-agent task: 121-minute regression test (Issue #20)

Goal
Add one regression test proving that 11:30 + 121 minutes returns reason code too_long with a message that names the 120-minute limit, while 120 minutes stays available. No production logic changes.

Branch and isolation
- Work on a new feature branch created from week-13, e.g. agent/test-121-minutes.
- Run in an isolated sandbox (container or cloud workspace) with a fresh clone; no access to the developer's machine.
- Use only the fictional fixed data already in src/check/data.ts (Room A-101, B1 10:00-11:00, B2 14:00-15:00, now 09:00). Do not add real names or timetables.

Allowed
- Read any file in week-13/app.
- Edit only week-13/app/src/check/check.test.ts (add a describe block; do not weaken or delete existing tests).
- Commands: git checkout -b / git add / git commit on the feature branch, npm install (from the lockfile), npm test, npm run typecheck.

Not allowed
- Editing src/check/rules.ts, src/booking.ts, data.ts or any non-test file.
- Adding dependencies, reading or writing .env files, secrets or tokens.
- Network access beyond the npm registry; any deployment (Netlify, Vercel, production).
- Pushing to week-13 or main, merging, force-pushing, or approving its own PR.

Limits
- Stop after 20 minutes of runtime or 3 failed test runs, and report what blocked it.

Deliverables
1. The feature branch with one focused commit referencing #20.
2. The diff (git diff week-13...agent/test-121-minutes).
3. Full npm test output before and after the change.
4. A pull request into week-13 with: Problem (#20), Changed files, Test evidence (C2, C3 and the suite count), Risks.

Approval and rollback
- A human reviewer must approve the PR before merge; the agent never merges.
- If anything is wrong, close the PR and delete the branch; week-13 is untouched because nothing was merged.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | #20: one regression test for 11:30 + 121 min (`too_long`, message names 120 and 121) and 11:30 + 120 min still `available`; also a 200-minute case (AI finding T1) |
| Allowed files | read: everything in `week-13/app/`; edit: only `week-13/app/src/check/check.test.ts` |
| Allowed commands | `git checkout -b agent/test-121-minutes`, `git add`, `git commit`, `git diff`, `npm ci`, `npm test`, `npm run typecheck`, `git push origin agent/test-121-minutes` |
| Runtime limit | 20 minutes wall clock, at most 3 failing `npm test` runs, then stop and report |
| Sandbox | fresh clone in an isolated container (cloud agent workspace), network only to the npm registry and GitHub for this repo, fictional data from `src/check/data.ts` only |
| Forbidden | secrets, tokens, `.env` files and keys; production access or any real data; deployment (Netlify, Vercel, any hosting); a direct push or merge into `main` or `week-13`; force-push; editing `rules.ts`, `booking.ts`, `data.ts`; new dependencies; deleting or weakening existing tests; approving its own PR |
| Must return | the branch `agent/test-121-minutes`, its diff against week-13, the full `npm test` output before and after (test logs), and a pull request into week-13 with Problem / Changed files / Test evidence / Risks |
| Human approval | a classmate reviewer approves the PR on GitHub, then I (nurassylgalym) merge; the agent never merges |
| Rollback | close the PR and delete the agent branch; nothing reached week-13, so no revert is needed; if it was merged by mistake, `git revert -m 1 <merge commit>` on week-13 |

What I changed from the AI's draft: the goal also covers a second too_long value (finding T1); `npm ci` instead of `npm install` so the lockfile is not rewritten; push allowed only to the agent's own branch; the human approver is a classmate, not just "a human"; an explicit revert command for a mistaken merge.

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | #19 and #20 have current / expected behaviour and acceptance criteria; PR #21 says "Fixes #19 and #20"; both commits reference them |
| Diff is focused; no secrets or unrelated changes | yes | `evidence/fix.diff`: 2 files in `app/src/check/`, +12 / -1, no keys, no `.env`, nothing outside app/ |
| Required tests pass and evidence is visible | yes | `npm test` 88 passed on 7823527 (5.2); C1-C7 PASS with identical codes (5.1); before.png / after.png |
| Reviewer questions are answered | yes | all three inline comments and the `+121` question on PR #21 answered on the PR (7.1); the follow-ups are issue #24 |
| Human reviewer approves before merge | yes | asoevmuhammadjon8-cpu approved PR #21 at 7823527 (review 6246896352); the merge is that exact commit, nothing pushed after the approval |

**Decision:** MERGED

| | |
| --- | --- |
| Merge commit (if merged) | 98ec214 (Merge pull request #21 from nurassylgalym/fix/duration-feedback), 8 Dec 2026 |
| Blocker and next step (if NO MERGE) | - (merged). #19 and #20 closed by hand naming #21; review follow-ups in #24 |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
*   98ec214 Merge pull request #21 from nurassylgalym/fix/duration-feedback
|\  
| * 7823527 Add C3 regression test for the 121-minute message (#20)
| * 32942b4 Explain the 120-minute limit for long requests (#19)
* | dba9eb9 week-13: AI_USAGE - restore 'read every line: yes' (0576909)
* | 0b76c9b week-13: submission.yml (checker 18/3/0 at 7de533d)
* | 7de533d week-13: reflection (section 10), AI_USAGE updated
* | 0576909 Update AI_USAGE.md
* | 62e166c week-13: submission.yml (checker 17/4/0 at bd57379)
* | bd57379 week-13: lab report sections 1-9 and AI_USAGE (NO MERGE on #21)
* | d17b4c8 week-13: evidence - issues, before/after, PR #21, fix.diff
|/  
* 50a30b7 week-13: baseline with README and .gitignore
* 5cd10ba week-13: app README with setup and test command
```

(Run on a fresh clone of `week-13` right after the merge, before the report commits.)

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #19 (message), #20 (regression test) |
| Branch | fix/duration-feedback, from week-13 at 50a30b7 |
| Commit IDs | 32942b4 (#19), 7823527 (#20), merge 98ec214 |
| Pull request | #21 https://github.com/nurassylgalym/se-practice/pull/21, fix/duration-feedback -> week-13, merged |
| Reviewer | asoevmuhammadjon8-cpu (approved at 7823527) |
| Test result | npm test 88 passed on the branch and on week-13 after the merge (86 on baseline); C1-C7 PASS, reason codes unchanged |
| Final merge status | MERGED - 98ec214 into week-13; #19 and #20 closed by hand |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | 21 PASS / 0 FAIL / 0 ERROR after the merge. Run the checker before `npm ci` (or delete `app/node_modules` first): A4 looks at the disk, not at git, so an installed `node_modules/` makes it FAIL even though it is git-ignored |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->
I thought PR #21 was done when it went from 86 to 88 tests and all seven cases passed. My reviewer, asoevmuhammadjon8-cpu, still found three things in a one-line change. The one that got me: my C2 test only checked the code, so if `end` was off by a minute, 120 minutes would still look fine and nothing would catch it. The second: `booking.ts` has its own 120, so the rule and the new message could quietly disagree one day. I didn't fix either inside #21, because that would mean pushing after his approval and merging something he never saw. They went into #24. His `+121` question showed me the parser rejects a plus sign, which nobody on our side had thought about. Reviewing his PR #14 I found a committed `.pyc` file, and my `.gitignore` had the same hole. Green tests didn't show any of it.
