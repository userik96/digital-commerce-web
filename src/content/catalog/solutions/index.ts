/**
 * Solution catalog — single source for cards, /solutions/[slug] routes, navigation, the ecosystem
 * explorer and builder mappings. To add a solution: create a file next to this one, add its slug
 * to `solutionSlugs` in types.ts and append it below. tests/unit/catalog.test.ts validates links.
 */
import { customerLoyalty } from './customer-loyalty';
import { ecommerce } from './ecommerce';
import { erpOperations } from './erp-operations';
import { fiscalization } from './fiscalization';
import { flexiblePayments } from './flexible-payments';
import { integrationsAutomation } from './integrations-automation';
import { omnichannelRetail } from './omnichannel-retail';
import { payments } from './payments';
import type { Solution, SolutionGroupId, SolutionSlug } from './types';

export * from './types';

/** Display order (cards, menus). */
export const solutions: readonly Solution[] = [
  ecommerce,
  omnichannelRetail,
  payments,
  flexiblePayments,
  fiscalization,
  erpOperations,
  customerLoyalty,
  integrationsAutomation,
];

export const solutionGroups: Record<SolutionGroupId, { label: string }> = {
  sell: { label: 'Sell everywhere' },
  transact: { label: 'Take payment' },
  operate: { label: 'Run & grow' },
};

export const solutionHref = (slug: SolutionSlug) => `/solutions/${slug}` as const;
export const getSolution = (slug: string): Solution | undefined => solutions.find((s) => s.slug === slug);
