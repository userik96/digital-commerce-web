# Digital Commerce — corporate website

Next.js (App Router) · React · TypeScript strict · CSS Modules. Spec: [docs/SPEC.md](docs/SPEC.md).
Rules for contributors and agents: [CLAUDE.md](CLAUDE.md). Full handover docs arrive in Phase 6.

## Requirements
Node ≥ 20.9 (developed on Node 24), npm 11.

## Commands
```sh
npm install
npm run dev             # http://localhost:3000
npm run build && npm start
npm run typecheck && npm run lint
npm run media:hero      # rebuild hero posters/frames/manifest from assets-master/video/hero-master.mp4
node scripts/build-hero.mjs --check   # validate the committed hero manifest
node scripts/contrast.mjs             # palette contrast table
node scripts/optimise-brand.mjs       # regenerate web logo copies
node scripts/screenshots.mjs <outDir> [baseUrl]   # review screenshots (server must be running)
```

Copy `.env.example` to `.env.local`. With `SITE_URL` empty every page is `noindex` (by design).
Set `PREVIEW_MODE=true` to see the internal `/styleguide` board.

The hero master video is **not** in git: place it at `assets-master/video/hero-master.mp4`.
