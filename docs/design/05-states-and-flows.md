# 05 — States, Flows, and Result Anatomy

## 1. Universal states (apply to every input and result)

Each state has a **visual treatment**, a **text message**, and a **next action**. No state relies on color alone.

| State | Visual | Message (EN / AR) | Next action |
|---|---|---|---|
| **Idle** | Empty textarea with label; primary button enabled | — | Type or paste |
| **Focused** | 3px mint focus ring, 3px offset | — | — |
| **Typing** | Counter appears at 80% of limit | "1,200 / 5,000" (same digits in both languages) | — |
| **Empty submit** | Field shows error text, focus moves to field | "Paste a message first." / "الصق الرسالة الأول." | Paste |
| **Too long** | Counter in `warn`, submit disabled over limit | "This is over 5,000 characters. Shorten it or check the first part." / "النص أطول من 5000 حرف. اختصره أو افحص الجزء الأول." | Edit or truncate |
| **Invalid URL** | Field error with message linked | "This doesn't look like a web address. Check for missing letters." / "ده مش شكل عنوان ويب صحيح. اتأكد إن مفيش حروف ناقصة." | Correct |
| **Unsupported scheme** | Field error | "We can only check web addresses starting with http or https." | Correct |
| **Loading** | Checklist: Reading the text → Checking signs → Preparing the explanation; ring at 24px; button shows "Checking…" and is disabled | "Checking… this usually takes a few seconds." / "بنفحص… غالباً ثواني." | Wait; can cancel |
| **Slow (> 8s)** | Same checklist; adds reassurance | "Still checking. We don't save what you wrote once the check finishes." / "لسه بنفحص. اللي كتبته ماتتحفظش بعد ما الفحص يخلص." | Wait or cancel |
| **Result: low suspicion** | Level ○, neutral; see §4 | "No warning signs detected in what we checked." | Read limits; optional next step |
| **Result: suspicious** | Level ▲, orange soft background | "We found N signs often seen in scams." | Read reasons and actions |
| **Result: high risk** | Level ⬣, red soft background, one-line directive at the top | "This looks very likely to be a scam." | See §3.3 |
| **Result: uncertain** | Level ◌ dashed, neutral | "We don't have enough to judge this." | Add context or check a source |
| **Partial result** | Result shown; limits list names the missing check | "The link lookup isn't available right now. We checked the address and the text." | Try again later |
| **Error: network** | Inline alert above the button; input preserved | "Couldn't reach SATR. Your text is still here. Check your connection and try again." / "ماقدرناش نوصل لستر. الكلام لسه موجود. اتأكد من النت وجرّب تاني." | Retry |
| **Error: server** | Inline alert, input preserved | "Something went wrong on our side. Your text wasn't saved. Try again." | Retry; "Report a problem" (later) |
| **Rate limited** | Inline alert with time | "You've checked a lot in a short time. Try again in about 10 minutes." | Wait; SOS and Academy still available |
| **Offline** | Banner at top, non-blocking | "You're offline. You can still read SOS steps and lessons." | Read cached guides |
| **Success: copied** | Button label changes to "Copied" for 2s; status announced | "Summary copied." / "اتنسخ الملخص." | — |
| **Empty radar** | Empty state card | "No verified alerts right now. That doesn't mean there are no scams." | Learn how we verify |

**Rule:** the input text is never cleared by an error. A user must never lose what they pasted.

## 2. Input states in detail

### 2.1 Primary button states

| State | Appearance | Rule |
|---|---|---|
| Default | `accent` background, `accent-ink` text | — |
| Hover | `accent` lightened 6% | Desktop only |
| Focus | Focus ring | Visible always |
| Disabled | Hidden text color at 60%, no hover | Used only while checking. Empty input is **not** a disabled state; the button stays active and explains the empty field (accessible, avoids silent dead ends). |
| Loading | Ring + "Checking…" | Keeps width to avoid layout shift |

### 2.2 Keyboard flows

- `Tab` order: skip link → logo → language → menu → textarea → privacy "How this works" → source select → check → clear → result actions.
- `Ctrl/Cmd + Enter` submits from the textarea (announced in the helper text).
- `Escape` closes menus and dialogs and returns focus to the trigger.

## 3. User flows

### 3.1 F1 — Check a message (anonymous)

1. Land on Home or `/check/message`.
2. Paste text. Optional: choose source.
3. Press **Check the message** (or Ctrl/Cmd + Enter).
4. See the loading checklist.
5. Read the result: verdict → summary → reasons → limits → actions.
6. Choose: **Show the text** on a reason (highlights the phrase) · **Copy summary** · **Check a link** from the message · **Get SOS steps** · **Start again**.

### 3.2 F2 — Check a link (anonymous)

1. Paste a web address.
2. Validation runs on blur and on submit (not while typing, to avoid noise).
3. Check. Result shows the domain breakdown first (what matters most), then reasons, then the threat-intelligence line and limits.

### 3.3 F3 — High-risk path (critical)

1. High-risk result appears with a single directive line at the top: "Don't reply, click, or share any code."
2. The first action is **Get SOS steps** if the user has already engaged (shared, sent, clicked). Otherwise the first action is **Copy a safe reply** ("Thanks, I'll contact the company directly through its official site.").
3. The result never tells the user what they "must" do; it offers actions and the reason.
4. No sirens, no flashing, no full-screen red. The panel uses the soft red background and a red octagon with the words.

### 3.4 F4 — SATR SOS

1. Enter SOS from the header, the home strip, or a high-risk result.
2. Choose the closest situation, or "I'm not sure" (3 short questions: Did you share a code? Did you send money? Did you lose access?) that map to a situation.
3. Read steps grouped Now · Today · This week. Tick steps; progress is saved only in the browser.
4. Open "Why" on any step.
5. Leave with a link to the relevant Academy lesson and a plain reminder: "SATR can't access your accounts or contact your bank for you."

### 3.5 F5 — Academy lesson

1. Choose a lesson (topic chips filter the list).
2. Read the scenario; select one option.
3. See immediate feedback (what's right, why the others are tempting). Options can be changed before the quiz is submitted.
4. Complete the quiz; see the summary and next lesson.
5. If signed in, progress syncs (M9); otherwise it stays on this device.

### 3.6 F6 — Radar browse

1. Open Radar. Filter by type.
2. Read an alert: type, what it looks like, verification date, report count band.
3. Choose **Check a similar message** to start F1 with a pre-filled help text (not the alert's content).

### 3.7 F7 — Language switch

1. Activate the other language in the header.
2. The same route loads in that locale. Direction, font features, and number formatting change; the input text the user typed is preserved in the client state until they navigate.
3. The choice is remembered (cookie) for future visits.

## 4. Result anatomy (detailed)

```
┌───────────────────────────────────────────────┐
│ ▲  Suspicious                       (verdict) │  h2 + icon + label
│ We found 3 signs often seen in scams.         │  summary, body-lg
│ Take a moment before you act.                 │
├───────────────────────────────────────────────┤
│ Why we flagged this                           │  h3
│ ┌───────────────────────────────────────────┐ │
│ │ Urgent deadline                  [Pattern]│ │  indicator
│ │ The message says you must act in 1 hour.  │ │
│ │ Scams use time pressure so you don't stop │ │
│ │ to check.                 [Show the text] │ │
│ └───────────────────────────────────────────┘ │
│ ┌───────────────────────────────────────────┐ │
│ │ Asks for a code or PIN          [Pattern] │ │
│ └───────────────────────────────────────────┘ │
│ ┌───────────────────────────────────────────┐ │
│ │ Possible AI suspicion     [AI suspicion]  │ │  AI tag, dashed
│ │ An AI model also found the tone unusual.  │ │
│ │ This is a suggestion, not a verdict.      │ │
│ └───────────────────────────────────────────┘ │
├───────────────────────────────────────────────┤
│ What we didn't check                          │  h3
│ • We can't see who sent this.                 │
│ • We didn't open the link.                    │
├───────────────────────────────────────────────┤
│ What to do now                                │  h3
│ 1. Don't share a code or PIN with anyone.     │
│ 2. Contact the company through its official   │
│    app or the number on your card.   [Find it]│
│ 3. If you already shared something: [Get SOS] │
├───────────────────────────────────────────────┤
│ Was this clear?   [Yes]  [Not really]         │
│ Not saved. [Copy summary]  [Start again]      │
└───────────────────────────────────────────────┘
```

### 4.1 Indicator rules

- Maximum **five** indicators shown; a "Show all N signs" disclosure appears if there are more.
- Ordered by the engine's contribution, strongest first. The order is never changed for emphasis.
- Each indicator has a **title** (what), an **explanation** (why it matters, one or two sentences), and an **evidence tag** (Confirmed · Pattern · AI suspicion).
- **AI suspicion** indicators are always labelled and never shown alone as the reason for a level.
- "Show the text" highlights the exact matched phrase in the input. If a sign is about the absence of something (for example, no sender identity), it says so instead of highlighting.

### 4.2 Summary writing rules

- State the level and the count of signs; do not invent a count.
- Use "signs", "often seen in scams", "we found". Avoid "is a scam" unless the level is High risk **and** a confirmed source supports it; even then, say "very likely".
- Never write "safe". Use "No warning signs detected in what we checked."

### 4.3 Limits list

Always present, even at low suspicion. Typical items: "We can't see who sent this", "We didn't open the link", "We can't check your account or your bank", "Our checks don't cover every scam", "Threat lists may not include brand-new sites". The list is a trust feature, not a disclaimer buried at the bottom.

## 5. Copy rules for all states

| Do | Don't |
|---|---|
| "We found 3 signs often seen in scams." | "DANGER! This is a scam!" |
| "No warning signs detected in what we checked." | "This is safe." |
| "We couldn't tell for sure." | "Error: indeterminate result." |
| "This happens to many people. Acting quickly helps." | "You've been hacked!" |
| "Don't share any code with anyone." | "You must never…" (absolute) |
| "Check through the official app." | "Call this number: 0100…" (no unverified numbers) |
| "Your text isn't saved." | "Your data is 100% secure." |

## 6. Accessibility for states

- Status messages use a polite live region (`role="status"`); blocking errors use `role="alert"` once, on submit only.
- Error messages are linked to fields with `aria-describedby` and the field gets `aria-invalid="true"`.
- The result region is announced once with its verdict label and count of signs; the rest is read in reading order, not repeated.
- Reduced motion: loading checklist updates as text without animation.
- Every state is reachable and readable at 200% zoom and on a 320px screen.
