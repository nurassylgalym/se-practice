// Wiring only: reads the form, calls decide(), shows present(). Everything is written with textContent, never innerHTML.
import { CATALOG, createDesk, decide, seatsLeft } from './logic.js';
import { present } from './render.js';

const desk = createDesk();
const $ = (id) => document.getElementById(id);

function row(table, cells) {
  const tr = document.createElement('tr');
  for (const c of cells) { const td = document.createElement('td'); td.textContent = c; tr.append(td); }
  table.append(tr);
}

function refresh() {
  $('events').replaceChildren();
  for (const [code, e] of Object.entries(CATALOG)) {
    row($('events'), [code, e.title, e.capacity, e.open ? 'open' : 'closed', seatsLeft(desk, code)]);
  }
  $('reservations').replaceChildren();
  for (const r of desk.reservations) row($('reservations'), [r.name, r.event, r.seats]);
}

$('form').addEventListener('submit', (ev) => {
  ev.preventDefault();
  const result = present(decide(desk, { name: $('name').value, event: $('event').value, seats: $('seats').value }));
  const box = $('result');
  box.className = result.status;
  box.textContent = `${result.status}: ${result.message} (seats left: ${result.seatsLeft})`;
  refresh();
});

refresh();
