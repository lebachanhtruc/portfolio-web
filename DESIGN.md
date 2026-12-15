# DESIGN.md — Ba Chanh Truc Le · TYM Production Portfolio 2026 (`lebachanhtruc.ca`)

## 1. Visual Direction & Architectural Philosophy
Matte Swiss-editorial visual-first portfolio anchored in **TYM Production's official identity** (`favicon.svg`: Jet Obsidian `#111110`, Warm Alabaster `#F5F2EC`, and Swiss Amber Gold `#FFE3A3 → #EBB03E → #D9921F`), structured for effortless scanning and **Progressive Disclosure**:
- **Single Slim Sticky Header (`58px`):** Consolidates site identity (`TYM · Ba Chanh Truc Le`), primary navigation (`Work`, `Story`, `CV`), trilingual switcher (`EN / FR / VI`), and `▶ Reel` into one calm bar — zero competing nav bars, zero floating docks occluding mobile text.
- **Visual-First Split Editorial Hero:** Leads immediately above the fold with real shipped flagship visuals (*Atelier du Nord FW26*, *Usinage Mécanique D.M.G.*, *LXRandCo Studio*) paired with a crisp 3-second identity statement and 1-line proof bar — zero AI-generated decorative monuments, zero dashed bounding boxes, zero kinetic tickers.
- **True Tabbed Selected Work + 3-Layer Case Studies:** Opens on a curated `Selected (6)` Director's Cut with instant in-place filtering across `Luxury (3)`, `Brand & Web (3)`, `Culinary & AI (6)`, and `Print (2)`. Every project follows one quiet rhythm: compact flush-left header (`≤ 130px`) → 2–4 curated lead visuals → opt-in `+ Show more` and `Case Notes & Specs ▾` disclosure (holding full 4-column briefs, tools, and color swatches).
- **Distilled Origin Story & Scannable CV Dossier:** Tells the *Saigon at 25 → Montréal ~10 years* brand story once cleanly on Warm Alabaster after Selected Work, with a full Honesty-Calibrated CV view (`?mode=cv`) using progressive disclosure for system architecture deep dives.
- **Pricing Lock (`833c35e`):** Default `/` remains 100% hiring/editorial focused; Services & Interactive Quote activate strictly via `?mode=services`, `?mode=quote`, `?q=...`, or `?admin=1`.

## 2. Color & Contrast System (WCAG AA/AAA Verified)
| Token | Value | Usage & Contrast |
| --- | --- | --- |
| `--bg-dark` | `#111110` | Primary matte Jet Obsidian canvas |
| `--bg-dark-2` | `#171715` | Quiet elevated media cards & disclosure panels |
| `--bg-cream` | `#F5F2EC` | Matte Warm Alabaster editorial surface (Origin Story, CV & Services) |
| `--bg-cream-card` | `#FBF9F5` | Crisp dossier & service cards on Warm Alabaster |
| `--tym-gold` | `#EBB03E` | Primary TYM Swiss Amber Gold (`10.4:1` AAA on `#111110`; always paired with `#111110` ink on filled buttons) |
| `--tym-gold-light` | `#FFE3A3` | Editorial italic highlight & subtle interactive hover accents on dark |
| `--tym-gold-ink` | `#8A5607` | Burnished bronze accent ink on `#F5F2EC` light paper (`5.7:1` WCAG AA) |

## 3. Typography System (2 Contrasting Voices, Zero Developer Monospace)
- **Display, UI & Body Sans:** `Be Vietnam Pro` (`400–900`, `tabular-nums` for aligned metrics, 100% native Vietnamese & French diacritics)
- **Editorial Italic Serif Accent:** `Newsreader` (`italic 400/500`, used sparingly for role subhead & human story warmth)
- **Zero Monospace on Consumer/Editorial Surfaces:** Complies with Rule #12 (`audit_ai_authenticity.py --mode consumer` strict `P0=0`).
