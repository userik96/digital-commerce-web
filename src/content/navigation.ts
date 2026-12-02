/** Primary navigation (spec §4). Derived from the catalog — no duplicated labels. */
import { solutionGroups, solutionHref, solutions, type SolutionGroupId } from './catalog/solutions';

export type NavLink = { label: string; href: string; description?: string };

export const primaryNav: readonly NavLink[] = [
  { label: 'Shopify', href: '/shopify' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const solutionsNav = {
  label: 'Solutions',
  overview: { label: 'All solutions', href: '/solutions', description: 'How the pieces connect' } satisfies NavLink,
  groups: (Object.keys(solutionGroups) as SolutionGroupId[]).map((id) => ({
    id,
    label: solutionGroups[id].label,
    links: solutions.filter((s) => s.group === id).map((s) => ({ label: s.name, href: solutionHref(s.slug), description: s.summary })),
  })),
};

export const headerCta: NavLink = { label: "Let's talk", href: '/contact' };

export const footerNav = {
  solutions: solutions.map((s) => ({ label: s.name, href: solutionHref(s.slug) })),
  company: [
    { label: 'Solutions', href: '/solutions' },
    { label: 'Shopify', href: '/shopify' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  legal: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Cookies', href: '/cookies' },
  ],
} as const;
