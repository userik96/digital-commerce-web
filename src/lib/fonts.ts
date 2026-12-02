import localFont from 'next/font/local';

/**
 * Self-hosted, latin-subset WOFF2 (SIL OFL 1.1 — licences in src/fonts/licenses).
 * Only Manrope (H1 / LCP text) is preloaded; Inter + Plex Mono swap in. next/font generates
 * metric-adjusted fallbacks to keep CLS near zero. Total transfer ≈ 103 KB (budget 160 KB).
 */
export const manrope = localFont({
  src: '../fonts/manrope-latin-wght-normal.woff2',
  weight: '200 800',
  style: 'normal',
  display: 'swap',
  preload: true,
  variable: '--font-manrope',
  adjustFontFallback: 'Arial',
});

export const inter = localFont({
  src: '../fonts/inter-latin-wght-normal.woff2',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  preload: false,
  variable: '--font-inter',
  adjustFontFallback: 'Arial',
});

export const plexMono = localFont({
  src: [
    { path: '../fonts/ibm-plex-mono-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/ibm-plex-mono-latin-500-normal.woff2', weight: '500', style: 'normal' },
  ],
  display: 'swap',
  preload: false,
  variable: '--font-plex-mono',
  adjustFontFallback: false,
});

export const fontVariables = `${manrope.variable} ${inter.variable} ${plexMono.variable}`;
