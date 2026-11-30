import { describe, test, expect } from 'vitest';
import { availabilityReason, canBook } from './booking';
import { evaluateAvailability } from './availability';
import { INITIAL_BOOKINGS, ROOMS } from './sampleData';
import type { ReasonCode } from './booking';
import {
  explainAvailability,
  failingMockAdapter,
  fallbackExplanation,
  mockAdapter,
  REASON_CODES,
  validateOutput,
} from './explain';
import type { ExplainAdapter, ExplainInput } from './explain';

const NOW = 540; // 09:00
const BOOKINGS = [{ start: 600, end: 660 }]; // 10:00-11:00
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

// the deterministic side, then the explanation, exactly as the page does it
async function run(start: number, end: number, o: { blocked?: boolean; now?: number; label?: string } = {}, adapter: ExplainAdapter = mockAdapter, timeoutMs = 200) {
  const req = { start, end, now: o.now ?? NOW, blocked: o.blocked ?? false, bookings: BOOKINGS };
  const reasonCode = availabilityReason(req);
  const isAvailable = canBook(req);
  const input: ExplainInput = { roomLabel: o.label ?? 'Athena 101', start: hhmm(start), end: hhmm(end), isAvailable, reasonCode };
  return { reasonCode, isAvailable, result: await explainAvailability(input, adapter, timeoutMs) };
}

const neverAnswers: ExplainAdapter = () => new Promise(() => {});

describe('availabilityReason — the six codes, same rules as canBook', () => {
  const cases: [string, number, number, { blocked?: boolean; now?: number }, ReasonCode][] = [
    ['available', 660, 720, {}, 'available'],
    ['invalid_time', 750, 720, {}, 'invalid_time'],
    ['past_time', 480, 510, {}, 'past_time'],
    ['too_long', 720, 841, {}, 'too_long'],
    ['room_blocked', 660, 720, { blocked: true }, 'room_blocked'],
    ['overlap', 630, 690, {}, 'overlap'],
  ];
  test.each(cases)('F1 code %s', (_n, s, e, o, code) => {
    const req = { start: s, end: e, now: o.now ?? NOW, blocked: o.blocked ?? false, bookings: BOOKINGS };
    expect(availabilityReason(req)).toBe(code);
    expect(canBook(req)).toBe(code === 'available');
  });
});

describe('explainAvailability — E1–E9', () => {
  test('E1 F2: available 11:00–12:00 is explained as available', async () => {
    const { reasonCode, isAvailable, result } = await run(660, 720);
    expect(reasonCode).toBe('available');
    expect(isAvailable).toBe(true);
    expect(result.status).toBe('ok');
    expect(result.explanation).toMatch(/available/i);
    expect(result.explanation).not.toMatch(/unavailable/i);
  });
  test('E2 F2: overlap 10:30–11:30 is explained as unavailable and mentions the overlap', async () => {
    const { reasonCode, result } = await run(630, 690);
    expect(reasonCode).toBe('overlap');
    expect(result.explanation).toMatch(/unavailable/i);
    expect(result.explanation).toMatch(/overlap/i);
  });
  test('E3 F2: a blocked room gives room_blocked and an unavailable explanation', async () => {
    const { reasonCode, result } = await run(660, 720, { blocked: true });
    expect(reasonCode).toBe('room_blocked');
    expect(result.explanation).toMatch(/unavailable.*blocked/i);
  });
  test('E4 F2: 12:30–12:00 gives invalid_time', async () => {
    const { reasonCode, isAvailable, result } = await run(750, 720);
    expect(reasonCode).toBe('invalid_time');
    expect(isAvailable).toBe(false);
    expect(result.explanation).toMatch(/unavailable/i);
  });
  test('E5 F2: 08:00–08:30 at 09:00 gives past_time', async () => {
    const { reasonCode, result } = await run(480, 510);
    expect(reasonCode).toBe('past_time');
    expect(result.explanation).toMatch(/unavailable.*already passed/i);
  });
  test('E6 F3: a blank room label is rejected before the adapter is called', async () => {
    let calls = 0;
    const spy: ExplainAdapter = async (i, s) => { calls++; return mockAdapter(i, s); };
    const { result } = await run(660, 720, { label: '   ' }, spy);
    expect(result.status).toBe('rejected');
    expect(result.explanation).toBeNull();
    expect(calls).toBe(0);
  });
  test('E7 F3: a 500-character room label is rejected', async () => {
    const { result } = await run(660, 720, { label: 'x'.repeat(500) });
    expect(result.status).toBe('rejected');
  });
  test('E8 F4: an adapter that never answers times out into the fallback', async () => {
    const t0 = Date.now();
    const { result } = await run(660, 720, {}, neverAnswers, 100);
    expect(result.status).toBe('fallback');
    if (result.status === 'fallback') expect(result.why).toBe('timeout');
    expect(result.explanation).toMatch(/available/i);
    expect(Date.now() - t0).toBeLessThan(1000);
  });
  test('E9 F4: an adapter that throws gives the fallback, decision unchanged', async () => {
    const { isAvailable, result } = await run(630, 690, {}, failingMockAdapter);
    expect(result.status).toBe('fallback');
    expect(isAvailable).toBe(false);
    expect(result.explanation).toMatch(/unavailable/i);
  });
});

describe('explainAvailability — output is untrusted', () => {
  const adapterSaying = (explanation: unknown): ExplainAdapter => async () => ({ explanation } as { explanation: string });
  const cases: [string, unknown][] = [
    ['says available when the checker says unavailable', 'Athena 101 is available from 10:30 to 11:30.'],
    ['says unavailable when the checker says available', 'Athena 101 is unavailable from 11:00 to 12:00.'],
    ['names a time not in the request', 'Athena 101 is available from 11:00 to 12:00, free until 13:15.'],
    ['is empty', '   '],
    ['is not a string', 42],
    ['is over 280 characters', 'Athena 101 is available from 11:00 to 12:00. ' + 'a'.repeat(300)],
    ['has three sentences', 'Athena 101 is available. It is nice. It is quiet.'],
  ];
  test.each(cases)('F2 a model answer that %s becomes the fallback', async (name, bad) => {
    const available = !name.startsWith('says available');
    const input: ExplainInput = available
      ? { roomLabel: 'Athena 101', start: '11:00', end: '12:00', isAvailable: true, reasonCode: 'available' }
      : { roomLabel: 'Athena 101', start: '10:30', end: '11:30', isAvailable: false, reasonCode: 'overlap' };
    const r = await explainAvailability(input, adapterSaying(bad), 200);
    expect(r.status).toBe('fallback');
    expect(r.explanation).toBe(fallbackExplanation(input));
  });
  test('F2 the fallback text passes its own output check for every reason code', () => {
    for (const reasonCode of REASON_CODES) {
      const input: ExplainInput = { roomLabel: 'Athena 101', start: '11:00', end: '12:00', isAvailable: reasonCode === 'available', reasonCode };
      expect(validateOutput({ explanation: fallbackExplanation(input) }, input)).toBeNull();
    }
  });
  test('F2 "9:05" and "09:05" are the same time', () => {
    const input: ExplainInput = { roomLabel: 'Athena 101', start: '09:05', end: '10:00', isAvailable: true, reasonCode: 'available' };
    expect(validateOutput({ explanation: 'Athena 101 is available from 9:05 to 10:00.' }, input)).toBeNull();
  });
});

describe('the UI contract', () => {
  test('UI F1: explaining never changes the input or the decision', async () => {
    const req = { start: 630, end: 690, now: NOW, blocked: false, bookings: Object.freeze(BOOKINGS.map((b) => Object.freeze({ ...b }))) as typeof BOOKINGS };
    const before = canBook(req);
    const input = Object.freeze({ roomLabel: 'Athena 101', start: '10:30', end: '11:30', isAvailable: before, reasonCode: availabilityReason(req) }) as ExplainInput;
    await explainAvailability(input, mockAdapter, 200);
    await explainAvailability(input, failingMockAdapter, 200);
    expect(canBook(req)).toBe(before);
    expect(input.isAvailable).toBe(false);
  });
});

describe('review fixes', () => {
  test('V1 F2: the status text follows the same reason code as the explanation (blocked room, past time)', () => {
    const turing = ROOMS.find((r) => r.name === 'Turing 110')!;
    const status = evaluateAvailability(turing, 480, 510, NOW, INITIAL_BOOKINGS).reason;
    expect(availabilityReason({ start: 480, end: 510, now: NOW, blocked: true, bookings: [] })).toBe('past_time');
    expect(status).toMatch(/strictly after the current time/);
  });
  test('V1 F2: a blocked room that also fails a time rule shows the time rule, as availabilityReason does', () => {
    const turing = ROOMS.find((r) => r.name === 'Turing 110')!;
    expect(evaluateAvailability(turing, 600, 780, NOW, INITIAL_BOOKINGS).reason).toMatch(/120 minutes/);
    expect(evaluateAvailability(turing, 750, 720, NOW, INITIAL_BOOKINGS).reason).toMatch(/earlier than end/);
    expect(evaluateAvailability(turing, 660, 720, NOW, INITIAL_BOOKINGS).reason).toMatch(/blocked/);
  });
  const other: ExplainInput = { roomLabel: 'Curie 202', start: '10:30', end: '11:30', isAvailable: false, reasonCode: 'overlap' };
  test.each([
    ['another room', 'Athena 101 is unavailable from 10:30 to 11:30.'],
    ['a person from the booking data', 'Curie 202 is unavailable because Dr. Patel booked it.'],
    ['a time written as 10.45', 'Curie 202 is unavailable from 10:30 to 11:30, back at 10.45.'],
    ['a time in words', 'Curie 202 is unavailable, try half past two.'],
  ])('V5 F2: an answer that names %s becomes the fallback', async (_n, text) => {
    expect(validateOutput({ explanation: text }, other)).not.toBeNull();
    const r = await explainAvailability(other, async () => ({ explanation: text }), 200);
    expect(r.status).toBe('fallback');
  });
  test('V5 F2: the room label itself is still allowed in an answer', () => {
    expect(validateOutput({ explanation: 'Curie 202 is unavailable from 10:30 to 11:30, because the time overlaps an existing booking.' }, other)).toBeNull();
  });
});
