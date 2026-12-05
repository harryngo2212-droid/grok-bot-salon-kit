# DNS cutover runbook template (this file authorizes nothing)
Do not change DNS, accept invites, log in as the client, deploy, or remove noindex until the client's written OK and the operator's go-ahead are both in hand.

## Preconditions (all required)
1. Client's written OK to switch the live website.
2. Operator's go-ahead for this specific switch.
3. Business facts confirmed by the client (address, phone) and shown consistently on the new site.
4. Full DNS zone export from the registrar saved and compared with a public snapshot (public lookups miss unusual records).
5. Any "invitation from a web company" identified from a screenshot (no secret links). Accept only delegate access with no purchase rights; never accept a domain transfer or ownership change.
6. Rollback plan reviewed; old site left running until the rollback window ends.

## Option A (default): keep registrar DNS, change only web records
Add the apex and www as custom domains on the host; use the exact records the host shows; change only apex A (and www CNAME). Do not touch NS, SOA, MX, TXT.
## Option B: move nameservers to the host's DNS
Only if its zone features are needed; copy every record first.

## After cutover
HTTPS on apex and www; old-URL 301s; mail still delivering; search-console coverage; watch citations still showing an old address or phone for 14 days.
## Rollback
Restore the saved A/CNAME records from the pre-change zone export.
