# Digital Commerce — corporate website

B2B website for Digital Commerce: Shopify ecommerce plus connected omnichannel systems (retail/POS,
ERP, payments, fiscalization, loyalty, BNPL). Informative only; its goal is qualified project inquiries
through the contact form.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript strict · CSS Modules + design tokens · GSAP
(hero only, lazy-loaded) · zod · Resend (email) · Upstash Redis (rate limit) · Vercel.
**Tests:** Vitest (unit) · Playwright + axe (e2e and accessibility).

| Start here | |
|---|---|
| Folder structure, conventions, how to add things | [docs/architecture.md](docs/architecture.md) |
| Changing text, facts, images | [docs/editing-guide.md](docs/editing-guide.md) |
| Deploying, domain, rollback | [docs/deployment-runbook.md](docs/deployment-runbook.md) |
| Test status and audits | [docs/qa-report.md](docs/qa-report.md) |
| All documents | [docs/README.md](docs/README.md) |
| Rules for contributors and coding agents | [CLAUDE.md](CLAUDE.md) |

## Requirements
Node 24 (`.nvmrc`; ≥ 20.9 works), npm 11.

## Quick start
```sh
npm install
cp .env.example .env.local        # all keys documented inside; empty values are safe locally
npm run dev                       # http://localhost:3000
```
With `SITE_URL` empty, every page is `noindex` (by design until the domain is verified). With
`INQUIRY_DELIVERY` empty (= `mock`), the contact form works locally without sending email. Set `PREVIEW_MODE=true`
to see the internal `/styleguide` board.

## Commands

| Command | What it does |
|---|---|
| `npm run verify` | typecheck + lint + unit tests + production build: run before every pull request |
| `npm run test` / `npm run test:e2e` | unit tests / Playwright (starts or reuses a production server on :3100) |
| `npm run media:hero` | rebuild hero posters, frames and manifest from `assets-master/video/hero-master.mp4` (not in git) |
| `npm run media:hero:check` | validate the committed hero manifest |
| `npm run media:images` | rebuild the Higgsfield stills from `assets-master/images/` (`media:images:check` validates them) |
| `npm run media:og` / `npm run media:brand` | regenerate the social image / web logo copies |
| `npm run qa:overflow` · `qa:budgets` · `qa:hero` · `qa:screens` | checks against a running server (`npx next start -p 3100`) |
| `npm run qa:contrast` | WCAG contrast table for the token palette |

## Project status (2026-12-02)
Phases 0–6 are complete. **Preview (Vercel login required):** https://digital-commerce-web-git-preview-iljazkasi-4534.vercel.app.
It is deployed from the `preview` branch: `git push origin main:preview`. **Not yet:** custom domain, real email delivery
(Resend), shared rate-limit store (Upstash), production. See the runbook, sections 3–7. Business facts (email, phone, address,
legal entity, partner status) stay unpublished until they are confirmed ([docs/content-verification.md](docs/content-verification.md)).
