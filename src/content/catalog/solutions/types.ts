import type { CapabilityId } from '../capabilities';
import type { EcosystemNodeId } from '../ecosystem';

export const solutionSlugs = [
  'ecommerce',
  'omnichannel-retail',
  'erp-operations',
  'payments',
  'fiscalization',
  'customer-loyalty',
  'flexible-payments',
  'integrations-automation',
] as const;
export type SolutionSlug = (typeof solutionSlugs)[number];

export type SolutionGroupId = 'sell' | 'transact' | 'operate';

/** Glyph drawn at the centre of the solution's SVG illustration. */
export type SolutionGlyph = 'storefront' | 'pos' | 'erp' | 'card' | 'receipt' | 'loyalty' | 'installments' | 'automation';

export type UseCase = { title: string; body: string };
export type Faq = { question: string; answer: string };
export type FlowStep = { system: string; data: string };

/**
 * Everything a /solutions/[slug] page renders (spec §6.2). Each solution file is the single
 * place to edit that page's copy. Keep pages genuinely different — no shared boilerplate.
 */
export type Solution = {
  slug: SolutionSlug;
  /** Card / navigation label. */
  name: string;
  group: SolutionGroupId;
  /** One-line card description (spec §5.1). */
  summary: string;
  /** H1 and intro (spec §6.2). */
  title: string;
  intro: string;
  meta: { title: string; description: string };
  glyph: SolutionGlyph;
  /** Builder capability toggled by "Add to my project". */
  capability: CapabilityId;
  /** Ecosystem node highlighted for this solution. */
  ecosystemNode: EcosystemNodeId;
  useCases: readonly [UseCase, UseCase, UseCase];
  connects: readonly { label: string; detail: string }[];
  /** Indicative, illustrative flow — never a promise of a specific integration. */
  flow: { caption: string; steps: readonly FlowStep[] };
  considerations: readonly { title: string; body: string }[];
  faqs: readonly [Faq, Faq, Faq];
  related: readonly [SolutionSlug, SolutionSlug];
};
