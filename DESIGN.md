# DESIGN.md — Ba Chanh Truc Le · Portfolio v3 (Optical Darkroom & Swiss Print Folio)

## 1. Visual Direction, Honest Positioning & Architectural Philosophy

**Optical Darkroom & Swiss Print Folio** is an original monochrome portfolio system built around Ba Chanh Truc Le's real craft — **Photography Darkroom**, **Québec Print Pressroom**, and **`Visual & Brand Design`** — across **EN / FR / VI**:

- **Honest Practice Positioning (`Visual & Brand Design`):** Drops inflated corporate title clutter and leads directly with craft across brand identity, luxury photography, commercial motion, print pre-press, and conversion web systems. Clean 3-zone header (`TRUC LE` | `Work  Profile` | `EN FR VI  Email`) eliminates duplicated center role copy.
- **Original Motion Identity (Zero Borrowed Signatures):** No infinite marquee tickers, no flying hero-to-cinema boxes, no vertical rotating word swaps, and no floating cursor pills. Every scroll interaction draws directly from real optical darkroom shutters, tabletop gallery print proofs, and Swiss editorial monographs.
- **Pure Monochrome Restraint:** Deep matte dark `#111110` by default with an instant, smooth **Lights** mode (`#F1EFEA`) persisted via `html[data-v3-theme="light"]`. Zero gold accents, zero decorative chips or capsules, zero pre-heading eyebrows, zero developer monospace, and zero translucent HUD boxes over photography or film.
- **Single-Typeface Swiss Rhythm:** One authoritative sans family (`Be Vietnam Pro` in `400 / 500 / 600` with `tabular-nums` and full native Vietnamese & French diacritics), strictly enforced to **3 body font sizes below the hero** and **zero `< 13px` text** anywhere on the page.
- **Channel Separation (Consumer-Facing vs. Case-Study Specs — Rule #12):**
  - **Homepage (`/`):** 100% editorial and portfolio-first. Zero prompt telemetry, zero AI stack pills, zero prepress spec readouts, zero fake `LIVE` / `SCROLL` cues, and zero 4-column hero KPI strips.
  - **Case Studies (`/work/:slug`):** Dedicated editorial split where narrative context, production metadata (`<dl>`), interactive before/after proofs, and color/print details live cleanly beside large-format visual plates.
- **Pricing Lock (`833c35e`) & Legacy Route Parity:** Default `/`, `/archive`, and `/work/:slug` stay strictly editorial and hiring-focused. Services and Interactive Quote views unlock **only** via `?mode=services`, `?mode=quote`, `?q=<token|id>`, or `?admin=1`. Legacy `?mode=cv` (including its `@media print` 5-page white-paper PDF dossier), `?mode=services`, and `?mode=quote` styles in `src/App.css` and `src/quote.css` remain **100% untouched** by scoping all v3 styling strictly under `.v3-root` and `html[data-v3-theme]`.

---

## 2. Color & Contrast System (WCAG AA / AAA Verified)

### Dark Mode Default (`html[data-v3-theme="dark"]` & `.v3-root`)
| Token | Value | Role & Verified Contrast |
| --- | --- | --- |
| `--v3-bg` | `#111110` | Primary matte obsidian canvas |
| `--v3-surface` | `#181817` | Subtle elevated surface / plate frame |
| `--v3-ink` | `#F4F2EE` | Primary editorial ink (`16.9:1` AAA on `#111110`) |
| `--v3-muted` | `#9B9890` | Secondary metadata & inactive controls (`6.6:1` AA+ on `#111110`, `6.2:1` on `#181817`) |
| `--v3-rule` | `rgba(244, 242, 238, 0.14)` | Structural 1px Swiss hairlines |
| `--v3-rule-strong` | `rgba(244, 242, 238, 0.32)` | Interactive control borders & active separators |
| `--v3-well` | `#1A1A18` | Matte media well for case study plates & 16:10 preview stage |
| `--v3-header-bg` | `#111110` | Solid crisp scrolled header surface (**zero** `backdrop-filter: blur()`) |
| `--v3-wipe-bg` | `#1B1B1D` | Full-screen route transition curtain |

### Lights Light Mode (`html[data-v3-theme="light"]`)
| Token | Value | Role & Verified Contrast |
| --- | --- | --- |
| `--v3-bg` | `#F1EFEA` | Warm Swiss gallery paper canvas |
| `--v3-surface` | `#E6E3DB` | Subtle elevated surface / plate frame |
| `--v3-ink` | `#111110` | Primary ink (`16.4:1` AAA on `#F1EFEA`) |
| `--v3-muted` | `#595751` | Secondary metadata & inactive controls (`6.4:1` AA+ on `#F1EFEA`, `5.7:1` on `#E6E3DB`) |
| `--v3-rule` | `rgba(17, 17, 16, 0.14)` | Structural 1px Swiss hairlines |
| `--v3-rule-strong` | `rgba(17, 17, 16, 0.32)` | Interactive control borders & active separators |
| `--v3-well` | `#E5E3DC` | Matte media well for case study plates & 16:10 preview stage |
| `--v3-header-bg` | `#F1EFEA` | Solid crisp scrolled header surface (**zero** `backdrop-filter: blur()`) |
| `--v3-wipe-bg` | `#E5E3DD` | Full-screen route transition curtain |

---

## 3. Typography System

- **Single Typeface:** `'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, sans-serif`
- **Weights:** `400` (Regular body & metadata), `500` (Medium headings, index rows, architectural doors), `600` (Semibold brand wordmark, active tabs, strong labels). No `800`/`900` heavy weights inside `.v3-root`.
- **Tabular Numerals:** `font-variant-numeric: tabular-nums` applied globally inside `.v3-root` for years, counts, durations, and the live Montréal footer clock (eliminating any need for developer monospace).
- **Strict 3-Size Body Scale Below Hero:**
  1. `--v3-text-heading`: `clamp(2rem, 3.8vw, 3.5rem)` — Section headings, case study `<h1>`, profile lead statement (`line-height: 1.08`, `letter-spacing: -0.03em`).
  2. `--v3-text-body`: `1.0625rem` (`17px`) — All narrative paragraphs, bullet lists, project row titles, primary links (`line-height: 1.6`, prose width `<= 60ch`).
  3. `--v3-text-sm`: `0.875rem` (`14px`) — Navigation links, disciplines, years, `<dl>` metadata, captions, buttons, footer clock.
- **Floor Rule:** Zero text smaller than `0.875rem` (`14px`) anywhere on the site (strictly honoring `>= 13px` above the fold).
- **Exempt Above-the-Fold Display:** Hero primary `h1.v3-hero-lead` (`clamp(1.375rem, 2.05vw, 1.85rem)`) and the monumental opposing hero doors (`.v3-hero-door-left` / `.v3-hero-door-right`: `clamp(3.6rem, 13.5vw, 12.5rem)`) command calm architectural presence at rest without idle distraction.

---

## 4. Five Original "Optical Darkroom & Swiss Print Folio" Motion Beats (60–120fps GPU Compositor)

All scroll choreography mutates **strictly compositor properties (`transform`, `opacity`)** — zero runtime `clip-path` repainting over large surfaces, zero `backdrop-filter: blur()`, zero `getBoundingClientRect()` inside `rAF`, zero `transition: all`, and **zero idle `rAF` loops** (every damped loop terminates immediately on convergence so Intel MacBook Retina `2x` stays cool and locked at 60–120fps).

1. **Beat 1 — Print Folio Reading Hairline (`useScrollReadingProgress`):**
   - A razor-thin `2px` hairline fixed along the top edge of the viewport (`.v3-progress-bar`, `transform-origin: left center`, `transform: scaleX(p)`).
   - Caches scrollable height outside `rAF` (`ResizeObserver` + debounced `resize`) and terminates `rAF` immediately once `|target - cur| < 0.0003`.
2. **Beat 2 — Opposing Architectural Typographic Doors (`useTypographicApertureSplit`):**
   - Calm, monumental `TRUC` (left) and `LE` (right) sit balanced across the Hero baseline at rest (`scrollY = 0` — zero continuous marquee motion).
   - As the user scrolls through `[0, heroHeight * 0.9]`, `TRUC` glides `-11vw` left and `LE` glides `+11vw` right while softening opacity `1 → 0.35` (`1 - Math.exp(-16 * dt)`), parting cleanly like darkroom studio doors to reveal the film stage below.
3. **Beat 3 — Medium-Format Optical Shutter Aperture Gate (`useOpticalShutterGate`):**
   - Placed on the `16:9` Showreel stage (`.v3-shutter-stage`) below the Hero.
   - Uses two GPU-composited matte background shutter blades (`.v3-shutter-blade-left` / `.v3-shutter-blade-right`, `scaleX: 0.20 → 0` anchored left/right) instead of full-screen `clip-path`, pulling the cinema media back (`scale3d: 1.14 → 1.0`) while fading subtle 4-corner optical viewfinder crop marks (`.v3-crop-marks`, `opacity: 1 → 0`) as the gate opens `100%` across `sectionTop - 0.95vh → sectionTop - 0.18vh`.
4. **Beat 4 — 3D Gallery Stand Perspective Rise + Swiss Hairline Sweep (`useGalleryStandRise` + `usePointerMicroParallax`):**
   - As `#work` enters the viewport, the matte `16:10` preview frame (`.v3-preview-frame`) rises smoothly from a tactile print-proof tabletop tilt (`perspective(1200px) rotateX(9deg) translate3d(0, 28px, 0) scale3d(0.94, 0.94, 1)`) into an upright gallery presentation (`transform: none` at rest for crisp Retina sharpness).
   - Paired with gentle vertical plate crossfades (`translate3d(0, 14px, 0) scale(1.03) → 0 / 1`), fine-pointer `±8px` inner micro-parallax, sibling dimming (`opacity: 0.32`), and staggered left-to-right Swiss hairline rule sweeps (`.v3-work-row::after` `scaleX(0 → 1)` under `html.v3-motion-ready`).
5. **Beat 5 — Editorial Print Counter-Parallax + Masked Monograph Reveals (`useCounterParallax`, `useMotionReadyFlag`, `useScrollReveal`):**
   - On desktop `>= 900px`, Profile pairs an inner portrait scrub (`scale3d(1.14, 1.14, 1)` + `-6% → +6%` Y) with subtle counter-drift on the biography column (`+18px → -18px` Y) for authentic print-monograph depth; clears completely on `< 900px` and reduced motion.
   - `useMotionReadyFlag()` scopes masked line-by-line reveals (`.v3-mask-line > .v3-mask-inner`) and staggered rises (`.v3-reveal-up`) strictly under `html.v3-motion-ready` so no-JS, crawlers, and reduced-motion visitors never encounter hidden content.
   - Complemented by first-visit rapid-cut `IntroSplash` (`TRUC [4 × 200ms plates] LE`, `sessionStorage` gated) and GPU `PageWipe` route curtain transitions (`220ms` in → swap + `scrollTo(0, 0)` → `260ms` out).

---

## 5. Routes, Layout & Accessibility Guardrails

| Route / Query | Role & Spatial Layout |
| --- | --- |
| `/` | Print Folio top reading hairline → Clean 3-zone header (`TRUC LE` \| `Work  Profile` \| `EN FR VI  Email`) → Swiss 4-column `100svh` hero (`Visual & Brand Design` + opposing `TRUC / LE` architectural doors) → Medium-format Optical Shutter `16:9` Showreel stage → Selected Work index (3D Gallery Stand preview + swept Swiss hairlines) → Profile monograph (counter-parallax B&W `4:5` portrait + masked copy + 3-col metadata) → 3-col Footer (`Montréal` clock + `Lights` toggle) |
| `/archive` | Direct directory opening (no hero banner): title + count header → quiet text category tabs (`aria-selected`) → live preview stage + all 14 hairline project rows |
| `/work/:slug` | Editorial 2-column split: `36%` sticky left sidebar (`← Back`, `<h1>`, narrative, `<dl class="v3-case-meta">`, links) beside `64%` right `--v3-well` plate stack (images, `BeforeAfterSlider`, videos) + full-width `Next Project →` bar |
| `?mode=cv` | Legacy Honesty-Calibrated CV Dossier + `@media print` 5-page white PDF (preserved 100% via `.v3-root` isolation) |
| `?mode=services` / `?mode=quote` / `?q=` / `?admin=1` | Legacy Services & Interactive Quotation Engine (Pricing Lock `833c35e`, preserved 100%) |

### Accessibility & Performance Non-Negotiables
- **Native Modal Containment:** `dialog.v3-reel-dialog:modal` and `dialog.v3-reel-dialog::backdrop` enforce `overscroll-behavior: contain` (plus `overflow: hidden` on `::backdrop`) without locking `<html>` or `<body>` overflow.
- **No Header Blur Cost:** `.v3-header` transitions cleanly between transparent and opaque `var(--v3-header-bg)` in `160ms` — zero `backdrop-filter: blur()`.
- **Mobile Tap Target Floor (`P2-1` Verified):** Under `@media (max-width: 720px)`, language buttons, cinema loop toggle, footer links, `.v3-profile .v3-text-link`, and `.v3-profile-meta-list a` all enforce `min-block-size >= 40px`.
- **Responsive Viewport Matrix:** Verified layout structure for Desktop Retina (`1440×900` / `1728×1117`), iPad Portrait (`768×1024`, `@media (max-width: 1020px)` & `@media (max-width: 899px)`), Mobile (`390×844` and short iOS Safari `390×664` `100svh`, `@media (max-width: 720px)`).
- **Reduced-Motion Cascade Order:** `@media (prefers-reduced-motion: reduce)` resides at the **very bottom** of `src/styles/v3.css`, after all responsive and print rules, guaranteeing no breakpoint can re-enable motion.
