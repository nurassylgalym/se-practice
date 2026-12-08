/** The fixed data of the contract (README 3.1): one fictional room, two bookings, one day. */
export const ROOM_NAME = 'Room A-101';
export const DEFAULT_NOW = '09:00';

export interface FixedBooking {
  readonly id: string;
  readonly start: number; // minutes from 00:00
  readonly end: number;
}

/** Frozen on purpose: a check can read the bookings, never change them (SC5). */
export const BOOKINGS: readonly FixedBooking[] = Object.freeze([
  Object.freeze({ id: 'B1', start: 10 * 60, end: 11 * 60 }),
  Object.freeze({ id: 'B2', start: 14 * 60, end: 15 * 60 }),
]);
