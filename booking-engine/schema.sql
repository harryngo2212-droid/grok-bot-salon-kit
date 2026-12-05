-- DRAFT D1 schema for the v1 Worker (not deployed, not created anywhere).
-- Times are UTC epoch ms; studio tz = America/New_York.
CREATE TABLE services (
  id TEXT PRIMARY KEY, cat TEXT, name_en TEXT, name_vi TEXT,
  price_cents INTEGER, duration_min INTEGER, buffer_min INTEGER,
  needs_consult INTEGER DEFAULT 0, active INTEGER DEFAULT 1, confirmed INTEGER DEFAULT 0
);
CREATE TABLE working_hours ( weekday INTEGER PRIMARY KEY, open_hhmm TEXT, close_hhmm TEXT ); -- NULL = closed
CREATE TABLE clients (
  id TEXT PRIMARY KEY, name TEXT, phone TEXT, email TEXT, lang TEXT, contact_pref TEXT,
  sms_opt_in_at INTEGER, created_at INTEGER
);
CREATE TABLE bookings (
  id TEXT PRIMARY KEY, client_id TEXT REFERENCES clients(id), service_id TEXT REFERENCES services(id),
  start_utc INTEGER NOT NULL, end_utc INTEGER NOT NULL, buffer_min INTEGER NOT NULL,
  status TEXT CHECK (status IN ('pending','approved','declined','cancelled','no_show','done')),
  notes TEXT, created_at INTEGER, updated_at INTEGER
);
CREATE INDEX bookings_start ON bookings(start_utc);
CREATE TABLE blocks ( id TEXT PRIMARY KEY, start_utc INTEGER, end_utc INTEGER, reason TEXT );
-- Health intake + consent kept separate from bookings, access-logged, retention policy TBD.
CREATE TABLE intake_forms ( id TEXT PRIMARY KEY, client_id TEXT, booking_id TEXT, form_version TEXT, answers_json TEXT, signed_name TEXT, signed_at INTEGER );
CREATE TABLE photo_consent ( id TEXT PRIMARY KEY, client_id TEXT, channels TEXT, face_shown INTEGER, signed_at INTEGER, revoked_at INTEGER );
CREATE TABLE outbox ( id TEXT PRIMARY KEY, at INTEGER, to_addr TEXT, channel TEXT, body TEXT, status TEXT ); -- stub until a provider is approved
