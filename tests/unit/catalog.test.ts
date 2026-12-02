import { describe, expect, it } from 'vitest';
import { capabilities, capabilityIds, suggestedCapabilities } from '@/content/catalog/capabilities';
import { ecosystemEdges, ecosystemNodes } from '@/content/catalog/ecosystem';
import { simulatorSteps } from '@/content/catalog/simulator';
import { solutionHref, solutions, solutionSlugs } from '@/content/catalog/solutions';
import { footerNav, solutionsNav } from '@/content/navigation';
import { site } from '@/content/site';

const routes = new Set<string>(['/', '/solutions', '/shopify', '/services', '/about', '/contact', '/privacy', '/cookies', ...solutionSlugs.map(solutionHref)]);
const pathOf = (href: string) => href.split('#')[0]!;

describe('content catalog integrity', () => {
  it('has one solution per slug, unique, with two valid related slugs', () => {
    expect(solutions.map((s) => s.slug).sort()).toEqual([...solutionSlugs].sort());
    for (const s of solutions) {
      expect(s.related).toHaveLength(2);
      for (const r of s.related) expect(solutionSlugs).toContain(r);
      expect(s.related).not.toContain(s.slug);
      expect(capabilityIds).toContain(s.capability);
      expect(ecosystemNodes.map((n) => n.id)).toContain(s.ecosystemNode);
    }
  });

  it('keeps solution pages genuinely different (no duplicated intros, FAQs or use cases)', () => {
    const texts = solutions.flatMap((s) => [s.intro, s.summary, ...s.useCases.map((u) => u.body), ...s.faqs.map((f) => f.answer)]);
    expect(new Set(texts).size).toBe(texts.length);
  });

  it('exposes exactly ten builder capabilities with stable ids and valid routes (spec §10.1)', () => {
    expect(capabilities.map((c) => c.id)).toEqual([...capabilityIds]);
    expect(capabilityIds).toHaveLength(10);
    for (const c of capabilities) expect(routes.has(pathOf(c.href))).toBe(true);
    for (const list of Object.values(suggestedCapabilities)) for (const id of list) expect(capabilityIds).toContain(id);
  });

  it('has a centre node plus nine nodes, all edges illustrative and referencing known nodes', () => {
    expect(ecosystemNodes).toHaveLength(10);
    const ids = new Set(ecosystemNodes.map((n) => n.id));
    for (const e of ecosystemEdges) {
      expect(e.illustrative).toBe(true);
      expect(ids.has(e.source) && ids.has(e.target)).toBe(true);
    }
    for (const n of ecosystemNodes) expect(routes.has(pathOf(n.href))).toBe(true);
  });

  it('has six simulator steps of 700–900 ms each (spec §9.2)', () => {
    expect(simulatorSteps).toHaveLength(6);
    for (const s of simulatorSteps) {
      expect(s.durationMs).toBeGreaterThanOrEqual(700);
      expect(s.durationMs).toBeLessThanOrEqual(900);
    }
  });

  it('only links to routes that exist', () => {
    const links = [...footerNav.company, ...footerNav.legal, ...footerNav.solutions, solutionsNav.overview, ...solutionsNav.groups.flatMap((g) => g.links)];
    for (const l of links) expect(routes.has(pathOf(l.href))).toBe(true);
  });

  it('publishes no unverified business facts (spec §1.3)', () => {
    expect(site.publicEmail).toBeNull();
    expect(site.publicPhone).toBeNull();
    expect(site.address).toBeNull();
    expect(site.legalEntity).toBeNull();
    expect(site.socialLinks).toHaveLength(0);
    expect(site.verifiedClaims).toHaveLength(0);
  });
});
