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
