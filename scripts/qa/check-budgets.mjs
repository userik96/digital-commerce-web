#!/usr/bin/env node
// Measures first-load transfer per route (cache disabled, compressed bytes) by resource type
// and compares with spec §15 budgets (initial load; frames and post-load JS are reported, not budgeted). Writes docs/qa/budgets.json.
//   node scripts/qa/check-budgets.mjs [baseUrl]
import { chromium } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';
const base = process.argv[2] ?? 'http://localhost:3100';
const routes = ['/', '/solutions/payments', '/contact'];
const budgets = { totalKB: 1200, jsKB: 200, cssKB: 50, fontKB: 160 };
const browser = await chromium.launch();
const rows = [];
for (const [vp, viewport] of Object.entries({ mobile: { width: 390, height: 844 }, desktop: { width: 1440, height: 900 } })) {
  for (const route of routes) {
    const ctx = await browser.newContext({ viewport });
    const page = await ctx.newPage();
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
    const types = new Map();
    const bytes = { total: 0, js: 0, css: 0, font: 0, image: 0, frames: 0, deferredJs: 0, other: 0 };
    let loaded = false; // JS fetched after the load event (desktop sequence: GSAP) is a deferred enhancement, reported separately
    page.on("load", () => { loaded = true; });
    cdp.on('Network.responseReceived', (e) => types.set(e.requestId, { type: e.type, url: e.response.url }));
    cdp.on('Network.loadingFinished', (e) => {
      const t = types.get(e.requestId);
      if (!t) return;
      const n = e.encodedDataLength;
      if (t.url.includes('/frames/')) { bytes.frames += n; return; } // deferred sequence, excluded (spec §15)
      if (loaded && t.type === "Script") { bytes.deferredJs += n; return; }
      bytes.total += n;
      const k = t.type === 'Script' ? 'js' : t.type === 'Stylesheet' ? 'css' : t.type === 'Font' ? 'font' : t.type === 'Image' ? 'image' : 'other';
      bytes[k] += n;
    });
    await page.goto(base + route, { waitUntil: 'networkidle' });
    const kb = Object.fromEntries(Object.entries(bytes).map(([k, v]) => [k + 'KB', Math.round(v / 1024)]));
    rows.push({ viewport: vp, route, ...kb, pass: kb.totalKB <= budgets.totalKB && kb.jsKB <= budgets.jsKB && kb.cssKB <= budgets.cssKB && kb.fontKB <= budgets.fontKB });
    await ctx.close();
  }
}
await browser.close();
mkdirSync('docs/qa', { recursive: true });
writeFileSync('docs/qa/budgets.json', JSON.stringify({ budgets, measured: new Date().toISOString(), rows }, null, 2) + '\n');
console.table(rows);
