# 01 — Review of M1 and Design Direction

## 1. What M1 got right (keep)

| Area | Evidence | Keep because |
|---|---|---|
| Dark navy base with mint accent | `globals.css` tokens, contrast tests | Calm, premium, readable: text on background is 16.5:1 |
| Locale-driven `lang` and `dir` at the root | `app/layout.tsx` | Arabic is a true RTL document, not a mirrored English page |
| Skip link and visible focus ring | Axe run: 0 violations, skip link is first focus stop | Keyboard users are a first-class audience |
| Reduced-motion override | `globals.css` | Motion can be turned off globally |
| Plain, non-alarmist copy | `dictionaries/ar.ts`, `en.ts` | Matches the product voice |

## 2. What must change

| # | Issue in M1 | Measured | Change |
|---|---|---|---|
| 1 | Card and input border `#3A5073` | **2.18:1** on background; fails WCAG 1.4.11 (3:1) for form boundaries | Add `border-control #6E86A8` (4.77:1 on background) for inputs, checkboxes, and focusable boundaries. Keep `border-subtle` for decorative dividers only. |
| 2 | Danger `#FF8A80` is salmon | Reads as pink/orange, weakens the High Risk signal | Use `danger #FF6F6F` (6.56:1 on background). It is unmistakably red and still readable. |
| 3 | "Coming soon" pill uses alert orange | Orange now means two things | Neutral pill (`text-muted` on `surface-raised`). |
| 4 | Tagline "Check before you trust." | Passive; you asked for a change | "Before you trust, verify." / "قبل ما تثق، اتأكد." |
| 5 | Hero headline "Spot the trick before it spots you." | Implies an adversary, and is slightly alarming | "Not sure about a message, link, or job? Check it first." (see §5) |
| 6 | Glass blur on header and every card | Blur on text-heavy cards hurts legibility and performance | Glass only on the sticky header after scroll and on mobile overlays (see 02 §7). |
| 7 | Homepage shows four equal cards | No primary action; the product's core input is not on the page | Input-first hero (see 08). |
| 8 | Eyebrow in uppercase (EN) | Uppercase is harder to read for many users and has no Arabic equivalent | Sentence case everywhere. |

## 3. Product identity

- **Name:** SATR | ستر. "ستر" means cover, shelter, and protection, which fits a product that protects people.
- **Tagline:** "Before you trust, verify." · "قبل ما تثق، اتأكد."
- **Personality:** calm, clear, protective, knowledgeable, respectful. A helpful friend who knows security, not an alarm, not a chatbot, not a hacker terminal.
- **Brand feeling in one line:** a quiet, well-lit room where you can check something before you act.

### Attributes

| We are | We are not |
|---|---|
| Calm and specific | Alarmist, "URGENT", red-everything |
| Honest about uncertainty | Certain-sounding or absolute ("safe", "guaranteed") |
| Plain-spoken | Jargon-heavy ("IOC", "heuristic score 0.73") |
| Warm, with dignity | Condescending, or blaming the user |
| Modern and minimal | Neon, matrix rain, glitch effects, gradients for their own sake |
| A tool that explains | A chat assistant that talks for pages |

## 4. Design principles

1. **Show the reasons.** Every verdict is followed by the signs that produced it, each with its evidence type.
2. **One clear next step per screen.** Ordinary people should never wonder what to press.
3. **Privacy is visible.** A short, plain line near every input says what happens to the text.
4. **Uncertainty is a valid answer.** "We couldn't tell for sure" is designed, not an error.
5. **Protect without panic.** Risk is communicated with shape, words, and a calm action, not with flashing color.
6. **Arabic is designed first, not mirrored.** Layout, copy, and rhythm are authored for each language.
7. **Accessible by default.** WCAG 2.2 AA; keyboard, screen reader, zoom to 200%, and reduced motion are part of each component.

## 5. Copy direction (examples, EN / AR)

| Purpose | English | Arabic (Egyptian-leaning, clear) |
|---|---|---|
| Hero headline | Not sure about a message, link, or job? Check it first. | مش متأكد من رسالة أو لينك أو شغلانة؟ اتأكد الأول. |
| Hero subheadline | SATR shows you the warning signs and explains why, in plain language. We never open links for you. | ستر بيوضحلك علامات التحذير وليه، بكلام بسيط. ومش بنفتح أي لينك بدالك. |
| Privacy line | We don't save what you paste. You can check without an account. | مش بنحفظ اللي بتلصقه. تقدر تفحص من غير حساب. |
| Low suspicion | No warning signs detected in what we checked. This doesn't guarantee safety. | ملقيناش علامات تحذير في اللي فحصناه. ده مش ضمان إنه آمن 100%. |
| Suspicious | We found 3 signs often seen in scams. Take a moment before you act. | لقينا 3 علامات شائعة في النصب. خد لحظة قبل ما تتصرف. |
| High risk | This looks very likely to be a scam. Don't reply, click, or share any code. | الغالب إنها نصب. ماتردش ولا تفتح أي لينك ولا تبعت أي كود. |
| Uncertain | We don't have enough to judge this. Here's what we checked and what we couldn't. | معندناش معلومات كفاية نحكم. دي الحاجات اللي فحصناها، والحاجات اللي ماقدرناش نفحصها. |
| Error | Something went wrong on our side. Your text wasn't saved. Try again. | حصلت مشكلة من ناحيتنا. الكلام اللي كتبته ماتحفظش. جرّب تاني. |

## 6. Tone of voice

- Short sentences. One idea per line. Never more than two lines of explanation before the next action.
- Speak to the reader directly ("you") but never blame ("you should have known").
- No fear words in headlines: avoid "hacked", "stolen", "danger!", "act now". Use "suspicious", "common in scams", "take a moment".
- Explain technical terms once, in plain words: "a link that looks like a bank's but leads elsewhere" instead of "typosquatting".
- Arabic: clear modern Arabic for labels; Egyptian Arabic where it sounds natural and warm for explanations and advice. Avoid gendered wording where a neutral phrasing exists.
