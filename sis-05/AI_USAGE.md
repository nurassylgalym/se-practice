# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (Claude desktop app, claude.ai) | Claude Sonnet 5.5 (claude-sonnet-5-5) | read-only risk review (Task 4) | none — "do not modify files" |
| Claude Code (Claude desktop app, claude.ai) | Claude Sonnet 5.5 (claude-sonnet-5-5) | the whole assignment, working for me in one session on 6 December 2026: reading the handout and the zip, copying the Week 11 app into `project/`, running every command, writing `project/README.md` and `project/AGENTS.md`, the pattern refactoring, the tests and fixes for R1 and R2, drafting every section of `report.md`, `AI_USAGE.md` and `submission.yml`, and making the git commits | everything under `sis-05/` except `README.md` and `tests/check_sis.py`, `tests/validate_submission.py` (provided, not edited) |
| GitHub connector (used by Claude Code) | not a model | reading my repository and pull requests, and opening the pull request | no project file |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes. The review list (report §5.1) was written with file reads only, and `git status --short` printed nothing before and after the checks of §5.2. Limit: it was the same Claude session that had already read the code and run `npm audit`, so it was not an independent reviewer, and the prompt was written by Claude, not typed by me.

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** no. Claude ran every command and labelled every finding; its real output is pasted in the report. I have not repeated them yet. I will re-run at least the commands of findings 1, 2, 3 and 5 before I submit.

**Every change to `project/` was reviewed by me as a diff before I accepted it:** no, not yet. Every change was made by Claude and committed. I will read the five commits (`git log -p`) in the pull request before I submit. Nothing was rejected by me yet; the rejected options in §8.1 and §8.2 are Claude's own.

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
The assistant did not load it by itself (it sits in the sub-folder `sis-05/project/`) and I pasted nothing: Claude opened the file with its file-read tool before editing it and before the review.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** no. The weaknesses, labels, scores, the pattern decision and the release decision are Claude's draft, and I have to read them and change what I disagree with. The reflection (§10) is not written: it is left empty for me to write myself, and the report says so (§11.4, check L14).

**Every output in report.md was pasted from a real run, unedited:** yes. Each block was copied by a script from the file a real command wrote. The only changes: terminal colour codes and trailing spaces were removed, blank lines were removed from the Vitest runs of R1 and R2, the Browserslist warning lines were removed from the build output in §4.4 and §8.3, and in the R1 and R2 diffs the paths were shortened from `sis-05/project/.gitignore` to `.gitignore`.

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes. The data is the fictional sample data of the project; my name, group and student number are only in `report.md` and `submission.yml`.

**Anything I accepted from the AI without fully understanding it:**
Not yet filled in by me. Claude's list for me to check: the `INVITES_BOOKING` regular expression in `project/src/explain.ts` and the small `.gitignore` matcher in `project/src/repo.test.ts`.

Signed: not signed yet — Galym Nurassyl signs after reviewing the diffs and the report
Date:
