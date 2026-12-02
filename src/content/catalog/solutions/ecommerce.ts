import type { Solution } from './types';

export const ecommerce: Solution = {
  slug: 'ecommerce',
  name: 'Shopify ecommerce',
  group: 'sell',
  summary: 'Design and develop a Shopify storefront around your products, customers and brand.',
  title: 'An online store built around your business.',
  intro: 'Bring your brand, catalog and customer journey together on Shopify.',
  meta: {
    title: 'Shopify Ecommerce Storefronts',
    description: 'Plan, design and build a Shopify storefront around your catalog, brand and customer journey — new stores, redesigns and migrations.',
  },
  glyph: 'storefront',
  capability: 'ecommerce',
  ecosystemNode: 'storefront',
  useCases: [
    { title: 'Launch a new store', body: 'Turn a product range and brand into a structured Shopify storefront, with the catalog, navigation and checkout journey planned from the start.' },
    { title: 'Redesign an existing store', body: 'Rework templates, product pages and navigation around how your customers actually browse and buy, without losing what already works.' },
    { title: 'Migrate to Shopify', body: 'Move products, customers, content and order history from another platform with a mapped, tested and reconciled cutover.' },
  ],
  connects: [
    { label: 'Product catalog', detail: 'Products, variants, collections and media structured for browsing and search.' },
    { label: 'Content', detail: 'Brand pages, editorial content and merchandising managed alongside products.' },
    { label: 'Checkout & payments', detail: 'Payment methods available for your store, markets and provider eligibility.' },
    { label: 'Analytics', detail: 'Measurement configured so you can see how the storefront performs after launch.' },
  ],
  flow: {
    caption: 'Indicative storefront flow. Actual apps and services depend on your plan and scope.',
    steps: [
      { system: 'Catalog', data: 'Products & content' },
      { system: 'Storefront', data: 'Browsing & cart' },
      { system: 'Checkout', data: 'Order & payment' },
      { system: 'Operations', data: 'Fulfilment data' },
    ],
  },
  considerations: [
    { title: 'Catalog and content ownership', body: 'Agree who maintains products, imagery and copy, and where each piece of information is mastered.' },
    { title: 'Payment eligibility', body: 'Available payment methods depend on your business location, markets and provider approval — confirmed early in the project.' },
    { title: 'Redirects', body: 'When URLs change, a redirect map protects existing links and search visibility.' },
    { title: 'Analytics and consent', body: 'Decide what to measure and how tracking respects consent requirements before launch.' },
  ],
  faqs: [
    { question: 'Can you work with our existing brand guidelines?', answer: 'Yes. We design the storefront around your existing identity and adapt it to the patterns customers expect from an online store.' },
    { question: 'Can you move our store from another platform?', answer: 'We review your current platform, data and URLs first. The scope of a migration — what moves and how it is validated — is confirmed during discovery.' },
    { question: 'What information should we prepare?', answer: 'Share your current platform, catalog size, sales channels, markets and the main problems you want the new store to solve.' },
  ],
  related: ['omnichannel-retail', 'payments'],
};
