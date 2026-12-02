/**
 * Site facts. RULE (spec §1.3, §12.3): anything not confirmed by the owner is `null` and is
 * therefore not rendered. Never replace a null with a plausible-looking value.
 * Status of every item: docs/content-verification.md.
 */
export type VerifiedClaim = { id: string; text: string; evidence: string; verifiedOn: string };
export type SocialLink = { label: string; href: string };

export const site = {
  brandName: 'Digital Commerce', // CONFIRMED
  positioning: 'We build connected commerce.', // DEFAULT (spec §3) — approved concept line
  conceptName: 'Commerce in Motion', // DEFAULT, internal
  legalEntity: null as string | null, // UNKNOWN
  publicEmail: null as string | null, // UNVERIFIED proposals exist — not published
  publicPhone: null as string | null, // UNKNOWN
  address: null as string | null, // UNVERIFIED (Tirana proposal) — hidden
  socialLinks: [] as SocialLink[], // UNKNOWN
  verifiedClaims: [] as VerifiedClaim[], // none yet — no partner badge, metrics, clients
  /** Year the copyright line starts from; the current year is rendered at runtime. */
  copyrightHolder: 'Digital Commerce',
} as const;

export const brandAssets = {
  logoOnDark: { src: '/brand/web/logo-on-dark.svg', width: 3124, height: 1271 },
  logoOnLight: { src: '/brand/web/logo-on-light.svg', width: 3124, height: 1271 },
} as const;
