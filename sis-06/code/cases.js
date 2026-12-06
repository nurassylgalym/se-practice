// The twelve cases of tests/test_cases.md, in the same order. Expected values come from that file.
export const CASES = [
  { id: 'T1', name: 'Aida', event: 'E1', seats: '2', status: 'CONFIRMED', code: 'confirmed', message: 'Reserved 2 seat(s). 8 left.', left: '8' },
  { id: 'T2', name: 'Bek', event: 'E1', seats: '4', status: 'CONFIRMED', code: 'confirmed', message: 'Reserved 4 seat(s). 4 left.', left: '4' },
  { id: 'T3', name: 'Dana', event: 'E1', seats: '5', status: 'REJECTED', code: 'invalid_seats', message: 'Choose 1 to 4 seats.', left: '4' },
  { id: 'T4', name: '', event: 'E1', seats: '1', status: 'REJECTED', code: 'invalid_name', message: 'Enter a name of 1 to 30 characters.', left: '4' },
  { id: 'T5', name: 'Aida', event: 'E1', seats: '1', status: 'REJECTED', code: 'duplicate', message: 'This name already has a reservation for this event.', left: '4' },
  { id: 'T6', name: 'Saule', event: 'E3', seats: '1', status: 'REJECTED', code: 'event_closed', message: 'Registration for this event is closed.', left: '20' },
  { id: 'T7', name: 'Mira', event: 'E1', seats: '4', status: 'CONFIRMED', code: 'confirmed', message: 'Reserved 4 seat(s). 0 left.', left: '0' },
  { id: 'T8', name: 'Timur', event: 'E1', seats: '1', status: 'REJECTED', code: 'not_enough_seats', message: 'Only 0 seat(s) left.', left: '0' },
  { id: 'T9', name: 'Omar', event: 'E9', seats: '1', status: 'REJECTED', code: 'unknown_event', message: 'Unknown event. Choose E1, E2 or E3.', left: '-' },
  { id: 'T10', name: 'Omar', event: 'E2', seats: 'abc', status: 'REJECTED', code: 'invalid_seats', message: 'Choose 1 to 4 seats.', left: '4' },
  { id: 'T11', name: 'Omar', event: 'E2', seats: '1', status: 'CONFIRMED', code: 'confirmed', message: 'Reserved 1 seat(s). 3 left.', left: '3' },
  { id: 'T12', name: 'Omar', event: 'E2', seats: '0', status: 'REJECTED', code: 'invalid_seats', message: 'Choose 1 to 4 seats.', left: '3' },
];
