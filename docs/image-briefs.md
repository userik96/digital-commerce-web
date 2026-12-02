# Image briefs — Higgsfield (awaiting owner approval)

**Status: NOT GENERATED.** Nothing below has been generated. The site works without these images:
each slot has a shipped fallback. Generation happens only after the owner approves the briefs and the
credit estimate (master prompt §5).

## Shared art direction

- **Look:** dark studio (`#0B0C0D` ink), with restrained teal light (`#22E5B5`) as the only accent. Matte
  devices and clean geometry, in the same visual language as the hero video.
- **Never:** logos (Shopify or any third party), readable brand names, real merchant products, people,
  text inside the image, fake UI copy, or flags/currency symbols that imply a market claim.
- **Screens:** abstract UI blocks only (cards, bars, no legible words). This avoids the pseudo-text
  problem found in the hero video (D15).
- **Delivery:** generate PNG, then run it through the existing pipeline (sharp → AVIF/WebP/JPEG,
  versioned folder under `public/media/`), record it in `docs/asset-register.md`, and write alt text in
  `src/content/*`.

## Briefs

| ID | Slot (file that uses it) | Ratio | Current fallback | Prompt (draft) |
|---|---|---|---|---|
| IMG-01 | Final CTA band background (`components/ui/CtaBand`) | 21:9 | CSS radial glow | "Minimal dark architectural space, low horizon, thin teal light lines converging toward a soft glow at the bottom centre, deep black background, cinematic, no objects, no text, large calm negative space in the upper two thirds for headline overlay" |
| IMG-02 | Homepage §04 Shopify & omnichannel (`sections/home/ShopifySection`, `content/media.ts → shopifyVisual`) | 1:1 | square crop of the hero still (D37) | "Laptop, smartphone and card payment terminal arranged on a dark matte platform, connected by thin glowing teal light strips on the floor, studio lighting, screens show abstract commerce UI blocks without any readable text, no logos, black background, product photography" |
| IMG-03 | `/about` intro aside (`app/about`) | 4:5 | none (text-only hero) | "Abstract close-up of a matte black surface with a precise grid of small square teal light points, some connected by thin lines, shallow depth of field, calm, technical, no text" |
| IMG-04 | `/shopify` hero aside, behind the four cards (`app/shopify`) | 16:9 | none (cards on a hairline grid) | "Wide dark studio scene with a retail counter, a payment terminal and a tablet on a stand, edge-lit in teal, abstract UI blocks on screens, no text, no logos, generous empty space on the left" |

## Credit estimate (queried 2026-12-02, Higgsfield `estimate_image_cost`, no job submitted)

| Model | Settings | Credits per image |
|---|---|---|
| GPT Image 2.6 (Higgsfield default image model) | quality `high`, resolution `2k`, 16:9 or 1:1 | **2** |

| Plan | Images | Credits |
|---|---|---|
| Recommended: 3 variants × 4 briefs | 12 | **≈ 24** |
| Minimal: IMG-02 only, 3 variants | 3 | ≈ 6 |
| One selection round of refinements (≈ 4 edits) | 4 | ≈ 8 |

The quoted price can change; it is re-checked immediately before any generation.

## To approve

Reply with the brief IDs to generate, for example "generate IMG-02 and IMG-01, 3 variants each".
Variants are reviewed against this checklist before use:

- [ ] no readable text
- [ ] no logos
- [ ] crop works at 390 px and 1440 px
- [ ] contrast is still AA for the overlaid copy
