# QA report — Phase 5

**Build under test:** local production build (`next build` + `next start -p 3100`), Chromium (Playwright 1.65),
Windows 11, Node 24, 2026-12-02. **Not a deployed URL** — nothing has been deployed (owner approval pending).

Result vocabulary: **passed** (executed, green) · **failed** · **partial** (executed, some sub-checks not run — listed) ·
**not tested** (cannot be executed yet — reason given). Nothing is "assumed pass".

## How to reproduce

```sh
npm run verify                 # typecheck + lint + unit tests + production build
npx next start -p 3100 &       # then, against that server:
npm run test:e2e               # Playwright, desktop 1440 + mobile Pixel 7 projects, axe scans
npm run qa:overflow            # 8 viewports × 11 routes
npm run qa:hero                # sequence on/off modes + frame requests
npm run qa:budgets             # transfer budgets → docs/qa/budgets.json
npm run media:hero:check       # hero manifest integrity
```

## Summary

| Suite | Result |
|---|---|
| TypeScript strict (`tsc --noEmit`) | passed — 0 errors |
| ESLint (next config) | passed — 0 problems |
| Unit tests (Vitest) | passed — 41 / 41 (catalog, builder, simulator, inquiries, hero) |
| E2E (Playwright) | passed — 76 passed, 4 skipped by design (viewport-specific tests skip on the other project), 0 failed |
| Contact E2E repeated ×3 | passed — 12 / 12 (was flaky: see D48) |
| Horizontal overflow | passed — 0 offenders at 320/375/390/768/1024/1440/1920 and 844×390 landscape |
| Hero manifest check | passed |
| Budgets | passed — 6 / 6 route × viewport combinations |

## Spec test matrix (§19)

| ID | Area | Result | Evidence / what was not covered |
|---|---|---|---|
| T01 | Routes / content | **passed** | `routes.spec.ts`: all 12 test routes (every page + three solution pages) render one H1 and a unique title; every internal link and in-page anchor resolves; unknown route and unknown solution slug → 404. |
| T02 | Fact integrity | **passed** | `routes.spec.ts` scans all 12 routes on both viewports: no `mailto:`/`tel:` links, no partner-status wording, no blockquotes/review markup or testimonial/client wording, no third-party images, current copyright year (rendered at runtime). All unknown facts are `null` in `src/content/site.ts`; see `docs/content-verification.md`. Legal pages are labelled drafts. |
| T03 | Hero sequence | **partial** | Passed: start / middle / end + reverse chapter mapping, frame decoding with 0 errors, skip link (`qa:hero`, screenshots `docs/screenshots/phase4/`); unit tests for `frameForProgress`, `coverRect`, `backingSize`, frame cache limits (≤4 concurrent, ≤12 decoded) and first-frame failure → poster mode. **Not run:** browser-level missing-manifest, resize, fast-jump and request-abort tests (the code paths exist; only the above are automated). |
| T04 | Hero fallback | **passed** | Reduced motion: 0 frame requests; mobile: 0; site motion toggle tears the sequence down; no 400svh runway unless `data-sequence="on"`; poster + CTAs render without JS. |
| T05 | Ecosystem | **passed** | All 10 nodes by mouse and keyboard, `aria-pressed`, panel follows, hover never changes selection; mobile `<details>` list carries the same nodes and links. Touch: emulated (Pixel 7 project), not a physical device. |
| T06 | Simulator | **passed** | Double-click starts once; stock 24→23 exactly once; pause keeps progress; resume, reset (focus returns), replay, show-all; reducer unit tests prove stale `runToken` timers cannot change reset state. |
| T07 | Simulator isolation | **passed** | Network listener during a full run: 0 external or `/api/` requests; no links, no text/number/tel inputs. |
| T08 | Builder | **partial** | Ten capability IDs (unit); unique count, suggested never auto-selected, reset + undo, sessionStorage persistence across reload, `.txt` download, contact hand-off by query; invalid query values and corrupt/old stored state ignored (unit + e2e). Storage *exceptions* (private mode, quota) are caught in `store.ts` but not exercised by a test. |
| T09 | Contact validation | **passed** | Server-side: 422 invalid, 413 oversized (>32 KiB), 415 wrong type, 403 cross-site, 400 malformed (curl + unit); Unicode name retained; error summary focused, `aria-invalid` set, values kept; works without JavaScript (native POST → 303 → thank-you). |
| T10 | Delivery | **partial** | Passed with the **mock** adapter: 202, idempotent retry returns the same inquiry ID, provider failure → 503 with values kept (unit). **Not tested:** real Resend delivery to a test inbox — needs owner's Resend account, verified sender domain and `DELIVERY_API_KEY`. |
| T11 | Accessibility | **partial** | axe (WCAG 2.2 AA tags) on every route, desktop + mobile: 0 violations; Lighthouse accessibility 100; keyboard journeys for menus (focus return), ecosystem, builder, form; contrast table (`docs/media/contrast.md`); reduced motion. **Not tested:** real screen reader (NVDA / VoiceOver) pass and 400 % browser zoom by hand. |
| T12 | Performance | **passed** (lab) | See below. Field data does not exist yet (no deployment). |
| T13 | SEO | **partial** | Unique titles/descriptions, canonical only when an origin is set, `noindex` everywhere while `SITE_URL` is empty (by design, D-series), sitemap/robots gated, Organization + BreadcrumbList JSON-LD (escaped). **Not tested:** production indexing — needs the verified domain. Lighthouse SEO 66 is the deliberate `noindex`. |
| T14 | Security / privacy | **passed** | No secrets in the repo (`.env*` ignored, `.env.example` documented); server code is `server-only`; JSON-LD escapes `<`; inquiry email is plain text with a single-line subject (no header injection); fixed destination from env only; rate limit 5 / 15 min / hashed source + global 60 → 429 + `Retry-After`; honeypot; release guard fails a production build with mock delivery; no cookies, only `sessionStorage` (builder) and `localStorage` (motion preference) — listed on `/cookies`; security headers + CSP Report-Only (D44). |
| T15 | Responsive | **passed** | `qa:overflow` at 320, 375, 390, 768, 1024, 1440, 1920 and 844×390 landscape on 11 routes; full-page screenshots `docs/screenshots/phase5/`. |
| T16 | Browser support | **not tested** | Only Chromium was run. Firefox, WebKit/Safari, Edge and real iOS Safari / Android Chrome need a deployed preview (or `npx playwright install` of extra engines) — runbook step. Scroll-driven reveals are behind `@supports`; content is visible without them. |
| T17 | Deployment | **not tested** | Clean local build: passed; immutable `/media` cache header: passed. Custom domain, TLS, configured Vercel environment and rollback rehearsal need the owner's approval for GitHub + Vercel. |

## Performance (T12)

**Transfer, first load, cache disabled** (`docs/qa/budgets.json`; budgets: total ≤ 1200 KB, JS ≤ 200 KB, CSS ≤ 50 KB, fonts ≤ 160 KB):

| Viewport | Route | Total KB | Initial JS KB | Fonts KB | Deferred JS KB | Hero frames KB | Pass |
|---|---|---|---|---|---|---|---|
| mobile | `/` | 351 | 168 | 88 | 0 | 0 | ✅ |
| mobile | `/solutions/payments` | 344 | 157 | 103 | 16 | 0 | ✅ |
| mobile | `/contact` | 321 | 160 | 88 | 12 | 0 | ✅ |
| desktop | `/` | 456 | 168 | 103 | 52 (GSAP) | 250 (progressive) | ✅ |
| desktop | `/solutions/payments` | 409 | 157 | 103 | 16 | 0 | ✅ |
| desktop | `/contact` | 394 | 160 | 88 | 13 | 0 | ✅ |

CSS is inlined (D45), so it counts inside the HTML document. Hero frames load progressively on desktop only, and are excluded from the budget (spec §15).

**Lighthouse** (`docs/qa/lighthouse/*.json`):

| Run | Perf | A11y | Best practices | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Home, mobile, DevTools throttling | 92 | 100 | 100 | 1.3 s | 1.9 s | 340 ms | 0 |
| /solutions/payments, mobile, DevTools throttling | 89 | 100 | 100 | — | 1.9 s | 380 ms | 0 |
| Home, desktop | 97 | 100 | 100 | — | 1.1 s | — | 0 |
| Home, mobile, simulated (Lantern) | 83 | 100 | 100 | — | 3.7 s | — | 0 |

The simulated-throttling LCP is a modelling artefact. The DevTools-throttled run measures 1.9 s on the same build. The remaining TBT comes from React hydration on a long page. The next lever would be splitting the simulator and builder below the fold with `next/dynamic` (refinement R8).

## Design audit — 10 ranked refinements

| # | Refinement | Impact | Status |
|---|---|---|---|
| R1 | Process timeline: rail ran through the step numbers and the markers collided with the heading (a global reset out-ranked the module). | High: visible defect on Home and Services | **Done** (D46). Fixed at the root so no other list can regress. |
| R2 | Decorative SVG flows animated forever (motion fatigue, WCAG 2.2.2, main-thread cost). | High | **Done**: 3 iterations (D47). |
| R3 | Off-screen homepage sections cost layout and paint on load (TBT 700 ms). | High | **Done**: `content-visibility` (D47), TBT 340 ms. |
| R4 | The §04 Shopify section reuses the hero photograph, so the homepage shows the same scene twice. | High: weakens the narrative | **Waiting for owner**: IMG-02 brief and ≈6–24 credits (`docs/image-briefs.md`). |
| R5 | Mobile homepage is about 14,900 px long. The ecosystem list and the eight solution cards dominate. | Medium | Proposed: collapse the mobile solution bento to a 2-column compact grid after the feature card. |
| R6 | Simulator idle state: the empty progress track reads as a stray rule above "PENDING" rows. | Medium | Proposed: hide the track until the first step, or label it "0 / 6". |
| R7 | Final CTA band and footer are both dark with a teal glow, so the page end feels like one long block. | Medium | Proposed: IMG-01 background, or a hairline plus a spacing step between them. |
| R8 | Hydration TBT on long pages. | Medium | Proposed: `next/dynamic` for the simulator and builder, with server-rendered placeholders of the same size. |
| R9 | The "Why Digital Commerce" left column is a large empty field at 1440 px. | Low | Proposed: make the heading sticky while the three principles scroll. |
| R10 | `/about` and `/shopify` heroes are text-only next to rich home sections. | Low | Waiting for owner: IMG-03 and IMG-04 briefs. |

## Open defects

None known. Items marked *partial* / *not tested* above are the open verification work. They are listed in the deployment runbook as pre-launch gates.
