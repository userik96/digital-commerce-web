'use client';
import { errorCopy } from '@/content/copy';
import '@/styles/global.css';

/** Last-resort boundary when the root layout itself fails. Kept dependency-free. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body data-theme="dark">
        <main id="main" style={{ minHeight: '100svh', display: 'grid', placeItems: 'center', padding: '2rem' }}>
          <div style={{ display: 'grid', gap: '1.5rem', justifyItems: 'start', maxWidth: '40rem' }}>
            <h1 className="t-display">{errorCopy.title}</h1>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button type="button" onClick={reset} style={{ minHeight: 48, padding: '0 1.25rem', borderRadius: 12, border: '1px solid currentColor', background: 'transparent' }}>
                {errorCopy.retry}
              </button>
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- full reload is intended after a root failure */}
              <a href="/" style={{ alignSelf: 'center' }}>{errorCopy.home}</a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
