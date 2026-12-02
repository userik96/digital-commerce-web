# Design system — "DC — Commerce in Motion"

Source of truth for values: [`src/styles/tokens.css`](../src/styles/tokens.css). Live board (preview
only): `/styleguide`. Contrast numbers: [`docs/media/contrast.md`](media/contrast.md), produced by
`node scripts/qa/contrast.mjs`.

## 1. Art direction (one page)
**Concept.** Commerce in motion: separate devices and systems become one connected composition.
Every visual answers "what connects to what". **Character:** premium, architectural, calm,
precise, interactive.

**Light & material.** Black architectural studio (obsidian) or porcelain studio; realistic
hardware; restrained emerald/teal rim light consistent with the hero video. Light *traces
connections*; it never floods a surface. No text baked into imagery, no third-party logos, no
people unless approved.

**Rhythm.** Dark hero → porcelain solutions → dark ecosystem → porcelain Shopify → dark simulator →
porcelain services → dark builder → porcelain process/about → dark CTA/footer (spec §3.1). Sections
declare `data-theme="dark|light"`; components consume semantic variables (`--fg`, `--accent`,
`--focus`, …) and adapt automatically.

**Motif.** The logo's square i-dots become: eyebrow bullets, diagram nodes, status markers, the
404 "disconnected node". Squares are never used as generic icon replacements.

## 2. Colour
Logo colours are sampled from the SVG `fill` values and used **unchanged**:
`#22E5B5` (teal, on dark), `#087A61` (deep teal, on light), `#0B0C0D` (ink/obsidian, also the
manifest theme colour — kept).

| Token | Hex | Role |
|---|---|---|
| `--dc-obsidian` | #0B0C0D | Page dark base (logo ink) |
| `--dc-carbon` | #111614 | Raised dark surface |
| `--dc-graphite` | #18201C | Dark cards, menus |
| `--dc-forest` | #0A2A20 | Ambient light pools, panels |
| `--dc-teal` | #22E5B5 | **Primary accent** (logo). Buttons, links + focus on dark, nodes |
| `--dc-green` | #22E58D | Gradient end only (logo hue −12°) |
| `--dc-turquoise` | #22E5D2 | Gradient end only (logo hue +9°) |
| `--dc-deep-teal` | #087A61 | Links, focus, accent text on porcelain (logo light variant) |
| `--dc-porcelain` | #F4F6F3 | Light section base |
| `--dc-ink` | #0E1412 | Text on light |
| `--dc-muted-dark` / `--dc-muted-light` | #A9B8B1 / #45534D | Secondary text |
| `--dc-border-dark` / `--dc-border-light` | #2A3832 / #CDD6D0 | Hairlines (non-essential) |
| `--dc-error-dark` / `--dc-error-light` | #FFB4AB / #A32020 | Errors |

**Reconciliation with spec §3.1:** the spec's `#36E895`/`#18D6BE` were defaults "not measured brand
standards". The logo's teal sits between them (hue 165°), so the accent *is* the logo teal and the
green/turquoise are derived at equal saturation/lightness ±12°/+9° of hue — harmonising with the
logo and staying clear of Shopify's trademark greens.

**Contrast (WCAG 2.x) — all functional pairs pass AA:** white/obsidian 19.6, teal/obsidian 12.1,
obsidian label on teal button 12.1, muted-dark/obsidian 9.5, ink/porcelain 17.1,
muted-light/porcelain 7.4, deep-teal/porcelain 4.87, deep-teal/white 5.29, error-light/porcelain 6.9.
**Rule:** bright teal on porcelain is 1.49:1 → banned for text or essential UI on light; decorative
fills only. Video/poster frames: hero copy sits on a solid obsidian region (scrim + offset image),
so measured text contrast is the obsidian value; re-checked per frame in Phase 4.

## 3. Typography
| Role | Face | Size (mobile → desktop) | Line height | Tracking |
|---|---|---|---|---|
| Hero H1 | Manrope 800 | 40 → 96px `clamp(2.5rem, 1.2rem+5.4vw, 6rem)` | 1.04 | −0.045em |
| Section H2 | Manrope 700 | 32 → 64px | 1.1 | −0.035em |
| Card H3 | Manrope 700 | 22 → 28px | 1.2 | −0.02em |
| Lead | Inter 400 | 18 → 22px | 1.5 | 0 |
| Body | Inter 400 | 16 → 18px | 1.6 | 0 |
| Label / eyebrow | IBM Plex Mono 500 | 12 → 13px, uppercase | — | +0.08em |
| Buttons / nav | Manrope 650 / Inter 500 | 16px | 1.2 | −0.005em |

Self-hosted latin-subset WOFF2 via `next/font/local` (metric-adjusted fallbacks, `display: swap`):
Manrope 24.8 KB (preloaded — H1/LCP face), Inter 48.3 KB, Plex Mono 2×14.8 KB. **Total 102.6 KB**
(budget 160 KB). Licences: SIL OFL 1.1 in `src/fonts/licenses/`. Reading measure 66ch.

## 4. Grid, spacing, shape, depth
- Container 1280px; gutters `clamp(16px … 64px)`; grid 12/8/4 columns at ≥1024/≥768/<768, gap 16→24px.
- Space scale 4·8·12·16·24·32·48·64·96·128 (`--space-1…10`); section padding 56→128px.
- Radii: 8 (small), 12 (buttons), 20 (cards), 24 (large panels), pill (switches).
- Depth: light = 1px + soft 32px shadow; dark = border + deep shadow; **glow** only for primary
  hover and selected ecosystem nodes.
- Header 64px mobile / 80px desktop, translucent obsidian + blur (opaque fallback); anchors offset by
  `scroll-padding-top`.

## 5. Motion
| Token | Value | Use |
|---|---|---|
| `--ease-out` | cubic-bezier(.22,1,.36,1) | Reveals, panels ("glide") |
| `--ease-out-expo` | cubic-bezier(.16,1,.3,1) | Emphatic entrances |
| `--ease-in-out` | cubic-bezier(.65,0,.35,1) | State swaps, toggles |
| `--ease-snap` | cubic-bezier(.3,1.4,.6,1) | Press release, magnetic (tiny overshoot) |
| `--dur-fast/ui/slow` | 140 / 200 / 220ms | Micro-interactions (spec 140–220) |
| `--dur-reveal` | 560ms, 18px travel | Section reveals (spec 400–650ms, 12–24px) |
| `--stagger` | 55ms, capped | Lists (spec 40–70ms) |

Opacity/transform only. Effective reduced motion = OS preference **or** the footer "Reduce motion"
switch (persisted in `localStorage` when available, applied pre-paint); all duration tokens drop to
0 and JS reads the same flag via `useReducedMotion()`.

## 6. Iconography
One in-house family (`src/components/ui/Icon.tsx`): 24px grid, 1.75px stroke, **square caps and
miter joins** (echoing the square dots), `currentColor`, always `aria-hidden` next to text.

## 7. Components built in Phase 1
Header (split Solutions link + disclosure mega menu), mobile menu on native modal `<dialog>`, footer
with dynamic year and motion switch, skip link, buttons (primary/secondary/ghost × md/lg), status
page (404/error), static hero.
