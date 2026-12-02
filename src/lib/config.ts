/**
 * Runtime configuration from environment variables (server-side reads; values that are safe to
 * inline at build time only). Unknown => null, never a guessed value (spec §12.3).
 */
function parseOrigin(raw: string | undefined): URL | null {
  if (!raw) return null;
  try {
    const url = new URL(raw);
    return url.protocol === 'https:' || url.hostname === 'localhost' ? new URL(url.origin) : null;
  } catch {
    return null;
  }
}

/** Verified canonical origin, or null while the domain is unconfirmed. */
export const canonicalOrigin: URL | null = parseOrigin(process.env.SITE_URL);

/** Preview deployments show internal tooling (styleguide) and a Preview label. */
export const isPreview = process.env.PREVIEW_MODE === 'true';

/**
 * Indexing is allowed only on a production deployment with a verified origin and preview off.
 * Everything else (local, Vercel previews, unverified domain) is noindex (spec §16).
 */
export const allowIndexing =
  canonicalOrigin !== null && !isPreview && (process.env.VERCEL_ENV ? process.env.VERCEL_ENV === 'production' : process.env.NODE_ENV === 'production');

/**
 * Inquiry delivery mode. `mock` is for local/preview only; next.config.ts refuses to build a
 * Vercel production deployment with mock delivery (spec §11.2). Unknown values => mock.
 */
export const inquiryDeliveryMode: 'mock' | 'resend' = process.env.INQUIRY_DELIVERY === 'resend' ? 'resend' : 'mock';
