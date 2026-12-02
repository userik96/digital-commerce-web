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
| D07 | 2026-12-02 | Proposed: inline/served copies of the logo are optimised with the C2PA `<metadata>` stripped (15.3 KB → ~7.6 KB); originals with provenance are kept unchanged in `public/brand/` | Byte budget; provenance preserved in originals | Yes — **pending user OK** |
| D08 | 2026-12-02 | Proposed: ffmpeg/ffprobe via `ffmpeg-static` / `ffprobe-static` devDependencies (not on system PATH) | Reproducible on any machine, no system install | Yes — **pending user OK** |
| D09 | 2026-12-02 | `/terms` not published in V1 (spec §4: only if reviewed content exists) | Spec | Yes |
| D10 | 2026-12-02 | Git-ignore `public/video/*.mp4` and `assets-master/` from the first commit | Master video must never be committed | Yes |
