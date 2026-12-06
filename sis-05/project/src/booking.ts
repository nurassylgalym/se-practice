export interface BookingRequest {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: { start: number; end: number }[];
}

export type ReasonCode =
  | 'available'
  | 'invalid_time'
  | 'past_time'
  | 'too_long'
  | 'room_blocked'
  | 'overlap';

export const MINUTES_PER_DAY = 1440;
export const MAX_DURATION = 120;

/** Two bookings overlap when each starts before the other ends; touching at an endpoint is not an overlap. */
export function overlaps(start: number, end: number, other: { start: number; end: number }): boolean {
  return start < other.end && end > other.start;
}

/** The single place where the booking rules live. Same rules and order as before. */
export function availabilityReason({ start, end, now, blocked, bookings }: BookingRequest): ReasonCode {
  if (!(0 <= start && start < end && end <= MINUTES_PER_DAY)) return 'invalid_time';
  if (!(start > now)) return 'past_time';
  if (end - start > MAX_DURATION) return 'too_long';
  if (blocked) return 'room_blocked';
  for (const b of bookings) {
    if (overlaps(start, end, b)) return 'overlap';
  }
  return 'available';
}

export function canBook(request: BookingRequest): boolean {
  return availabilityReason(request) === 'available';
}

/** "HH:MM" → minutes from 00:00; NaN when the text is not a valid time. */
export function toMinutes(hhmm: string): number {
  if (!/^\d{1,2}:\d{2}$/.test(hhmm)) return NaN;
  const [h, m] = hhmm.split(':').map(Number);
  if (h < 0 || h > 23 || m < 0 || m > 59) return NaN;
  return h * 60 + m;
}

/** The simulated "now": keeps `previous` only when the input is not a valid time (00:00 is valid). */
export function parseNow(value: string, previous: number): number {
  const t = toMinutes(value);
  return Number.isNaN(t) ? previous : t;
}