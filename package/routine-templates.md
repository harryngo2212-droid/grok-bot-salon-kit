# Routine templates (placeholders: {slug} {owner_tz} {studio_tz} {open_days} {open_time} {booking_system})

Every routine ends with a receipt (runs, passed, repairs, keep/fix/retire) and the line "Sent/published: 0". None send anything.

1. **ledger-check**: weekdays 9:00 AM {owner_tz}. Read `PROJECT.md` in the client folder. Surface items that are blocked, older than 5 days, or waiting on the owner or client, plus the next gate. If nothing changed, say "nothing changed".
2. **preview-health**: Mondays 9:00 AM {owner_tz}, until cutover. Check the preview URL's status code, that noindex is present in both the meta tag and the header, broken links and images, and that the sitemap parses. Read-only.
3. **cutover-watch**: daily for 14 days after cutover, then weekly. Check HTTPS on apex and www, the old-URL 301s, mail still delivering (per the client), Search Console coverage, and any citation still showing an old address or phone from the profile's "never publish" list.
4. **inbox-drafts**: {open_days} at open+30 min and mid-afternoon, in {studio_tz}. Read new inquiries, DMs and reviews since the last run, and draft one reply each from the approved wording set.
5. **follow-up-queue**: {open_days} at open, in {studio_tz}. Read yesterday's finished services from {booking_system} (read-only), and draft an aftercare check (day 1–2) and a touch-up or rebook reminder at the profile's window.
6. **weekly-digest**: Fridays 4:00 PM {owner_tz}. Cover project status, reviews pending reply, a draft 2–3 post content plan from consented photos only, the metrics delta (success-metrics.md, real data only), and the routine receipts.
