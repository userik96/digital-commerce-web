/**
 * Structured data. `<` is escaped so catalog text can never close the script element.
 * Only rendered when the canonical origin is verified (absolute URLs are required).
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
