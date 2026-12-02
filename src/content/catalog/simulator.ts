/**
 * Transaction simulator fixture (spec §9). SYNTHETIC demo values — not a product offer, not a
 * real order, payment, receipt or shipment. Immutable; the state machine copies it on reset.
 */
export type SimulatorStepId = 'order' | 'payment' | 'inventory' | 'fiscal' | 'loyalty' | 'shipping';
export type Channel = 'online' | 'store';

export const simulatorFixture = Object.freeze({
  product: { name: 'Studio Sneakers', priceCents: 12900, currency: 'EUR', quantity: 1 },
  stockBefore: 24,
  orderNumber: '#1001',
  fiscalRef: 'DEMO-FISCAL-1001',
  shipmentRef: 'DEMO-SHIP-1001',
  loyaltyPoints: 129,
});

export const simulatorSteps: readonly { id: SimulatorStepId; system: string; label: string; result: string; durationMs: number }[] = [
  { id: 'order', system: 'Commerce core', label: 'Order received', result: 'Demo order #1001', durationMs: 800 },
  { id: 'payment', system: 'Payments', label: 'Payment authorized', result: 'Demo authorization', durationMs: 850 },
  { id: 'inventory', system: 'ERP / inventory', label: 'Inventory updated', result: '24 → 23 available', durationMs: 750 },
  { id: 'fiscal', system: 'Fiscalization', label: 'Fiscal workflow', result: 'Demo receipt generated', durationMs: 900 },
  { id: 'loyalty', system: 'Loyalty', label: 'Loyalty updated', result: '129 demo points added', durationMs: 750 },
  { id: 'shipping', system: 'Logistics', label: 'Shipment created', result: 'Demo tracking ready', durationMs: 800 },
];

export const simulatorCopy = {
  eyebrow: 'Simulation',
  title: 'See commerce in action.',
  lead: 'One order. Six connected systems.',
  disclaimer: 'Illustrative simulation. No real payment, order, fiscal receipt or external system connection is created.',
  channelLabel: 'Sales channel',
  channels: { online: 'Online', store: 'In store' } satisfies Record<Channel, string>,
  channelIntro: {
    online: 'A customer checks out on the online store.',
    store: 'A customer pays at the counter in a store.',
  } satisfies Record<Channel, string>,
  productAlt: 'Illustration of a pair of sneakers',
  productCaption: 'Synthetic demo product',
  quantity: 'Qty 1',
  stock: 'Demo stock',
  points: 'Demo points',
  place: 'Place demo order',
  pause: 'Pause',
  resume: 'Resume',
  reset: 'Reset',
  replay: 'Replay',
  showAll: 'Show all steps',
  timelineLabel: 'Order timeline',
  status: { pending: 'Pending', active: 'In progress', done: 'Completed' },
  complete: 'Demo complete. Every connected system received its update.',
  paused: 'Paused',
  orderSummary: 'Demo order',
  fiscalNote: 'Not a valid fiscal receipt',
  trackingNote: 'Synthetic reference — no tracking link',
} as const;
