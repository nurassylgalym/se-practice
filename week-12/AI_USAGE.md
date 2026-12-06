# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai app, agent session with access to my computer and browser) | Claude Sonnet 5.5 (`claude-sonnet-5-5`); my plan is not displayed to me in the session | the code-based build, with the deck's implementation prompt (Task 3) | `app/src/check/*` (new), `app/src/App.tsx`, `app/src/check/check.test.ts`, `evidence/code-*`, `evidence/ui_cases.py` |
| Claude (the same session). The builder's own AI (Gemini in Google Sheets) was **not** used | Claude Sonnet 5.5; no builder AI, no plan | the low-code build: Claude typed the formulas and ran T1–T8 in my Google Sheet through my browser (Task 4) | `lowcode/*`, `evidence/lowcode-*` |
| Claude (the same session) | Claude Sonnet 5.5 | the comparison, with the deck's comparison prompt (Part 8) | none — a chat; the answer is pasted in `lab-report.md` §9.2 |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** yes
<!-- Name anything you accepted without reading. -->
I asked Claude to do the whole lab ("делай работу") and the file-by-file decisions in §4.4 were made by Claude, not by me. Everything it changed in `app/` was accepted without me reading it first.

**The contract and T1–T8's expected results were committed before either build:** yes
(commit `22fae52`, "contract and test inputs before implementation", before the code build in `9804b90`.)

**No booking rule was changed to make one build pass:** yes
(`availabilityReason` in `app/src/booking.ts` is the Week 11 file, unchanged. One new test of Claude's own was wrong and was corrected instead.)

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes
(The sheet's inputs were typed into the sheet, as the test requires, and its outputs were read from the screen. Nothing was mocked.)

**I tested only my own builds and my own account in §8:** yes

**I labelled every claim in §9.3 after checking it myself:** yes
Claude checked the claims, against the files and screenshots in `evidence/`. I did not check them myself.

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->
No other assistant. But the same Claude session drafted the text of `lab-report.md`, including the reflection in §10, which is a draft from Claude and not my own words.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
Everything in this lab was produced by Claude and I had not read it when this file was written. In particular: `app/src/check/rules.ts` and `validation.ts` (the rules and the parsing), the long `B10` message formula and the `B16` overlap formula in the Google Sheet (`lowcode/formulas.txt`), the Playwright script `evidence/ui_cases.py`, and the minutes in §7.1, which are Claude's session clock and not my hours.

Signed: Nurassyl Galym
Date: 2026-12-06
