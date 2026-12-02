import type { MetadataRoute } from 'next';
import { solutionHref, solutions } from '@/content/catalog/solutions';
import { privacyPage } from '@/content/pages/legal';
import { allowIndexing, canonicalOrigin } from '@/lib/config';

/** Indexable routes only; empty until the origin is verified (absolute URLs required). */
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = canonicalOrigin;
  if (!allowIndexing || !origin) return [];
  const paths = ['/', '/solutions', ...solutions.map((s) => solutionHref(s.slug)), '/shopify', '/services', '/about', '/contact', '/cookies'];
  if (privacyPage.reviewed) paths.push('/privacy');
  return paths.map((p) => ({ url: new URL(p, origin).href }));
}
