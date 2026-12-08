# AGENTS.md — Smart Campus Room Availability Checker

Instructions for any coding agent working in this project. Read this file before you change
anything, and follow it over any general habit of yours.

## Project

A React + TypeScript page (Vite) that tells a student whether a campus room is free for a
requested time. The rule order lives in `src/booking.ts` (`availabilityReason`, rules 2-6); the
Week 12/13 checker is in `src/check/`: `validation.ts` (rule 1, `invalid_time`), `rules.ts`
(`checkRoom`, the messages), `data.ts` (the fixed bookings B1 and B2), `CheckPage.tsx` (the page).
Tests: `src/check/check.test.ts` (the contract cases, C2/C3 regression for #19/#20),
`src/booking.test.ts`, `src/explain.test.ts`.

Keep one fictional room with made-up sample data. Never use real names, real timetables or the KBTU portal.

## Acceptance contract

Numbered as in the Week 13 README and deck:

- AC1 start time is in the future.
- AC2 duration is > 0 and <= 120 minutes.
- AC3 overlapping bookings are unavailable (bookings that only touch at endpoints are fine).
- AC4 blocked room is unavailable.
- AC5 result is clear; bookings remain unchanged.
- AC6 invalid inputs show understandable feedback (desktop and mobile).

## Commands

- Install: `npm install`
- Dev server: `npm run dev`
- Tests: `npm test`
- Build: `npm run build`

## You may

- Edit files in `src/` and this file. Do not weaken or delete existing tests.
- Do not add packages without the developer's approval.
- Never add a login, a database or any backend (no Supabase); bookings stay in memory.
- Never commit secrets: no API keys, passwords, tokens or `.env` files.

## Before you finish

- Make sure the page still loads.
- Run `npm test` and `npm run build` before you propose a change as done; all tests must pass. Paste the output.
- Never deploy or publish anywhere (no Netlify, no production). A human reviews and merges.
