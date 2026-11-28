# SATR (ستر) — Product Brief

**Tagline:** Check before you trust. · **الشعار:** اتأكد قبل ما تثق.
**Status:** Approved for M1 · **Version:** 1.0

## 1. Mission

Help people understand digital threats before they become victims — in plain Arabic and English, without fear-mongering, and without pretending to certainty we do not have.

## 2. Principles (non-negotiable)

1. **Evidence over alarm.** Every verdict lists the indicators behind it and labels each as *confirmed evidence*, *heuristic pattern*, or *AI suspicion*.
2. **Never say "safe."** The strongest positive result is *"No warning signs found in what we checked. This does not guarantee safety."*
3. **Privacy by default.** Analysis is anonymous. Submitted content is not stored unless the user explicitly chooses to save it.
4. **We never open suspicious content.** No link is visited, previewed, or rendered as a clickable link; no HTML from user input is rendered.
5. **False positives are a harm.** Wording is careful ("resembles", "may be"), and lookalike-domain findings never become public accusations.
6. **Native, not translated.** Arabic is a first-class interface with RTL layout, its own copy, and a natural Egyptian-Arabic voice for explanations and advice. English is a complete, equally polished experience.
7. **Accessible from day one.** WCAG 2.2 AA as the baseline: keyboard use, visible focus, contrast, screen-reader semantics, readable text, and mobile-first layouts.
8. **Educational and community-focused.** The product teaches the user *why*, so they can recognize the next scam themselves.

## 3. Target users

| Persona | Need |
|---|---|
| Student / young adult | Quick check of a scholarship, internship, or "free gift" message |
| Job seeker | Confidence that a job post or recruiter isn't a fee or data scam |
| Everyday user | "Is this text or link trying to trick me?" in under a minute |
| Person who may have been scammed | Clear, calm, prioritized next steps (SATR SOS) |
| Community contributor | Report a scam so others can be warned (requires an account) |
| Moderator | Verify reports before they become public alerts |

Low digital literacy is the design constraint: short sentences, no jargon without a definition, one primary action per screen.

## 4. MVP feature scope (finalized)

| Feature | In MVP | Account needed? | Notes |
|---|---|---|---|
| **Message Analyzer** | ✅ | No | Pasted text; urgency, manipulation, money/credential requests, impersonation patterns |
| **Link Safety Checker** | ✅ | No | Lexical URL analysis; no network visits to the target; threat-intel lookups where terms allow |
| **Job & Opportunity Checker** | ✅ | No | Job posts, internships, scholarships, offers |
| **SATR SOS** | ✅ | No | Situation-based incident steps and official channels (see §6) |
| **Cyber Academy** | ✅ (basic) | Optional (progress saved only if logged in) | ~6 scenario lessons with quizzes; graded server-side |
| **Community reports** | ✅ (limited) | Yes | Submit, deduplicate, moderate, publish only after verification |
| **Moderation queue** | ✅ (limited) | Moderator role | Verify, reject, publish |
| **Scan history, dashboard, progress score, radar, trends** | ❌ Phase 2 | — | |
| **Browser sandbox, redirect expansion, WHOIS/RDAP age** | ❌ Phase 2 | — | Needs a security review first |

**Out of scope for MVP:** mobile apps, browser extensions, payments, public API, paid tiers, bank or government integrations.

## 5. Initial user journeys

**J1 — Check a message (anonymous).**
Home → "Check a message" → paste text → (optional) choose a language hint → Analyze → result: label, plain-language summary, indicator list with evidence type and explanation, advice, and "What you can do now" (links to SOS if relevant) → user can copy the result. Nothing is saved.

**J2 — Check a link (anonymous).**
Home → "Check a link" → paste URL → validation (scheme, length, credentials-in-URL) → result: parsed domain shown as text (Unicode and ASCII forms), indicators (e.g., lookalike of a known brand, shortener, excessive subdomains, IP address host, punycode), threat-intel status ("checked: no match" / "not checked" / "unavailable") → advice. The link is never opened.

**J3 — Check a job or opportunity (anonymous).**
Home → "Check a job" → paste post text and/or company/contact details → result: payment or fee requests, off-platform contact, unrealistic pay, pressure to act fast, unverifiable company, impersonation cues → advice on verifying through the official site.

**J4 — Something already went wrong (SATR SOS, anonymous).**
Home → "I think I've been scammed" → situation picker (see §6) → prioritized steps with timing ("in the next few minutes") → official channel directory → optional checklist that the user ticks off locally (never sent to us) → "I did this" is user-declared only; we never claim an action happened.

**J5 — Learn (anonymous or logged in).**
Academy → lesson with a realistic scenario → interactive choices → quiz → explanation → progress saved only if logged in.

**J6 — Report a scam (login required).**
Login → "Report" → choose type (message / link / job) → describe briefly (we warn users not to paste personal data) → automatic PII scrub → duplicate check → submitted (not public) → moderator review → published alert (only after verification) → reporter notified of outcome.

**J7 — Moderate (moderator role).**
Moderation queue → view sanitized report → evidence checklist → verify / reject with reason → publish or hold → audit log entry.

## 6. SATR SOS (incident-response flow)

**Purpose:** Calm, prioritized, situation-specific steps for someone who may already be a victim. Often the most valuable thing SATR does.

**Situations (MVP):**
1. I shared a one-time code (OTP) or PIN
2. I sent money or transferred funds
3. My account was taken over or I see logins I don't recognize
4. My password or card details may be exposed
5. I clicked a link or installed an app/file
6. I'm not sure — help me sort it out (short question flow)

**Rules for SOS content:**
- Steps are ordered by urgency and split into *Now (first 15 minutes)*, *Today*, *This week*.
- Each step explains *why*, in plain language.
- **Official contact channels:** we list only channel *types* and *where to find the official number* (e.g., "the number printed on the back of your card" or "the official app's help section"). We do **not** hardcode phone numbers for banks, telecoms, or governments, because they change and invented numbers are dangerous. Verified national channels are added in M6 only after verification from official sources, with a last-checked date.
- We never ask for account numbers, passwords, OTPs, or full card numbers in SOS.
- Wording: no blame, no panic. "This happens to many people, and acting quickly helps."
- The checklist is stored only in the browser's local storage, cleared on request, and never sent to the server.
- The page states: *SATR cannot take actions on your accounts or contact your bank for you.*

## 7. Risk engine (summary — details in `architecture.md`)

- Deterministic, explainable rules are the primary source of every result.
- Threat-intelligence matches are *confirmed evidence* and can raise the label.
- Claude (optional, feature-flagged) can add a *capped* AI-suspicion signal. It can never produce *High Risk* alone and is never shown as a verdict.
- Labels: **Low Suspicion**, **Suspicious**, **High Risk**. Each result includes a fixed disclaimer.

## 8. Success measures (MVP)

- Result comprehension: at least 80% of usability-test participants can explain the top indicator in their own words.
- Accessibility: zero axe-core violations on core pages; keyboard-only completion of J1–J4.
- Accuracy: measured against a labeled corpus (≥ 300 samples per analyzer before launch), with false-positive rate reported per category.
- Privacy: no submitted message or URL content in logs, analytics, or databases unless explicitly saved by the user.
