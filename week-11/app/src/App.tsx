import { useEffect, useMemo, useState } from 'react';
import {
  DoorOpen,
  Clock,
  CheckCircle2,
  XCircle,
  CalendarClock,
  Users,
  Lock,
  MapPin,
  Sparkles,
} from 'lucide-react';
import type { Booking, Room, Verdict } from './types';
import { ROOMS, INITIAL_BOOKINGS } from './sampleData';
import { evaluateAvailability, fmt, MINUTES_PER_DAY_EXPORT } from './availability';
import { availabilityReason, canBook, parseNow, toMinutes } from './booking';
import { explainAvailability, failingMockAdapter, mockAdapter } from './explain';
import type { ExplainResult } from './explain';

function App() {
  const [bookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [roomId, setRoomId] = useState<string>('');
  const [startStr, setStartStr] = useState<string>('');
  const [endStr, setEndStr] = useState<string>('');
  const [currentTime, setCurrentTime] = useState<number>(9 * 60); // 09:00

  const room: Room | null = useMemo(
    () => ROOMS.find((r) => r.id === roomId) ?? null,
    [roomId]
  );

    const roomBookings = useMemo(
    () =>
      room
        ? bookings
            .filter((b) => b.room === room.name)
            .sort((a, b) => a.start - b.start)
        : [],
    [bookings, room]
  );

  const start = startStr ? toMinutes(startStr) : NaN;
  const end = endStr ? toMinutes(endStr) : NaN;

  const hasInput = Boolean(roomId && startStr && endStr);
  const allowed =
    hasInput && room
      ? canBook({ start, end, now: currentTime, blocked: room.blocked, bookings: roomBookings })
      : null;
  // result is used only for the validation message text
  const result = hasInput
    ? evaluateAvailability(room, start, end, currentTime, bookings)
    : null;
  const verdict: Verdict = allowed === null ? 'idle' : allowed ? 'available' : 'unavailable';

  // Explain availability: the checker decides, the adapter only explains.
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [explained, setExplained] = useState<{ key: string; result: ExplainResult } | null>(null);
  const reasonCode =
    hasInput && room
      ? availabilityReason({ start, end, now: currentTime, blocked: room.blocked, bookings: roomBookings })
      : null;
  const explainKey = `${roomId}|${startStr}|${endStr}|${currentTime}`;

  // a request that changed since the explanation was made no longer has an explanation
  useEffect(() => {
    setExplained(null);
  }, [explainKey]);

  const onExplain = async () => {
    if (!room || allowed === null || reasonCode === null) return;
    const key = explainKey;
    const result = await explainAvailability(
      { roomLabel: room.name, start: startStr, end: endStr, isAvailable: allowed, reasonCode },
      simulateFailure ? failingMockAdapter : mockAdapter,
      2000,
    );
    setExplained((prev) => (prev === null || prev.key === key ? { key, result } : prev));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
        {/* Header */}
        <header className="mb-8 flex items-center gap-3">
          <div className="rounded-xl bg-emerald-600 p-2.5 text-white shadow-sm">
            <DoorOpen className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Smart Campus Room Availability
            </h1>
            <p className="text-sm text-slate-500">
              Check whether a room is free for your time slot before you book.
            </p>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Form */}
          <section className="lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
              <CalendarClock className="h-5 w-5 text-emerald-600" />
              Booking Request
            </h2>

            <label className="mb-1 block text-sm font-medium text-slate-700">
              Room
            </label>
            <select
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              className="mb-4 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            >
              <option value="">Select a room…</option>
              {ROOMS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} — {r.building} (cap. {r.capacity})
                </option>
              ))}
            </select>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Start time
                </label>
                <input
                  type="time"
                  value={startStr}
                  onChange={(e) => setStartStr(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  End time
                </label>
                <input
                  type="time"
                  value={endStr}
                  onChange={(e) => setEndStr(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Current time (sim)
                </label>
                <input
                  type="time"
                  value={fmt(currentTime)}
                  onChange={(e) => setCurrentTime(parseNow(e.target.value, currentTime))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                />
              </div>
            </div>

            <p className="mt-3 text-xs text-slate-500">
              Max booking length is 120 minutes. Touching endpoints are allowed
              (e.g. 10:00–11:00 and 11:00–12:00 do not overlap).
            </p>

            {/* Verdict */}
            <div className="mt-6">
              {verdict === 'idle' && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-500">
                  Pick a room and a start/end time to see the availability result.
                </div>
              )}
              {verdict === 'available' && (
                <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
                  <div>
                    <p className="font-semibold text-emerald-800">Available</p>
                    <p className="text-sm text-emerald-700">
                      {room?.name} is free from {fmt(start)} to {fmt(end)}.
                    </p>
                  </div>
                </div>
              )}
              {verdict === 'unavailable' && (
                <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-4">
                  <XCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-rose-600" />
                  <div>
                    <p className="font-semibold text-rose-800">Unavailable</p>
                    <p className="text-sm text-rose-700">{result?.reason}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Explain availability: generated text, shown apart from the status line */}
            {verdict !== 'idle' && (
              <div className="mt-4">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onExplain}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                  >
                    <Sparkles className="h-4 w-4 text-emerald-600" />
                    Explain availability
                  </button>
                  <label className="flex items-center gap-2 text-xs text-slate-500">
                    <input
                      type="checkbox"
                      checked={simulateFailure}
                      onChange={(e) => setSimulateFailure(e.target.checked)}
                    />
                    Simulate API failure
                  </label>
                </div>
                {explained && explained.key === explainKey && explained.result.explanation && (
                  <div
                    data-testid="explanation"
                    className="mt-3 rounded-xl border border-dashed border-slate-300 bg-white px-4 py-3 text-sm text-slate-700"
                  >
                    <p className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-400">
                      {explained.result.source === 'model'
                        ? 'Generated explanation (mock), not a booking decision'
                        : 'Generated fallback text (model unavailable), not a booking decision'}
                    </p>
                    <p>{explained.result.explanation}</p>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Room detail + existing bookings */}
          <section className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
              <MapPin className="h-5 w-5 text-emerald-600" />
              Room Details
            </h2>

            {!room ? (
              <p className="text-sm text-slate-500">
                Select a room to view its details and current bookings.
              </p>
            ) : (
              <>
                <div className="mb-4 space-y-1.5 text-sm">
                  <p className="text-base font-semibold text-slate-900">{room.name}</p>
                  <p className="flex items-center gap-1.5 text-slate-600">
                    <MapPin className="h-4 w-4" /> {room.building}
                  </p>
                  <p className="flex items-center gap-1.5 text-slate-600">
                    <Users className="h-4 w-4" /> Capacity: {room.capacity}
                  </p>
                  <p className="flex items-center gap-1.5">
                    {room.blocked ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-medium text-rose-700">
                        <Lock className="h-3.5 w-3.5" /> Blocked
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Open
                      </span>
                    )}
                  </p>
                </div>

                <h3 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-slate-700">
                  <Clock className="h-4 w-4" /> Existing bookings today
                </h3>
                {roomBookings.length === 0 ? (
                  <p className="text-sm text-slate-500">No bookings yet.</p>
                ) : (
                  <ul className="space-y-2">
                    {roomBookings.map((b) => (
                      <li
                        key={b.id}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
                      >
                        <div className="font-medium text-slate-800">
                          {fmt(b.start)} – {fmt(b.end)}
                        </div>
                        <div className="text-xs text-slate-500">{b.bookedBy}</div>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </section>
        </div>

        <footer className="mt-8 text-center text-xs text-slate-400">
          Day window: 00:00–24:00 ({MINUTES_PER_DAY_EXPORT} min). Sample data only.
        </footer>
      </div>
    </div>
  );
}

export default App;
