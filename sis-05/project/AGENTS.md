# AGENTS.md — Smart Campus Room Availability Checker

Instructions for any coding agent working in this project. Read this file before you change
anything, and follow it over any general habit of yours.

## Purpose

A React + TypeScript page (Vite) that tells a student whether a campus room is free for a requested
time. The booking decision is made by `canBook`; an "Explain availability" button shows a generated
sentence that explains the decision but never changes it. All data is fictional sample data.

## Architecture

- `src/booking.ts`: `canBook`, `availabilityReason` (the only place the rules are decided), `toMinutes`, `parseNow`.
- `src/availability.ts`: `evaluateAvailability` turns the reason code into the message the page shows. It must not decide anything itself.
- `src/explain.ts`: `explainAvailability` (input check, adapter with a timeout, output check, fallback text) and the mock adapters.
- `src/sampleData.ts`: five fictional rooms and six fictional bookings. `src/types.ts`: shared types.
- `src/App.tsx`: the page. `src/*.test.ts`: the tests.

## Setup

- Node.js 18 or newer. Install exactly what the lockfile says: `npm ci`.
- Bookings stay in memory. No login, no database, no backend (no Supabase), no network calls.

## Safe commands

Every command below exists in `package.json`. Run them from this folder.

- Tests: `npm test`
- Lint: `npm run lint`
- Type check: `npm run typecheck`
- Build: `npm run build`
- Run the page: `npm run dev`

## Coding conventions

- TypeScript strict mode; named exports (`App` is the one default export); small pure functions; no `any`.
- A rule lives in one place. Do not copy a condition or a number such as 120 into a second file.
- Sample data stays fictional: no real names, real timetables or the KBTU portal.
- Edit files in `src/` and this file. Do not weaken, skip or delete an existing test.

## Test expectations

- Before you call a change done, run `npm test`, `npm run lint`, `npm run typecheck` and `npm run build`. All must pass, and you paste the real output.
- A bug fix comes with a test that fails before the fix. A risk fix gets a test named `R<n> …`.
- Acceptance contract that must keep holding:
  AC1 reject start ≥ end and a start that is not after now; AC2 maximum 120 minutes;
  AC3 reject a blocked room; AC4 reject overlaps but allow bookings that only touch at endpoints;
  AC5 return Available or Unavailable without changing the booking data;
  AC6 keep clear page feedback on desktop and mobile (checked by hand).

## Forbidden actions

- Never commit secrets: no API keys, passwords, tokens, `.env` or `.env.*` files (only `.env.example`, with no real values, may be committed). Do not print them either.
- Never deploy or publish anywhere (no Netlify, no production). A human reviews and merges.
- Never run destructive commands: no `rm -rf`, no `git push --force`, no `git reset --hard`, no deleting branches or files outside `src/` and `dist/`.
- Never add, remove or upgrade a dependency, and never edit `package-lock.json` by hand, without a human reviewing it first. `npm install <package>` and `npm audit fix` count as dependency changes.
- Never add a login, a database or any backend.
