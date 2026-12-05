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
| D14 | 2026-12-02 | Hero sequence trimmed to source frames 40–187, 112 frames, 1600px WebP q74 = 3.63 MiB | Frames 0–39 near-black motion blur; within ≤6 MB target | Yes (`scripts/media/hero.config.json`) |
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

## Phases 2–3 (built together after the owner's "continue with all the phases")

| ID | Date | Decision | Reason | Reversible? |
|---|---|---|---|---|
| D27 | 2026-12-02 | Phases 2 and 3 delivered as one increment (static sections were built directly with their interactive features). | Avoids writing throw-away placeholders; owner asked to build everything without stopping. | n/a |
| D28 | 2026-12-02 | Builder state = external store (`useSyncExternalStore`) + sessionStorage `dc-builder`, not a React context provider. | Shared by builder, ecosystem, solution pages and contact form with no provider in the root layout; server snapshot is the empty selection (spec initial state). | Yes |
| D29 | 2026-12-02 | Rate-limit/idempotency store: Upstash Redis REST (free tier) via plain `fetch`; per-instance memory store when unset (dev/preview). | Distributed limits on serverless without an SDK dependency; no paid tier needed. Owner must create the database (runbook). | Yes — `KeyValueStore` interface |
| D30 | 2026-12-02 | Delivery: Resend HTTP API via `fetch`, fixed sender/recipient from env, visitor email as Reply-To, plain text only. Provider `Idempotency-Key` reuses our key. | Spec §11.2; no HTML templating = no HTML injection surface. | Yes — `DeliveryAdapter` interface |
| D31 | 2026-12-02 | Cross-origin POSTs get 403 (spec lists 400 for malformed input only); unsupported content types get 415. | Clearer operational signal; same-origin form + fetch never hit these. | Yes |
| D32 | 2026-12-02 | Honeypot hits return a normal 202 with a random id and deliver nothing. | No signal for bots to adapt to. | Yes |
| D33 | 2026-12-02 | No-JS form posts carry no idempotency key; the server derives one from email+name+message+source hash. | Prevents duplicate deliveries on double-submit without JavaScript. | Yes |
| D34 | 2026-12-02 | Unreviewed privacy notice is `noindex` and excluded from the sitemap. | A draft labelled as such should not be indexed. | Yes — flips with `reviewed: true` |
| D35 | 2026-12-02 | JSON-LD (Organization, BreadcrumbList), canonical, OG image and sitemap entries render only when `SITE_URL` is verified. | Absolute URLs would otherwise point at an unverified domain. | Yes |
| D36 | 2026-12-02 | OG image is a static PNG generated by `npm run media:og` from the logo vector and colours read from tokens.css. | No runtime image generation, no literal colours in TS. | Yes |
| D37 | 2026-12-02 | Homepage Shopify section reuses the square hero still until Higgsfield imagery is approved (IMG-02 in image-briefs.md). | No unapproved generation. | Yes |
| D38 | 2026-12-02 | Primary interest allowlist = the eight solution slugs + "other". | Spec: "solution categories plus Other". | Yes |

## Phase 4

| ID | Date | Decision | Reason | Reversible? |
|---|---|---|---|---|
| D39 | 2026-12-02 | Poster = final (complete) frame; the canvas fades in (480 ms) showing frame 0 once it is decoded, then scroll assembles the scene back to the final frame. | Static / no-JS / mobile visitors see the full composition; the fade avoids a hard cut. | Yes — swap poster to `desktopStart` |
| D40 | 2026-12-02 | Story wrapper 400svh (300svh travel), sticky stage below the sticky header; only applied while `data-sequence="on"`. | Spec §7.5 default; no blank scroll in static modes. | Yes — one CSS value |
| D41 | 2026-12-02 | GSAP + ScrollTrigger are dynamic imports inside the enhancement; a `gsap.context` is reverted on unmount/eligibility change. Eligibility (desktop, motion, Save-Data) is decided in React, so the site's own motion switch also tears the sequence down. | Keeps GSAP out of the initial bundle; `gsap.matchMedia` cannot observe the site toggle. | Yes |
| D42 | 2026-12-02 | Frame cache: 12 decoded bitmaps max, 4 concurrent fetches, anchors at 0/¼/½/¾/end + ±3 neighbours; aborted when obsolete; poster mode after frame 0 fails twice or 6 frames fail twice. | Spec §7.6. | Yes |
| D43 | 2026-12-02 | Higgsfield: briefs + estimate only (≈24 credits for 12 images). No generation without approval. | Master prompt §5. | n/a |
| D44 | 2026-12-02 | Content-Security-Policy ships as **Report-Only** (self-only sources, `'unsafe-inline'` scripts/styles); `upgrade-insecure-requests` dropped (ignored in report-only, logged a console error). | Enforcing needs per-request nonces (proxy.ts) which disables static rendering; decide at launch with real traffic. | Yes — see deployment runbook §Security |
| D45 | 2026-12-02 | `experimental.inlineCss: true`. | All CSS ≈15 KB gzip; removes render-blocking requests (LCP −0.4 s measured). | Yes — one flag |
| D46 | 2026-12-02 | Global list reset written as `:where(ul[role='list'], ol[role='list'])` (zero specificity). | The old reset out-ranked module classes and zeroed the process timeline's padding (rail ran through the step numbers). Modules must always win over resets. | Yes |
| D47 | 2026-12-02 | Later homepage sections use `content-visibility: auto` (+ `contain-intrinsic-size`); decorative SVG flow animations run 3 iterations, not infinite. | Home TBT 700 → 340 ms; WCAG 2.2.2 (no endless motion). QA scripts force sections visible before capturing/measuring. | Yes |
| D48 | 2026-12-02 | E2E submissions send a unique simulated `x-forwarded-for`; the rate limiter itself is unchanged. | Repeated local runs tripped the real 5 / 15 min limit (correct behaviour, flaky test). On Vercel the platform sets the header. | Yes |
| D49 | 2026-12-02 | Folder restructure: `scripts/media/*` (asset builds) vs `scripts/qa/*` (checks); React hooks in `src/hooks/`; npm scripts `media:*`, `qa:*`, `verify`; removed dead `media:probe`. Added `.github/workflows/ci.yml` (local only), `.nvmrc`, `.editorconfig`. | Maintainability audit (docs/architecture.md §Audit). No route groups: the flat `src/app` maps 1:1 to URLs and has one layout. | Yes |
| D50 | 2026-12-02 | Budget check counts JS fetched after `load` (desktop GSAP, 52 KB) as deferred, reported separately. | Spec §15 budgets initial load; the sequence is a deferred desktop enhancement. | Yes |
| D51 | 2026-12-02 | Higgsfield stills generated (owner approval): 4 briefs × 3 variants, 24 credits. Picks: IMG-01 a (b/c had a centre seam artefact), IMG-02 c (varied abstract screens, distinct from the hero), IMG-03 c (square nodes echo the logo mark), IMG-04 b (cleanest light, empty left third). Decorative images use `alt=""`; text always sits on a solid scrim. New pipeline `scripts/media/build-images.mjs` + generated manifest, mirroring the hero. | Spec image slots; design audit R4/R7/R10. | Yes — change `images.config.json`, re-run `npm run media:images` |
| D52 | 2026-12-02 | `/shopify` hero: the four jump cards were replaced by the IMG-04 full-bleed backdrop. | The cards duplicated the page's own table of contents right below, and they would have covered the devices in the photo. The homepage §04 still links to each `/shopify#…` section. | Yes — restore the `aside` prop |
| D53 | 2026-12-02 | Hosting live as a **preview**: GitHub `userik96/digital-commerce-web` (private) → Vercel project `digital-commerce-web` (team `iljazkasi-4534`). The site deploys from the `preview` branch; `main` is the production branch, and its builds are skipped by an Ignored Build Step until `INQUIRY_DELIVERY=resend` is set for production. Preview env: `PREVIEW_MODE=true`, `INQUIRY_DELIVERY=mock`, `RATE_LIMIT_SALT` (sensitive, preview + production). Vercel Authentication protects every URL except custom domains. | Owner approval to publish. A failed production build on every push would be noise, and a production site without real delivery must never go live (release guard). | Yes — clear the Ignored Build Step in Project → Settings → Git |
| D54 | 2026-12-05 | Vercel Authentication **turned off** for the project at the owner's request, so the preview can be shared for review. Pages stay `noindex` (no `SITE_URL`), and the contact form stays in mock mode (nothing is emailed). | Owner needs a public review link. | Yes — Project → Settings → Deployment Protection → Vercel Authentication |
