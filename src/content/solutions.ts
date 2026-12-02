/**
 * Solution catalog — single source for cards, /solutions/[slug] routes, navigation, the
 * ecosystem explorer and builder mappings. Draft copy from spec §5.1 / §6.2; page-level detail
 * (use cases, FAQs, data flows) is added in Phase 2.
 */
export const solutionSlugs = [
  'ecommerce',
  'omnichannel-retail',
  'erp-operations',
  'payments',
  'fiscalization',
  'customer-loyalty',
  'flexible-payments',
  'integrations-automation',
] as const;
export type SolutionSlug = (typeof solutionSlugs)[number];

export type SolutionGroupId = 'sell' | 'transact' | 'operate';
export const solutionGroups: Record<SolutionGroupId, { label: string }> = {
  sell: { label: 'Sell everywhere' },
  transact: { label: 'Take payment' },
  operate: { label: 'Run & grow' },
};

export type SolutionSummary = {
  slug: SolutionSlug;
  name: string; // card / nav label
  group: SolutionGroupId;
  summary: string; // card description (spec §5.1)
  title: string; // H1 (spec §6.2)
  intro: string; // intro paragraph (spec §6.2)
};

export const solutions: readonly SolutionSummary[] = [
  {
    slug: 'ecommerce', name: 'Shopify ecommerce', group: 'sell',
    summary: 'Design and develop a Shopify storefront around your products, customers and brand.',
    title: 'An online store built around your business.',
    intro: 'Bring your brand, catalog and customer journey together on Shopify.',
  },
  {
    slug: 'omnichannel-retail', name: 'Retail & POS', group: 'sell',
    summary: 'Connect online and in-store journeys with shared operational workflows.',
    title: 'Connect online and in-store commerce.',
    intro: 'Plan retail journeys that connect your storefront, store teams and operations.',
  },
  {
    slug: 'payments', name: 'Payments', group: 'transact',
    summary: 'Plan payment experiences around your channels, markets and chosen providers.',
    title: 'Make payments part of the connected experience.',
    intro: 'Design checkout and payment workflows around supported providers and business needs.',
  },
  {
    slug: 'flexible-payments', name: 'Flexible payments', group: 'transact',
    summary: 'Explore installment and financing integrations through suitable external providers.',
    title: 'Offer more ways to pay, where supported.',
    intro: 'Explore installment-payment integrations through eligible third-party providers.',
  },
  {
    slug: 'fiscalization', name: 'Fiscalization', group: 'transact',
    summary: 'Connect transaction workflows with the fiscal systems required for your operating market.',
    title: 'Connect transactions to fiscal workflows.',
    intro: 'Plan fiscal-system integration around your market, provider and operational requirements.',
  },
  {
    slug: 'erp-operations', name: 'ERP & operations', group: 'operate',
    summary: 'Coordinate product, inventory and order information across your business systems.',
    title: 'Keep commerce and operations aligned.',
    intro: 'Connect product, inventory and order workflows with your operational systems.',
  },
  {
    slug: 'customer-loyalty', name: 'Customer & loyalty', group: 'operate',
    summary: 'Create more consistent customer and loyalty experiences across touchpoints.',
    title: 'Create more consistent customer relationships.',
    intro: 'Connect customer information and loyalty experiences across your channels.',
  },
  {
    slug: 'integrations-automation', name: 'Integrations & automation', group: 'operate',
    summary: 'Reduce repetitive handoffs with purposeful integrations and automated workflows.',
    title: 'Build connections that support the business.',
    intro: 'Coordinate workflows across commerce, operations and customer systems.',
  },
];

export const solutionHref = (slug: SolutionSlug) => `/solutions/${slug}` as const;
export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);
