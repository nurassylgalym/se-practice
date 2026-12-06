# Club Seat Desk, code-based version

Reserve 1 to 4 seats for a named person at one club event. Plain JavaScript (ES modules), no dependencies.
Needs Node.js 18 or newer (written and run on Node v22.23.5).

| File | Part |
| --- | --- |
| `validate.js` | input validation |
| `logic.js` | core logic (catalog, reservation list, the decision) |
| `render.js` | user-facing output (message text) |
| `app.js`, `index.html` | the page that wires the three together |
| `cases.js`, `run_cases.js`, `test/cases.test.js` | the twelve cases T1-T12 and extra unit tests |

## Build and run

```text
cd sis-06/code
node run_cases.js
node --test
python -m http.server 8000
```

- `node run_cases.js` prints T1-T12 (PASS or FAIL, observed result) and `12/12 passed`.
- `node --test` runs the unit tests (needs no install).
- `python -m http.server 8000` then open http://localhost:8000/ to use the page (ES modules need http, not file://).
