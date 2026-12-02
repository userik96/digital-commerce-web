import type { Solution } from './types';

export const fiscalization: Solution = {
  slug: 'fiscalization',
  name: 'Fiscalization',
  group: 'transact',
  summary: 'Connect transaction workflows with the fiscal systems required for your operating market.',
  title: 'Connect transactions to fiscal workflows.',
  intro: 'Plan fiscal-system integration around your market, provider and operational requirements.',
  meta: {
    title: 'Fiscalization Integration',
    description: 'Connect online and in-store transactions to the fiscal workflows required in your market: receipt requests, status reconciliation and recovery.',
  },
  glyph: 'receipt',
  capability: 'fiscalization',
  ecosystemNode: 'fiscalization',
  useCases: [
    { title: 'Receipt requests', body: 'Send transaction data to your fiscal provider or system at the right moment in the sale and store the response with the order.' },
    { title: 'Status reconciliation', body: 'Compare transactions with fiscal records so missing or rejected receipts are found and resolved.' },
    { title: 'Failure recovery', body: 'Define what happens when the fiscal service is unavailable, so sales are queued, retried and traceable.' },
  ],
  connects: [
    { label: 'Transactions', detail: 'Online and in-store sales, refunds and adjustments.' },
    { label: 'Fiscal provider', detail: 'The certified provider or system required in your market.' },
    { label: 'Orders', detail: 'Fiscal references attached to the related orders.' },
    { label: 'Operations', detail: 'Exception reports for your team.' },
  ],
  flow: {
    caption: 'Indicative fiscal workflow. Requirements are defined by your jurisdiction and provider.',
    steps: [
      { system: 'Sale', data: 'Transaction data' },
      { system: 'Fiscal provider', data: 'Receipt request' },
      { system: 'Commerce core', data: 'Fiscal reference' },
      { system: 'Operations', data: 'Reconciliation report' },
    ],
  },
  considerations: [
    { title: 'Legal validation', body: 'Fiscal obligations are set by law. Legal validation and provider certification remain separate obligations from the technical integration.' },
    { title: 'Timing', body: 'When a receipt must be issued — and what happens offline — depends on your jurisdiction and is defined early.' },
    { title: 'Auditability', body: 'Keep a traceable record linking each transaction to its fiscal status.' },
  ],
  faqs: [
    { question: 'Do you guarantee legal compliance?', answer: 'No. We build the technical integration to your confirmed requirements; legal validation and provider certification stay with you and your advisers.' },
    { question: 'What if the fiscal service is unavailable?', answer: 'We design a queue-and-retry path with clear reporting, so sales are not lost and exceptions are visible.' },
    { question: 'What information should we prepare?', answer: 'Share your operating markets, current fiscal provider or device, and how fiscal receipts are issued today.' },
  ],
  related: ['payments', 'erp-operations'],
};
