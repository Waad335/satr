# SATR — UI/UX Design Specification

**Status:** Draft for review · **Scope:** design documentation only. No UI code, no source changes, no new dependencies.
**Owner review needed on:** the decisions marked **DECISION** below.

| # | Document | What it covers |
|---|---|---|
| 01 | [Review and direction](01-review-and-direction.md) | What M1 got right, what must change, product identity, tone of voice |
| 02 | [Design system](02-design-system.md) | Color, type, spacing, radii, elevation, icons, motion, glass, breakpoints |
| 03 | [Information architecture](03-information-architecture.md) | Sitemap, navigation (desktop, mobile, Arabic mirror), route plan |
| 04 | [Screens](04-screens.md) | Wireframes and content for the nine requested screens |
| 05 | [States and flows](05-states-and-flows.md) | Every interaction state, user flows, result anatomy, copy rules |
| 06 | [Arabic RTL and English LTR](06-rtl-ltr.md) | Direction rules, bidi handling, numerals, Arabic type, voice |
| 07 | [Components](07-components.md) | Reusable component inventory with anatomy and states |
| 08 | [Homepage](08-homepage.md) | Three layout options, recommendation, and rationale |
| — | [Concept](concept/) | Static homepage concept (EN and AR) for visual review |

## Decisions for your review

1. **Tagline:** "Before you trust, verify." / "قبل ما تثق، اتأكد." (replaces M1's "Check before you trust.").
2. **High-risk red:** `#FF6F6F` (replaces M1's `#FF8A80`, which reads as salmon). Red is used only for the High Risk label.
3. **Input borders:** a new control-border token `#6E86A8` (≥ 3:1 for form boundaries). Decorative card borders stay subtle.
4. **"Coming soon" and "uncertain" use neutral styling**, not alert orange. Orange is reserved for "Suspicious".
5. **Results live on the same page as the input** and are not saved or given a shareable link. This is the privacy default.
6. **Community Threat Radar in MVP** is a simple, honest list of verified alerts with an empty state, not a live map.
7. **Single font family** (IBM Plex Sans Arabic) for Arabic and Latin, to keep both languages visually equal.
