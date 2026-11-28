# 06 — Arabic RTL and English LTR

Arabic is the default experience. Each language is designed on its own terms, then built with one shared system.

## 1. Document setup

- `<html lang="ar" dir="rtl">` or `<html lang="en" dir="ltr">`, set per route by the root layout (already implemented in M1).
- All spacing, alignment, and positioning use **logical properties**: `margin-inline-start`, `padding-inline-end`, `inset-inline-start`, `text-align: start`, `border-inline-start`. No `left` or `right` in component CSS.
- Tailwind v4: use logical utilities (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`) and the `rtl:` and `ltr:` variants only where a true mirror is needed (for example, a chevron).

## 2. Layout mirroring

| Element | Arabic (RTL) | English (LTR) |
|---|---|---|
| Logo | Right | Left |
| Language and menu | Left | Right |
| Desktop nav | Reads right to left | Reads left to right |
| Input label and helper text | Right aligned (start) | Left aligned (start) |
| Result verdict icon | Starts on the right, label follows to the left | Starts on the left |
| Indicator item | Icon on the right, text to the left | Icon on the left |
| Breadcrumb / back | "→" points to the start of the page (mirrors) | "←" |
| Progress bar | Fills from the right | Fills from the left |
| Timeline (SOS) | Phase markers on the right | Phase markers on the left |
| Table of contents (legal) | Sticky on the right (start side) | Sticky on the left (start side) |
| Carousel / chip row | Scrolls from the right | Scrolls from the left |

**Does not mirror:** the shield, check, lock, alert, and clock icons; phone and URL display; the brand mark; charts' time direction (time always runs left to right on charts — label clearly if needed); media.

## 3. Numerals and dates

- **Numerals:** Western digits (0–9) in both languages. Reason: URLs, domains, and quoted text use Western digits, and mixed numerals in one sentence confuse readers. Arabic-Indic digits (٠–٩) are not used in the MVP. Revisit with users.
- **Counts and times:** "14 reports", "2 days ago" are written with the same digits in both languages; the words are translated.
- **Dates:** EN "28 Nov 2026"; AR "28 نوفمبر 2026". Month names are always written as words, never numeric-only, to avoid day/month confusion.

## 4. Bidirectional text (bidi)

Mixed-direction content is the main risk for scrambled text. Rules:

1. **Input fields:** `dir="auto"` on the message textarea so pasted text picks its own direction. Link and job inputs use `dir="ltr"` because addresses are always Latin script.
2. **Displayed user content:** wrap user-supplied text in `<bdi dir="auto">`. Arabic messages that contain a URL keep the URL on its own line or wrapped in `<bdi dir="ltr">`.
3. **URLs, domains, emails, phone numbers, codes:** always `dir="ltr"` and `<bdi>` when inside an Arabic sentence. Example: `سيتم تحويل الأموال إلى <bdi dir="ltr">paypa1-secure.example.com</bdi> قريباً.`
4. **Punycode domains:** shown with the Unicode form in a separate line, so Arabic readers can compare.
5. **Bullet and numbered lists:** the list marker follows the document direction automatically; do not hard-code "1." glyph positions.
6. **Punctuation:** Arabic question mark (؟) and comma (،) in Arabic copy; English punctuation in English copy. Never mix in one string.
7. **Quotes:** use « » in Arabic copy; “ ” in English copy.

## 5. Typography for Arabic

- One family for both languages (IBM Plex Sans Arabic). The Latin glyphs are matched in weight, so mixed lines look balanced.
- Line height: 1.8–1.85 for body, 1.35–1.5 for headings.
- No letter-spacing, no uppercase transforms, no italics for emphasis (Arabic has no italic; use weight 600 or a colored label instead).
- Diacritics (تشكيل) are allowed in user content and never removed from it.
- Minimum body size 16px; Arabic at 16px is visually smaller, so sizes in 02 §2 are already adjusted.

## 6. Components that change with direction

| Component | Behavior |
|---|---|
| Text inputs | Text starts on the right in Arabic; placeholder and label align to the start. Counters and helper text align to the **end** (left in Arabic) for quick scanning. |
| Buttons | Icon before text in the reading direction: in Arabic the icon sits on the right of the label. Primary button stays on the end side of its form. |
| Checkboxes | Box sits at the start (right in Arabic), label follows. |
| Toggle (language switch) | Segment order follows the reading direction; the active segment is still the same position logically. |
| Tooltips and popovers | Anchor on the start side; flip when there is no room. |
| Toasts | Appear at the bottom-start (bottom-right in Arabic) on desktop; bottom-center on mobile. |

## 7. Writing for Arabic (voice and grammar)

- **Address form:** use "انت" with neutral phrasing where possible ("اتأكد من…", "ماتردش…") rather than gendered verbs. Where a gendered form is unavoidable, use the masculine default and avoid gendered nouns.
- **Egyptian vs. Modern Standard Arabic:**
  - Interface labels, headings, and legal text: clear Modern Standard Arabic, simplified.
  - Explanations, advice, and SOS steps: warm, simple Egyptian Arabic ("بص", "خد بالك", "ماتتسرعش"), because that is how people speak to a friend about scams.
  - Never mix dialect and formal forms in the same sentence.
- **Translation rule:** Arabic copy is written from the English *intent*, then checked by a native speaker. Literal translation of the English is not accepted.
- **Length:** Arabic text is often 15–30% longer. Containers use min-heights and wrap; no fixed-width buttons with text.
- **Brand name:** "ستر" in Arabic sentences; "SATR" appears only in the logo lockup and in English. Avoid "SATR" inside Arabic prose.

## 8. Testing checklist (for implementation)

- [ ] Both locales at 320px, 360px, 768px, and 1280px without overflow.
- [ ] Mixed content test: an Arabic message containing a URL, an English sentence, and a phone-like number renders in the right order.
- [ ] Pasting Arabic into the English page and English into the Arabic page keeps the text correct.
- [ ] Screen reader reads the Arabic result in order (verdict → summary → reasons).
- [ ] Icons: only directional icons mirror.
- [ ] Copy length: no text clipped at 200% zoom in either language.
