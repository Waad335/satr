# 02 — Design System

Dark-first. A light theme is not part of the MVP, but every token is named semantically so that a light theme can be added without touching components.

## 1. Color

### 1.1 Foundation

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `bg` | `#101827` | Page canvas (Midnight Navy) | — |
| `bg-sunken` | `#0B1220` | Text inputs, code and URL display wells | text 17.4:1 |
| `surface` | `#1C2C43` | Cards, panels (Deep Blue) | — |
| `surface-raised` | `#243652` | Hover, selected, elevated controls | — |
| `border-subtle` | `#2A3D5C` | Decorative dividers and card outlines (not required for understanding) | decorative |
| `border-control` | `#6E86A8` | Input, checkbox, focusable boundaries | 4.77:1 on `bg`, 3.78:1 on `surface` |
| `text` | `#F4F7FB` | Headings, body, key values | 16.5:1 on `bg` |
| `text-muted` | `#C3CCDB` | Supporting text | 11.0:1 on `bg`, 8.7:1 on `surface` |
| `text-subtle` | `#AEB9CC` | Captions, metadata (use only for non-essential text) | 7.1:1 on `surface` |

### 1.2 Brand and interaction

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `accent` | `#40D9CB` | Cyber Mint: primary buttons, focus, links, brand mark | 10.2:1 on `bg` |
| `accent-ink` | `#07201E` | Text on `accent` | 9.7:1 |
| `accent-soft` | `accent` at 12% | Chips, selected tab background | — |
| `focus` | `#40D9CB` | Focus ring, 3px, 3px offset | 10.2:1 (≥ 3:1 required) |

### 1.3 Risk and status

Each risk level has a **word, an icon shape, and a color**. Color is never the only signal.

| Level (label) | Token | Hex | Icon shape | Use |
|---|---|---|---|---|
| Low suspicion | `risk-low` = `text-muted` on `surface-raised` | `#C3CCDB` | Open circle ○ | No warning signs found. Deliberately *not* green or mint, so it never reads as "safe". |
| Suspicious | `warn` | `#FFB454` (Alert Orange) | Triangle ▲ | Several warning signs; take a moment |
| High risk | `danger` | `#FF6F6F` | Octagon ⬣ | Strong signs of a scam. Red is used only here. |
| Uncertain | `neutral` = `text-muted` | `#C3CCDB` | Dashed circle ◌ and "?" | Not enough information, or a check could not run |
| Error | `text-muted` + `warn` icon | — | Circle with "!" | Something failed on our side; not a risk verdict |

Soft backgrounds for each level: `warn-soft` (orange at 12%), `danger-soft` (`#FF6F6F` at 12%). Text on soft backgrounds stays `text`.

### 1.4 Evidence tags

| Tag | Meaning | Styling |
|---|---|---|
| **Confirmed** | From a verified source (threat intelligence match or a verified community report) | Solid `text` pill with check icon |
| **Pattern** | Matched a known scam pattern in the text or link | Outline pill with dot icon |
| **AI suspicion** | Suggested by an AI model; advisory only | Dashed outline pill, always labelled, never color-only |

### 1.5 Usage rules

- Body text on `bg` or `surface` must be `text` or `text-muted`. `text-subtle` only for metadata.
- Never place orange or red text on `surface` below 18px bold. Use icons and soft backgrounds for emphasis.
- Never use `accent` for risk meaning. Mint is the brand and interaction color only.
- Gradients: not used. The only allowed "gradient" is a flat `bg` → `bg-sunken` vertical change in the hero area at most.

## 2. Typography

**Family:** IBM Plex Sans Arabic (Arabic and Latin, already loaded in M1). **Mono:** IBM Plex Mono, used only for displayed URLs, domains, and codes.

| Token | Size / line-height EN | Size / line-height AR | Weight | Use |
|---|---|---|---|---|
| `display` | 48 / 1.1 | 44 / 1.35 | 700 | Homepage hero (desktop) |
| `h1` | 36 / 1.2 | 34 / 1.4 | 700 | Page titles |
| `h2` | 26 / 1.3 | 25 / 1.45 | 600 | Section titles, result label |
| `h3` | 20 / 1.35 | 19 / 1.5 | 600 | Cards, indicator titles |
| `body-lg` | 18 / 1.6 | 18 / 1.85 | 400 | Hero subheadline, lead text |
| `body` | 16 / 1.6 | 16 / 1.85 | 400 | Default text. **16px minimum for any content.** |
| `small` | 14 / 1.5 | 14 / 1.75 | 400 | Helper text, timestamps |
| `caption` | 12 / 1.4 | 13 / 1.6 | 500 | Tags, legal footnotes only |
| `mono` | 15 / 1.5 | 15 / 1.5 | 500 | URLs, domains (always `dir="ltr"`) |

Rules:
- Arabic needs more line height (1.8 to 1.85) and no letter-spacing or uppercase transforms. Eyebrows and labels are sentence case in both languages.
- Measure: 60–70 characters per line for English (`max-width: 66ch`); 50–60 for Arabic (`max-width: 36em`).
- Support zoom to 200% with no clipping; use `rem` for all type sizes.

## 3. Spacing, layout, and radii

**Base unit:** 4px. **Scale:** 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96.

| Context | Mobile (360) | Tablet (768) | Desktop (1280) |
|---|---|---|---|
| Page gutter | 16 | 24 | 32 |
| Section vertical rhythm | 56 | 72 | 96 |
| Card padding | 20 | 24 | 28 |
| Content max width | — | 680 (reading) | 1120 (layout) |

**Radii**

| Token | Value | Use |
|---|---|---|
| `radius-xs` | 6 | Inline code, small tags |
| `radius-sm` | 8 | Chips, evidence tags |
| `radius-md` | 12 | Buttons, inputs |
| `radius-lg` | 16 | Cards |
| `radius-xl` | 24 | Hero input panel, result panel |
| `radius-pill` | 999 | Status pills, language switch |

**Touch targets:** 44×44 minimum. Buttons are 48px tall on mobile.

## 4. Elevation and shadow

Elevation is mostly shown with borders and surface steps. Shadows are soft, never colored.

| Level | Treatment | Use |
|---|---|---|
| 0 | `bg` only | Page background |
| 1 | `surface` + `border-subtle` | Cards |
| 2 | `surface-raised` + `0 8px 24px -12px rgba(0,0,0,.55)` | Hover, dropdown menus |
| 3 | `surface` + `0 24px 48px -16px rgba(0,0,0,.6)` | Modal, mobile menu sheet |

## 5. Iconography

- **Style:** outline, 1.75px stroke at 24px (1.5px at 20px), round caps and joins. Consistent with Lucide-style sets, drawn in one family.
- **Sizes:** 20 (inline with text), 24 (buttons and cards), 32–40 (feature illustrations only).
- **Mirroring:** directional icons (arrows, chevrons, "next", back, progress direction) mirror in RTL. Meaning icons (shield, check, lock, alert, clock) never mirror.
- **Always paired with text** for actions and risk levels. Icon-only buttons require an accessible name and a tooltip.

### Icon vocabulary

| Concept | Icon | Used for |
|---|---|---|
| Message | message-square-text | Message analyzer |
| Link | link-2 | Link checker |
| Job | briefcase | Job and opportunity checker |
| SOS | life-buoy | SATR SOS |
| Academy | graduation-cap | Cyber Academy |
| Radar | radar | Community Threat Radar |
| Privacy | lock or eye-off | Privacy notes |
| Brand | shield with a small check-mark cut-out (to be designed) | Logo mark only |
| Low suspicion | circle | Level marker |
| Suspicious | triangle-alert | Level marker |
| High risk | octagon-alert | Level marker |
| Uncertain | circle-help | Level marker |

## 6. Motion

| Token | Duration | Easing | Use |
|---|---|---|---|
| `motion-fast` | 120ms | `cubic-bezier(.2,0,0,1)` | Hover, focus, toggles |
| `motion-base` | 200ms | same | Result reveal, menu open |
| `motion-slow` | 320ms | same | Page section reveal on scroll (max once per section) |

Rules:
- Result reveal: opacity 0 → 1 and 6px translate, 200ms. Verdict label appears first, then indicators, staggered by 60ms, maximum 5 items.
- Analysis loading: a calm ring or three-step checklist that ticks off ("Reading the text", "Checking signs", "Preparing the explanation"). No looping pulse on risk colors.
- No parallax, no typing effect, no glitch, no particles, no infinite decorative motion.
- `prefers-reduced-motion: reduce`: all transforms removed, durations 0ms; progress uses static text.
- Motion never carries meaning alone. The new state is always also announced in text.

## 7. Glass and surfaces

Glass is used sparingly, for depth and not decoration.

| Surface | Treatment |
|---|---|
| Sticky header after scroll | `surface` at 80% opacity, `backdrop-filter: blur(12px)`, bottom border `border-subtle` |
| Mobile menu sheet | `surface` at 96% opacity, blur 16px, scrim `bg` at 60% |
| Cards and result panels | Solid `surface`. No blur. |
| Text over images | Not used in MVP |

Fallback: when `backdrop-filter` is unsupported, use solid `surface`. Contrast is verified against the solid color.

## 8. Logo and brand mark

- Wordmark: "SATR" in IBM Plex Sans Arabic 700, with "ستر" set as the Arabic lockup. Lockups: EN "SATR", AR "ستر", combined "SATR | ستر" on desktop headers.
- Mark: a simple shield with an inner check-mark cut-out, in `accent` on dark, `bg` on light. No glow, no outline effects.
- Minimum size 24px tall. Clear space: half the cap height on all sides.
- The mark is a placeholder until a brand designer delivers the final SVG. The spec only fixes its color, size, and clear space.

## 9. Breakpoints

| Name | Min width | Notes |
|---|---|---|
| base | 0 (360 design floor) | Mobile-first; single column |
| sm | 640 | Two-column cards |
| md | 768 | Tablet: input and result side by side only in the check screens |
| lg | 1024 | Desktop navigation visible |
| xl | 1280 | Desktop layout max |

Layouts must work at 320px without horizontal scroll, and at 200% zoom at 1280px.
