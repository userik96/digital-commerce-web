#!/usr/bin/env node
/**
 * Review screenshots + quick health signals for a STOP report.
 *   node scripts/qa/screenshots.mjs <outDir> [baseUrl]
 * Records console errors and per-page transfer (cache disabled) to <outDir>/report.json.
 */
import { chromium } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const outDir = process.argv[2] ?? 'docs/screenshots/latest';
const base = process.argv[3] ?? 'http://localhost:3100';
mkdirSync(outDir, { recursive: true });

for (let i = 0; i < 60; i++) {
  try { if ((await fetch(base)).ok) break; } catch { /* not up yet */ }
  await new Promise((r) => setTimeout(r, 1000));
}

const viewports = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };
// SHOTS=pages captures every route full-page (reduced motion so scroll reveals are settled).
const pageRoutes = ['/', '/solutions', '/solutions/payments', '/shopify', '/services', '/about', '/contact', '/contact/thank-you', '/privacy', '/cookies'];
const pageShots = pageRoutes.map((url) => ({ name: 'page' + (url === '/' ? '-home' : url.replaceAll('/', '-')), url, full: true, reduced: true }));
const defaultShots = [
  { name: 'home', url: '/', full: false },
  { name: 'styleguide', url: '/styleguide', full: true },
  { name: 'footer', url: '/', full: false, action: async (p) => p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)) },
  { name: '404', url: '/does-not-exist', full: false },
  { name: 'solutions-menu-open', url: '/', only: 'desktop', action: async (p) => p.getByRole('button', { name: 'Solutions menu' }).click() },
  { name: 'mobile-menu-open', url: '/', only: 'mobile', action: async (p) => p.getByRole('button', { name: 'Menu' }).click() },
];
const shots = process.env.SHOTS === 'pages' ? pageShots : defaultShots;

const browser = await chromium.launch();
const report = [];
for (const [vpName, viewport] of Object.entries(viewports)) {
  for (const s of shots) {
    if (s.only && s.only !== vpName) continue;
    const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1, reducedMotion: s.reduced ? 'reduce' : 'no-preference' });
    const page = await ctx.newPage();
    const errors = [];
    let bytes = 0;
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(String(e)));
    const notFound = [];
    page.on('response', (r) => r.status() === 404 && r.url() !== base + s.url && notFound.push(new URL(r.url()).pathname));
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
    cdp.on('Network.loadingFinished', (e) => { bytes += e.encodedDataLength; });
    const res = await page.goto(base + s.url, { waitUntil: 'load' });
    await page.addStyleTag({ content: 'main > section { content-visibility: visible !important; }' }); // content-visibility:auto skips off-screen painting/layout; force it so captures and checks see every section
    await page.waitForTimeout(700);
    await page.evaluate(() => document.fonts.ready);
    if (s.action) { await s.action(page); await page.waitForTimeout(400); }
    const file = path.join(outDir, `${s.name}-${vpName}.png`);
    if (s.clip) await page.locator(s.clip).screenshot({ path: file });
    else await page.screenshot({ path: file, fullPage: Boolean(s.full) });
    report.push({ shot: s.name, viewport: vpName, status: res?.status(), transferKB: Math.round(bytes / 1024), consoleErrors: errors.filter((e) => !e.includes('status of 404')), notFound });
    await ctx.close();
  }
}
await browser.close();
writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 2) + '\n');
console.table(report.map((r) => ({ ...r, consoleErrors: r.consoleErrors.length })));
