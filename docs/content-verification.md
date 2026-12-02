# Content & claim verification register (spec §1.2–1.3, §12.3)

Statuses: **CONFIRMED** (explicit user requirement/observed) · **DEFAULT** (our decision, editable)
· **UNVERIFIED** (proposed, not validated) · **UNKNOWN** (not provided). Only CONFIRMED and DEFAULT
items may render; UNVERIFIED/UNKNOWN stay `null` in `src/content/site.ts`.

| Item | Status | Rendered? | Where | Needed to change status |
|---|---|---|---|---|
| Brand name "Digital Commerce" | CONFIRMED | Yes | everywhere | — |
| Official wordmark (SVG) | CONFIRMED (owner, master prompt) | Yes | header, footer | Owner confirms C2PA-tagged file = approved mark |
| Positioning "We build connected commerce." | DEFAULT (spec §3) | Yes | footer | Owner review |
| Informative site, Shopify focus, omnichannel offering | CONFIRMED | Yes | copy | — |
| Capability copy (solutions, services, Shopify sections) | DEFAULT draft (spec §5–6) | Yes (preview) | all pages | **Owner business review before launch** |
| Legal entity name | UNKNOWN | No | — | Owner supplies |
| Domain `digitalcommerce.one` | UNVERIFIED | No (`SITE_URL` empty → noindex) | config | Ownership + DNS confirmed |
| `info@` / `sales@digitalcommerce.one` | UNVERIFIED | No | — | Mailbox exists + tested |
| Tirana, Albania | UNVERIFIED | No | — | Owner confirms public address |
| Phone, social URLs | UNKNOWN | No | — | Owner supplies |
| Shopify Partner status / badge | UNVERIFIED | **No (never without evidence)** | — | Partner evidence + badge usage permission |
| Shopify Plus / POS / B2B expertise | UNVERIFIED scope | Descriptive only, no expertise claims | Shopify page (Phase 2) | Owner confirms delivered work |
| ERP, bank, fiscal, loyalty, BNPL, courier vendors | UNKNOWN | Generic categories only | ecosystem, solutions | Owner names supported providers |
| Clients, logos, testimonials, case studies, metrics, awards | UNKNOWN | No | — | Evidence + permission |
| Team, founding date, office | UNKNOWN | No | — | Authentic bios + permissions |
| Response-time / SLA promises | UNKNOWN | No | — | Real policy |
| Hero video V01 rights | UNVERIFIED | Yes (preview) | home hero | Owner confirms rights incl. on-screen imagery |
| "Limitless growth" slogan | DEFAULT: omitted | No | — | Optional, never as a performance claim |
| Copyright year | Runtime current year | Yes | footer | — |
| Privacy / cookie policy text | UNKNOWN (needs legal review) | Labelled draft in preview only | Phase 2 | Reviewed entity, processors, retention |
