# Editing guide — changing text, facts and images

For whoever updates the website's content. No React knowledge is needed: every visible sentence is
in a plain TypeScript file under `src/content/`. Edit the text between the quotes, save, and check the
result with `npm run dev` (http://localhost:3000).

## Where each piece of text lives

| What you see | File |
|---|---|
| Homepage sections (hero, headings, intros, CTA band) | `src/content/pages/home.ts` |
| One solution page (e.g. /solutions/payments) | `src/content/catalog/solutions/<slug>.ts`: title, intro, use cases, "What we connect", flow, FAQ, SEO title and description |
| Solutions overview page | `src/content/pages/solutions.ts` |
| Shopify / Services / About / Contact pages | `src/content/pages/<page>.ts` |
| Services, process steps (Discover … Grow) | `src/content/catalog/services.ts` |
| Ecosystem diagram nodes and their panels | `src/content/catalog/ecosystem.ts` |
| Solution builder capabilities and business types | `src/content/catalog/capabilities.ts` (keep exactly ten capabilities) |
| Simulator steps and labels | `src/content/catalog/simulator.ts` (synthetic demo: never real prices, merchants or receipts) |
| Menus and footer links | `src/content/navigation.ts` |
| Page titles and descriptions (browser tab, Google) | `src/content/meta.ts` and each solution file's `meta` |
| Buttons, 404 / error pages, footer line | `src/content/ui.ts` |
| Privacy and cookie notices | `src/content/pages/legal.ts` (**drafts until a lawyer reviews them**) |
| Image alt text and image paths | `src/content/media.ts` |
| Company facts: email, phone, address, legal entity, social links | `src/content/site.ts` |

## Text rules

- Keep the quotes. In single-quoted text, write apostrophes as `’` or escape them as `\'`.
- Each solution page must stay genuinely different. The unit test fails if two solution pages share an identical intro, FAQ answer or use case.
- Make no claims you can't prove: no "certified", "partner", "leading", client names, numbers of projects or response-time promises until they are confirmed and logged.
- English only, Oxford spelling: British forms with -ize ("authorization", "fulfilment", "centre", "optimize").

## Publishing a company fact (email, phone, address, social, legal entity)

These are deliberately `null` today, so the site shows nothing for them. To publish one:

1. Confirm it is real and tested (send a test email to the mailbox; ring the number).
2. Set it in `src/content/site.ts`, e.g. `publicEmail: 'hello@your-domain.com' as string | null,`.
3. Change its row in `docs/content-verification.md` to **CONFIRMED**, with the date and who confirmed it.
4. The footer and contact page show it automatically. Then update the T02 test in `tests/e2e/routes.spec.ts`, which currently asserts that there are **no** `mailto:` or `tel:` links: allow exactly the confirmed address.

The Shopify Partner badge, client logos and testimonials need written evidence and permission first (spec §1.3).

## Images

- Never drop a raw photo into `public/`. Images go through the pipeline described in `docs/asset-register.md`: AVIF, WebP and JPEG sizes in a versioned folder. Register each image (source, licence, where it is used) and write alt text in `src/content/media.ts`.
- **To swap a still:** put the new master PNG in `assets-master/images/`, point its entry in `scripts/media/images.config.json` at it (bump `version` to `v2` so caches cannot serve the old file), run `npm run media:images`, and update the alt text in `src/content/media.ts`.
- Planned AI images and their prompts: `docs/image-briefs.md`. Nothing is generated without approval of the credit estimate.
- Logos: use only the files in `public/brand/`. Never recreate the wordmark with a font.

## Before you publish a change

```sh
npm run verify        # types, lint, unit tests and production build must all pass
npm run test:e2e      # optional locally; CI runs it on every pull request
```

Then commit with a short message (e.g. `content: update payments FAQ`) and open a pull request. The
Vercel preview link on the pull request shows the change before it goes live.
