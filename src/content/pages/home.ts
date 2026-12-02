/** Homepage copy (spec §5). Section order and anchors are fixed by the spec. */
export const homeHero = {
  eyebrow: 'Connected commerce',
  title: 'One platform. Every channel.',
  /** Art-directed line breaks for the H1; joined text equals `title`. */
  titleLines: ['One platform.', 'Every channel.'],
  lead: 'We connect your online store, retail locations and business operations into one seamless commerce experience.',
  primaryCta: { label: 'Build your commerce', href: '/#solution-builder' },
  secondaryCta: { label: 'Explore the ecosystem', href: '/#ecosystem' },
  skip: { label: 'Skip animation', href: '#solutions' },
  /** Decorative: the copy carries the meaning (spec §7.7). */
  posterAlt: '',
  chapters: { storefront: 'Storefront', channels: 'Channels', connections: 'Connections', 'unified-commerce': 'Unified commerce' } as Record<string, string>,
} as const;

export const homeSolutions = {
  eyebrow: 'Solutions',
  title: 'Your entire commerce ecosystem. Connected.',
  lead: 'Bring your storefront, retail operations and business systems into a coordinated commerce experience.',
  link: { label: 'Explore all solutions', href: '/solutions' },
} as const;

export const homeShopify = {
  eyebrow: 'Shopify & omnichannel',
  title: 'Shopify at the core.',
  lead: 'Build your storefront around your brand, then connect the systems that support every sale.',
  secondaryTitle: 'One customer. Every channel.',
  secondaryBody: 'Online, in store and in between, the same customer, order and stock information supports every touchpoint.',
  cta: { label: 'Explore Shopify', href: '/shopify' },
  imageAlt: 'A laptop, phone and payment terminal on a dark studio platform, joined by lines of green light',
} as const;

export const homeServices = {
  eyebrow: 'Services',
  title: 'Strategy to implementation.',
  lead: 'From architecture and experience design to integration and ongoing improvement.',
  cta: { label: 'How we can help', href: '/services' },
} as const;

export const homeProcess = {
  eyebrow: 'Approach',
  title: 'A clear path to connected commerce.',
} as const;

export const homePrinciples = {
  eyebrow: 'Why Digital Commerce',
  title: 'Connected by design.',
  items: [
    { title: 'Commerce-first thinking', body: 'Every decision starts from how customers buy and how your team sells, not from the technology.' },
    { title: 'Systems that work together', body: 'We plan the connections between platforms as carefully as the storefront itself.' },
    { title: 'A foundation for change', body: 'Clear ownership, documentation and structure make it easier to add channels and markets later.' },
  ],
} as const;

export const homeFinalCta = {
  title: 'Ready to connect your commerce?',
  body: 'Tell us where your business is today and where you want commerce to take it.',
  cta: { label: 'Start a conversation', href: '/contact' },
} as const;
