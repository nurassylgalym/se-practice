# AI Usage Disclosure — TSIS #01

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced. Every claim on your website is yours.

| Tool / platform | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude desktop app, Cowork mode | claude-opus-5-5; Claude Pro/Max subscription (paid, held before this course) | first version (Task 4), then the corrections after tests and review | everything in `site/`, `design/`, drafts of report.md §1–§9 and ai-evidence.md, AI_USAGE.md, submission.yml |
| Claude Cowork review sub-agent | claude-opus-5-5 | agentic review (Task 7) | read-only; findings applied by the main agent after my decision |
| Claude Cowork (same session) | claude-opus-5-5 | translations (Task 5): kk and ru drafted from my texts | `site/lang/kk.js`, `site/lang/ru.js`, `site/lang/en.js` |
| Claude Design canvas | claude-opus-5-5 | the Berlin design concept before the TSIS (my choice of variant and texts) | not in the repository; the design is the basis of `site/assets/css/style.css` |
| Claude Cowork sub-agents | claude-opus-5-5 | testing, debugging and refactoring advice (ai-evidence Exchanges 3–5) | `site/tools/e2e-tests.js`, `site/assets/js/main.js`, `site/lang/*.js` |

**I used only free plans and free tokens; I bought no subscription, host or domain:** no — the Claude subscription is paid (I had it before the course; nothing was bought for this TSIS, no host, no domain)

**Every fact about me on the website is true, and I checked every sentence the AI wrote about me:** yes

**No student ID, home address, phone number, grades or documents are published:** yes

**I have permission for every photo or detail about another person on the site:** yes (there is none)

**I reviewed every translation myself; automated translation only assisted:** yes

**Every important finding of the agentic review was verified by me before I acted on it:** yes

**The requirements, the privacy decisions, the design decisions, the test verdicts, the review
decisions and the reflection are my own judgement, written by me:** yes, with one disclosure: their text was drafted by Claude from my decisions and facts, and I read and confirmed every section; the reflection (§10) was written with Claude at my request, which my teacher allowed

**Every prompt and response in ai-evidence.md is pasted unedited, and every test result in report.md
was observed:** yes (inner code fences written as ~~~, see the note at the top of ai-evidence.md)

**No credentials of any kind (hosting, e-mail, platform, test accounts) are anywhere in `tsis-01/`:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. You will be asked to explain your code at the defence. -->
Nothing I could not explain. The least familiar part is the Playwright test runner `site/tools/e2e-tests.js` (its small local server imitates the `.htaccess` 404 rule); I read it before the defence.

Signed: Galym Nurassyl
Date: 2026-12-08
