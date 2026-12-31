# DESIGN.md — devbull.xyz ("Systems Monograph & Telemetry Workbench")

## 0. Research & Grounding Log

- **Surface & Audience Shift**: Repositioning `devbull.xyz` from a Korean-default `tailwind-nextjs-starter-blog` coding-test archive into an **English-first systems, Rust/Python runtime, and AI infrastructure engineering publication** by **Indo Yoon** (`@Indosaram`).
- **OpenGestalt v4.2 Before Baseline (`2026-12-05`, live `https://devbull.xyz`)**:
  - `R_pixel`: `40.3/100` on `/` (`richness = 0`, `flatBgRatio = 0.841` hitting `slop1` flat-SaaS attractor), `Avg R_pixel = 49.4/100`.
  - `R_dom`: `56/100` on `/`, `60/100` on `/blog`, `64/100` on `/blog/logxide/production-guide` (`allFloorPass = false`).
  - Static code gate: `Main.tsx` triggered `slop1-emoji` (`✨ Featured`) and `ko-keep-all`.
  - Live DOM defects: Tailwind v4 `oklch()` unparsed / weak secondary contrast (`low-contrast`), `25–31` mobile controls `< 36px` (`touch-target-small`), `6` trailing `→` CTA links (`cta-arrow-cliche`), flat `1.6x` heading-to-body ratio on `/blog` (`flat-type-hierarchy`), `/projects` returning `404`, and `/blog` shipping `668 KB` of serialized RSC JSON across 398 posts.

### Grounding Gap Ledger

| ID  | Surface                     | Today (Before)                                                                                            | Ideal Target (After)                                                                                                                                                                 | Verification Check                                                                 |
| --- | --------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| G1  | Global Locale & IA          | `<html lang="ko">`, Korean book banner, 5 Korean posts on `/`, `codingtest (207)` clogging `/blog`        | `<html lang="en">`, English flagship hero + curated English essays on `/` & `/blog`, dedicated `/ko` Korean essays & `/archive`                                                      | HTML `lang="en"`, `/feed.xml` `<language>en-US</language>`, `/ko` & `/feed-ko.xml` |
| G2  | Bundle & Payload            | `/blog` HTML = `668 KB` due to 398-post RSC client prop serialization                                     | Curated server-sliced listing (`< 65 KB` HTML), slim KBar index                                                                                                                      | Production build output & HTML byte size inspection                                |
| G3  | Visual Richness (`R_pixel`) | `40.3/100` (`flatBgRatio = 0.84`, empty void + hot-pink `#db2777` starter links)                          | Mineral-paper canvas (`#F8F8F6`) paired with deep obsidian (`#0F141B`) telemetry/code specimen & multi-hue copper/teal SVG benchmark bars (`R_pixel >= 78`, `rCraftComposite >= 82`) | OpenGestalt `--score` on `1440x900` & `390x844` renders                            |
| G4  | Contrast & Tokens (`R_dom`) | Tailwind v4 `oklch()` grays failing AA & `parseRgba` (`contrastA11y = 3/25`)                              | Explicit RGB CSS custom properties in both Light & Dark (`>= 15:1` primary, `>= 6.1:1` muted, `>= 5.1:1` accent text)                                                                | OpenGestalt `--audit-dom` `lowContrastCount === 0` (`contrastA11y = 25/25`)        |
| G5  | Mobile Touch Targets        | `25–31` controls `< 36px` (`Search` 24px, nav links, tags)                                                | Every interactive button, nav item, tag filter, and toggle `>= 44x44px` hit box                                                                                                      | OpenGestalt `--audit-dom` `smallTargetCount === 0` (`mobileErgonomics = 20/20`)    |
| G6  | Anti-Slop & Restraint       | `✨ Featured` emoji, `Read more →` arrows, `"Tailwind Nextjs Theme"` footer, unconfigured newsletter form | Zero emojis, zero trailing CTA arrows, zero `border-l-4` accent stripes, authentic engineering metadata                                                                              | `gestalt-rl.mjs --check-code` 0 errors/warnings + zero accent stripes              |
| G7  | Open Source Showcase        | `/projects` returns `404`; LogXide, Ferryx, and books hidden                                              | Dedicated `/projects` route + Homepage Flagship Telemetry Specimen & Open Source matrix                                                                                              | Live `/projects` render + `R_dom` & `R_pixel` pass                                 |

## 1. Color System & Material Tokens (RGB-Grounded, Light & Dark)

Every surface, text role, hairline, and semantic accent uses explicit `rgb(...)` values to guarantee deterministic WCAG 2.2 AA contrast and universal CSS parser compatibility.

### Light Theme (`:root`)

- `--bg-canvas`: `rgb(248, 248, 246)` (`#F8F8F6`) — Mineral archival paper canvas
- `--bg-surface`: `rgb(255, 255, 255)` (`#FFFFFF`) — Elevated card / table / reading sheet
- `--bg-subtle`: `rgb(238, 240, 236)` (`#EEF0EC`) — Recessed pill / control / code-inline surface
- `--bg-specimen`: `rgb(15, 20, 27)` (`#0F141B`) — Deep obsidian telemetry & terminal specimen surface
- `--bg-specimen-elevated`: `rgb(23, 31, 42)` (`#171F2A`) — Inner bar track inside dark specimen
- `--ink-primary`: `rgb(15, 23, 32)` (`#0F1720`) — Primary text (`16.8:1` on canvas)
- `--ink-secondary`: `rgb(48, 58, 72)` (`#303A48`) — Body & summary prose (`10.6:1` on canvas)
- `--ink-muted`: `rgb(78, 90, 106)` (`#4E5A6A`) — Timestamps, captions, metadata (`6.5:1` on canvas, `5.9:1` on `--bg-subtle`)
- `--ink-on-specimen`: `rgb(241, 245, 249)` (`#F1F5F9`) — Primary ink inside obsidian specimen (`16.9:1`)
- `--ink-specimen-muted`: `rgb(156, 171, 189)` (`#9CABBD`) — Muted telemetry labels on specimen (`7.8:1`)
- `--border-hairline`: `rgb(216, 221, 227)` (`#D8DDE3`) — 1px structural divider
- `--border-strong`: `rgb(140, 152, 168)` (`#8C98A8`) — Interactive control & input border (`3.1:1`)
- `--accent-primary`: `rgb(180, 58, 12)` (`#B43A0C`) — Oxidized Rust copper (`5.72:1` on canvas, `6.14:1` on white)
- `--accent-primary-hover`: `rgb(146, 45, 8)` (`#922D08`) — Pressed/hover Rust copper (`7.8:1`)
- `--accent-secondary`: `rgb(13, 110, 102)` (`#0D6E66`) — Systems Python teal (`5.85:1` on canvas)
- `--specimen-amber`: `rgb(251, 146, 60)` (`#FB923C`) — High-luminance Rust bar inside obsidian specimen (`8.4:1`)
- `--specimen-teal`: `rgb(45, 212, 191)` (`#2DD4BF`) — High-luminance Python 3.15t bar inside obsidian specimen (`10.8:1`)

### Dark Theme (`.dark`)

- `--bg-canvas`: `rgb(11, 15, 20)` (`#0B0F14`)
- `--bg-surface`: `rgb(18, 24, 33)` (`#121821`)
- `--bg-subtle`: `rgb(27, 36, 48)` (`#1B2430`)
- `--bg-specimen`: `rgb(7, 10, 15)` (`#070A0F`)
- `--bg-specimen-elevated`: `rgb(19, 26, 36)` (`#131A24`)
- `--ink-primary`: `rgb(241, 245, 249)` (`#F1F5F9`) (`17.4:1`)
- `--ink-secondary`: `rgb(203, 213, 225)` (`#CBD5E1`) (`12.8:1`)
- `--ink-muted`: `rgb(152, 166, 186)` (`#98A6BA`) (`7.6:1`)
- `--ink-on-specimen`: `rgb(241, 245, 249)` (`#F1F5F9`)
- `--ink-specimen-muted`: `rgb(156, 171, 189)` (`#9CABBD`)
- `--border-hairline`: `rgb(36, 47, 62)` (`#242F3E`)
- `--border-strong`: `rgb(82, 98, 120)` (`#526278`)
- `--accent-primary`: `rgb(251, 146, 60)` (`#FB923C`) (`8.4:1`)
- `--accent-primary-hover`: `rgb(253, 186, 116)` (`#FDBA74`) (`11.2:1`)
- `--accent-secondary`: `rgb(45, 212, 191)` (`#2DD4BF`) (`10.8:1`)
- `--specimen-amber`: `rgb(251, 146, 60)` (`#FB923C`)
- `--specimen-teal`: `rgb(45, 212, 191)` (`#2DD4BF`)

## 2. Typography & Vertical Rhythm

- **Font Families (3 max)**:
  1. `--font-display`: `'Space Grotesk'`, geometric technical display for `h1`–`h3`, masthead brand, and telemetry figures (`tracking: -0.025em` to `-0.035em`).
  2. `--font-sans`: `'Source Sans 3'`, variable humanist-grotesque body face engineered for long-form technical reading (`17px` / `1.0625rem` article prose at `1.72` line-height, `68ch` max measure; Korean fallback `'Apple SD Gothic Neo'`, `'Noto Sans KR'` with `word-break: keep-all`).
  3. `--font-mono`: `'JetBrains Mono'`, tabular monospace (`font-variant-numeric: tabular-nums`) for code blocks, inline identifiers, dates, benchmark tables, and release versions.
- **Scale Floor (`>= 1.25x` per step, `H1 / body >= 2.4x` on every route)**:
  - Display H1 (`/`): `clamp(2.35rem, 4.2vw, 3.4rem)` (`37.6px–54.4px`), line-height `1.08`, weight `700`.
  - Page H1 (`/blog`, `/projects`, `/ko`, `/about`, Article): `clamp(2.1rem, 3.4vw, 2.85rem)` (`33.6px–45.6px`), line-height `1.12`, weight `700`.
  - Section H2: `1.55rem` (`24.8px`), line-height `1.25`, weight `600`, top-to-bottom margin ratio `>= 1.6:1`.
  - Subsection H3: `1.22rem` (`19.5px`), line-height `1.35`, weight `600`.
  - Body Prose: `1.0625rem` (`17px`), line-height `1.72`, `max-width: 68ch`.
  - Metadata / Monospace Label: `0.8125rem` (`13px`, mobile min `12.5px`), weight `500`, `tabular-nums`.

## 3. Draft Guard & Surface Rules

- **Zero Coloured Side-Stripes**: Never apply `border-l-4`, `border-left: >=2px solid <accent>`, or coloured card rings (`ring-2`). Blockquotes and callouts use a `1px solid var(--border-hairline)` full perimeter on `var(--bg-subtle)` (or `1px` neutral left rule inside long-form prose).
- **Zero Decorative Emoji & CTA Arrows**: SVG icons from a single stroke family (`1.5px` stroke); zero trailing `→` / `↗` glyphs on links or buttons.
- **Hit Targets**: Every `<button>`, nav `<a>`, language pill, tag chip, and pagination link enforces `min-height: 44px; min-width: 44px` via flex alignment and padding.
- **Motion**: Only `transform` and `opacity` (`150ms cubic-bezier(0.22, 1, 0.36, 1)`), disabled cleanly under `@media (prefers-reduced-motion: reduce)`.

## 4. Layout Contracts (`Layout:` Lines)

- **Home (`/`)**:
  `Layout: document-scroll | shell: centered max-w-6xl px-5 sm:px-8 | masthead: sticky-none 72px flex-between | hero: 12-col grid (7-col editorial thesis + single primary CTA / 5-col obsidian LogXide 3.15t telemetry specimen) | body: 3-part LogXide series strip -> curated English essay index -> flagship open-source & books ledger`
- **Essays (`/blog`, `/ko`, `/archive`)**:
  `Layout: document-scroll | shell: centered max-w-6xl px-5 sm:px-8 | header: page title + language/scope switcher bar (English Essays / Korean Essays / Archive) | body: 12-col split (3-col topic filter rail on lg+ / 9-col chronological essay index with tabular dates & reading time)`
- **Projects (`/projects`)**:
  `Layout: document-scroll | shell: centered max-w-6xl px-5 sm:px-8 | hero: flagship LogXide v0.4.0 & Ferryx deep-dive cards with live SVG benchmark figure | body: systems open-source matrix table + published Rust books showcase`
- **Article (`/blog/[...slug]`)**:
  `Layout: document-scroll | shell: centered max-w-6xl px-5 sm:px-8 | header: left-aligned monograph header (tabular date + reading time, H1 max-w-4xl, summary, empirical provenance, translation toggle) | body: single-column editorial flow (prose blocks 68ch; figures, charts, tables, code blocks, and images break out to 100% shell width up to 1088px) -> 2-col author/topics & adjacent-essay ledger -> comments`

## 5. Screen Briefs

### Screen 1 — Home (`/`)

- **Primary action**: `Read Part 3: Free-Threaded Python 3.15t` (filled high-contrast primary button).
- **Information priorities**: (1) Indo Yoon's core engineering identity + LogXide v0.4.0 `1.52M / 1.37M rec/s` benchmark specimen; (2) 3-part LogXide engineering war-story series; (3) Empirical English essays & flagship Rust open-source repositories.
- **Left out on purpose**: `✨ Featured` emoji banner, unconfigured newsletter signup form, Korean-only posts mixed into the English landing feed, `"Tailwind Nextjs Theme"` credit, `Read more →` link repetition on every row.
- **Required content**: Author name & role, LogXide v0.4.0 verified `3.12 / 3.15 / 3.15t` metrics & install command, links to Parts 1–3, curated English essays list, flagship open-source projects (`LogXide`, `Ferryx`, `MHC`, `KeyFerryx`) & published books.

### Screen 2 — Essays (`/blog` & `/ko`)

- **Primary action**: Select an essay to read (clean full-title link with summary & topic filter).
- **Information priorities**: (1) Curated first-hand essays in the selected language (`EN` default on `/blog`, `KO` on `/ko`); (2) Topic filter counts computed strictly over curated essays (not 207 LeetCode drills); (3) Access to legacy coding-test/reference notes via `/archive`.
- **Left out on purpose**: 398-post RSC client JSON dump, `codingtest (207)` sidebar clutter, duplicate summary subtitles.

### Screen 3 — Projects (`/projects`)

- **Primary action**: Inspect flagship repository (`github.com/Indosaram/logxide` / `pypi.org/project/logxide/`).
- **Information priorities**: (1) Flagship systems tools (`LogXide v0.4.0`, `Ferryx`); (2) Comparative repository matrix (`Language`, `Architecture`, `Status / Stars`, `Links`); (3) Published Rust/PyO3 & Axum books.

### Screen 4 — Article (`PostLayout`)

- **Primary action**: Read long-form technical prose & inspect wide empirical SVG charts, code blocks, and images without horizontal cramping.
- **Information priorities**: (1) Title, date, reading time, language switch (`EN <-> KO` when available), and `firstHand` measurement provenance; (2) `68ch` body prose with full-shell (`1088px`) breakout for `<figure>` charts, tables, code blocks, and images, each clickable to open `MediaLightbox`; (3) Author, topics, previous/next essay ledger, and GitHub source link below the essay.
- **Reusable Primitive — `MediaLightbox`** (`components/MediaLightbox.tsx`): Portal dialog (`role="dialog"`, `aria-modal="true"`) shared by `Chart` (`components/charts/Chart.tsx`) and `MdxImage` (`components/MdxImage.tsx`). Uses opaque scrim (`rgba(11, 15, 20, 0.84)`, zero blur slop), `var(--bg-surface)` stage up to `min(94vw, 1400px)`, `44x44px` close button (`Esc` / backdrop dismiss), and focus restoration to trigger.

## 8. Accessibility Constraints & Accepted Debt

- Target: WCAG 2.2 AA PASS across Contrast (1.4.3, 1.4.11), Focus (2.4.7, 2.4.11), Target Size (2.5.8 — 44px touch controls), Keyboard (2.1.1, 2.1.2), and 320px/390px Reflow (1.4.10) with horizontal scroll isolated strictly inside wide data tables and `720px` SVG chart viewports.
- Accepted debt: None.
