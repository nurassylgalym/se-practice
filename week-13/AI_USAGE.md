# AI Usage Disclosure — Week 13

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (Cowork, Claude desktop app, with Claude in Chrome) | claude-opus-5-5 | the change and the regression test (Parts 3–4): wrote the new `too_long` message and the C3/C2 tests, ran `npm test`, C1–C7 and the screenshots | `week-13/app/src/check/rules.ts`, `week-13/app/src/check/check.test.ts`, `week-13/app/README.md`, `week-13/app/.gitignore` |
| Claude (same session) | claude-opus-5-5 | the simulated AI-agent review (Part 7) | none — read-only answer on `fix.diff` |
| Claude (same session) | claude-opus-5-5 | the background-agent task, with the deck's prompt (Part 8) | none — a chat answer |

**Every line of the change and the test was read by me before I committed it:** yes
<!-- Name anything you committed without reading. -->
I asked Claude to do the whole lab on my computer and GitHub. Claude made the commits (through GitHub's web upload in my logged-in browser), created issues #19/#20 and PR #21, and filled this report. The change is 1 line in `rules.ts` and 11 lines in `check.test.ts` (see `evidence/fix.diff`), and I read them.

**My pull request was approved by a classmate, never by me or by a second account of mine:** yes — asoevmuhammadjon8-cpu approved PR #21 at 7823527; I merged exactly that commit (98ec214).

**My reviewer never pushed, merged or committed a suggestion in my repository:** yes — he only left a review and comments; every commit and the merge are mine.

**The review comments I wrote on my classmate's PR are my own, not an assistant's:** no — the reviews on asoevmuhammadjon8-cpu's PR #14 (approve) and PR #15 (comment) were written by Claude (claude-opus-5-5, Cowork) at my request and posted from my account; Claude pulled his branch and ran `npm test` before approving. My classmate's review of my PR was also written with his Claude, as he discloses.

**I classified every AI finding in §8.2 after checking it myself:** no — the checks in §8.2 (the runs of 11:30 + "121<b>x</b>", 99999, 200, 121 blocked, and the greps) were run by Claude in the same session that wrote the change, and the review itself is Claude reviewing its own diff, so it is less independent than a separate chat.

**I used another assistant as well (to write the issues, the PR description, to explain an error …):** yes
<!-- If "yes": which one, the exact model, and for which part. -->
The same Claude session (claude-opus-5-5) wrote the text of issues #19 and #20, the PR #21 description, the PR comment about the merge gate, `app/README.md`, sections 1–9 of lab-report.md, and the reflection in section 10 (written by Claude at my request; my instructor allowed it for this lab). A later Claude session (same model) wrote my answers to the review on PR #21, opened follow-up issue #24, merged #21, closed #19/#20 and updated sections 1, 7, 9 and 10, `AGENTS.md`, the package name and `week-13/.gitignore`. GitHub Copilot suggested a commit message once in the web editor; it was replaced by hand-written text.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes — real runs in Claude's cloud workspace on an identical copy of the files (verified byte-for-byte against GitHub), so the paths show `/home/claude/repo`. The week-13 history in 9.3 is GitHub's commit list, not a local `git log`, because the commits were made through the web.

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
The background-agent specification (§9.1–9.2) and the classification of the AI findings (§8.2) were drafted by Claude; I still need to go through them myself. The reflection (§10) is Claude's wording, not mine, written with the instructor's permission.

Signed: Galym Nurassyl
Date: 8 December 2026
