import { describe, test, expect } from 'vitest';
import { BOOKINGS } from './data';
import { checkRoom } from './rules';
import type { RawInput } from './validation';

// T1-T8 of README 3.5: now 09:00, B1 10:00-11:00, B2 14:00-15:00, not blocked unless stated
const run = (start: string, durationMinutes: string, roomBlocked = false, now = '09:00') => {
  const raw: RawInput = { start, durationMinutes, roomBlocked, now };
  return checkRoom(raw);
};
const expectCode = (d: ReturnType<typeof run>, code: string, available: boolean) => {
  expect(d.reasonCode).toBe(code);
  expect(d.isAvailable).toBe(available);
  expect(d.message.length).toBeGreaterThan(10);
};

describe('contract T1-T8', () => {
  test('T1 11:30, 60 min is available', () => expectCode(run('11:30', '60'), 'available', true));
  test('T2 10:30, 60 min overlaps B1', () => {
    const d = run('10:30', '60');
    expectCode(d, 'overlap', false);
    expect(d.message).toBe('Overlaps the booking 10:00-11:00.');
  });
  test('T3 blocked room', () => expectCode(run('11:30', '60', true), 'room_blocked', false));
  test('T4 duration 0 is invalid_time', () => expectCode(run('11:30', '0'), 'invalid_time', false));
  test('T5 duration 121 is too_long', () => expectCode(run('11:30', '121'), 'too_long', false));
  test('T6 08:00 is past_time', () => expectCode(run('08:00', '30'), 'past_time', false));
  test('T7 13:00, 60 min touches B2 and is available', () => expectCode(run('13:00', '60'), 'available', true));
  test('T8 the bookings are exactly B1 and B2 after T1-T7', () => {
    const before = JSON.stringify(BOOKINGS);
    run('11:30', '60'); run('10:30', '60'); run('11:30', '60', true); run('11:30', '0');
    run('11:30', '121'); run('08:00', '30'); run('13:00', '60');
    expect(JSON.stringify(BOOKINGS)).toBe(before);
    expect(BOOKINGS.map((b) => [b.id, b.start, b.end])).toEqual([['B1', 600, 660], ['B2', 840, 900]]);
    expect(Object.isFrozen(BOOKINGS) && BOOKINGS.every(Object.isFrozen)).toBe(true);
  });
});

describe('order of the rules and boundaries', () => {
  test('rule 1 comes before rule 2: invalid duration at a past start is invalid_time', () => expectCode(run('08:00', '0'), 'invalid_time', false));
  test('rule 2 before rule 3: a past start with 121 minutes is past_time', () => expectCode(run('08:00', '121'), 'past_time', false));
  test('rule 3 before rule 4: 121 minutes in a blocked room is too_long', () => expectCode(run('11:30', '121', true), 'too_long', false));
  test('rule 4 before rule 5: a blocked room over B1 is room_blocked', () => expectCode(run('10:30', '60', true), 'room_blocked', false));
  test('start equal to now is past_time', () => expectCode(run('09:00', '30'), 'past_time', false));
  test('exactly 120 minutes is allowed: 11:00-13:00 touches B1 and ends before B2', () => expectCode(run('11:00', '120'), 'available', true));
  test('ends exactly at 24:00 is allowed, one minute more is invalid_time', () => {
    expectCode(run('23:00', '60'), 'available', true);
    expectCode(run('23:00', '61'), 'invalid_time', false);
  });
  test('touching B1 start (09:30-10:00) is available', () => expectCode(run('09:30', '30'), 'available', true));
  test('B2 identical interval overlaps', () => expect(run('14:00', '60').message).toBe('Overlaps the booking 14:00-15:00.'));
});

describe('SC6: hostile or broken input gets a sentence, never a crash', () => {
  const bad = ['abc', '-5', '1.5', '', '   ', '1e3', '<img src=x onerror=alert(1)>', '99999999999999999999999'];
  test.each(bad)('duration %j is invalid_time with a message', (d) => {
    const r = run('11:30', d);
    expectCode(r, 'invalid_time', false);
    expect(r.message).not.toMatch(/[<>]/);
  });
  test('a broken start or now is invalid_time', () => {
    expectCode(run('', '60'), 'invalid_time', false);
    expectCode(run('11:30', '60', false, 'xx'), 'invalid_time', false);
  });
  test('00:00 as now is a valid now', () => expectCode(run('00:30', '30', false, '00:00'), 'available', true));
});

describe('Week 13 regression: the 121-minute message (#20)', () => {
  test('C3: 121 minutes is too_long and says the limit', () => {
    const d = run('11:30', '121');
    expectCode(d, 'too_long', false);
    expect(d.message).toBe('121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split it into two bookings.');
    expect(d.message).toContain('120');
    expect(d.message).toContain('121');
  });
  test('C2: 120 minutes, the limit, is still available', () => expectCode(run('11:30', '120'), 'available', true));
});
