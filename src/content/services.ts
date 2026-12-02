/** Services (spec §5.1, §6.4). Outputs per phase are added with the Services page in Phase 2. */
export type Service = { id: string; name: string; summary: string };

export const services: readonly Service[] = [
  { id: 'strategy', name: 'Strategy', summary: 'Define the business goals, system boundaries and delivery priorities.' },
  { id: 'experience', name: 'Experience', summary: 'Design storefronts and journeys that make commerce easier to use.' },
  { id: 'implementation', name: 'Implementation', summary: 'Build and configure the agreed commerce experience.' },
  { id: 'integration', name: 'Integration', summary: 'Connect systems with clear ownership, monitoring and recovery paths.' },
  { id: 'migration', name: 'Migration', summary: 'Plan, validate and move data with reconciliation and a controlled cutover.' },
  { id: 'growth', name: 'Growth & support', summary: 'Measure, maintain and improve the platform after launch.' },
];
