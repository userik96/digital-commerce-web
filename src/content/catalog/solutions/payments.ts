import type { Solution } from './types';

export const payments: Solution = {
  slug: 'payments',
  name: 'Payments',
  group: 'transact',
  summary: 'Plan payment experiences around your channels, markets and chosen providers.',
  title: 'Make payments part of the connected experience.',
  intro: 'Design checkout and payment workflows around supported providers and business needs.',
  meta: {
    title: 'Payments Integration',
    description: 'Plan online and in-store payment workflows around your channels, markets and chosen providers, including status handling and reconciliation.',
  },
  glyph: 'card',
  capability: 'payments',
  ecosystemNode: 'payments',
  useCases: [
    { title: 'Online authorization', body: 'Offer the payment methods your customers expect at checkout, through providers available for your business and markets.' },
    { title: 'In-store payments', body: 'Align card-present payments with your retail workflow so sales, refunds and receipts stay consistent across channels.' },
    { title: 'Reconciliation', body: 'Match payments, refunds and payouts with orders so finance can close periods with confidence.' },
  ],
  connects: [
    { label: 'Checkout', detail: 'Payment method selection and authorization status.' },
    { label: 'Payment provider', detail: 'Your chosen gateway or acquirer, subject to its eligibility rules.' },
    { label: 'Orders', detail: 'Payment status attached to each order and refund.' },
    { label: 'Finance', detail: 'Payout and settlement data for reconciliation.' },
  ],
  flow: {
    caption: 'Indicative payment flow. Provider capabilities and timing vary.',
    steps: [
      { system: 'Checkout', data: 'Payment request' },
      { system: 'Payment provider', data: 'Authorization status' },
      { system: 'Commerce core', data: 'Order payment status' },
      { system: 'Finance', data: 'Settlement & payouts' },
    ],
  },
  considerations: [
    { title: 'Provider and market availability', body: 'Payment methods and providers differ by country and business type. We do not assume support for every bank or country.' },
    { title: 'Card data', body: 'Card details are handled by the payment provider; the storefront should not store them.' },
    { title: 'Status handling', body: 'Plan how pending, failed and refunded payments appear to customers and to your team.' },
  ],
  faqs: [
    { question: 'Can you connect our bank or preferred provider?', answer: 'It depends on the provider and its available integrations for your platform and market. We check this early, before design decisions depend on it.' },
    { question: 'Do online and in-store payments use the same provider?', answer: 'Not necessarily. We map each channel to a suitable provider and make sure the resulting order and payment data stays consistent.' },
    { question: 'What information should we prepare?', answer: 'Share your markets, current providers or acquiring bank, and the payment methods your customers ask for.' },
  ],
  related: ['flexible-payments', 'fiscalization'],
};
