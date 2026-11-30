# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (Claude desktop app, cloud workspace) | Claude Sonnet 5.5 (claude-sonnet-5-5) | the feature: availabilityReason, mock adapter, explain.ts, the button, tests E1–E9 (Task 3, 5) | app/src/booking.ts, explain.ts, explain.test.ts, App.tsx |
| Claude subagents (fresh context, no tools) | same model as the builder | the three prompts compared (Task 4): each prompt answered once for the three inputs | none — a fresh context per prompt |
| Claude read-only subagent (Explore type, no Edit/Write) | Claude Opus 5.5 (model override `opus`) | read-only agentic review (Task 6) | none — "Do not edit files" |
| Claude Code (same as the builder) | Claude Sonnet 5.5 | the two fixes V1 and V5, the CRLF restore V4 (Task 7) | app/src/availability.ts, explain.ts, App.tsx, booking.ts, explain.test.ts |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** no
Claude decided each file in §4.2 while building. I have not yet read the code myself line by line. I will review it before I submit.

**No API key, token or provider call is anywhere in `app/src/`:** yes

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** yes
The Explore agent type has no Edit/Write tools. It could in principle run shell commands; I told it not to, and `git status` afterwards showed only my own untracked files.

**I labelled every finding in §7.3 after verifying it myself:** no
Claude ran the verification (scratch tests, file/diff checks) and set the labels, not me. I will repeat the checks myself before submitting.

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
The same Claude Sonnet 5.5 drafted all sections of lab-report.md, submission.yml and this file, including a draft of the §10 reflection, which I must rewrite in my own words.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes
Colour codes were stripped and the paths in §6.2 were shortened; the reviewer's answer in §7.2 is indented by two spaces so its headings do not split the report.

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** no
Not yet. I have to read explain.ts first.

**Anything I accepted from the AI without fully understanding it:**
Everything in explain.ts and App.tsx until I have read it; in particular the regular expressions in validateOutput (NEGATIVE, POSITIVE, OTHER_TIME_FORMS) and the stale-result guard in onExplain.

Signed: Nurassyl Galym
Date: 30 November 2026
