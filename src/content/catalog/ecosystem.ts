/**
 * Ecosystem explorer data (spec §8.1). The centre node plus nine surrounding nodes. Every edge is
 * illustrative — no claim of native, real-time or universally available integration.
 * Diagram AND accessible list both render from this file.
 */
import type { CapabilityId } from './capabilities';

export const ecosystemNodeIds = ['shopify', 'storefront', 'retail-pos', 'erp', 'payments', 'fiscalization', 'loyalty', 'bnpl', 'logistics', 'crm'] as const;
export type EcosystemNodeId = (typeof ecosystemNodeIds)[number];

export type EcosystemNode = {
  id: EcosystemNodeId;
  label: string;
  /** Short explanation shown in the details panel. */
  description: string;
  /** Information illustrated as moving to/from this node. */
  entities: readonly string[];
  related: readonly EcosystemNodeId[];
  href: string;
  capability: CapabilityId | null;
};

export type EcosystemEdge = { source: EcosystemNodeId; target: EcosystemNodeId; label: string; illustrative: true };

export const ecosystemCopy = {
  eyebrow: 'Ecosystem',
  title: 'Everything works together.',
  lead: 'Explore how products, orders, inventory, payments and customer information move between systems.',
  caption: 'Illustrative architecture. Connections and data flows depend on your systems and project scope.',
  groupLabel: 'Systems in a connected commerce ecosystem',
  detailsHeading: 'Selected system',
  informationHeading: 'Information illustrated',
  relatedHeading: 'Connects with',
  explore: 'Explore this solution',
  add: 'Add to my project',
  added: 'Added to your project',
  hint: 'Select a system to see how it connects.',
} as const;

export const ecosystemNodes: readonly EcosystemNode[] = [
  {
    id: 'shopify', label: 'Shopify', capability: 'ecommerce', href: '/shopify',
    description: 'The proposed commerce core: products, customers, orders and checkout in one platform, connected to the systems around it.',
    entities: ['Products', 'Customers', 'Orders', 'Checkout'],
    related: ['storefront', 'retail-pos', 'erp', 'payments', 'fiscalization', 'loyalty', 'logistics', 'crm'],
  },
  {
    id: 'storefront', label: 'Storefront', capability: 'ecommerce', href: '/solutions/ecommerce',
    description: 'Where customers browse, build a cart and place orders online.',
    entities: ['Catalog', 'Carts', 'Orders'], related: ['shopify', 'payments'],
  },
  {
    id: 'retail-pos', label: 'Retail / POS', capability: 'retail-pos', href: '/solutions/omnichannel-retail',
    description: 'In-store sales and service, sharing customers and stock with the online channel.',
    entities: ['Sales', 'Customer lookup', 'Stock'], related: ['shopify', 'erp'],
  },
  {
    id: 'erp', label: 'ERP', capability: 'erp', href: '/solutions/erp-operations',
    description: 'Operational master data and back-office processes for products, stock and fulfilment.',
    entities: ['Products', 'Stock', 'Fulfilment data'], related: ['shopify', 'logistics'],
  },
  {
    id: 'payments', label: 'Payments', capability: 'payments', href: '/solutions/payments',
    description: 'Payment providers that authorise transactions and report payment status.',
    entities: ['Authorization', 'Payment status'], related: ['shopify', 'fiscalization'],
  },
  {
    id: 'fiscalization', label: 'Fiscalization', capability: 'fiscalization', href: '/solutions/fiscalization',
    description: 'Fiscal systems that receive transaction data and return receipt status where required.',
    entities: ['Receipt requests', 'Fiscal status'], related: ['shopify', 'erp'],
  },
  {
    id: 'loyalty', label: 'Loyalty', capability: 'loyalty', href: '/solutions/customer-loyalty',
    description: 'Programmes that reward eligible purchases consistently across channels.',
    entities: ['Eligible events', 'Points'], related: ['shopify', 'crm'],
  },
  {
    id: 'bnpl', label: 'BNPL', capability: 'bnpl', href: '/solutions/flexible-payments',
    description: 'External installment providers, reached through a checkout handoff where supported.',
    entities: ['Provider handoff', 'Approval status'], related: ['storefront', 'payments'],
  },
  {
    id: 'logistics', label: 'Logistics', capability: 'logistics', href: '/solutions/erp-operations',
    description: 'Carriers and fulfilment partners that create shipments and report tracking.',
    entities: ['Shipments', 'Tracking updates'], related: ['erp', 'shopify'],
  },
  {
    id: 'crm', label: 'CRM / Marketing', capability: 'automation', href: '/solutions/integrations-automation',
    description: 'Customer relationship and marketing tools that use permitted customer events.',
    entities: ['Permitted customer data', 'Events'], related: ['shopify', 'loyalty'],
  },
];

/** Undirected unique edges derived from `related` (labels from the source node's entities). */
export const ecosystemEdges: readonly EcosystemEdge[] = (() => {
  const seen = new Set<string>();
  const edges: EcosystemEdge[] = [];
  for (const n of ecosystemNodes) {
    for (const r of n.related) {
      const key = [n.id, r].sort().join('|');
      if (seen.has(key)) continue;
      seen.add(key);
      edges.push({ source: n.id, target: r, label: n.entities.join(', '), illustrative: true });
    }
  }
  return edges;
})();

export const getEcosystemNode = (id: EcosystemNodeId) => ecosystemNodes.find((n) => n.id === id)!;
