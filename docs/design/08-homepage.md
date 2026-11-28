# 08 — Homepage: Options and Recommendation

## 1. What the homepage must do

In order of priority:

1. Tell a stranger what SATR does, in one sentence, in their language.
2. Let them start a check immediately, with no account and no tour.
3. Reassure them about privacy, specifically and visibly.
4. Offer a way out if something already went wrong (SOS), without frightening people who are only curious.
5. Show that SATR is a community with verified alerts and learning content (radar and academy previews).

## 2. Three layout options

### Option A — Input-first hero (recommended)

```
Desktop (EN; mirrored in AR)
┌────────────────────────────────────────────────────────────────────────┐
│ [SATR]                              Check ▾  SOS  Academy  Radar  About│
├────────────────────────────────────────────────────────────────────────┤
│  BEFORE YOU TRUST, VERIFY.                ┌────────────────────────┐   │
│                                           │ Paste the message you  │   │
│  Not sure about a message,                │ received               │   │
│  link, or job? Check it first.            │ ┌────────────────────┐ │   │
│                                           │ │                    │ │   │
│  SATR shows the warning signs and         │ │                    │ │   │
│  explains why, in plain language.         │ └────────────────────┘ │   │
│  We never open links for you.             │ 🔒 Not saved. No account│   │
│                                           │          [ Check it ]  │   │
│                                           └────────────────────────┘   │
│  [✉ Message]  [🔗 Link]  [💼 Job or opportunity]                         │
│                                                                        │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │ 🛟 Already shared a code, sent money, or lost access?  [Get steps]│  │
│  └──────────────────────────────────────────────────────────────────┘  │
├────────────────────────────────────────────────────────────────────────┤
│  How SATR works: four principles in a 4-column row                      │
├────────────────────────────────────────────────────────────────────────┤
│  Radar preview (2 alerts, 2 columns)   │  Academy preview (1 lesson)    │
├────────────────────────────────────────────────────────────────────────┤
│  Footer: privacy · about · terms · disclaimer · language                │
└────────────────────────────────────────────────────────────────────────┘
```

**Why it works**
- The product's core action is on the first screen. People come to check something; the input is the fastest path to value.
- The headline names the situation (a message, a link, a job) rather than the technology, which suits people with limited cybersecurity knowledge.
- The privacy line sits directly under the input, where the anxiety about pasting private text is highest. Showing it there is more reassuring than a footer link.
- The SOS strip is visible but calm (a tinted surface, not a red banner). People who need it find it; curious visitors are not alarmed.
- Entry chips give a second path for users who know whether they have a link or an offer, without forcing a tab-based choice first.

**Risks and mitigations**
- *It can look like a generic AI chat box.* Mitigation: no chat bubbles, no avatar, no "Ask me anything" copy; the input is labelled and styled as a document field, and the result appears as a structured report.
- *Pasted text feels risky.* Mitigation: the privacy line and a "What happens to my text?" link are in the same panel.

### Option B — Split hero with a result preview

```
┌─────────────────────────────┬──────────────────────────────────────┐
│ Headline and subheadline    │  Illustrated result card:             │
│ two primary links:          │  ▲ Suspicious                         │
│ [Check a message] [Learn]   │  "Urgent deadline" · Pattern          │
│                             │  "Asks for a code" · Pattern          │
│                             │  (static example, not interactive)    │
└─────────────────────────────┴──────────────────────────────────────┘
```
- **Strength:** shows the product's value (explained results) visually in the first second. Strong brand presence.
- **Weakness:** the input is one click away, and a static example can read as a demo. It also pushes the SOS and privacy content lower.
- **Use it if:** the first-visit audience is mostly from social media and needs a "what is this?" moment. Could be added as a section after the input in Option A.

### Option C — Choose-a-check first

```
Headline
[ Message ]  [ Link ]  [ Job ]        ← tabs
┌──────────────────────────────────┐
│ input for the selected tab        │
└──────────────────────────────────┘
```
- **Strength:** clear mental model; each input gets tailored hints and labels.
- **Weakness:** an extra decision before any value. Many people don't know which category their message fits (a link inside a text message is both).
- **Use it if:** later analytics show users paste links into the message box often. Possible as a refinement of Option A.

## 3. Recommendation

**Option A, input-first**, with these details:

| Block | Specification |
|---|---|
| Eyebrow | Tagline in `body` size, `accent` color, sentence case: "Before you trust, verify." / "قبل ما تثق، اتأكد." |
| H1 | 48px desktop / 34px mobile. EN: "Not sure about a message, link, or job? Check it first." AR: "مش متأكد من رسالة أو لينك أو شغلانة؟ اتأكد الأول." |
| Subheadline | `body-lg`, `text-muted`, max two lines |
| Input panel | `surface`, `radius-xl`, 28px padding; label visible; textarea 5 rows; privacy line; primary button right-aligned in LTR (left in RTL) |
| Entry chips | Three secondary buttons with icons, wrapping on mobile |
| SOS strip | `surface-raised` tint with `warn`-free styling; one button; text "Already shared a code, sent money, or lost access?" (AR equivalent written natively) |
| Principles | Four items; icon, title, one-sentence body; 2×2 on mobile, 4 columns on desktop |
| Radar preview | Two AlertCards (or the empty state). Each shows verification date. |
| Academy preview | One LessonCard with time, level, and "Start" |
| Footer | Disclaimer as the first line; links; language |

**Mobile order (360px):** eyebrow → H1 → subheadline → input panel → entry chips → SOS strip → principles → radar → academy → footer. Under 640px, the input panel is full width and the primary button is full width.

**Above the fold on 360 × 740:** eyebrow, H1, subheadline, and the start of the input panel. The button and privacy line appear just below the fold; the textarea itself is visible. Acceptable because the textarea is the call to action.

## 4. Visual hierarchy (desktop)

1. **H1** (largest, `text`) — the question people relate to.
2. **Input panel** (`surface` card with mint focus) — the action.
3. **Primary button** (mint) — the one saturated element above the fold.
4. **Entry chips** (outline) — alternate paths.
5. **SOS strip** (calm, lower contrast) — available, not competing.
6. **Principles and previews** — trust and proof, lower on the page.

Only one element above the fold uses saturated color (the primary button and the eyebrow text). Orange and red do not appear on the homepage at all, which keeps the first impression calm.

## 5. Interaction and motion on the homepage

- No hero animation. Optional single fade-in of the H1 on load (200ms, disabled under reduced motion).
- Principle cards and previews reveal once on scroll (`motion-slow`), never repeat.
- The input panel shows a focus ring and a subtle surface change; no glow.

## 6. Acceptance criteria for the homepage (design review)

- [ ] A new visitor can state what SATR does after five seconds (test with five people).
- [ ] The input is the first interactive element after the skip link and header.
- [ ] Privacy line is visible without scrolling on desktop and within the input panel on mobile.
- [ ] SOS is reachable in one click from the homepage and the header.
- [ ] No orange or red appears above the fold.
- [ ] Arabic and English layouts both pass the RTL checklist in 06 §8.
- [ ] Radar and Academy previews have empty or "coming soon" states that are honest.

## 7. Concept

A static, non-functional concept of Option A (English and Arabic, desktop and mobile) is in [concept/](concept/). It is for visual review only; it is not part of the application and does not replace the M1 implementation.
