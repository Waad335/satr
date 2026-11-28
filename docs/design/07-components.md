# 07 — Reusable Components

Each component lists its **anatomy**, **variants**, **states**, and **rules**. Components are built once and shared across both locales and all screens.

## Foundations

| Component | Anatomy | Variants | Key rules |
|---|---|---|---|
| **AppHeader** | Logo · primary nav (desktop) · language switch · menu button (mobile) | Default · scrolled (glass) | Sticky; 56px mobile, 64px desktop; SOS available from every page |
| **MenuSheet** | Scrim · sheet · list of links · close button | Closed · open | Focus trap; Escape closes; returns focus to trigger; bottom sheet in both languages |
| **LanguageSwitch** | Two-segment control (`ع` / `EN` labels with full names) | Compact (mobile) · full (desktop) | `aria-current` on active; a link to the same route in the other language |
| **Footer** | Disclaimer · privacy and about links · language | — | Disclaimer always visible; not hidden in a menu |
| **SkipLink** | Visually hidden until focused | — | First focusable element (built in M1) |
| **PageHeader** | Title (`h1`) · one-line purpose · optional breadcrumb | Check · Guide · List · Legal | One `h1` per page; purpose sentence is always present |

## Input and action

| Component | Anatomy | Variants | States and rules |
|---|---|---|---|
| **Button** | Icon (optional) · label | Primary (`accent`) · Secondary (outline `border-control`) · Ghost (text) · Destructive-soft (for "Clear checklist" only) | Min 44px; 48px on mobile; loading state keeps width; never icon-only without a name |
| **SOSButton** | `life-buoy` icon · "SOS" or "محتاج مساعدة؟" label · secondary style | Header · inline · sticky strip | Always secondary styling. Not red, not pulsing. |
| **TextArea (MessageInput)** | Label · textarea (`dir="auto"`) · helper text · counter · clear action | Default · with source select | Label always visible; counter from 80%; `aria-describedby` on helper and error; never cleared by errors |
| **UrlInput** | Label · `input type="url"` (`dir="ltr"`, mono) · helper · clear | — | Validates on blur and submit; `inputmode="url"`; `autocapitalize="off"` |
| **SelectField** | Label · native select (styled) · helper | — | Use native `select` for accessibility and mobile pickers |
| **Disclosure** | Button (`aria-expanded`) · content panel | "What we look for", "Why", "Add details" | Chevron mirrors in RTL; keyboard Enter and Space |
| **Checkbox (step)** | Box · label · optional "why" disclosure | Default · checked · not applicable | 44px hit area; label is the whole row; checked state also shows a check icon, not just fill |
| **SegmentedControl** | Radio group styled as segments | Filter (Radar) · Level (none) | Keyboard arrow navigation; `role="radiogroup"` |
| **FilterChips** | Row of toggle buttons | Single · multi | `aria-pressed`; scrollable row on mobile with visible edges; never color-only |

## Privacy and trust

| Component | Anatomy | Rules |
|---|---|---|
| **PrivacyLine** | Lock icon · one sentence · "How this works" link | Appears within 1 line of every input. Linked to the input with `aria-describedby`. |
| **PrivacyBadge** | Small pill "Not saved" with a check or eye-off icon | Shown on result footer; not a marketing claim; must match actual behavior |
| **LimitsList** | Heading "What we didn't check" · bullet list | Always shown on results, even at low suspicion |
| **EvidenceTag** | Pill: Confirmed (solid) · Pattern (outline) · AI suspicion (dashed) | Always text; AI tag includes "suggestion" wording in the explanation |

## Results

| Component | Anatomy | Variants | Rules |
|---|---|---|---|
| **RiskLevel** | Icon shape + label, soft background | Low suspicion · Suspicious · High risk · Uncertain · Error | Shape and word always present. Red only for High risk. |
| **ResultPanel** | Verdict row · summary · reasons · limits · actions · feedback · privacy footer | Full · partial (lookup unavailable) · error | Verdict row sticky on mobile (max 56px). Region announced once. |
| **IndicatorItem** | Title · explanation · EvidenceTag · "Show the text" button | Single · expanded | Max 5 visible; "Show all N" disclosure; order by engine contribution, never reordered for emphasis |
| **DomainBreakdown** | Subdomain (muted) · registrable domain (bold) · path (muted) · copy button | — | Mono font; `dir="ltr"`; shows Unicode and ASCII forms when they differ |
| **ActionList** | Numbered actions · optional inline button per action | — | 2–4 items; each a full sentence; one primary action per result |
| **FeedbackBar** | "Was this clear?" · Yes · Not really | Idle · answered (thanks message) | No text field; no personal data |
| **ResultSkeleton** | Three gray bars with shimmer disabled under reduced motion | — | Shown only while checking; replaced by real content, not stacked with it |

## Guidance (SOS and Academy)

| Component | Anatomy | Rules |
|---|---|---|
| **SituationCard** | Icon · title · one-line description · chevron | Large target (min 72px tall); one per row; keyboard and screen-reader friendly |
| **PhaseHeader** | Label (Now · Today · This week) · time hint | Headings, not decoration. "Now" uses the same neutral style as other phases; urgency comes from the words, not from color. |
| **StepCard** | Checkbox · step text · "Why" disclosure · official channel hint · not-applicable toggle | Official channel described by location, never a phone number |
| **OfficialChannelCard** | Icon · channel type · where to find the official contact · "Verified on [date]" when available | No unverified numbers or URLs in MVP |
| **ProgressSummary** | "2 of 6 done" text · thin progress bar | Local only; footer note "Only on this device" |
| **LessonCard** | Title · time · level · status ("Done" with check icon) · summary | Status as text, not only as a tick |
| **ScenarioBlock** | Quoted message in a bordered block with a fictional sender label | Fictional names and brands only |
| **QuizOption** | Radio row with letter label · text · feedback icon after submit | Uses `fieldset`/`legend`; feedback text is always present |
| **FeedbackPanel** | Icon · "Right choice" or "Worth a second look" · explanation | Calm; never shaming; no red for wrong answers |

## Discovery and lists

| Component | Anatomy | Rules |
|---|---|---|
| **EntryCard** | Icon · title · one-line description · optional "Coming soon" label | Whole card is a link when live; text label when not (never a dead link) |
| **AlertCard (Radar)** | Level pill · type · title · what it looks like · verified date · report band · "Check a similar message" | No personal data; band counts below 3 read "a few reports" |
| **PrincipleItem** | Icon · title · body | Used on the homepage and About |
| **EmptyState** | Icon · heading · body · one action | Used for radar empty and empty history; never a blank screen |

## Feedback and system

| Component | Anatomy | Rules |
|---|---|---|
| **InlineAlert** | Icon · message · optional action | `role="alert"` only for blocking errors; otherwise `role="status"` |
| **Toast** | Message · close | Used only for confirmations ("Copied"); auto-dismiss after 4s; never for errors |
| **OfflineBanner** | Message · Retry | Non-blocking; top of page |
| **Spinner / LoadingChecklist** | Ring (24px) plus three text steps | Ring rotates slowly (1.2s); reduced motion shows static text |
| **Dialog** | Title · body · actions | Used for destructive confirmation (clear checklist) only |

## Shared rules for all components

1. Every interactive component has visible focus, keyboard support, and an accessible name.
2. Every component supports both directions without custom code (logical properties only).
3. Every risk-bearing component pairs color with shape and words.
4. No component renders user-supplied content as HTML.
5. Components never show personal data beyond what the user typed on this device.
