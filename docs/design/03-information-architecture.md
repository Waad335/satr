# 03 — Information Architecture and Navigation

## 1. Sitemap

```
/{locale}                        Home (ar default, en)
├── /check
│   ├── /check/message           Message Scam Analyzer  (input, result on same page)
│   ├── /check/link              Link Safety Checker    (input, result on same page)
│   └── /check/job               Job & Opportunity Checker (input, result on same page)
├── /sos                         SATR SOS: start (situation picker)
│   └── /sos/[situation]         Steps for one situation (6 situations)
├── /academy                     Cyber Academy: lessons, progress
│   └── /academy/[lesson]        One lesson with scenario and quiz
├── /radar                       Community Threat Radar: verified alerts
├── /about                       About SATR and how checks work
├── /privacy                     Privacy, plainly explained
├── /terms                       Terms of use
└── (later milestones)
    ├── /report                  Submit a report (sign-in required)
    ├── /account                 Sign-in, progress, settings
    └── /moderation              Moderators only
```

**Why results stay on the check page:** a result is not stored, has no ID, and has no shareable URL. The user can copy a plain-text summary instead. This keeps the privacy default simple to explain.

**Why SOS is a top-level route:** people in trouble must find it in one step, without knowing which category their problem belongs to.

## 2. Navigation

### 2.1 Desktop (≥ 1024)

```
[ SATR | ستر ]   Check ▾   SOS   Academy   Radar   About        [ EN | ع ]   [ Sign in ]*
                 ├ Message
                 ├ Link
                 └ Job & opportunity
```
- Logo links to Home.
- "Check ▾" opens a menu of three entries, each with a one-line description.
- **SOS** is styled as a secondary button (outline `border-control`, icon `life-buoy`) so it is always visible but not alarming.
- Language switch: a two-option segmented control. The current language is `aria-current`.
- *Sign in appears only when accounts ship (M8).

### 2.2 Mobile (< 768) — recommended

```
┌─────────────────────────────────────┐
│ [SATR | ستر]          [EN|ع]  [☰]   │   sticky top bar, 56px
├─────────────────────────────────────┤
│  page content                        │
│                                      │
├─────────────────────────────────────┤
│ [ life-buoy  SOS ]  (persistent)     │   optional sticky bottom strip on check pages only
└─────────────────────────────────────┘
```
- **Top bar:** logo, language switch (compact), menu button (☰, 44px target, labelled "القائمة / Menu").
- **Menu sheet:** opens from the bottom in both languages (full height up to 85%). Lists Check (three sub-items), SOS, Academy, Radar, About, Privacy, Language. Closes with the ✕ button, the Escape key, or a scrim tap. Focus moves into the sheet and returns to the menu button on close.
- **Persistent SOS:** on every page, SOS is reachable from the menu in one tap. On check and result screens, a sticky bottom strip offers "Something already went wrong? → SOS". It is hidden while the on-screen keyboard is open, so it never covers text input.
- **Bottom tab bar:** not used. The product is content and task based, not an app with many daily tabs; a tab bar would compete with the check input.

### 2.3 Arabic mirror

- The whole layout mirrors via `dir="rtl"`. Logo sits on the **right**, language switch and menu on the **left**.
- Desktop order reads right-to-left: logo first, then Check, SOS, Academy, Radar, About.
- Menu sheet slides in from the **bottom** (no horizontal mirroring needed).
- Breadcrumbs and "back" arrows use the mirrored chevron.

## 3. Page templates

| Template | Used by | Structure |
|---|---|---|
| **Home** | `/` | Hero + input panel → entry cards → trust principles → radar preview → academy preview → footer |
| **Check** | `/check/*` | Title + one-line purpose → input panel → privacy line → (result region below) → "What to do next" → related entry cards |
| **Guide** | `/sos/*`, `/academy/*` | Title → short summary → ordered steps or lesson → next actions |
| **List** | `/radar` | Title → filter chips → alert list → explanation of how alerts are verified |
| **Legal** | `/about`, `/privacy`, `/terms` | Title → draft or plain notice → sections with anchors and a table of contents on desktop |

## 4. Wayfinding rules

- Every page has one `h1` that names the page in plain words ("Check a link", not "Link Safety Checker Module").
- Breadcrumbs appear only three levels deep (for example, Academy → Lesson). The current page is not a link.
- The current section is marked in navigation with `aria-current="page"` and a 2px `accent` underline.
- Each check page ends with three "Other checks" entry cards so no user reaches a dead end.
- Footers repeat the privacy and about links, and show the disclaimer: "SATR is an awareness tool. It does not replace your bank, employer, or government channels."

## 5. Route-level content rules

| Route | Primary action | Secondary action |
|---|---|---|
| `/` | Paste a message and check | Check a link or job; open SOS |
| `/check/message` | Check the message | Clear, paste sample |
| `/check/link` | Check the link | Clear |
| `/check/job` | Check the post | Add company or contact details (optional) |
| `/sos` | Choose what happened | Read "What SATR can't do" |
| `/academy` | Start the next lesson | Browse by topic |
| `/radar` | Filter by type | Learn how alerts are verified |
