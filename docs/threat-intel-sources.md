# Threat-Intelligence Sources — Candidate Register

**Rule:** No provider is integrated until its current terms of service, rate limits, attribution requirements, and permitted use (commercial vs. non-commercial, public-facing vs. internal) are checked and recorded here. Terms are checked at milestone M4, not assumed.

| Source | What it offers | Terms check | Status |
|---|---|---|---|
| Google Safe Browsing (Lookup API) | URL reputation for phishing and malware | **Pending** — verify usage terms, quota, and public-product use at M4 | Candidate |
| URLhaus (abuse.ch) | Public feed of malware distribution URLs | **Pending** — verify current access requirements (an auth key may now be needed) and license at M4 | Candidate |
| OpenPhish | Phishing URL feed | **Pending** — verify whether the free feed is limited to non-commercial use | Candidate, likely paid for commercial use |
| PhishTank | Community phishing database | **Pending** — verify registration, API terms, and current availability | Candidate |
| VirusTotal | Multi-engine URL reputation | **Pending** — free public API terms restrict commercial and public-service use; likely requires a paid agreement for SATR | Candidate, likely excluded |

## Integration rules (once approved)
- Lookups go to fixed provider hostnames only.
- Only the URL's SHA-256 or its registrable domain is sent; never the full path or query string if the provider accepts hashes or domains.
- Results cached with a provider-appropriate TTL (default 6 hours; never beyond the provider's cache limit).
- Each provider's attribution is shown where its terms require it.
- Provider outage → result shows "not checked" with the reason, and the score is computed from other signals. Outage must never be presented as "clean."

## Free-tier budget
Prefer sources that are free to use under their terms for this purpose. Anything requiring a paid plan must be approved by the product owner before integration.
