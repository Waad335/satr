# SATR — Privacy and Data Handling

**Principle:** collect nothing we don't need, keep nothing we don't need, and never make the user's content a product feature without their explicit choice.

## What we process, and for how long

| Data | Purpose | Stored? | Retention |
|---|---|---|---|
| Text, URLs, or job details submitted for analysis | Produce the result | **No** (in-memory for the request) | Request lifetime |
| Aggregate counters (e.g., total analyses per day, by type) | Operate and improve the product | Yes, no content, no user link | 90 days |
| Anonymous session ID (random, httpOnly cookie) | Rate limiting, Academy progress for anonymous use (not persisted) | Cookie only | Session |
| Rate-limit counters | Abuse prevention | Upstash, keyed by salted IP hash | Window (minutes to 1 day) |
| Language cookie | Remember language choice | Browser | 1 year |
| Account (email, display name) | Reports, progress, moderation | Supabase Auth + `profiles` | Until deletion |
| Community report | Public warning after verification | `community_reports` | Until removed or retained for moderation audit |
| Saved scan content | Only if user opts in per item | `scan_contents` (Phase 2 use) | 30 days, or until deleted |
| SOS checklist | Helping the user track steps | **Browser local storage only** | Until the user clears it |

## Principles by feature

- **Anonymous analysis:** no account, no stored content, no identifier beyond the rate-limit salt hash.
- **Redaction before anything leaves our server** (including AI calls and threat-intel calls): phone numbers, email addresses, IBANs, card-like numbers, national-ID-like numbers, and one-time-code-like numbers are masked.
- **Community reports:** the reporter is never shown publicly. The report text is limited to 500 characters, is PII-scrubbed on submit, and users see a warning not to include personal data. Moderators see the scrubbed text only.
- **Academy progress:** stored only for logged-in users; anonymous progress stays in the browser.
- **Logs and error tracking:** no bodies, no message text, no URL query strings. Any error reporting tool (if added) must have scrubbing enabled before use.
- **Analytics:** no third-party analytics in MVP. If added later, it requires a consent banner and a privacy-policy update.
- **Third parties:** Claude (only when AI is enabled; redacted input; provider data-use terms reviewed before enabling), threat-intel providers (domain or URL-hash lookups only), Supabase, Upstash, Vercel. Each listed in the privacy policy.

## User rights (MVP)
- Export and deletion of account data on request (manual process at MVP; self-service in Phase 2).
- Deleting a report removes it from public view immediately.
- Users can clear browser-stored data at any time.

## Open items before launch
- Legal review of the privacy policy and terms (the drafts in M1 are placeholders, **not legal advice**).
- Confirm the retention schedule with the chosen hosting region.
