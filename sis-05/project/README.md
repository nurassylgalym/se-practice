# Smart Campus Room Availability Checker

A small React + TypeScript page (Vite) that tells a student whether a campus room is free for a
requested time slot. The booking rules are a pure function, `canBook`, with its own test suite. An
"Explain availability" button asks a mock adapter for one sentence that explains the decision; the
sentence is checked, and a fixed fallback text is shown if the check fails. All data is fictional and
kept in memory: there is no login, no database and no backend.

## Requirements

- Node.js 18 or newer and npm (checked here on Node 22 / npm 10).

## Setup and run

```text
npm ci          # installs the exact versions in package-lock.json
npm run dev     # development server (Vite prints the local address)
```

## Checks

```text
npm test            # Vitest: 59 tests (booking rules, explain adapter, validators)
npm run lint        # ESLint
npm run typecheck   # tsc --noEmit -p tsconfig.app.json
npm run build       # production build into dist/ (not committed)
```

## Layout

| Path | What it does |
| --- | --- |
| `src/booking.ts` | `canBook` and `availabilityReason`: the booking rules, the only place they are decided |
| `src/availability.ts` | turns the reason code into the message the page shows (`evaluateAvailability`) |
| `src/explain.ts` | `explainAvailability`: input check, adapter with timeout, output check, fallback text |
| `src/sampleData.ts` | five fictional rooms and six fictional bookings |
| `src/App.tsx` | the page |
| `src/*.test.ts` | tests for `booking.ts` and `explain.ts` |

## Rules in one line each

Start must be strictly after "now" and before the end; the day is 00:00 to 24:00; a booking is at
most 120 minutes; a blocked room is refused; bookings that only touch at an endpoint do not overlap.
`AGENTS.md` has the full contract and the rules for coding agents.
