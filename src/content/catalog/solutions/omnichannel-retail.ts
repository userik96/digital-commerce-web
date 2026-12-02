import type { Solution } from './types';

export const omnichannelRetail: Solution = {
  slug: 'omnichannel-retail',
  name: 'Retail & POS',
  group: 'sell',
  summary: 'Connect online and in-store journeys with shared operational workflows.',
  title: 'Connect online and in-store commerce.',
  intro: 'Plan retail journeys that connect your storefront, store teams and operations.',
  meta: {
    title: 'Omnichannel Retail & POS',
    description: 'Connect your online store and retail locations: shared inventory, in-store pickup and consistent customer journeys across channels.',
  },
  glyph: 'pos',
  capability: 'retail-pos',
  ecosystemNode: 'retail-pos',
  useCases: [
    { title: 'Shared inventory', body: 'Give store teams and the online store a common view of stock, so customers see what is actually available.' },
    { title: 'Pickup in store', body: 'Let customers order online and collect in a location, with a clear handoff between the storefront and the store team.' },
    { title: 'One customer journey', body: 'Recognise customers across channels so purchases, preferences and service history follow them from screen to counter.' },
  ],
  connects: [
    { label: 'Point of sale', detail: 'In-store sales, returns and customer lookup.' },
    { label: 'Locations', detail: 'Stores, stock locations and their fulfilment roles.' },
    { label: 'Inventory', detail: 'Stock levels shared between channels, with a defined source of truth.' },
    { label: 'Staff workflows', detail: 'Pickup preparation, transfers and exceptions handled by store teams.' },
  ],
  flow: {
    caption: 'Indicative in-store and online flow. Hardware, locations and rules are defined in discovery.',
    steps: [
      { system: 'Storefront', data: 'Pickup order' },
      { system: 'Commerce core', data: 'Order & stock reservation' },
      { system: 'Store POS', data: 'Preparation & handover' },
      { system: 'Inventory', data: 'Stock update' },
    ],
  },
  considerations: [
    { title: 'Hardware', body: 'Point-of-sale hardware, peripherals and supported devices are selected during discovery for your locations.' },
    { title: 'Country support', body: 'Retail features and payment hardware availability vary by country and are checked for your markets.' },
    { title: 'Returns rules', body: 'Decide where online purchases can be returned and how refunds and stock are handled in each case.' },
  ],
  faqs: [
    { question: 'Can stores and the online shop share the same stock?', answer: 'Usually, yes. We define which system is the source of truth for inventory and how often each channel is updated.' },
    { question: 'Do store sales update online stock straight away?', answer: 'It depends on the POS, the inventory source of truth and the connection between them. We agree acceptable delays per channel, and how overselling is prevented, before go-live.' },
    { question: 'What information should we prepare?', answer: 'Share the number of locations, current POS and hardware, how you handle returns today and the in-store journeys you want to improve.' },
  ],
  related: ['ecommerce', 'erp-operations'],
};
