# SATR — Technical Decisions, Risk Engine, and Security Boundaries

**Status:** Approved for M1 · Architecture Decision Records (ADRs) are append-only; superseded decisions are marked, not deleted.

## ADR-001 — Separate repository
SATR lives in its own repository (`satr`). It does not share code, configuration, or deployments with the Veloura storefront.

## ADR-002 — Stack
Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4 · shadcn/ui-style components (copied into the repo, not a runtime dependency) · Zod 4 for every boundary · Supabase (Postgres + Auth, RLS on every table) · Vitest · Playwright (from M10) · Vercel (Hobby tier for MVP) · Upstash Redis free tier for rate limits.

## ADR-003 — Locale routing
- Locales: `ar` (default) and `en`. Routes live under `app/[lang]/…`.
- `proxy.ts` redirects locale-less paths using the `satr-locale` cookie, then `Accept-Language`, falling back to `ar`. Users can switch language at any time; the choice is stored in a cookie (not personal data).
- `<html lang>` and `<html dir>` are set per locale. Arabic copy is authored separately, not machine-translated from English, and both dictionaries are type-checked against the same key shape.

## ADR-004 — Dependency install workaround
npm 10 on the build image crashes during peer resolution when Vitest's optional peers are present. `.npmrc` sets `legacy-peer-deps=true`. This disables automatic peer installation, so we pin versions exactly and rely on `npm ls` in CI to catch real conflicts. Revisit when the npm issue is fixed.

## ADR-005 — Version pinning
Dependencies are pinned to exact versions that were published at least 14 days before adoption. Upgrades go through a dedicated PR.

## ADR-006 — Security headers
- Static headers (HSTS, `X-Content-Type-Options`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` disabling camera/mic/geolocation, `X-Frame-Options: DENY`) are set in `next.config.ts`.
- A per-request nonce CSP is set in `proxy.ts`. Consequence: pages render dynamically. This is accepted because the analyzers are dynamic anyway.

## ADR-007 — AI provider abstraction
`AIProvider` interface in `lib/ai/`. Claude is the first adapter. AI is off unless `SATR_AI_ENABLED=true`. It receives redacted text inside a delimited data block, must return a Zod-validated schema, has a hard timeout, and can contribute only capped AI-suspicion indicators.

## ADR-008 — Anonymous use and abuse prevention
Analyzers, SOS, and Academy content are available without login. Rate limits use Upstash keyed by a salted hash of the client IP (from the platform-set header only) plus a random anonymous cookie. Limits are per route; AI routes have stricter limits than deterministic ones. Login is required only for community reports, saved Academy progress, and moderation.

## ADR-009 — Data retention
Default: analysis input is held in memory for the request and discarded. Only aggregate, non-content counters are kept (for example, "urgency pattern fired", with no timestamp linked to a user). Details in `privacy-and-data.md`.

## Risk engine

### Inputs
Normalized text (Unicode NFKC, bounded length), parsed URL (if any), optional context (language hint, claimed sender or company), and optional AI result (only when enabled).

### Pipeline
1. **Validate** (Zod): length caps, allowed characters, no control characters.
2. **Normalize** and **redact** (PII masking for display and any AI call).
3. **Detectors** (pure functions), each emitting `Indicator` objects:
   ```ts
   type Indicator = {
     id: string;              // stable, e.g. "url.lookalike_brand"
     category: "urgency" | "financial" | "credentials" | "impersonation" | "url" | "domain" | "job" | "manipulation" | "threat_intel" | "community" | "ai";
     evidence: "confirmed" | "heuristic" | "ai_suspicion";
     weight: number;          // configured, versioned
     contribution: number;    // weight after category cap
     titleKey: string;        // i18n key (ar + en)
     explanationKey: string;  // i18n key (ar + en)
     evidenceSnippet?: string; // short, redacted, only when needed to explain
   };
   ```
4. **Score**: sum of contributions, with per-category caps and an AI cap (e.g., 20 points).
5. **Label**: `score ≥ 60` → **High Risk**; `25–59` → **Suspicious**; `< 25` → **Low Suspicion**.
6. **Overrides**: a `confirmed` threat-intel match forces at least **High Risk**. A `community` verified report forces at least **Suspicious**. Neither can be *lowered* by other signals.
7. **Output**: `{ label, score, indicators[], advice[], limits[], disclaimer }`. `limits` states what we could not check (for example, "We did not visit the link" or "Threat-intel lookup unavailable").

### Rules
- Every indicator has a test case in the labeled corpus.
- Weights live in one versioned config file (`lib/analysis/config/weights.v1.ts`). Changes require a corpus re-run and a changelog entry.
- The engine is pure: no network, no database, no AI. The engine must produce a valid result when the AI and threat-intel layers are disabled.

### Limitations (shown to users where relevant)
- Pattern matching produces false positives (e.g., a real bank alert that uses urgency) and false negatives (novel scams, well-written text).
- Lexical URL checks cannot see where a link really goes if it redirects.
- Threat-intel sources lag behind new campaigns.
- Brand-lookalike detection covers a curated list only.
- Arabic and English dictionaries are versioned and incomplete; dialect variation will cause misses.
- AI output can be wrong, confident, and manipulable.

## Security boundaries

| Boundary | Rule |
|---|---|
| Browser ↔ server | All inputs validated by Zod on the server, even if validated on the client. |
| Server ↔ target URLs | **No outbound request to any user-supplied host.** No fetch, DNS-over-HTTP to target, preview, or redirect follow. |
| Server ↔ threat-intel providers | Fixed hostnames only; timeouts; responses validated; only URL hashes or domains are sent, never message text; reviewed terms per provider. |
| Server ↔ Claude | Redacted text only; delimited as data; schema-bound output; no tools; no user identifiers; no content logged. |
| Rendering | User-supplied text is rendered as text only. No markdown, no HTML, no `dangerouslySetInnerHTML` anywhere in SATR. Links from input are displayed, never linkified. |
| Client secrets | Only `NEXT_PUBLIC_*` values reach the browser. Service-role keys and API keys live in server-only modules (`import "server-only"`). |
| Database | RLS deny-by-default. Service role is used only in server code paths that have already authorized the request. |
| Auth | Supabase Auth; server checks session on every protected route; role checks for moderator actions. |
| Rate limits | AI and analysis routes limited per IP-hash and anonymous ID; reports limited per account. |
| Logs | Never log request bodies, message text, URLs with query strings, or Authorization headers. |
| Dependencies | Lockfile committed; `npm audit` in CI; no dependencies that run install scripts without review. |
