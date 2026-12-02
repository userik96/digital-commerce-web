/** /shopify (spec §6.3). Descriptive product names only — no partner claims, no entitlements. */
export const shopifyPage = {
  eyebrow: 'Shopify',
  title: 'Build commerce on Shopify.',
  intro: 'Create a storefront and connected operating model around your business.',
  cards: [
    { id: 'storefronts', name: 'Storefronts', summary: 'Brand-led online commerce' },
    { id: 'plus', name: 'Plus', summary: 'Complex commerce requirements' },
    { id: 'pos', name: 'POS', summary: 'Connected retail workflows' },
    { id: 'b2b', name: 'B2B', summary: 'Wholesale buying journeys' },
  ],
  sections: [
    {
      id: 'storefronts', title: 'Storefront design and development',
      body: 'A storefront designed around your products and customers: structured catalog, clear navigation, fast templates and a checkout journey that fits your markets.',
      points: ['Theme design and development', 'Catalog and content structure', 'Performance and accessibility as requirements'],
    },
    {
      id: 'plus', title: 'Shopify Plus',
      body: 'For businesses with more complex requirements — multiple stores, markets or advanced checkout needs — we assess whether Shopify Plus fits and plan how to use it.',
      points: ['Multi-store and multi-market planning', 'Checkout and automation requirements', 'Fit assessment before commitment'],
    },
    {
      id: 'pos', title: 'Retail and POS',
      body: 'Connect retail locations to the same platform as your online store, so stock, customers and orders are shared across channels.',
      points: ['Location and inventory setup', 'In-store workflows such as pickup and returns', 'Hardware selected per market'],
    },
    {
      id: 'b2b', title: 'B2B and wholesale',
      body: 'Wholesale buying journeys for trade customers: company accounts, customer-specific catalogs and ordering flows, where the platform plan supports them.',
      points: ['Company accounts and buyer roles', 'Customer-specific catalogs and terms', 'Ordering and reordering journeys'],
    },
    {
      id: 'migrations', title: 'Migrations',
      body: 'Move from another platform with a mapped, rehearsed and reconciled migration of products, customers, orders and URLs.',
      points: ['Data inventory and mapping', 'Trial runs and reconciliation', 'Redirects and cutover plan'],
    },
    {
      id: 'integrations', title: 'Integrations',
      body: 'Connect Shopify with ERP, payments, fiscal, loyalty and logistics systems using apps, middleware or custom integrations as appropriate.',
      points: ['Integration architecture', 'Monitoring and exception handling', 'Documented ownership'],
    },
    {
      id: 'optimization', title: 'Optimization',
      body: 'After launch, measure how customers use the store and improve it through a prioritised, evidence-based backlog.',
      points: ['Measurement plan', 'Improvement backlog', 'Regular review cadence'],
    },
  ],
  availabilityNote:
    'Features, plans, hardware and third-party apps vary by Shopify plan, country and provider. We check availability for your specific project before recommending an approach.',
  checklist: {
    title: 'Discovery checklist',
    lead: 'A few questions help us understand your starting point.',
    items: [
      { title: 'Channels', body: 'Online store, retail locations, marketplaces, wholesale — which do you sell through today and next?' },
      { title: 'Markets', body: 'Which countries, currencies and languages do you serve?' },
      { title: 'Catalog complexity', body: 'How many products and variants, and how often do they change?' },
      { title: 'Existing systems', body: 'Which ERP, POS, payment, fiscal and logistics systems are in place?' },
      { title: 'Migration constraints', body: 'What has to move, what can be left behind, and are there timing constraints?' },
    ],
  },
  cardCta: 'Discuss this',
} as const;
