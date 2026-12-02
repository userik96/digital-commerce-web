# Decisions log

Format: decision · reason · reversible?

| # | Date | Decision | Reason | Reversible? |
|---|---|---|---|---|
| D01 | 2026-12-02 | Replace the Astro placeholder with Next.js App Router + TS strict + CSS Modules | Master prompt §2 override; spec §12.1 | Yes, but costly after Phase 2 |
| D02 | 2026-12-02 | Inquiry endpoint is `POST /api/inquiries` (spec §11.2), not the scaffold's `/api/contact` | Spec wins over repo | Yes |
| D03 | 2026-12-02 | Drop Cloudflare Turnstile from the default build; honeypot + distributed rate limit + same-origin checks. Challenge only if abuse appears (spec §11.2) | Old CLAUDE.md predates spec; spec says challenge only if warranted | Yes (adapter hook kept) |
| D04 | 2026-12-02 | English only; drop `src/i18n/sq.json`; content catalog structured for later locales | Master prompt §2 | Yes |
| D05 | 2026-12-02 | Discard empty scaffold content (`src/content/services/*.md`, case-studies) | Empty; spec defines copy | Yes |
| D06 | 2026-12-02 | Logo SVGs in `public/brand/logo/` are the production vectors (resolves spec B01) | Master prompt §1. Note: their C2PA manifest says Claude created/modified them — owner should confirm they match the approved mark | Yes |
| D07 | 2026-12-02 | Proposed: inline/served copies of the logo are optimised with the C2PA `<metadata>` stripped (15.3 KB → ~7.6 KB); originals with provenance are kept unchanged in `public/brand/` | Byte budget; provenance preserved in originals | Yes — taken (user: "decide what is best") |
| D08 | 2026-12-02 | Proposed: ffmpeg/ffprobe via `ffmpeg-static` / `ffprobe-static` devDependencies (not on system PATH) | Reproducible on any machine, no system install | Yes — taken (user: "decide what is best") |
| D09 | 2026-12-02 | `/terms` not published in V1 (spec §4: only if reviewed content exists) | Spec | Yes |
| D10 | 2026-12-02 | Git-ignore `public/video/*.mp4` and `assets-master/` from the first commit | Master video must never be committed | Yes |
| D11 | 2026-12-02 | Project stays in OneDrive for now; recommend moving to e.g. `C:\dev\` before heavy test runs | Moving is the user's call; risk = sync locks/slow installs | Yes |
| D12 | 2026-12-02 | Next.js 16.5 / React 19.3 / **TypeScript 6.0** (not 7.0): `eslint-config-next@16.5` peer range is `<6.1` | Compatibility over newest | Yes |
| D13 | 2026-12-02 | npm 11 install scripts stay blocked; ffmpeg/ffprobe binaries arrived without running them (verified present) | Don't bulk-approve scripts | Yes |
| D14 | 2026-12-02 | Hero sequence trimmed to source frames 40–187, 112 frames, 1600px WebP q74 = 3.63 MiB | Frames 0–39 near-black motion blur; within ≤6 MB target | Yes (`scripts/hero.config.json`) |
| D15 | 2026-12-02 | Feathered soft-focus mask over AI pseudo-text on device screens in all derived hero media | "Comence"-style text beside the brand name reads as an error. Better fix (composite real UI / regenerate) is an owner decision | Yes |
| D16 | 2026-12-02 | Mobile hero = square crop of final frame, copy above; desktop = full-bleed with image offset 16% right + left scrim | Portrait crop loses devices; keeps copy on solid obsidian for contrast | Yes |
| D17 | 2026-12-02 | Derived hero media (posters + frames, ~4 MB) are committed in versioned `public/media/hero/v1/` | Vercel builds from git; atomic versioned deploys (spec §7.4) | Yes |
| D18 | 2026-12-02 | Accent = logo teal `#22E5B5`; green `#22E58D` / turquoise `#22E5D2` derived ±hue; light-surface accent = logo `#087A61`; obsidian = logo `#0B0C0D` (manifest theme kept) | Master prompt §2 reconciliation | Yes |
| D19 | 2026-12-02 | Fonts via `next/font/local` from Fontsource latin WOFF2; only Manrope preloaded | Spec §3.2 font budget (102.6 KB total) | Yes |
| D20 | 2026-12-02 | `#top` anchor lives on the global header (not the hero) so "Back to top" works on every page | Spec lists `#top` for the hero; same effect site-wide | Yes |
| D21 | 2026-12-02 | Solutions grouped as Sell everywhere / Take payment / Run & grow in the mega menu | Spec asks for "categorized" links without naming categories | Yes |
| D22 | 2026-12-02 | Indexing allowed only with verified `SITE_URL` + production + preview off; otherwise every page is `noindex` | Spec §16 — safe default | Yes |
| D23 | 2026-12-02 | `/styleguide` internal board: 404 in production unless `PREVIEW_MODE=true`; noindex | Useful for review, never public | Yes |
| D24 | 2026-12-02 | The only colour outside tokens.css is the `themeColor` meta (`#0B0C0D`) — Next.js metadata can't read CSS vars | Unavoidable; matches manifest | Yes |
| D25 | 2026-12-02 | "Skip animation" link is rendered with the canvas enhancement (Phase 4); the static hero has no animation to skip | Spec §5 | Yes |
| D26 | 2026-12-02 | Reduce-motion switch: effective = OS OR site toggle; when OS requests it, switch shows On and is aria-disabled with an explanation | Spec §3.3 "combine with OS preference" | Yes |
