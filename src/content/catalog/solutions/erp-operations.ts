import type { Solution } from './types';

export const erpOperations: Solution = {
  slug: 'erp-operations',
  name: 'ERP & operations',
  group: 'operate',
  summary: 'Coordinate product, inventory and order information across your business systems.',
  title: 'Keep commerce and operations aligned.',
  intro: 'Connect product, inventory and order workflows with your operational systems.',
  meta: {
    title: 'ERP & Operations Integration',
    description: 'Connect your commerce platform with ERP and operational systems: catalog sync, order export, inventory updates and logistics handoffs.',
  },
  glyph: 'erp',
  capability: 'erp',
  ecosystemNode: 'erp',
  useCases: [
    { title: 'Catalog sync', body: 'Keep product data, pricing structures and attributes aligned between your ERP and the storefront.' },
    { title: 'Order export', body: 'Send orders to operations in a consistent format so fulfilment, invoicing and accounting can start without re-keying.' },
    { title: 'Inventory updates', body: 'Reflect warehouse and store stock changes in your sales channels on an agreed schedule.' },
  ],
  connects: [
    { label: 'Products & pricing', detail: 'Master data flowing from operations to sales channels.' },
    { label: 'Orders', detail: 'Order, customer and payment status data for fulfilment and finance.' },
    { label: 'Inventory', detail: 'Available stock per location.' },
    { label: 'Logistics', detail: 'Shipment creation and tracking updates handed to and from carriers or 3PLs.' },
  ],
  flow: {
    caption: 'Indicative operations flow. Source of truth and timing are agreed per data type.',
    steps: [
      { system: 'ERP', data: 'Products & stock' },
      { system: 'Commerce core', data: 'Orders' },
      { system: 'ERP', data: 'Fulfilment & invoicing' },
      { system: 'Logistics', data: 'Shipment & tracking' },
    ],
  },
  considerations: [
    { title: 'Source of truth', body: 'For every data type — products, prices, stock, customers — we agree which system owns it.' },
    { title: 'Conflict resolution', body: 'Define what happens when two systems disagree, and who is notified.' },
    { title: 'Latency expectations', body: 'Agree how fresh each data type needs to be; not every update needs to be immediate.' },
  ],
  faqs: [
    { question: 'Can you connect our existing ERP?', answer: 'We start by reviewing the ERP, its available interfaces and the workflows you need. Feasibility and scope are confirmed during discovery.' },
    { question: 'What happens if a sync fails?', answer: 'Integrations are designed with retries, logging and an exception path so failed records are visible and can be corrected.' },
    { question: 'What information should we prepare?', answer: 'Share your ERP and version, how products and stock are maintained today, and where manual re-keying slows your team down.' },
  ],
  related: ['integrations-automation', 'omnichannel-retail'],
};
