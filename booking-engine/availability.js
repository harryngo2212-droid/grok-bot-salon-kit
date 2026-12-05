// Availability engine — pure functions, no DOM, no storage.
// Runs in the browser (static v0) and in Node tests; meant to be reused as-is in a Worker later.
// KIT NOTE: set STUDIO_TZ and SAMPLE_HOURS per client. Tests assume America/New_York; edit them when you change the zone.
// All instants are UTC epoch milliseconds. Studio wall-clock times are interpreted in STUDIO_TZ.

export const STUDIO_TZ = 'America/New_York';

// SAMPLE [CONFIRM]: Mon–Sat 10:00–18:00 ET, Sunday closed. 0 = Sunday.
export const SAMPLE_HOURS = {
  0: null,
  1: ['10:00', '18:00'], 2: ['10:00', '18:00'], 3: ['10:00', '18:00'],
  4: ['10:00', '18:00'], 5: ['10:00', '18:00'], 6: ['10:00', '18:00'],
};

export const DEFAULT_RULES = {
  slotStepMin: 30,        // start times offered every 30 min [CONFIRM]
  minNoticeMin: 12 * 60,  // no same-evening surprises: 12 h notice [CONFIRM]
  maxDaysAhead: 60,       // booking window [CONFIRM]
};

const MIN = 60_000;

// Offset (ms) of tz from UTC at a given instant, e.g. -5h for EST, -4h for EDT.
export function tzOffsetMs(utcMs, tz = STUDIO_TZ) {
  const dtf = new Intl.DateTimeFormat('en-US', {
    timeZone: tz, hourCycle: 'h23',
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  });
  const p = Object.fromEntries(dtf.formatToParts(new Date(utcMs)).map(x => [x.type, x.value]));
  const asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  return asUtc - Math.floor(utcMs / 1000) * 1000;
}

// Studio wall-clock 'YYYY-MM-DD' + 'HH:MM' -> UTC ms (handles DST).
export function zonedToUtc(dateStr, timeStr, tz = STUDIO_TZ) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const [hh, mm] = timeStr.split(':').map(Number);
  const guess = Date.UTC(y, m - 1, d, hh, mm);
  let utc = guess - tzOffsetMs(guess, tz);
  utc = guess - tzOffsetMs(utc, tz); // second pass settles DST edges
  return utc;
}

// UTC ms -> { date:'YYYY-MM-DD', time:'HH:MM', weekday:0-6 } in studio tz.
export function utcToZoned(utcMs, tz = STUDIO_TZ) {
  const local = new Date(utcMs + tzOffsetMs(utcMs, tz));
  const pad = n => String(n).padStart(2, '0');
  return {
    date: `${local.getUTCFullYear()}-${pad(local.getUTCMonth() + 1)}-${pad(local.getUTCDate())}`,
    time: `${pad(local.getUTCHours())}:${pad(local.getUTCMinutes())}`,
    weekday: local.getUTCDay(),
  };
}

export function weekdayOf(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function addDays(dateStr, n) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return t.toISOString().slice(0, 10);
}

// Interval a booking/block occupies on the calendar: [start, end + buffer).
export function occupied(item) {
  return [item.startUtc, item.endUtc + (item.bufferMin || 0) * MIN];
}

// Bookings that hold time: pending and approved. Declined/cancelled free the slot.
export const HOLDING = new Set(['pending', 'approved']);

function overlaps(a0, a1, b0, b1) { return a0 < b1 && b0 < a1; }

/**
 * Open start times for one service on one studio date.
 * service: { durationMin, bufferMin }
 * busy:    array of { startUtc, endUtc, bufferMin?, status? } (bookings and blocks)
 * Rules: appointment itself must fit inside working hours (start >= open, start+duration <= close).
 * The cleanup buffer may run past closing, but must not collide with the next booking.
 */
export function slotsForDay({ dateStr, service, busy = [], nowUtc = Date.now(),
                              hours = SAMPLE_HOURS, rules = DEFAULT_RULES, tz = STUDIO_TZ }) {
  const h = hours[weekdayOf(dateStr)];
  if (!h) return [];
  const open = zonedToUtc(dateStr, h[0], tz);
  const close = zonedToUtc(dateStr, h[1], tz);
  const dur = service.durationMin * MIN;
  const buf = (service.bufferMin || 0) * MIN;
  const earliest = nowUtc + rules.minNoticeMin * MIN;
  const latestDay = addDays(utcToZoned(nowUtc, tz).date, rules.maxDaysAhead);
  if (dateStr > latestDay) return [];

  const holding = busy.filter(b => !b.status || HOLDING.has(b.status)).map(occupied);
  const out = [];
  for (let s = open; s + dur <= close; s += rules.slotStepMin * MIN) {
    if (s < earliest) continue;
    const mine = [s, s + dur + buf];
    if (holding.some(([b0, b1]) => overlaps(mine[0], mine[1], b0, b1))) continue;
    out.push({ startUtc: s, endUtc: s + dur, label: utcToZoned(s, tz).time });
  }
  return out;
}

// Final server-side style check before accepting a request (guards against double booking races).
export function canBook({ startUtc, service, busy, nowUtc = Date.now(), hours = SAMPLE_HOURS,
                          rules = DEFAULT_RULES, tz = STUDIO_TZ }) {
  const { date } = utcToZoned(startUtc, tz);
  return slotsForDay({ dateStr: date, service, busy, nowUtc, hours, rules, tz })
    .some(s => s.startUtc === startUtc);
}
