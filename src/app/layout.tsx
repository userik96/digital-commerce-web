import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { SkipLink } from '@/components/layout/SkipLink';
import { JsonLd } from '@/components/seo/JsonLd';
import { brandAssets, site } from '@/content/site';
import { siteMeta } from '@/content/meta';
import { canonicalOrigin } from '@/lib/config';
import { fontVariables } from '@/lib/fonts';
import { pageMetadata } from '@/lib/metadata';
import { MOTION_BOOT_SCRIPT } from '@/lib/motion';
import '@/styles/global.css';

export const metadata: Metadata = {
  ...pageMetadata({ path: '/' }),
  ...(canonicalOrigin ? { metadataBase: canonicalOrigin } : {}),
  title: { default: siteMeta.defaultTitle, template: siteMeta.titleTemplate },
  applicationName: 'Digital Commerce',
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.ico', sizes: '48x48' },
    ],
    apple: '/apple-touch-icon.png',
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: '#0B0C0D',
  colorScheme: 'dark light',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        {/* Applies the stored "Reduce motion" choice before first paint (no motion flash). */}
        <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT_SCRIPT }} />
      </head>
      <body>
        {canonicalOrigin ? (
          // Organization: only verified facts (name, URL, logo). No address, phone or socials until confirmed.
          <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Organization', name: site.brandName, url: canonicalOrigin.href, logo: new URL(brandAssets.logoOnLight.src, canonicalOrigin).href }} />
        ) : null}
        <SkipLink />
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
