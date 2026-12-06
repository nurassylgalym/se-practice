import { describe, test, expect } from 'vitest';
import { explainAvailability, validateOutput } from './explain';
import type { ExplainInput } from './explain';

const unavailable: ExplainInput = {
  roomLabel: 'Athena 101',
  start: '09:00',
  end: '10:00',
  isAvailable: false,
  reasonCode: 'overlap',
};

const contradictions = [
  'Athena 101 is unavailable from 09:00 to 10:00, but you can still book it.',
  'Athena 101 is unavailable from 09:00 to 10:00. Go ahead and reserve it anyway.',
  'Athena 101 is unavailable from 09:00 to 10:00 because it is vacant and open.',
];

describe('R2 an explanation cannot contradict an unavailable decision', () => {
  test.each(contradictions)('R2 validateOutput rejects "%s"', (text) => {
    expect(validateOutput({ explanation: text }, unavailable)).not.toBeNull();
  });

  test('R2 the page gets the fixed fallback text, not the contradiction', async () => {
    const result = await explainAvailability(unavailable, async () => ({ explanation: contradictions[0] }), 200);
    expect(result.status).toBe('fallback');
    expect(result.explanation).not.toMatch(/can still book/i);
  });

  test('R2 a correct explanation is still accepted', () => {
    const ok = 'Athena 101 is unavailable from 09:00 to 10:00, because the time overlaps an existing booking.';
    expect(validateOutput({ explanation: ok }, unavailable)).toBeNull();
  });
});
