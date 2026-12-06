import type { Booking, Room } from './types';
import { availabilityReason, MAX_DURATION, MINUTES_PER_DAY, overlaps } from './booking';
import type { ReasonCode } from './booking';

export interface CheckResult {
  ok: boolean;
  reason?: string;
}

export function fmt(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

interface MessageContext {
  room: Room;
  start: number;
  end: number;
  bookings: Booking[];
}

/** invalid_time has three texts; the rule itself was already decided by availabilityReason. */
function invalidTimeMessage(start: number, end: number): string {
  if (Number.isNaN(start) || Number.isNaN(end)) return 'Please enter valid start and end times.';
  if (start < 0 || end > MINUTES_PER_DAY) return 'Times must be between 00:00 and 24:00.';
  return 'Start time must be earlier than end time.';
}

/** One message per reason code. Nothing here decides a rule: it only words the code. */
const MESSAGES: Record<Exclude<ReasonCode, 'available'>, (c: MessageContext) => string> = {
  invalid_time: ({ start, end }) => invalidTimeMessage(start, end),
  past_time: () => 'Start time must be strictly after the current time.',
  too_long: () => `Bookings cannot be longer than ${MAX_DURATION} minutes.`,
  room_blocked: ({ room }) => `${room.name} is currently blocked and cannot be booked.`,
  overlap: ({ room, start, end, bookings }) => {
    const conflict = bookings.find((b) => b.room === room.name && overlaps(start, end, b));
    return conflict
      ? `Overlaps an existing booking (${fmt(conflict.start)}–${fmt(conflict.end)} by ${conflict.bookedBy}).`
      : 'Overlaps an existing booking.';
  },
};

/** Full evaluation. AC5: never mutates bookings. The decision comes from availabilityReason only. */
export function evaluateAvailability(
  room: Room | null,
  start: number,
  end: number,
  currentTime: number,
  bookings: Booking[]
): CheckResult {
  if (!room) return { ok: false, reason: 'Please choose a room.' };

  const roomBookings = bookings.filter((b) => b.room === room.name);
  const code = availabilityReason({ start, end, now: currentTime, blocked: room.blocked, bookings: roomBookings });
  if (code === 'available') return { ok: true };
  return { ok: false, reason: MESSAGES[code]({ room, start, end, bookings }) };
}

export const MINUTES_PER_DAY_EXPORT = MINUTES_PER_DAY;
