# Ba Chanh Truc Le Portfolio (`lebachanhtruc.ca`) — Local Repo Rules (`AGENTS.md`)

> Global rules (`Rule #1–#12`, Mandatory Audit Gate, Taste Profile, Creative Library) are enforced machine-wide by plugin `tym-audit-standards`. This file holds **repo-specific invariants** for `lebachanhtruc.ca` (`/Users/lebachanhtruc/antigravity/Website Bán Hàng/portfolio`).
> **BẮT BUỘC đọc trước khi sửa:** `/Users/lebachanhtruc/Desktop/03_Dev_&_Projects/00_HQ/portfolio-career.md`, `/Users/lebachanhtruc/Desktop/03_Dev_&_Projects/00_HQ/profile/MASTER_PROFILE.md`, và `./DESIGN.md`.

## 1. Recruiter Channel Lock & Pricing Gate (`833c35e` · `[G045]`, `[G051]`)
- **Default Public Routes (`/`, `/archive`, `/work/:slug`):** Strictly **100% Hiring, Art-Direction & Portfolio focused**.
- **Pricing & Quote Lock (`833c35e`):** NEVER expose agency service prices, package tiers, deposit calculators, SaaS billing/RBAC jargon, or inflated `"Founder"` titles on default recruiter-facing routes. Services and Interactive Quote views unlock **only** via explicit query flags (`?mode=services`, `?mode=quote`, `?q=<token|id>`, or `?admin=1`).
- **Legacy Print CV Parity:** Keep `?mode=cv` (and its `@media print` 5-page white-paper PDF layout in `src/App.css` / `src/quote.css`) 100% intact by scoping v3 styles strictly under `.v3-root` and `html[data-v3-theme]`.

## 2. Honesty Matrix `v2.1` & Factual Integrity (`Zero Drift`)
- **Zero Coding Inflation:** NEVER claim hand-coding proficiency (`HTML5`, `CSS3`, `React`, `TypeScript`, `Next.js`) as personal manual skills. Credit the true role: **Creative Direction, Spec Architecture & Visual/Acceptance QA** powered by **Google AI Studio, Google Antigravity, Google Gemini, Midjourney, Google Flow / VEO, HyperFrames, Figma, Adobe Creative Suite** *(never credit Cursor, Claude, ChatGPT, or Copilot)*.
- **Adobe Order by True Mastery:** `Lightroom · Illustrator · InDesign → Photoshop · Premiere Pro → After Effects`.
- **Dead Link & Stale Stat Ban:** NEVER re-introduce the removed dead `404` Loom URL (`loom.com/share/1e467bf8...`), legacy `#EBB03E` gold tokens, or outdated `119` review counts (`Pâtisserie Dzung` case study = `127+` / `128` live GBP reviews, `41` menu items).

## 3. Optical Darkroom & Swiss Print Visual System (`v3.1` · `[G002]`, `[G003]`, `[G010]`, `[G019]`)
- **Pure Monochrome Only:** Matte obsidian `#111110` default ↔ warm Swiss paper `#F1EFEA` (`Lights` toggle via `html[data-v3-theme="light"]`). **Zero gold**, zero pastel pills, zero dark HUD boxes over photography/video, zero `backdrop-filter: blur()` on scrolled headers.
- **Single Typeface & Floor:** Only `'Be Vietnam Pro'` (`400 / 500 / 600` + `tabular-nums`, full VI/FR diacritics), **zero developer monospace** (`JetBrains Mono`, `IBM Plex Mono`, `Menlo`), **zero text `< 14px` (`0.875rem`)**, reading measure `<= 60ch`.
- **Zero Pre-Mount Flash & Zero Idle `rAF`:** Preserve `html.js-booting` SEO fallback shell hiding (`0` frame flash on Slow 3G) and pure GPU `transform + opacity` choreography (`0` idle `requestAnimationFrame` at rest).

## 4. Build, `Look-Dev 15%` & Live Audit Gate (`main` → Vercel)
- **Look-Dev 15% Gate:** For any new case study layout or Hero change, render `1440×900` + `390×844` PNGs and run `creative-director-critic` for Trực's approval before scaling across `EN / FR / VI` and `16/16` static routes.
- **Internal File Protection:** Keep `AGENTS.md`, `DESIGN.md`, `README.md`, and `.agents` in `.vercelignore`.
- **Pre- & Post-Deploy Verification:** Run `npm run build` (`16/16` static routes + `404` clean), then after deploy verify live `https://www.lebachanhtruc.ca/` via `audit_web_seo.py` + `audit_ai_authenticity.py --mode consumer` (`web-seo-cro-auditor` for `M / L`) and verify `/AGENTS.md` returns `HTTP 404`.
