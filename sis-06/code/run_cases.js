// Runs T1-T12 in order on a fresh desk and prints observed vs expected. Exit code 1 if any case differs.
import { CASES } from './cases.js';
import { createDesk, decide } from './logic.js';
import { present } from './render.js';

const desk = createDesk();
let failed = 0;
for (const c of CASES) {
  const got = present(decide(desk, { name: c.name, event: c.event, seats: c.seats }));
  const ok = got.status === c.status && got.code === c.code && got.message === c.message && got.seatsLeft === c.left;
  if (!ok) failed += 1;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${c.id}: ${got.status} | ${got.code} | ${got.message} | left ${got.seatsLeft}`);
}
console.log(`${CASES.length - failed}/${CASES.length} passed`);
process.exit(failed ? 1 : 0);
