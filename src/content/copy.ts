/**
 * Interface strings and page copy that is not part of a catalog. Draft copy from the spec;
 * capability statements need owner review before launch (docs/content-verification.md).
 */
export const ui = {
  skipLink: 'Skip to content',
  menuOpen: 'Menu',
  menuClose: 'Close',
  menuLabel: 'Site menu',
  primaryNavLabel: 'Primary',
  footerNavLabel: 'Footer',
  homeLinkLabel: 'Digital Commerce — home',
  solutionsToggle: 'Solutions',
  solutionsMenuHint: 'Not sure where to start?',
  solutionsMenuCta: 'Build your commerce',
  reduceMotion: 'Reduce motion',
  reduceMotionSystem: 'On — set by your system',
  backToTop: 'Back to top',
  previewBadge: 'Preview',
} as const;

export const footerCopy = {
  solutionsHeading: 'Solutions',
  companyHeading: 'Company',
  legalHeading: 'Legal',
  rights: 'All rights reserved.',
} as const;

export const homeHero = {
  eyebrow: 'Connected commerce',
  title: 'One platform. Every channel.',
  /** Art-directed line breaks for the H1; joined text equals `title`. */
  titleLines: ['One platform.', 'Every channel.'],
  lead: 'We connect your online store, retail locations and business operations into one seamless commerce experience.',
  primaryCta: { label: 'Build your commerce', href: '/#solution-builder' },
  secondaryCta: { label: 'Explore the ecosystem', href: '/#ecosystem' },
  skip: { label: 'Skip animation', href: '/#solutions' },
  posterAlt: '',
} as const;

export const notFoundCopy = {
  title: "This page isn't connected yet.",
  body: 'The page may have moved or the address may be incorrect.',
  links: [
    { label: 'Home', href: '/' },
    { label: 'Solutions', href: '/solutions' },
    { label: 'Contact', href: '/contact' },
  ],
} as const;

export const errorCopy = {
  title: 'Something went wrong. Please try again.',
  retry: 'Try again',
  home: 'Go to the homepage',
} as const;

export const siteMeta = {
  defaultTitle: 'Digital Commerce — Connected Commerce',
  titleTemplate: '%s — Digital Commerce',
  description:
    'Connect Shopify, retail and business operations through a coordinated commerce experience. Explore our solutions and discuss your project.',
} as const;
