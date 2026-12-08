import { availabilityReason, type ReasonCode } from '../booking';
import { BOOKINGS, ROOM_NAME, type FixedBooking } from './data';
import { parseInput, type ParsedRequest, type RawInput } from './validation';

export interface Decision {
  isAvailable: boolean;
  reasonCode: ReasonCode;
  message: string;
}

const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

/** Rules 2-6 of README 3.3, in order. The order and the tests live in booking.ts (availabilityReason, unchanged since Week 11). */
export function decide(req: ParsedRequest, bookings: readonly FixedBooking[] = BOOKINGS): Decision {
  const reasonCode = availabilityReason({ start: req.start, end: req.end, now: req.now, blocked: req.roomBlocked, bookings: [...bookings] });
  const clash = bookings.find((b) => req.start < b.end && req.end > b.start);
  const messages: Record<ReasonCode, string> = {
    invalid_time: 'Enter a duration from 1 to 120 minutes.',
    past_time: 'Choose a start time later than now.',
    too_long: `${req.end - req.start} minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split it into two bookings.`,
    room_blocked: `${ROOM_NAME} is blocked.`,
    overlap: clash ? `Overlaps the booking ${hhmm(clash.start)}-${hhmm(clash.end)}.` : 'Overlaps an existing booking.',
    available: `${ROOM_NAME} is available ${hhmm(req.start)}-${hhmm(req.end)}.`,
  };
  return { isAvailable: reasonCode === 'available', reasonCode, message: messages[reasonCode] };
}

/** The whole check: validation first (rule 1), then the rules. Never writes to the bookings. */
export function checkRoom(raw: RawInput): Decision {
  const parsed = parseInput(raw);
  if (!parsed.ok) return { isAvailable: false, reasonCode: 'invalid_time', message: parsed.message };
  return decide(parsed.request);
}
