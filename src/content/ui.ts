/** Interface strings shared across the site (navigation, states, errors). Page copy lives in ./pages. */
export const ui = {
  skipLink: 'Skip to content',
  menuOpen: 'Menu',
  menuClose: 'Close',
  menuLabel: 'Site menu',
  primaryNavLabel: 'Primary',
  footerNavLabel: 'Footer',
  breadcrumbLabel: 'Breadcrumb',
  homeLinkLabel: 'Digital Commerce — home',
  solutionsMenuHint: 'Not sure where to start?',
  solutionsMenuCta: 'Build your commerce',
  reduceMotion: 'Reduce motion',
  reduceMotionSystem: 'On — set by your system',
  backToTop: 'Back to top',
  previewBadge: 'Preview',
  learnMore: 'Learn more',
} as const;

export const footerCopy = {
  solutionsHeading: 'Solutions',
  companyHeading: 'Company',
  legalHeading: 'Legal',
  rights: 'All rights reserved.',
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
