import type { Solution } from './types';

export const integrationsAutomation: Solution = {
  slug: 'integrations-automation',
  name: 'Integrations & automation',
  group: 'operate',
  summary: 'Reduce repetitive handoffs with purposeful integrations and automated workflows.',
  title: 'Build connections that support the business.',
  intro: 'Coordinate workflows across commerce, operations and customer systems.',
  meta: {
    title: 'Integrations & Automation',
    description: 'Design event-driven integrations, scheduled reconciliation and exception handling across commerce, operations and customer systems.',
  },
  glyph: 'automation',
  capability: 'automation',
  ecosystemNode: 'crm',
  useCases: [
    { title: 'Event-driven updates', body: 'React to orders, refunds and stock changes as they happen, so the right systems are informed without manual steps.' },
    { title: 'Scheduled reconciliation', body: 'Compare records between systems on a schedule to catch anything an event missed.' },
    { title: 'Exception handling', body: 'Route failed or unusual records to a clear queue with enough context for your team to act.' },
  ],
  connects: [
    { label: 'Events', detail: 'Order, payment, inventory and customer events from your platforms.' },
    { label: 'Middleware or apps', detail: 'The integration layer chosen for your scale and team.' },
    { label: 'Business systems', detail: 'ERP, finance, logistics, CRM and other connected tools.' },
    { label: 'Monitoring', detail: 'Logs, alerts and dashboards for integration health.' },
  ],
  flow: {
    caption: 'Indicative integration pattern. Tools and frequency are chosen per workflow.',
    steps: [
      { system: 'Commerce core', data: 'Business event' },
      { system: 'Integration layer', data: 'Mapping & validation' },
      { system: 'Target system', data: 'Update' },
      { system: 'Monitoring', data: 'Result & exceptions' },
    ],
  },
  considerations: [
    { title: 'API limits', body: 'Every platform limits request rates; integrations are designed to stay within them under peak load.' },
    { title: 'Idempotency and retries', body: 'Repeated messages must not create duplicate records; retries are bounded and traceable.' },
    { title: 'Monitoring and ownership', body: 'Each integration has an owner, alerts and a documented recovery path.' },
  ],
  faqs: [
    { question: 'Can you connect our existing systems?', answer: 'We start by reviewing the systems, available interfaces and required workflows. Feasibility and scope are confirmed during discovery.' },
    { question: 'Does every update happen instantly?', answer: 'Timing depends on the systems and integration design. We define update frequency, exception handling and reconciliation as part of the project.' },
    { question: 'What information should we prepare?', answer: 'List the systems involved, the manual handoffs you want to remove and how errors are noticed today.' },
  ],
  related: ['erp-operations', 'customer-loyalty'],
};
