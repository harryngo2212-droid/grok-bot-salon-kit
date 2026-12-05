import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slotsForDay, canBook, zonedToUtc, utcToZoned, tzOffsetMs } from './availability.js';

const svc = { durationMin: 120, bufferMin: 30 };
// "now" far before test dates so min-notice doesn't interfere; window large enough.
const NOW = zonedToUtc('2026-11-20', '09:00');
const rules = { slotStepMin: 30, minNoticeMin: 12 * 60, maxDaysAhead: 400 };
const labels = r => r.map(s => s.label);

test('ET conversion handles EST and EDT', () => {
  assert.equal(tzOffsetMs(zonedToUtc('2026-12-01', '12:00')), -5 * 3600e3);
  assert.equal(tzOffsetMs(zonedToUtc('2026-07-01', '12:00')), -4 * 3600e3);
  assert.equal(new Date(zonedToUtc('2026-12-01', '10:00')).toISOString(), '2026-12-01T15:00:00.000Z');
  assert.equal(new Date(zonedToUtc('2026-07-01', '10:00')).toISOString(), '2026-07-01T14:00:00.000Z');
  assert.deepEqual(utcToZoned(Date.parse('2026-12-01T15:00:00Z')), { date: '2026-12-01', time: '10:00', weekday: 2 });
});

test('DST switch days still open at 10:00 ET', () => {
  // 2027-03-14 is a Sunday (closed); check Monday after, and Sat before fall-back 2026-10-31... use 2027 dates
  const r = slotsForDay({ dateStr: '2027-03-15', service: svc, nowUtc: NOW, rules });
  assert.equal(r[0].label, '10:00');
  assert.equal(new Date(r[0].startUtc).toISOString(), '2027-03-15T14:00:00.000Z');
});

test('respects working hours and duration (appointment ends by 18:00)', () => {
  const r = slotsForDay({ dateStr: '2026-12-01', service: svc, nowUtc: NOW, rules });
  assert.equal(r[0].label, '10:00');
  assert.equal(r.at(-1).label, '16:00'); // 16:00 + 2h = 18:00
  assert.ok(!labels(r).includes('16:30'));
  assert.equal(r.length, 13);
});

test('closed on Sunday', () => {
  assert.equal(slotsForDay({ dateStr: '2026-11-29', service: svc, nowUtc: NOW, rules }).length, 0);
});

test('no double booking: existing booking + buffer blocks overlapping starts', () => {
  const b = { startUtc: zonedToUtc('2026-12-01', '12:00'), endUtc: zonedToUtc('2026-12-01', '14:00'), bufferMin: 30, status: 'approved' };
  const r = labels(slotsForDay({ dateStr: '2026-12-01', service: svc, busy: [b], nowUtc: NOW, rules }));
  // new 2h+30m must finish before 12:00 -> latest start 09:30 (before open) ... so 10:00 blocked too (10:00-12:30 overlaps)
  assert.ok(!r.includes('10:00'));
  assert.ok(!r.includes('11:30'));
  assert.ok(!r.includes('13:30'));
  assert.ok(!r.includes('14:00'));     // existing buffer runs to 14:30
  assert.ok(r.includes('14:30'));
  assert.ok(r.includes('09:30') === false);
});

test('buffer of the NEW service is respected before the next booking', () => {
  const b = { startUtc: zonedToUtc('2026-12-01', '14:00'), endUtc: zonedToUtc('2026-12-01', '15:00'), bufferMin: 0, status: 'pending' };
  const r = labels(slotsForDay({ dateStr: '2026-12-01', service: svc, busy: [b], nowUtc: NOW, rules }));
  assert.ok(r.includes('11:30'));  // 11:30-13:30 + 30 buffer = 14:00 OK
  assert.ok(!r.includes('12:00')); // 12:00-14:00 + buffer 14:30 collides
});

test('declined/cancelled bookings free the slot; blocks hold it', () => {
  const s = zonedToUtc('2026-12-01', '10:00'), e = zonedToUtc('2026-12-01', '12:00');
  const declined = labels(slotsForDay({ dateStr: '2026-12-01', service: svc, busy: [{ startUtc: s, endUtc: e, status: 'declined' }], nowUtc: NOW, rules }));
  assert.ok(declined.includes('10:00'));
  const blocked = labels(slotsForDay({ dateStr: '2026-12-01', service: svc, busy: [{ startUtc: s, endUtc: e }], nowUtc: NOW, rules }));
  assert.ok(!blocked.includes('10:00'));
});

test('minimum notice and max days ahead', () => {
  const now = zonedToUtc('2026-12-01', '08:00');
  const today = labels(slotsForDay({ dateStr: '2026-12-01', service: svc, nowUtc: now, rules }));
  assert.equal(today.length, 0); // 12 h notice -> earliest 20:00, after close
  const far = slotsForDay({ dateStr: '2027-03-01', service: svc, nowUtc: now, rules: { ...rules, maxDaysAhead: 60 } });
  assert.equal(far.length, 0);
});

test('canBook rejects a second request for a taken slot (double booking race)', () => {
  const start = zonedToUtc('2026-12-02', '10:00');
  const first = { startUtc: start, endUtc: start + 120 * 60e3, bufferMin: 30, status: 'pending' };
  assert.equal(canBook({ startUtc: start, service: svc, busy: [], nowUtc: NOW, rules }), true);
  assert.equal(canBook({ startUtc: start, service: svc, busy: [first], nowUtc: NOW, rules }), false);
  assert.equal(canBook({ startUtc: zonedToUtc('2026-12-02', '10:15'), service: svc, busy: [], nowUtc: NOW, rules }), false); // off-grid
});
