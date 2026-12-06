// Input validation: raw form values in, a clean request or the first contract error out.
export const NAME_MAX = 30;
export const SEATS_MIN = 1;
export const SEATS_MAX = 4;

export function validateRequest(raw, catalog) {
  const name = String(raw?.name ?? '').trim();
  const typed = String(raw?.event ?? '').trim().toUpperCase();
  const event = Object.hasOwn(catalog, typed) ? typed : undefined; // known events keep their seats_left on every error
  const nameLength = [...name].length; // count characters (code points), not UTF-16 units
  if (nameLength < 1 || nameLength > NAME_MAX) return { ok: false, code: 'invalid_name', event };
  if (!event) return { ok: false, code: 'unknown_event' };

  const text = String(raw?.seats ?? '').trim();
  const seats = /^\d+$/.test(text) ? Number(text) : NaN;
  if (!(seats >= SEATS_MIN && seats <= SEATS_MAX)) return { ok: false, code: 'invalid_seats', event };

  return { ok: true, request: { name, event, seats } };
}
