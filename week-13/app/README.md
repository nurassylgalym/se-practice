# Smart Campus — Room Availability Checker (Week 13)

A React + TypeScript page (Vite) that tells a student whether the fictional room **Room A-101**
is free for a requested start time and duration. Bookings are fixed in memory: B1 10:00-11:00,
B2 14:00-15:00. No backend, no login, no real data.

## Setup

Requires Node.js 18+ and npm.

```bash
cd week-13/app
npm install
```

`npm install` installs the exact versions pinned in `package-lock.json` (React, Vite, Vitest).

## Run the tests

```bash
npm test
```

This runs `vitest run` over `src/**/*.test.ts` (three files: `booking.test.ts`,
`explain.test.ts`, `check/check.test.ts`). Every test must pass.

## Run the page

```bash
npm run dev      # then open the URL Vite prints, e.g. http://localhost:5173
npm run build    # production build into dist/ (never deployed)
```

## Where things are

| File | What it does |
| --- | --- |
| `src/booking.ts` | `availabilityReason`: the rule order (invalid_time, past_time, too_long, room_blocked, overlap, available) |
| `src/check/validation.ts` | parses the form text (rule 1) |
| `src/check/rules.ts` | `checkRoom` / `decide`: reason code + the message the student sees |
| `src/check/data.ts` | the frozen bookings B1 and B2 |
| `src/check/CheckPage.tsx` | the page |
