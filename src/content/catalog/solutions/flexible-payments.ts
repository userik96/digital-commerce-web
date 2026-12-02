import type { Solution } from './types';

export const flexiblePayments: Solution = {
  slug: 'flexible-payments',
  name: 'Flexible payments',
  group: 'transact',
  summary: 'Explore installment and financing integrations through suitable external providers.',
  title: 'Offer more ways to pay, where supported.',
  intro: 'Explore installment-payment integrations through eligible third-party providers.',
  meta: {
    title: 'Flexible Payments & BNPL Integration',
    description: 'Explore installment and buy-now-pay-later integrations through eligible third-party providers, with clear checkout handoff and status handling.',
  },
  glyph: 'installments',
  capability: 'bnpl',
  ecosystemNode: 'bnpl',
  useCases: [
    { title: 'Provider selection', body: 'Compare installment providers that are available for your market, platform and product categories.' },
    { title: 'Checkout handoff', body: 'Hand customers to the provider’s flow at checkout and bring them back with a clear outcome.' },
    { title: 'Status reconciliation', body: 'Keep order status aligned with the provider’s decision, settlement and refunds.' },
  ],
  connects: [
    { label: 'Checkout', detail: 'Installment option shown where the provider supports it.' },
    { label: 'Installment provider', detail: 'The external provider who assesses and offers financing.' },
    { label: 'Orders', detail: 'Approval, cancellation and refund status.' },
    { label: 'Finance', detail: 'Provider settlements for reconciliation.' },
  ],
  flow: {
    caption: 'Indicative handoff. Eligibility, rates and terms are set by the provider.',
    steps: [
      { system: 'Checkout', data: 'Installment selected' },
      { system: 'Provider', data: 'Customer application' },
      { system: 'Commerce core', data: 'Decision status' },
      { system: 'Finance', data: 'Settlement' },
    ],
  },
  considerations: [
    { title: 'Provider decisions', body: 'Eligibility, rates, terms and availability belong to the provider. This website and our integration make no credit decisions.' },
    { title: 'Market availability', body: 'Installment providers operate in specific countries and categories; options are checked for your business.' },
    { title: 'Customer communication', body: 'Plan how outcomes and next steps are explained at checkout and in order emails.' },
  ],
  faqs: [
    { question: 'Do you provide financing?', answer: 'No. Financing is offered by external providers. We help integrate a suitable provider’s flow into your checkout.' },
    { question: 'Which providers can we use?', answer: 'That depends on your market, platform and products. We review the available options with you during discovery.' },
    { question: 'What information should we prepare?', answer: 'Share your markets, average order values and any providers you are already considering.' },
  ],
  related: ['payments', 'ecommerce'],
};
