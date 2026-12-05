# Using this kit with Grok Bot and Grok Build

## With Grok Bot (no code)
1. Create a new bot. Paste `bot/small-studio-desk.SKILL.md` as its instructions, or `bot/vi-salon-assistant.md` if the owner works in Vietnamese.
2. Fill in `package/client-profile.template.md` with the studio's public facts. Leave `[ASK]` where you do not know.
3. Send the owner one message with only the `[ASK]` questions from `package/intake-questionnaire.md`.
4. Run Phase 0 of `package/onboarding-checklist.md`. The bot drafts, the owner approves every message.
5. Turn on routines from `package/routine-templates.md` only after 5 clean manual runs.

Rule that never changes: the bot drafts and a person approves. The bot never sends, posts, books, cancels or charges.

## With Grok Build (code)
The booking engine in `booking-engine/` is plain JavaScript with no dependencies. Ask Grok Build to:
- set `STUDIO_TZ` and the opening hours for a new studio, then update the tests;
- wire `slotsForDay` and `canBook` into a booking page or a Worker (see `booking-engine/schema.sql` for a draft database);
- add services from the owner's confirmed price list in place of `sample-services.js`.

Run the tests with `npm test` (Node 18 or newer).

## Making it Vietnamese-first
Every customer-message template in `templates/wording-set.md` has English and Vietnamese. Have a native speaker review the Vietnamese before it goes to a real customer. The kit says so on purpose: drafts are drafts.
