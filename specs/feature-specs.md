# Reusable features for salon, brow, PMU, lash and nail studios (client-neutral)

Each came from a studio site build, preview-tested on phone and desktop. Rule for all: use only facts the studio has confirmed (prices, windows, services). If a fact is unknown, show nothing and mark `[CONFIRM]`.

## 1. Touch-up and healing planner
Client picks a service and appointment date and sees: her healing timeline, the touch-up window, what the touch-up costs on a given date (price tiers by elapsed time, for example discount tiers for existing clients and a new-client price after a cutoff), and an add-to-calendar file. Parameters: service list, tier table, window weeks, healing days per service. Cuts "how much is my touch-up" messages. Needs: studio's confirmed tier table and window. Status: built and tested in the source site (phone 390px and desktop 1280px, 0 JS errors); needs parametrizing before reuse.

## 2. Find your look
Short quiz that gives a first-timer a service suggestion, the real total cost and healing time in about 10 seconds. Never recommends a service the studio has not confirmed offering. Status: built in source site.

## 3. FAQ search
Searchable Q&A page with the studio's approved answers. Status: built in source site.

## 4. Native booking request form
On-site request form (not a booking): service, preferred times, contact. The booking system stays the source of truth; a request is not a confirmed appointment or a payment. Needs a real POST endpoint, not a mailto link. Status: preview in source site.

## 5. Gallery with healing stages
Photos grouped by healing stage, only with a consent-log row per photo (photo id, channels, face shown y/n, date, revocation). Status: staged.

## 6. Reviews, referrals and rebooking drafts
- Review ask: same message and same official link to every finished client, or to no one. No incentive, no rating or wording requests, no asking only happy clients, no pressure in the studio.
- Referral thank-you is separate from reviews and never tied to them; needs owner's written OK and amounts before it is advertised.
- Rebooking and aftercare reminders use confirmed price tiers only; the owner sends from her own tools.
See `review-and-rebooking-drafts.md`.

## 7. Gift cards (staged)
Page that explains how to give a session as a gift. Payment through the studio's usual methods; a request is not a payment. Staged placeholders stay out of live-style copy until confirmed.

## 8. Site and listing launch pack
Noindexed preview, SEO pack (titles, schema, FAQ, redirects, sitemap), domain cutover runbook with a DNS inventory, Google listing name/address/phone matching the site, duplicates flagged.

## 9. Booking-system replacement notes
When a client wants to drop a paid booking tool: list what it does for them (reminders, deposits, calendar) and replace it only after those are covered. Never cancel a subscription without the owner's yes.
