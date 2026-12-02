/**
 * Diagram geometry for the ecosystem explorer (presentation only; data lives in
 * src/content/catalog/ecosystem.ts). Ring order keeps related systems next to each other.
 */
import { ecosystemEdges, type EcosystemNodeId } from '@/content/catalog/ecosystem';

export const VIEW = { w: 1000, h: 620 } as const;
const CENTER = { x: 500, y: 310 };
const RING: readonly Exclude<EcosystemNodeId, 'shopify'>[] = ['storefront', 'bnpl', 'payments', 'fiscalization', 'erp', 'logistics', 'retail-pos', 'crm', 'loyalty'];

export type Point = { x: number; y: number };

export const nodePositions: Record<EcosystemNodeId, Point> = (() => {
  const out = { shopify: CENTER } as Record<EcosystemNodeId, Point>;
  RING.forEach((id, i) => {
    const a = ((-160 + i * 40) * Math.PI) / 180;
    out[id] = { x: Math.round(CENTER.x + Math.cos(a) * 410), y: Math.round(CENTER.y + Math.sin(a) * 235) };
  });
  return out;
})();

/** SVG path per edge: straight spokes to the centre, outward-bending curves between ring nodes. */
export const edgePaths = ecosystemEdges.map((e) => {
  const a = nodePositions[e.source];
  const b = nodePositions[e.target];
  let d: string;
  if (e.source === 'shopify' || e.target === 'shopify') {
    d = `M${a.x} ${a.y}L${b.x} ${b.y}`;
  } else {
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2;
    const k = 1.28; // push the control point away from the centre
    d = `M${a.x} ${a.y}Q${CENTER.x + (mx - CENTER.x) * k} ${CENTER.y + (my - CENTER.y) * k} ${b.x} ${b.y}`;
  }
  return { ...e, d, key: `${e.source}-${e.target}` };
});

export const toPercent = (p: Point) => ({ left: `${(p.x / VIEW.w) * 100}%`, top: `${(p.y / VIEW.h) * 100}%` });
