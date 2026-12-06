// User-facing output: turns a decision into the sentence and the fields the user sees. Plain text only.
export function message(result) {
  switch (result.code) {
    case 'confirmed': return `Reserved ${result.seats} seat(s). ${result.seatsLeft} left.`;
    case 'invalid_name': return 'Enter a name of 1 to 30 characters.';
    case 'unknown_event': return 'Unknown event. Choose E1, E2 or E3.';
    case 'invalid_seats': return 'Choose 1 to 4 seats.';
    case 'event_closed': return 'Registration for this event is closed.';
    case 'duplicate': return 'This name already has a reservation for this event.';
    case 'not_enough_seats': return `Only ${result.seatsLeft} seat(s) left.`;
    default: return 'Something went wrong. Nothing was reserved.';
  }
}

export function present(result) {
  return {
    status: result.status,
    code: result.code,
    message: message(result),
    seatsLeft: result.seatsLeft === null ? '-' : String(result.seatsLeft),
  };
}

export function toLine(result) {
  const p = present(result);
  return `${p.status} | ${p.code} | ${p.message} | left ${p.seatsLeft}`;
}
