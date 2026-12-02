import type { Solution } from './types';

export const customerLoyalty: Solution = {
  slug: 'customer-loyalty',
  name: 'Customer & loyalty',
  group: 'operate',
  summary: 'Create more consistent customer and loyalty experiences across touchpoints.',
  title: 'Create more consistent customer relationships.',
  intro: 'Connect customer information and loyalty experiences across your channels.',
  meta: {
    title: 'Customer & Loyalty Integration',
    description: 'Connect customer data and loyalty programmes across online and in-store channels: identity matching, points events and marketing handoffs.',
  },
  glyph: 'loyalty',
  capability: 'loyalty',
  ecosystemNode: 'loyalty',
  useCases: [
    { title: 'Identity matching', body: 'Recognise the same customer online and in store so their history and benefits follow them.' },
    { title: 'Points events', body: 'Send eligible purchases and returns to your loyalty programme so balances stay accurate.' },
    { title: 'Marketing handoff', body: 'Share permitted customer events with your marketing tools to support relevant, consented communication.' },
  ],
  connects: [
    { label: 'Customer profiles', detail: 'Accounts and identifiers across channels.' },
    { label: 'Loyalty programme', detail: 'Points, tiers and rewards in your chosen loyalty system.' },
    { label: 'Orders & returns', detail: 'Eligible events that earn or reverse benefits.' },
    { label: 'Marketing tools', detail: 'Permitted events and segments, respecting consent.' },
  ],
  flow: {
    caption: 'Indicative customer data flow. Consent determines what may be shared.',
    steps: [
      { system: 'Channels', data: 'Purchase or return' },
      { system: 'Commerce core', data: 'Customer & order' },
      { system: 'Loyalty', data: 'Points event' },
      { system: 'CRM / marketing', data: 'Permitted events' },
    ],
  },
  considerations: [
    { title: 'Consent', body: 'Only data customers have agreed to share is passed to marketing tools; consent rules are defined first.' },
    { title: 'Duplicate identities', body: 'Plan how duplicate or partial customer records are detected and merged.' },
    { title: 'Programme rules', body: 'Earning, redemption and reversal rules are confirmed before integration work starts.' },
  ],
  faqs: [
    { question: 'Can you connect our existing loyalty programme?', answer: 'We review the loyalty system and its interfaces first. Feasibility and scope are confirmed during discovery.' },
    { question: 'Do points update instantly?', answer: 'Timing depends on the loyalty system and integration design. We agree update frequency and how corrections are handled.' },
    { question: 'What information should we prepare?', answer: 'Share your loyalty rules, current customer data sources and the marketing tools you use.' },
  ],
  related: ['omnichannel-retail', 'integrations-automation'],
};
