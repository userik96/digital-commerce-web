import type { MetadataRoute } from 'next';
import { allowIndexing, canonicalOrigin } from '@/lib/config';

/** Crawling only on a verified production origin (spec §16); everything else is disallowed. */
export default function robots(): MetadataRoute.Robots {
  const origin = canonicalOrigin;
  if (!allowIndexing || !origin) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/styleguide', '/contact/thank-you'] },
    sitemap: new URL("/sitemap.xml", origin).href,
  };
}
