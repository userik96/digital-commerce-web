/** Services (spec §5.1, §6.4). `output` = the deliverable of that phase (no SLA, no promises). */
export type Service = { id: string; name: string; summary: string; output: string; details: readonly string[] };

export const services: readonly Service[] = [
  {
    id: 'strategy', name: 'Strategy', summary: 'Define the business goals, system boundaries and delivery priorities.',
    output: 'Discovery brief',
    details: ['Goals, channels and markets', 'Current systems and pain points', 'Scope, priorities and open questions'],
  },
  {
    id: 'experience', name: 'Experience', summary: 'Design storefronts and journeys that make commerce easier to use.',
    output: 'Architecture & design',
    details: ['Solution architecture', 'Customer journeys and templates', 'Design system for the storefront'],
  },
  {
    id: 'implementation', name: 'Implementation', summary: 'Build and configure the agreed commerce experience.',
    output: 'Tested implementation',
    details: ['Theme and storefront development', 'Platform configuration', 'Testing against agreed scenarios'],
  },
  {
    id: 'integration', name: 'Integration', summary: 'Connect systems with clear ownership, monitoring and recovery paths.',
    output: 'Integration mappings',
    details: ['Data ownership per system', 'Field mappings and transformations', 'Monitoring and exception handling'],
  },
  {
    id: 'migration', name: 'Migration', summary: 'Plan, validate and move data with reconciliation and a controlled cutover.',
    output: 'Migration reconciliation',
    details: ['Data inventory and mapping', 'Trial migrations and checks', 'Cutover plan and redirects'],
  },
  {
    id: 'growth', name: 'Growth & support', summary: 'Measure, maintain and improve the platform after launch.',
    output: 'Handover & support plan',
    details: ['Handover documentation', 'Measurement and improvement backlog', 'Support arrangements agreed separately'],
  },
];

/** Delivery process (homepage §08, About). */
export const processSteps: readonly { id: string; name: string; body: string }[] = [
  { id: 'discover', name: 'Discover', body: 'Understand the business, the channels and the systems already in place.' },
  { id: 'design', name: 'Design', body: 'Shape the architecture, journeys and data ownership before building.' },
  { id: 'build', name: 'Build', body: 'Develop and configure the storefront and platform in reviewable steps.' },
  { id: 'connect', name: 'Connect', body: 'Integrate the surrounding systems with monitoring and recovery paths.' },
  { id: 'launch', name: 'Launch', body: 'Test, migrate and switch over with a controlled cutover plan.' },
  { id: 'grow', name: 'Grow', body: 'Measure, maintain and improve once customers are using it.' },
];
