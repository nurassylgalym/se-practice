import test from 'node:test';
import assert from 'node:assert/strict';
import { CASES } from '../cases.js';
import { createDesk, decide, seatsLeft } from '../logic.js';
import { present } from '../render.js';
import { validateRequest } from '../validate.js';
import { CATALOG } from '../logic.js';

test('T1-T12 in order on a fresh desk', () => {
  const desk = createDesk();
  for (const c of CASES) {
    const got = present(decide(desk, { name: c.name, event: c.event, seats: c.seats }));
    assert.deepEqual(
      { status: got.status, code: got.code, message: got.message, left: got.seatsLeft },
      { status: c.status, code: c.code, message: c.message, left: c.left },
      c.id,
    );
  }
});

test('a rejected request never changes the reservation list', () => {
  const desk = createDesk();
  decide(desk, { name: 'Aida', event: 'E1', seats: '2' });
  const before = JSON.stringify(desk.reservations);
  for (const bad of [
    { name: '', event: 'E1', seats: '1' }, { name: 'X', event: 'E7', seats: '1' }, { name: 'X', event: 'E1', seats: '9' },
    { name: 'X', event: 'E3', seats: '1' }, { name: 'aida', event: 'E1', seats: '1' }, { name: 'X', event: 'E1', seats: '99' },
  ]) assert.equal(decide(desk, bad).status, 'REJECTED');
  assert.equal(JSON.stringify(desk.reservations), before);
});

test('name and event are trimmed, event is case-insensitive, duplicate ignores case', () => {
  const desk = createDesk();
  assert.equal(decide(desk, { name: '  Aida  ', event: ' e1 ', seats: ' 2 ' }).status, 'CONFIRMED');
  assert.equal(decide(desk, { name: 'AIDA', event: 'E1', seats: '1' }).code, 'duplicate');
});

test('name length: 30 is accepted, 31 is not', () => {
  const desk = createDesk();
  assert.equal(decide(desk, { name: 'a'.repeat(30), event: 'E1', seats: '1' }).status, 'CONFIRMED');
  assert.equal(decide(desk, { name: 'a'.repeat(31), event: 'E1', seats: '1' }).code, 'invalid_name');
});

test('seats that are not whole numbers are invalid', () => {
  for (const seats of ['2.5', '-1', '1e1', '', ' ', 'two', null, undefined, '٣']) {
    assert.equal(validateRequest({ name: 'A', event: 'E1', seats }, CATALOG).code, 'invalid_seats', String(seats));
  }
});

test('hostile text is returned as data, never interpreted', () => {
  const desk = createDesk();
  const name = '<script>alert(1)</script>';
  assert.equal(decide(desk, { name, event: 'E1', seats: '1' }).status, 'CONFIRMED');
  assert.equal(desk.reservations[0].name, name);
  assert.equal(seatsLeft(desk, 'E1'), 9);
});

test('finding 1: name length counts characters, not UTF-16 units', () => {
  const desk = createDesk();
  assert.equal(decide(desk, { name: '😀'.repeat(16), event: 'E1', seats: '1' }).status, 'CONFIRMED');
  assert.equal(decide(desk, { name: '😀'.repeat(31), event: 'E1', seats: '1' }).code, 'invalid_name');
});

test('finding 4: a desk has its own catalog copy; CATALOG is frozen', () => {
  const a = createDesk();
  a.catalog.E1.open = false;
  assert.equal(CATALOG.E1.open, true);
  assert.equal(createDesk().catalog.E1.open, true);
  assert.equal(Object.isFrozen(CATALOG) && Object.isFrozen(CATALOG.E1), true);
});
