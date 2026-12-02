/** Builder capabilities (spec §10.1) — exactly ten, stable IDs, stable catalog order. */
import { solutionHref } from './solutions';

export const capabilityIds = [
  'ecommerce', 'retail-pos', 'b2b', 'erp', 'payments',
  'fiscalization', 'loyalty', 'bnpl', 'logistics', 'automation',
] as const;
export type CapabilityId = (typeof capabilityIds)[number];

export type Capability = { id: CapabilityId; label: string; href: string };

export const capabilities: readonly Capability[] = [
  { id: 'ecommerce', label: 'Shopify ecommerce', href: solutionHref('ecommerce') },
  { id: 'retail-pos', label: 'Retail & POS', href: solutionHref('omnichannel-retail') },
  { id: 'b2b', label: 'B2B / wholesale', href: '/shopify#b2b' },
  { id: 'erp', label: 'ERP & inventory', href: solutionHref('erp-operations') },
  { id: 'payments', label: 'Online payments', href: solutionHref('payments') },
  { id: 'fiscalization', label: 'Fiscalization', href: solutionHref('fiscalization') },
  { id: 'loyalty', label: 'Customer & loyalty', href: solutionHref('customer-loyalty') },
  { id: 'bnpl', label: 'BNPL / flexible payments', href: solutionHref('flexible-payments') },
  { id: 'logistics', label: 'Logistics', href: solutionHref('erp-operations') },
  { id: 'automation', label: 'Integrations & automation', href: solutionHref('integrations-automation') },
];

export type BusinessType = 'retail' | 'online' | 'b2b' | 'other';
export const businessTypes: readonly { id: BusinessType; label: string }[] = [
  { id: 'retail', label: 'Retail business' },
  { id: 'online', label: 'Online-only business' },
  { id: 'b2b', label: 'Wholesale / B2B' },
  { id: 'other', label: 'Other / Not sure' },
];

/**
 * "Suggested" highlights per business type (spec §10.1): shown with an explicit label, NEVER
 * auto-selected.
 */
export const suggestedCapabilities: Record<BusinessType, readonly CapabilityId[]> = {
  retail: ['ecommerce', 'retail-pos', 'erp', 'fiscalization'],
  online: ['ecommerce', 'payments', 'logistics'],
  b2b: ['ecommerce', 'b2b', 'erp'],
  other: [],
};

export const builderCopy = {
  eyebrow: 'Solution builder',
  title: 'Build your commerce ecosystem.',
  lead: 'Select the capabilities your business needs. We’ll use your selection as a starting point for a conversation.',
  businessLegend: 'What kind of business are you?',
  capabilitiesLegend: 'Which capabilities do you need?',
  suggested: 'Suggested',
  summaryTitle: 'Your project brief',
  count: (n: number) => (n === 1 ? '1 capability selected' : `${n} capabilities selected`),
  empty: 'Select at least one capability to copy or download your brief. You can still contact us without it.',
  businessNotSpecified: 'Not specified',
  reset: 'Reset',
  undo: 'Undo reset',
  resetDone: 'Selection cleared.',
  copy: 'Copy project brief',
  copied: 'Brief copied to the clipboard.',
  copyFallback: 'Copying is not available here. Select the text below and copy it manually.',
  download: 'Download brief (.txt)',
  discuss: 'Discuss my project',
  contactAnyway: 'Contact us',
  briefFilename: 'digital-commerce-project-brief.txt',
  briefHeading: 'Digital Commerce — Project requirements',
  briefBusiness: 'Business type',
  briefCapabilities: 'Requested capabilities',
  briefDisclaimer: 'This is a preliminary requirements brief, not a quotation or\nconfirmation of platform, integration or provider availability.',
} as const;
