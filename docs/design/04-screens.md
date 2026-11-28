# 04 — Screens

Wireframes use these conventions: `[ ]` controls, `( )` text placeholders, `▢` image or illustration. Each screen lists the mobile layout first (360px), then desktop (1280px). Arabic is the default and mirrors the layout; content is shown in EN with AR equivalents where wording differs materially.

---

## Screen 1 — Landing / Homepage

**Purpose:** in five seconds, a stranger understands that SATR checks suspicious messages, links, and job offers; can start a check immediately; and feels that the product is private and careful.

**Primary action:** paste a message and check. **Secondary:** check a link or job; open SOS.

**Layout (mobile, 360px)**

```
┌──────────────────────────────┐
│ [SATR|ستر]        [EN|ع] [☰] │
├──────────────────────────────┤
│ Before you trust, verify.    │  eyebrow (body-sm, text-muted)
│ Not sure about a message,    │  h1 display-mobile 34/1.2
│ link, or job? Check it first.│
│ SATR shows the warning signs │  body-lg
│ and explains why. We never   │
│ open links for you.          │
│ ┌──────────────────────────┐ │
│ │ Paste a message here…    │ │  textarea 5 rows, dir=auto
│ │                          │ │
│ │ 🔒 Not saved. No account │ │  privacy line (small)
│ │ needed.                  │ │
│ │            [ Check it ]  │ │  primary, full width
│ └──────────────────────────┘ │
│ Or check:                    │
│ [ ✉ Message ] [ 🔗 Link ]    │  chips, 2 per row
│ [ 💼 Job or opportunity ]    │
│                              │
│ ┌──────────────────────────┐ │  SOS strip (tinted surface)
│ │ 🛟 Think you've been     │ │
│ │ scammed?   [ Get steps ] │ │
│ └──────────────────────────┘ │
│ How SATR works (4 items,     │
│ stacked, each: icon + title) │
│ Radar preview (2 alerts +    │
│ "See all alerts")            │
│ Academy preview (1 lesson    │
│ card with time estimate)     │
│ Footer: privacy · about ·    │
│ disclaimer                   │
└──────────────────────────────┘
```

**Layout (desktop, 1280px)** — see [08-homepage.md](08-homepage.md) and the concept at [concept/](concept/) for the recommended composition: two-column hero (headline left, input panel right in RTL mirror), then a three-column entry row, then a two-column "How SATR works" and privacy block, then radar and academy previews side by side.

**Content blocks, in order**

1. Hero: eyebrow (tagline), headline, subheadline.
2. Input panel: textarea, privacy line, "Check it" button.
3. Entry chips: message, link, job.
4. SOS strip.
5. Principles: four short statements (show reasons · never "safe" · privacy first · we never open links).
6. Radar preview: latest verified alerts (up to two), or the empty state.
7. Academy preview: one recommended lesson with length and difficulty.
8. Footer.

**States:** empty input (button disabled, see 05 §2.1); typing (counter appears after 80% of limit); submit with no text (inline message, not a disabled-only button, see 05); radar empty (honest message, see Screen 8).

**Accessibility:** single `h1`; the textarea has a visible label ("Paste the message you received"), not only a placeholder; the privacy line is linked to the textarea with `aria-describedby`; the SOS strip has an `aria-label` for the whole region.

**Copy:**
- EN H1: "Not sure about a message, link, or job? Check it first."
- AR H1: "مش متأكد من رسالة أو لينك أو شغلانة؟ اتأكد الأول."

---

## Screen 2 — Message Scam Analyzer

**Purpose:** a person pastes a text, DM, email, or SMS and gets a clear, explained answer.

**Primary action:** check. **Secondary:** clear; load a sample (for learning).

**Layout (mobile)**

```
┌──────────────────────────────┐
│ ← Home                       │  breadcrumb-lite
│ Check a message              │  h1
│ Paste the text you received. │  body-lg
│ ┌──────────────────────────┐ │
│ │ textarea (min 6 rows)    │ │  label above; dir=auto
│ │                          │ │
│ │                  0 / 5000│ │  counter (appears at 80%)
│ └──────────────────────────┘ │
│ 🔒 We don't save this text.  │  privacy line + "How this works" link
│ Where did it come from?      │  optional select: SMS / WhatsApp /
│ [ Choose (optional) ▾ ]      │  email / social / other
│ [ Check the message ]        │
│ [ Try a sample ]  [ Clear ]  │  secondary
│ ─────────── result region ───│
│ (Screen 5)                   │
│ ─────────────────────────────│
│ Other checks: Link · Job     │  entry cards
└──────────────────────────────┘
```

**Desktop (1280):** input column (560px) on the left (LTR) or right (RTL); result column (560px) fills the other side after submit. Before submit, the result column shows a calm illustration and a short "What we look for" list (urgency, money requests, personal details, impersonation, unusual links).

**Content above the input (learning):** a disclosure "What we look for" (collapsed by default) listing five plain-language signs with an example each.

**Optional context field:** choosing the source tailors advice (for example, bank SMS vs. chat message). It is never required.

**Accessibility:** label, help text, and character count linked with `aria-describedby`; result region is `role="region"` with `aria-live="polite"` announcing only the label and count of signs, not every sentence.

---

## Screen 3 — Link Safety Checker

**Purpose:** a person pastes a web address and learns what the address is doing, without visiting it.

**Primary action:** check link. **Secondary:** clear; paste from clipboard (if permitted).

**Layout (mobile)**

```
┌──────────────────────────────┐
│ Check a link                 │
│ Paste the full web address.  │
│ ┌──────────────────────────┐ │
│ │ https://…                │ │  input type=url, dir=ltr,
│ │                          │ │  mono font, inputmode=url
│ └──────────────────────────┘ │
│ We don't open this link.     │  privacy + safety line
│ [ Check the link ]           │
│ ── result ──                 │
│ Domain (mono, LTR):          │
│ paypa1-secure.example.com    │  show punycode if IDN
│ [Copy domain]                │  never a clickable link
└──────────────────────────────┘
```

**Result additions:** a "What the address looks like" block showing the **registrable domain** highlighted (the part that matters most), the subdomain muted, and the path muted. Example: `paypa1-secure.` (muted) `example.com` (bold) `/login` (muted). Highlighting the real domain teaches users to read URLs.

**Threat-intelligence line:** "Checked against known phishing lists: no match" / "Not checked: lookup unavailable right now" / "Checked: matched a known list" (confirmed tag). Never "clean" or "safe".

**Safety copy:** "We don't visit this link. Don't open it to check it; use the official app or type the bank's address yourself."

**Accessibility:** the URL is displayed as text, selectable, with `dir="ltr"` and `<bdi>` wrapping inside Arabic sentences; no link element points to the submitted URL.

---

## Screen 4 — Job & Opportunity Checker

**Purpose:** a person checks a job, internship, scholarship, or "work from home" offer before sharing data or paying anything.

**Primary action:** check the post. **Secondary:** add details (company, contact, website); clear.

**Layout (mobile)**

```
┌──────────────────────────────┐
│ Check a job or opportunity   │
│ Paste the post or message.   │
│ ┌──────────────────────────┐ │
│ │ textarea                 │ │
│ └──────────────────────────┘ │
│ ▸ Add details (optional)     │  disclosure: company name,
│   Company · Website · Contact│  website, where you saw it
│ 🔒 Not saved.                │
│ [ Check the opportunity ]    │
│ ── result ──                 │
└──────────────────────────────┘
```

**Result emphasis:** payment or fee requests, personal data requests before an interview, off-platform contact (chat apps), unrealistic pay, pressure to act fast, unverifiable company. Each sign links to a "How to verify this" step (for example, "Search the company's official site and find the same role there").

**Accessibility and tone:** avoid judging the company. Use "this post asks for…" rather than "this company is a fraud".

---

## Screen 5 — Analysis Result (shared by Screens 2–4)

**Purpose:** explain the verdict, the reasons, the limits, and what to do next, in one scannable panel.

**Anatomy (top to bottom)**

1. **Verdict row:** risk icon + label (Low suspicion · Suspicious · High risk · Uncertain). Text, icon, and soft background; never color alone.
2. **One-sentence summary:** plain language, specific to what was found.
3. **Why we flagged this:** up to five indicator items. Each item: title, one-line explanation, evidence tag (Confirmed · Pattern · AI suspicion), and a "Show the text" affordance that highlights the matching phrase in the input (desktop and mobile).
4. **What we didn't check:** a short list (for example, "We can't see who sent this", "We didn't open the link").
5. **What to do now:** 2–4 concrete actions, ordered by importance. Each action is a sentence and, where useful, a button ("Open SOS", "Copy a safe reply", "Find the official number").
6. **Helpfulness:** "Was this explanation clear?" Yes / Not really. No text field; no data sent with the vote beyond the answer.
7. **Privacy footer:** "This result isn't saved. [Copy summary] [Start again]".

**Mobile layout:** full-width panel below the input. The verdict row is sticky at the top of the result region while scrolling the list (on mobile only, max 56px tall) so the user never loses the level.

**Desktop layout:** side-by-side: input (left/right per locale) and result (other side). The "Show the text" affordance highlights in the input column.

**Copy of the result summary** (examples in 05 §4).

---

## Screen 6 — SATR SOS (incident recovery and guidance)

**Purpose:** a person who may already have been scammed, has shared a code, sent money, or lost account access gets calm, ordered steps and official channels, without being asked for sensitive data.

**Design goals:** fast to reach (one tap from every page), calm, usable under stress, easy to follow with one hand, and honest about what SATR cannot do.

**Layout (mobile): start**

```
┌──────────────────────────────┐
│ ← Back                       │
│ Something went wrong?        │  h1
│ Tell us what happened.       │
│ Pick the closest one. You    │
│ can change it later.         │
│ ┌──────────────────────────┐ │  large tappable cards, 1 per row
│ │ I shared a code or PIN   │ │
│ │ I sent money             │ │
│ │ I can't access my account│ │
│ │ My password or card may  │ │
│ │ be exposed               │ │
│ │ I clicked a link or      │ │
│ │ installed something      │ │
│ │ I'm not sure            →│ │  guided questions
│ └──────────────────────────┘ │
│ What SATR can't do:          │  disclosure
│ We can't access your accounts│
│ or call your bank for you.   │
└──────────────────────────────┘
```

**Layout (mobile): steps for one situation**

```
┌──────────────────────────────┐
│ Sent money to someone        │  h1 (situation)
│ Do these in order. Tick each │
│ step when you've done it.    │  local checklist note
│ ┌ NOW · first 15 minutes ──┐ │  timeline phase header
│ │ ☐ Call your bank using   │ │  checkbox 44px
│ │   the number on your card│ │
│ │   why: they may be able  │ │  "Why" expander
│ │   to stop or reverse it  │ │
│ │ ☐ Save the messages and  │ │
│ │   receipts               │ │
│ └──────────────────────────┘ │
│ ┌ TODAY ───────────────────┐ │
│ │ ☐ Report to the official │ │
│ │   cybercrime channel in  │ │
│ │   your country           │ │
│ └──────────────────────────┘ │
│ ┌ THIS WEEK ───────────────┐ │
│ │ ☐ Change passwords for   │ │
│ │   accounts that share    │ │
│ │   them                   │ │
│ └──────────────────────────┘ │
│ Progress: 2 of 6 done (local)│
│ [ Clear my checklist ]       │
└──────────────────────────────┘
```

**Rules for SOS content**

- Steps are grouped as **Now (first 15 minutes)**, **Today**, and **This week**. A step can be marked "not applicable".
- Official channels are described by where to find them ("the number on the back of your card", "the official app's help section", "your country's official cybercrime portal"). **No phone numbers or URLs are printed** until they are verified and dated.
- The checklist is kept only in the browser. Its footer says so: "Only on this device. We can't see it."
- The page never asks for a password, PIN, code, card number, or account number.
- Language is calm: "This happens to many people. Acting quickly helps." Never "You've been hacked!".
- Each situation ends with a "Something else?" option and a link to the academy lesson for that scam type.

**Accessibility:** timeline headers are headings; each step's "why" is a disclosure button with `aria-expanded`; checkboxes have visible labels; the page works with screen readers in reading order (Now → Today → This week).

---

## Screen 7 — Cyber Academy

**Purpose:** teach people to recognize scams through short, realistic scenarios. Progress is optional and private.

**Primary action:** start a lesson. **Secondary:** browse topics.

**Layout (mobile): list**

```
┌──────────────────────────────┐
│ Cyber Academy                │
│ Short lessons, real-life     │
│ situations, no jargon.       │
│ [ Start here ]  (card)       │
│ Topics (chips): All · Messages│
│ · Links · Jobs · Accounts    │
│ ┌──────────────────────────┐ │
│ │ Lesson title             │ │
│ │ 4 min · Beginner · ✓ done│ │
│ │ One-line summary         │ │
│ └──────────────────────────┘ │
│ (repeat)                     │
│ Your progress (only if signed│
│ in; otherwise "Progress is   │
│ kept on this device")        │
└──────────────────────────────┘
```

**Lesson layout (mobile)**

```
Title · time · level
Scenario card (realistic message, shown as text)
"What would you do?" → 3 options (radio group)
→ feedback panel: why this matters (never shaming)
→ "What to look for next time" (3 bullets)
Quiz (2–3 questions) → result summary (encouraging, specific)
[ Next lesson ]
```

**Design rules:** scenarios use fictional names and brands. Never a real company's logo. Quiz feedback explains the right answer and why the wrong ones are tempting. No points leaderboard in MVP; streaks and XP are deferred until the tone is validated with users.

**Accessibility:** radio options are a true `fieldset`/`legend` group; feedback is announced politely; all content works without color (correct and incorrect use icon and words).

---

## Screen 8 — Community Threat Radar

**Purpose:** show recent verified scam patterns so people can recognize a wave early. In MVP, this is a plain, honest list with an explanation of verification. It is not a live map and not a surveillance tool.

**Primary action:** filter alerts. **Secondary:** learn how alerts are verified; report a scam (sign-in required, later).

**Layout (mobile)**

```
┌──────────────────────────────┐
│ Community Threat Radar       │
│ Recent scam patterns that    │
│ our moderators have verified.│
│ [All][Messages][Links][Jobs] │  horizontal chip row, scrollable
│ ┌──────────────────────────┐ │
│ │ ▲ Suspicious · Messages  │ │  verdict-style pill
│ │ Fake delivery notices    │ │
│ │ Verified 2 days ago ·    │ │
│ │ 14 reports               │ │
│ │ What it looks like:      │ │
│ │ one line, no personal    │ │
│ │ data                     │ │
│ │ [ Check a similar message]│ │
│ └──────────────────────────┘ │
│ How alerts are verified ▸    │
└──────────────────────────────┘
```

**Empty state (MVP launch)**

> "No verified alerts right now. That doesn't mean there are no scams. Reports are checked before they appear here." + [Learn how we verify] + [Check a message]

**Rules:** no personal data, no reporter names, no screenshots of victims, no exact counts below 3 (show "a few reports"). Every alert shows its verification date. Alert text is written by moderators, not copied from user input.

**Accessibility:** list semantics (`ul`/`li`); filter chips are toggle buttons with `aria-pressed`.

---

## Screen 9 — About / Privacy

**Purpose:** let people understand what SATR is, what it is not, what happens to their data, and who is behind it, in plain language. Privacy is a first-class page, not a legal appendix.

**Layout (mobile)**

```
About SATR
Privacy, in plain words
┌──────────────────────────────┐
│ At a glance (4 icon rows):   │
│ 🔒 Checks don't save your    │
│    text or links by default. │
│ 👤 You don't need an account │
│    to check.                 │
│ 🚫 We never open links.      │
│ 🧭 We explain our reasons.   │
├──────────────────────────────┤
│ What we collect (table-like  │
│ list: data · why · how long) │
│ What we don't do             │
│ Your choices (clear, delete) │
│ How SATR works (the signs,   │
│ the limits, where AI helps)  │
│ Who we are · Contact         │
│ Legal (draft notice)         │
└──────────────────────────────┘
```

**Desktop:** a sticky table of contents on the start side (left in English, right in Arabic), content on the other side, max 680px reading width.

**Honesty rule:** the About page states what SATR cannot do, plainly: it can't see who sent a message, can't guarantee safety, can make mistakes, and does not replace official channels.

**Draft notice:** the legal sections keep the M1 "draft, pending legal review" notice until counsel signs off.
