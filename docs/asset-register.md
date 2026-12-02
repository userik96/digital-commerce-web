# Asset register (spec §18)

| ID | Asset | Location | Source / creator | Licence / rights | Status | Checksum / size |
|---|---|---|---|---|---|---|
| B01 | Wordmark, dark/light, ±transparent (SVG + PNG) | `public/brand/logo/` (originals, unchanged) | Owner-supplied. Embedded C2PA manifest states *"Claude provided this file at the request of a user and may have created or modified the file contents"* | Owner's mark | **Approved by owner (master prompt §1)**; owner to confirm it matches the official mark | 15.3 KB each SVG |
| B01w | Web copies `logo-on-dark.svg`, `logo-on-light.svg` | `public/brand/web/` | Derived by `scripts/media/optimise-brand.mjs`: C2PA metadata stripped, viewBox trimmed to glyphs (`32 -2 3124 1271`) | As B01 | In use (header, footer, status) | 7.6 KB each |
| B02 | "dc" mark, favicons, app icons, webmanifest | `public/brand/mark/`, `public/` root | Owner-supplied | Owner's mark | In use (favicon.svg/ico/png, apple-touch, manifest) | — |
| V01 | Hero master video | `assets-master/video/hero-master.mp4` (**git-ignored**; moved from `public/video/hero-scroll.mp4`) | Owner-supplied; container tag `encoder: Google` (consistent with a Google/Veo generation — not confirmed) | **Owner to confirm rights**, incl. storefront imagery on screens (spec §7.2 step 4) | Inspected 2026-12-02 | sha256 `c5889cccbd24413c8f8d33455861d69ff261897d7b0be988ceb8e9c45c9fdaba`, 3,037,115 B |
| P01 | Hero posters: desktop final (1920/1280), desktop start (1920/1280), mobile square crop (828/640) — AVIF/WebP/JPEG | `public/media/hero/v1/poster/` | Derived from V01 by `scripts/media/build-hero.mjs` (frames 187 / 40; mobile crop x780 y0 1080²); screen soft-focus applied | As V01 | In use (static hero) | desktop-final 1920: AVIF 25 KB · WebP 43 KB · JPEG 78 KB; mobile 828: AVIF 16 KB · WebP 26 KB · JPEG 44 KB (budgets 300 / 180 KB) |
| V01s | Desktop scroll sequence | `public/media/hero/v1/frames/` + generated `manifest.json` | Derived from V01, source frames 40–187, 112 evenly sampled, 1600×900 WebP q74 | As V01 | Built; wired in Phase 4 | **3.63 MiB** total (budget ≤10 MB, target ≤6 MB), max frame 38 KB |
| V02–V04 | Additional videos | — | Not created | — | Not required (SVG ecosystem replaces V02) | — |
| I01–I09 | Solution imagery | — | Higgsfield briefs in Phase 4 | Pending approval | Neutral SVG fallbacks in Phase 2 | — |
| S01 | Social image 1200×630 | — | Phase 4 | — | Pending | — |
| F01 | Manrope, Inter, IBM Plex Mono (latin WOFF2) | `src/fonts/` | Fontsource packages | SIL OFL 1.1 (`src/fonts/licenses/`) | In use | 24.8 / 48.3 / 14.7 + 14.9 KB |

## V01 inspection record (spec §7.2) — 2026-12-02
**Probe** (`docs/media/hero-master.ffprobe.json`): H.264 High, 1920×1080, SAR/DAR unset (square),
no rotation, 24/1 fps constant (avg = nominal), 188 frames, 7.834 s video / 7.85 s container,
yuv420p 8-bit; colour tags mixed (matrix smpte170m, primaries bt709, transfer iec61966-2-1);
AAC LC audio track present (discarded in derivatives); bitrate 2.94 Mb/s; 2 keyframes
(unsuitable for direct video seeking → image sequence, as spec §7.3 defaults).

**Visual inspection** (contact sheet every 8th frame + full-res frames 0/47/94/141/187):
- **Story:** one continuous dolly-out. 0–20 phone slides in (heavy motion blur, near-black left);
  ~16–40 laptop enters; ~48–80 POS terminal enters foreground; ~24–96 light "cables" draw across
  the floor and up the back wall; ~96–187 settled full composition, very slow drift.
- **Geometry:** consistent device geometry throughout; no morphing observed between sampled frames.
- **Flashes:** none. Brightness ramps smoothly.
- **Watermarks / logos:** none visible. A tiny dot artifact at ≈(30,52) top-left (covered by the
  header) and possibly a very faint smudge at the bottom edge (not visible at normal contrast).
- **Unwanted typography — FOUND:** AI pseudo-text on the laptop/phone screens ("Comence",
  "Comerrce", "CE8ECRE") and POS screen. Beside a "Digital Commerce" wordmark this reads as a
  misspelling. **Mitigation (applied):** feathered soft-focus mask (σ 4.2) over the screens,
  interpolated across keyframes 40/47/94/141/187 → reads as depth of field. **Better fix (owner
  decision):** composite a designed storefront UI onto the screens, or regenerate the video.
- **Crop safety:** desktop left 40% is clean dark background in all frames ≥40 → copy safe area OK.
  Portrait 9:16 crop would cut the devices (span ≈ x 780–1920) → mobile uses a **square crop** of
  the final frame with copy above (spec §7.2 step 5).
- **Trim / chapters (DEFAULT, editable in `scripts/media/hero.config.json`):** sequence starts at source
  frame 40 (frames 0–39 are near-black motion blur — a poor first canvas frame). Chapters by
  manifest index: storefront 0–11, channels 12–29, connections 30–60, unified-commerce 61–111.
- **Rights:** not established by inspection — owner confirmation required before production.

## Generated stills (Higgsfield, approved 2026-12-02)

Masters: `assets-master/images/higgsfield/img0N-{a,b,c}.png` (git-ignored; keep a backup). Derived files:
`public/media/images/v1/` via `npm run media:images` (config `scripts/media/images.config.json`; the
manifest `images.json` is generated). Model: Higgsfield `gpt_image_2_6`, quality high, 2k; 2 credits each,
12 generated = 24 credits. Rights: generated under the owner's Higgsfield account for this website.

| ID | Asset | Used in | Master (job id) | Crop | Largest AVIF |
|---|---|---|---|---|---|
| G01 | `cta-horizon` (IMG-01 v. a) | Every closing CTA band (decorative, `alt=""`) | img01-a (`73f540af…`) | 21:9, bottom | 19 KB @2400 |
| G02 | `shopify-devices` (IMG-02 v. c) | Home §04 Shopify section (informative alt in `content/media.ts`) | img02-c (`19faeadb…`) | 1:1 | 40 KB @1280 |
| G03 | `about-network` (IMG-03 v. c) | `/about` hero aside (decorative) | img03-c (`d4aa633d…`) | 4:5 desktop, 16:9 mobile (CSS) | 19 KB @960 |
| G04 | `shopify-counter` (IMG-04 v. b) | `/shopify` hero backdrop (decorative, LCP, eager) | img04-b (`d5e909f3…`) | 16:9 | 34 KB @2560 |

Review checklist, all four: no readable text ✅ · no logos or brand names ✅ · crop checked at 390 and 1440 px ✅
· overlaid copy on solid scrim, so AA does not depend on the photo ✅. Unused variants stay in the masters folder.
