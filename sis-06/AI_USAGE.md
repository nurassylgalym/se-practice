# AI Usage Disclosure — SIS #06

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (agent session in the Claude desktop app, with access to my computer, my signed-in Chrome and my GitHub page) | Claude Sonnet 5.5 (claude-sonnet-5-5) | code-based implementation (Task 2): contract, test cases T1-T12, validate.js, logic.js, render.js, app.js, index.html, unit tests; the Google Sheets formulas; running all cases; evidence screenshots; the hostile-input checks; both fixes; and the draft of every section of report.md and of this file | everything in sis-06/ except the two checker scripts and the task README, which are unchanged |
| Claude (same session, same model) | Claude Sonnet 5.5 (claude-sonnet-5-5) | read-only code review (Task 5) | none — "do not modify files"; SHA-256 hashes of code/ were identical before and after |
| Claude in Chrome (browser tools of the same session) | same model | typing the formulas and sample data into my Google Sheet, exporting its CSV, and uploading the files and commits to the sis-06 branch through the GitHub web page | the Google Sheet (private), and the sis-06 branch |

**The low-code platform's built-in AI:** not used. Google Sheets was used with formulas only: no Gemini, no Apps Script, no add-ons.

**The code review ran in a mode where the assistant could not modify files, and `git status`
showed no change afterwards:** yes. The prompt forbade changes and the probes ran from a script outside the repository. There is no git working copy in the workspace, so `git status` was not used; instead I compared SHA-256 hashes of every file in `code/` before and after, and all eight matched. The review was a self-review by the same model that wrote the code, not a second tool.

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** no. The assistant opened the files and ran the probes (P1 to P8) and labelled the findings; I did not run them myself.

**The eight test cases in report.md §5 were written before I built either version:** yes. tests/test_cases.md (12 cases) was committed before any code or sheet existed; see the order of commits.

**No simulated or mocked result is counted as PASS:** yes. Nothing was simulated. The code results come from `node run_cases.js` and the low-code results from the sheet's own CSV export.

**I tested only my own application, on my own machine or my own free account:** yes. The page ran on a local server in the assistant's workspace and the sheet is in my own free Google account, private to me.

**The acceptance criteria, the labels, the verdicts, the threat model, the selection, the decision
and the reflection are my own judgement, written by me:** no. They were drafted by Claude. I have not rewritten them in my own words. This includes the reflection in section 10, which the task wants in my own words, so it is an assistant draft.

**Every output in report.md was pasted from a real run, unedited:** yes, with one formatting change: in the section 5 table the separators between status, code, message and seats left were changed from a vertical bar to a semicolon, because a vertical bar breaks a Markdown table. The values are exactly as printed.

**No real credentials, payment details, student records or personal data are anywhere in `sis-06/`:** yes. All names and events are invented. My name and group are in the report header and submission.yml, as the template asks. One CSV download of the sheet went to my own Downloads folder, outside the repository.

**Anything I accepted from the AI without fully understanding it:** I did not read every line myself. I accepted code/validate.js, code/logic.js, code/render.js and code/app.js as written, and the sheet formulas in lowcode/formulas.txt, especially the SUMPRODUCT formulas in the duplicate and seats-taken columns, on the strength of the test results and not of my own reading.

Signed: Nurassyl Galym (drafted by Claude on my behalf; I still have to read and confirm it)
Date: 2026-12-06
