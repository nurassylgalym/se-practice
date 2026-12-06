// Core logic: decides one request against the catalog and the reservation list. No text, no DOM.
import { validateRequest } from './validate.js';

export const CATALOG = Object.freeze({
  E1: Object.freeze({ title: 'Hack Night', capacity: 10, open: true }),
  E2: Object.freeze({ title: 'Chess Club', capacity: 4, open: true }),
  E3: Object.freeze({ title: 'Alumni Talk', capacity: 20, open: false }),
});

export function createDesk(catalog = CATALOG) {
  return { catalog: structuredClone(catalog), reservations: [] }; // own copy: changing one desk never leaks into CATALOG or another desk
}

export function seatsLeft(desk, event) {
  const taken = desk.reservations.filter((r) => r.event === event).reduce((sum, r) => sum + r.seats, 0);
  return desk.catalog[event].capacity - taken;
}

function reject(desk, code, event) {
  return { status: 'REJECTED', code, event: event ?? null, seats: null, seatsLeft: event ? seatsLeft(desk, event) : null };
}

export function decide(desk, raw) {
  const checked = validateRequest(raw, desk.catalog);
  if (!checked.ok) return reject(desk, checked.code, checked.event);

  const { name, event, seats } = checked.request;
  if (!desk.catalog[event].open) return reject(desk, 'event_closed', event);

  const key = name.toLowerCase();
  if (desk.reservations.some((r) => r.event === event && r.name.toLowerCase() === key)) {
    return reject(desk, 'duplicate', event);
  }
  const left = seatsLeft(desk, event);
  if (seats > left) return reject(desk, 'not_enough_seats', event);

  desk.reservations.push({ name, event, seats });
  return { status: 'CONFIRMED', code: 'confirmed', event, seats, seatsLeft: left - seats };
}
