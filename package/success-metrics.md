# Success metrics (real data only; if there's no source, the metric reads "no data", never an estimate)

Take a week-0 baseline before anything goes live. Each metric names its source, and the bot reports it as baseline → now, with dates.

| Metric | How it's measured | Source | Needs |
|---|---|---|---|
| Bookings per week | Count of booked appointments per week; new vs returning if the system shows it | Booking system calendar or reports | Booking staff login (read) |
| Online booking clicks | Clicks to the booking link from the site | Site analytics, or GBP "bookings" or website clicks | Analytics or GBP access |
| Google reviews | Count and average rating, weekly | GBP, or the public Maps listing | Public (read) |
| Review reply rate and time | % of reviews with an owner reply; median hours to reply | GBP review timestamps vs reply timestamps | GBP access |
| Inquiry first-response time | Median minutes from a customer message to the first reply sent | Message timestamps (email, DMs) vs the send time of the approved draft | Inbox access |
| Drafts accepted as-is | % of drafts approved without edits | Bot's own approval log | Built in |
| Owner/client minutes per week | Self-reported minutes spent on messages, reviews and posting, at baseline and monthly | A one-question check-in to the client | Client answer (it's self-reported, so label it that way) |
| Listing accuracy | Count of listings online with the wrong address or phone | Search for the old NAP strings | Public (read) |
| Search visibility | Impressions and clicks for the core queries | Google Search Console | Search Console access after cutover |
| Rebook / touch-up return rate | % of first-time clients who book the touch-up within the window | Booking system history | Booking access |

"Hours saved" is reported only as self-reported minutes (above) or as a measured count (drafts × the client's own stated minutes per reply). It's never a made-up multiplier.
