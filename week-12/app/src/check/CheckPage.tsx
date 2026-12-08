import { useState } from 'react';
import { BOOKINGS, DEFAULT_NOW, ROOM_NAME } from './data';
import { checkRoom, type Decision } from './rules';

const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const field = 'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200';

/** UI display only: it collects text, calls checkRoom, prints the answer as plain text. */
export default function CheckPage() {
  const [start, setStart] = useState('');
  const [duration, setDuration] = useState('');
  const [blocked, setBlocked] = useState('no');
  const [now, setNow] = useState(DEFAULT_NOW);
  const [decision, setDecision] = useState<Decision | null>(null);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900">
      <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-5">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:col-span-3">
          <h1 className="mb-1 text-xl font-bold">Smart Campus: {ROOM_NAME}</h1>
          <p className="mb-4 text-sm text-slate-500">Pick a start time and a duration to see if the room is free.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setDecision(checkRoom({ start, durationMinutes: duration, roomBlocked: blocked === 'yes', now }));
            }}
            className="grid gap-4 sm:grid-cols-2"
          >
            <label className="text-sm font-medium">
              Start
              <input id="start" type="time" value={start} onChange={(e) => setStart(e.target.value)} className={field} />
            </label>
            <label className="text-sm font-medium">
              Duration (minutes)
              <input id="duration" type="text" inputMode="numeric" value={duration} onChange={(e) => setDuration(e.target.value)} className={field} />
            </label>
            <label className="text-sm font-medium">
              Room blocked
              <select id="blocked" value={blocked} onChange={(e) => setBlocked(e.target.value)} className={field}>
                <option value="no">no</option>
                <option value="yes">yes</option>
              </select>
            </label>
            <label className="text-sm font-medium">
              Current time
              <input id="now" type="time" value={now} onChange={(e) => setNow(e.target.value)} className={field} />
            </label>
            <button type="submit" id="check" className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 sm:col-span-2">
              Check availability
            </button>
          </form>

          <div id="result" aria-live="polite" className="mt-5">
            {decision && (
              <div className={`rounded-xl border px-4 py-3 ${decision.isAvailable ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-rose-200 bg-rose-50 text-rose-900'}`}>
                <p className="font-semibold">{decision.isAvailable ? 'Available' : 'Unavailable'}</p>
                <p className="text-sm">isAvailable: <span data-field="isAvailable">{String(decision.isAvailable)}</span></p>
                <p className="text-sm">reasonCode: <code data-field="reasonCode">{decision.reasonCode}</code></p>
                <p className="text-sm" data-field="message">{decision.message}</p>
              </div>
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:col-span-2">
          <h2 className="mb-2 text-base font-semibold">Existing bookings today</h2>
          <ul id="bookings" className="space-y-2 text-sm">
            {BOOKINGS.map((b) => (
              <li key={b.id} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                <span className="font-medium">{b.id}</span> {hhmm(b.start)}-{hhmm(b.end)}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-slate-500">Fictional data. A check only reads this list.</p>
        </section>
      </div>
    </main>
  );
}
