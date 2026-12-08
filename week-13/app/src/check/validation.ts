import { toMinutes } from '../booking';

/** What the form holds: text, as typed. Nothing here is trusted yet. */
export interface RawInput {
  start: string; // "HH:MM"
  durationMinutes: string;
  roomBlocked: boolean;
  now: string; // "HH:MM"
}

export interface ParsedRequest {
  start: number;
  end: number;
  now: number;
  roomBlocked: boolean;
}

export type Parsed = { ok: true; request: ParsedRequest } | { ok: false; message: string };

/** Rule 1 of README 3.3: duration not whole, 0 or less, or the end after 24:00 gives invalid_time. */
export function parseInput(raw: RawInput): Parsed {
  const start = toMinutes(raw.start);
  const now = toMinutes(raw.now);
  if (Number.isNaN(start)) return { ok: false, message: 'Enter the start time as HH:MM.' };
  if (Number.isNaN(now)) return { ok: false, message: 'Enter the current time as HH:MM.' };

  const text = raw.durationMinutes.trim();
  const duration = /^-?\d+$/.test(text) ? Number(text) : NaN;
  if (!Number.isSafeInteger(duration) || duration <= 0) {
    return { ok: false, message: 'Enter a duration from 1 to 120 minutes.' };
  }
  if (start + duration > 24 * 60) return { ok: false, message: 'The booking must end by 24:00.' };
  return { ok: true, request: { start, end: start + duration, now, roomBlocked: raw.roomBlocked } };
}
