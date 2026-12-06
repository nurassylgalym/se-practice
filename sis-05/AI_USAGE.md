# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (Claude desktop app, claude.ai) | Claude Sonnet 5.5 (claude-sonnet-5-5) | read-only risk review (Task 4) | none — "do not modify files" |
| Claude Code (Claude desktop app, claude.ai) | Claude Sonnet 5.5 (claude-sonnet-5-5) | the whole assignment, working for me in one session on 6 December 2026: reading the handout and the zip, copying the Week 11 app into `project/`, running every command, writing `project/README.md` and `project/AGENTS.md`, the pattern refactoring, the tests and fixes for R1 and R2, drafting every section of `report.md`, `AI_USAGE.md` and `submission.yml`, and making the git commits. Later in the same chat it also wrote a first draft of the §10 reflection, because my instructor allowed an AI draft (see below). | everything under `sis-05/` except `README.md` and `tests/check_sis.py`, `tests/validate_submission.py` (provided, not edited) |
| GitHub connector (used by Claude Code) | not a model | reading my repository and pull requests. Creating the pull request through it failed (403, no permission), so I opened the pull request myself on github.com. | no project file |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes. The review list (report §5.1) was written with file reads only, and `git status --short` printed nothing before and after the checks of §5.2. Limit: it was the same Claude session that had already read the code and run `npm audit`, so it was not an independent reviewer, and the prompt was written by Claude, not typed by me.

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** no. Claude ran every command and labelled every finding; its real output is pasted in the report. FILL: either "I have not repeated them." or "I re-ran the commands of findings 1, 2, 3 and 5 on <date> and the results matched." (write only what is true)

**Every change to `project/` was reviewed by me as a diff before I accepted it:** no. Every change was made by Claude and committed in the session. FILL: either "I have not read the commits." or "I read the commits with `git log -p` on <date> before submitting." Nothing was rejected by me; the rejected options in §8.1 and §8.2 are Claude's own.

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
The assistant did not load it by itself (it sits in the sub-folder `sis-05/project/`) and I pasted nothing: Claude opened the file with its file-read tool before editing it and before the review.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** partly. The weaknesses, labels, scores, the pattern decision and the release decision were drafted by Claude. I read them and changed: FILL (what you changed, or "nothing"). The §10 reflection was first drafted by Claude on 6 December 2026, because FILL (instructor's name) allowed an AI draft, FILL (where and when: Teams message, e-mail, in class, date). I then edited it myself: FILL (what you changed, or "I only checked the facts").

**Every output in report.md was pasted from a real run, unedited:** yes. Each block was copied by a script from the file a real command wrote. The only changes: terminal colour codes and trailing spaces were removed, blank lines were removed from the Vitest runs of R1 and R2, the Browserslist warning lines were removed from the build output in §4.4 and §8.3, and in the R1 and R2 diffs the paths were shortened from `sis-05/project/.gitignore` to `.gitignore`.

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes. The data is the fictional sample data of the project; my name, group and student number are only in `report.md` and `submission.yml`.

**Anything I accepted from the AI without fully understanding it:**
FILL (be honest). Claude's list of the two places to check: the `INVITES_BOOKING` regular expression in `project/src/explain.ts` and the small `.gitignore` matcher in `project/src/repo.test.ts`.

Signed: Nurassyl Galym
Date: 12/06/2026
