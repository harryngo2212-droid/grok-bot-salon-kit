# Onboarding checklist (who: **O** = operator = the person running the bot service, **B** = the client bot, **C** = the client)

## Phase 0: owner's desk (owner's accounts only; the client is not contacted by the bot)
- [ ] B: create `clients/<slug>/client-profile.md` from the template, filling public facts with sources. Unknowns are `[ASK]`.
- [ ] B: build `bot/PROJECT.md`. Every open item gets an owner and a next step.
- [ ] B: list fact conflicts across the site, listings and socials (address, phone, services, timing).
- [ ] B: draft ONE intake message containing only the `[ASK]` questions. **O** sends it.
- [ ] B: site rebuild or cleanup on a noindexed preview. SEO pack: titles, schema, FAQ, redirects, sitemap.
- [ ] B: domain cutover runbook staged, with the DNS record inventory.
- [ ] B: starter wording set (inquiry replies, aftercare check, rebook reminder, review ask, review replies, consent form), drafted.
- [ ] B: week-0 metrics baseline from public data (review count and rating, listing accuracy). Mark the rest "needs access".
- [ ] O: run the 5 tests (the five acceptance tests in the bot design doc) in text-trial mode, then approve or repair the rules.

## Phase 1: client's accounts linked (the bot drafts, the owner approves, the client confirms)
- [ ] C: answer the intake. The bot updates the profile, marking facts `confirmed` with a date.
- [ ] C: sign in to their own accounts (email, Google listing, socials, booking system staff login). No passwords in chat.
- [ ] C: approve the wording set once. Approve the consent form, and start the consent log.
- [ ] O + C: written OK for the cutover. B: run it with O's approval, then turn on cutover-watch.
- [ ] B: inbox-drafts on probation (3 runs, then 5 clean runs before scheduling). O approves each draft.
- [ ] B: Google listing NAP matches the site. Duplicate or old listings are flagged.

## Phase 2: client runs it
- [ ] O: transfer or share the bot (or keep it as a service, per agreement). Move the hosting and domain accounts to the client.
- [ ] O: remove the owner's connectors from the bot. The client becomes the approver.
- [ ] C: approves drafts per item. follow-up-queue and weekly-digest are on.
- [ ] B: monthly results report (success-metrics.md) against the week-0 baseline.
- [ ] O: decide whether to export a template (after 2 clean weeks).
