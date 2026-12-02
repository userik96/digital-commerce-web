import type { NextConfig } from 'next';

/**
 * Security headers that are safe from day one. The Content-Security-Policy is added in
 * Phase 5 as Report-Only first, then enforced (spec §17.1).
 */
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()' },
];

/**
 * Release guard (spec §11.2): a Vercel production build with mock inquiry delivery must fail,
 * so a launch can never silently drop inquiries.
 */
if (process.env.VERCEL_ENV === 'production' && process.env.INQUIRY_DELIVERY !== 'resend') {
  throw new Error('INQUIRY_DELIVERY must be "resend" for production builds (mock delivery is preview-only).');
}

/**
 * Release guard (spec §11.2): a Vercel production build with mock inquiry delivery fails, so a
 * launch can never silently drop inquiries.
 */
if (process.env.VERCEL_ENV === 'production' && process.env.INQUIRY_DELIVERY !== 'resend') {
  throw new Error('INQUIRY_DELIVERY must be "resend" for production builds (mock delivery is preview-only).');
}

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // Versioned media directories are immutable (spec §15).
      { source: '/media/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    ];
  },
};

export default config;
