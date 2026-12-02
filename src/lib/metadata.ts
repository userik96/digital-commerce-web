import type { Metadata } from 'next';
import { siteMeta } from '@/content/copy';
import { allowIndexing, canonicalOrigin } from './config';

type PageMeta = { title?: string; description?: string; path: string; noindex?: boolean };

/** Per-route metadata. Canonical/OG URLs only exist once the origin is verified (spec §16). */
export function pageMetadata({ title, description, path, noindex }: PageMeta): Metadata {
  const index = allowIndexing && !noindex;
  return {
    title: title ?? { absolute: siteMeta.defaultTitle },
    description: description ?? siteMeta.description,
    ...(canonicalOrigin ? { alternates: { canonical: path } } : {}),
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      type: 'website',
      siteName: 'Digital Commerce',
      title: title ?? siteMeta.defaultTitle,
      description: description ?? siteMeta.description,
      ...(canonicalOrigin ? { url: path } : {}),
    },
  };
}
