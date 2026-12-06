# Low-code version: Google Sheets

Platform: Google Sheets, free Google account. Formulas only, no Apps Script, no add-ons, no builder AI.
The sheet is private (general access "restricted", only the owner).

| File | What it is |
| --- | --- |
| `formulas.txt` | every formula of the sheet (row 2 shown, other rows are the same with the row number shifted) |
| `requests.csv` | the sheet's own CSV export of the Requests tab after T1-T12 (Sheets > export as CSV, fetched from the sheet) |
| `hostile-input-check.txt` | the extra hostile-input rows S1-S5 and what the sheet answered |

The Google Sheets UI is in Russian, so the formula bar shows localized names (for example `ЕСЛИ` for `IF`);
the formulas in `formulas.txt` are the English forms of the same formulas. The sheet locale is United States.
A native file download of the sheet was not kept: the browser saved it to a folder this session was not allowed to read, so `requests.csv` was fetched from the sheet's own CSV export address instead (the same content).
The screenshots in `../evidence/` (`lowcode-*.jpg`) show the data, the results and a formula bar.
