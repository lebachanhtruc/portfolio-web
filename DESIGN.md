# DESIGN.md — Ba Chanh Truc Le · Portfolio v3 (Direction A: Monochrome Kinetic Index)

## 1. Visual Direction & Architectural Philosophy

**Direction A — Monochrome Kinetic Index** adopts a disciplined Swiss minimalist portfolio architecture (`joshwhite.design` sensibility) built for creative directors, luxury/agency hiring leads, and brand partners across **EN / FR / VI**:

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
| `--v3-header-bg` | `rgba(17, 17, 16, 0.94)` | Crisp scrolled header surface (**zero** `backdrop-filter: blur()`) |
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
| `--v3-header-bg` | `rgba(241, 239, 234, 0.94)` | Crisp scrolled header surface (**zero** `backdrop-filter: blur()`) |
| `--v3-wipe-bg` | `#E5E3DD` | Full-screen route transition curtain |

---

## 3. Typography System

- **Single Typeface:** `'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, sans-serif`
- **Weights:** `400` (Regular body & metadata), `500` (Medium headings, index rows, marquee), `600` (Semibold brand wordmark, active tabs, strong labels). No `800`/`900` heavy weights inside `.v3-root`.
- **Tabular Numerals:** `font-variant-numeric: tabular-nums` applied globally inside `.v3-root` for years, counts, durations, and the live Montréal footer clock (eliminating any need for developer monospace).
- **Strict 3-Size Body Scale Below Hero:**
  1. `--v3-text-heading`: `clamp(2rem, 3.8vw, 3.5rem)` — Section headings, case study `<h1>`, profile lead statement (`line-height: 1.08`, `letter-spacing: -0.03em`).
  2. `--v3-text-body`: `1.0625rem` (`17px`) — All narrative paragraphs, bullet lists, project row titles, primary links (`line-height: 1.6`, prose width `<= 60ch`).
  3. `--v3-text-sm`: `0.875rem` (`14px`) — Navigation links, disciplines, years, `<dl>` metadata, captions, buttons, footer clock.
- **Floor Rule:** Zero text smaller than `0.875rem` (`14px`) anywhere on the site (strictly honoring `>= 13px` above the fold).
- **Exempt Above-the-Fold Display:** The monumental hero marquee (`.v3-marquee-item`: `clamp(3.4rem, 11.5vw, 10.5rem)`) commands full-bleed architectural presence along the hero baseline.

---

## 4. Six Motion Choreography Beats (60–120fps GPU Compositor Standard)

All animations strictly mutate **compositor-only** properties (`transform`, `opacity`). Zero idle `requestAnimationFrame` loops, zero `getBoundingClientRect()` inside `rAF`, zero `backdrop-filter: blur()` over scrolling stages, and zero `transition: all`.

1. **Beat 1 — Rapid-Cut Entry Splash (`src/components/v3/IntroSplash.tsx`):**
   - On first visit per browser session (`sessionStorage` key `tym_v3_intro_seen`), displays a full-screen `#111110` editorial lockup: `TRUC [16:10 rapid-cut plate] LE`.
   - Hard-cuts through 4 curated flagship plates (`200ms` each, `~800ms` total) then lifts cleanly off-screen via `transform: translate3d(0, -100%, 0)`.
   - Automatically skipped (renders `null`) under `prefers-reduced-motion: reduce`, on repeat visits in the same session, or on direct utility URLs (`?mode=cv`, `?mode=builder`, `?mode=quote`, `?mode=services`, `?q=`, `?admin=1`). Marked `aria-hidden="true"`.
2. **Beat 2 — Monumental Hero Marquee (`.v3-marquee-track`):**
   - Pure CSS `@keyframes v3Marquee` (`translate3d(0,0,0) -> translate3d(-50%,0,0)`) bound strictly inside `@media (prefers-reduced-motion: no-preference)`.
   - Pauses immediately on hover, `:focus-within`, or via the explicit accessible pause button (`.v3-marquee-pause-btn`, WCAG 2.2.2).
3. **Beat 3 — Scroll-Expanding Cinema Stage (`.v3-cinema-stage` + `useScrollExpandStage`):**
   - Scales `0.88 -> 1` and clarifies `0.72 -> 1` opacity as the showreel stage enters the viewport.
   - Uses native off-main-thread CSS Scroll-Driven Animations (`@supports ((animation-timeline: view()) and (animation-range: entry) and (animation-range: 0% 100%))`).
   - Progressive-enhancement JS fallback (`useScrollExpandStage`) caches layout geometry on mount & debounced resize, writes `--v3-stage-scale` and `--v3-stage-opacity` on scroll, and terminates `rAF` immediately once `|target - current| < 0.0004`.
4. **Beat 4 — Index Sibling Dimming & Matte Preview Crossfade (`.v3-work-list`):**
   - Hovering or focusing any index row activates `.v3-work-list.has-hover`, dimming siblings to `opacity: 0.32` (`180ms`) while sliding the diagonal `↗` arrow (`.v3-arrow`) cleanly into position via `translate3d`.
   - Native layered `<img>` elements inside the sticky `16:10` matte stage crossfade via GPU `opacity` and subtle `scale3d`.
5. **Beat 5 — Fine-Pointer Micro-Parallax (`usePointerMicroParallax`):**
   - Active **only** on `(pointer: fine)` devices with `prefers-reduced-motion: no-preference`.
   - Applies damped `±10px` `translate3d` shift to the inner preview stage image, terminating `rAF` immediately once settled (`< 0.05px`) and smoothly recentering on `pointerleave`.
6. **Beat 6 — Full-Screen Route Curtain Wipe (`src/components/v3/PageWipe.tsx`):**
   - `usePageWipeTransition()` slides `.v3-page-wipe` up (`+100% -> 0%`, `220ms`), executes the route/state swap + instant `scrollTo(0, 0)` while covered, then exits upward (`0% -> -100%`, `260ms`).
   - Under `prefers-reduced-motion: reduce`, executes navigation instantaneously with zero delay.

---

## 5. Routes, Layout & Accessibility Guardrails

| Route / Query | Role & Spatial Layout |
| --- | --- |
| `/` | Swiss 4-column `100svh` hero + bottom marquee → Scroll-expanding Showreel stage → Selected Work interactive index + sticky `16:10` matte stage → Profile & B&W `4:5` portrait + 3-col metadata → 3-col Footer (`Montréal` clock + `Lights` toggle) |
| `/archive` | Direct directory opening (no hero banner): title + count header → quiet text category tabs (`aria-selected`) → live preview stage + all 14 hairline project rows |
| `/work/:slug` | Josh White 2-column split: `36%` sticky left sidebar (`← Back`, `<h1>`, narrative, `<dl class="v3-case-meta">`, links, `Next Project →`) beside `64%` right `--v3-well` plate stack (images, `BeforeAfterSlider`, videos) |
| `?mode=cv` | Legacy Honesty-Calibrated CV Dossier + `@media print` 5-page white PDF (preserved 100% via `.v3-root` isolation) |
| `?mode=services` / `?mode=quote` / `?q=` / `?admin=1` | Legacy Services & Interactive Quotation Engine (Pricing Lock `833c35e`, preserved 100%) |

### Accessibility & Performance Non-Negotiables
- **Native Modal Containment:** `.v3-reel-dialog:modal` and `.v3-reel-dialog::backdrop` enforce `overscroll-behavior: contain` (plus `overflow: hidden` on `::backdrop`) without locking `<html>` or `<body>` overflow.
- **No Header Blur Cost:** `.v3-header` transitions cleanly between transparent and high-opacity `var(--v3-header-bg)` (`0.94`) in `160ms` — zero `backdrop-filter: blur()`.
- **Responsive Viewport Matrix:** Verified layout structure for Desktop Retina (`1440×900` / `1728×1117`), iPad Portrait (`768×1024`, `@media (max-width: 1020px)`), Mobile (`390×844` and short iOS Safari `390×664` `100svh`, `@media (max-width: 720px)`).
- **Reduced-Motion Cascade Order:** `@media (prefers-reduced-motion: reduce)` resides at the **very bottom** of `src/styles/v3.css`, after all responsive and print rules, guaranteeing no breakpoint can re-enable motion.
