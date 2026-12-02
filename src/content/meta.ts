/** SEO titles/descriptions per route (spec §16). Solution pages carry their own `meta`. */
export const siteMeta = {
  defaultTitle: 'Digital Commerce — Connected Commerce',
  titleTemplate: '%s — Digital Commerce',
  description:
    'Connect Shopify, retail and business operations through a coordinated commerce experience. Explore our solutions and discuss your project.',
} as const;

export const routeMeta = {
  solutions: {
    title: 'Commerce Solutions',
    description: 'Explore ecommerce, retail, ERP, payments, fiscalization, loyalty and integration requirements for your business.',
  },
  shopify: {
    title: 'Shopify Development & Integration',
    description: 'Plan a Shopify storefront and connected workflows across retail, operations and customer systems.',
  },
  services: {
    title: 'Commerce Strategy & Implementation',
    description: 'Explore strategy, experience design, implementation, integration, migration and ongoing support.',
  },
  about: {
    title: 'About',
    absoluteTitle: 'About Digital Commerce',
    description: 'Learn about our approach to connecting commerce experiences and business operations.',
  },
  contact: {
    title: 'Contact',
    absoluteTitle: 'Contact Digital Commerce',
    description: 'Tell us about your business and the commerce systems you want to connect.',
  },
  privacy: { title: 'Privacy notice', description: 'How inquiry information submitted through this website is handled.' },
  cookies: { title: 'Cookies and storage', description: 'The browser storage this website uses and why.' },
} as const;
