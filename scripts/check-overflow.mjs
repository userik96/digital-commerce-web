#!/usr/bin/env node
// Lists elements wider than the viewport (horizontal overflow) per route and viewport.
//   node scripts/check-overflow.mjs [baseUrl]
import { chromium } from '@playwright/test';
const base = process.argv[2] ?? 'http://localhost:3100';
const routes = ['/', '/solutions', '/solutions/payments', '/shopify', '/services', '/about', '/contact', '/privacy', '/cookies'];
const browser = await chromium.launch();
let failures = 0;
for (const width of [320, 390, 768, 1024, 1440]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  for (const r of routes) {
    await page.goto(base + r, { waitUntil: 'load' });
    const res = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      const out = [];
      for (const el of document.querySelectorAll('body *')) {
        const b = el.getBoundingClientRect();
        if (b.width && b.right > vw + 1 && getComputedStyle(el).position !== 'fixed') {
          let clipped = false;
          for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
            const ox = getComputedStyle(p).overflowX;
            if ((ox === 'hidden' || ox === 'clip' || ox === 'auto') && p.getBoundingClientRect().right <= vw + 1) { clipped = true; break; }
          }
          if (!clipped) out.push(`${el.tagName.toLowerCase()}.${String(el.className).slice(0, 50)} right=${Math.round(b.right)}`);
        }
      }
      return { scroll: document.documentElement.scrollWidth, vw, out: out.slice(0, 5) };
    });
    if (res.out.length) { failures++; console.log(width, r, res); }
  }
  await page.close();
}
await browser.close();
console.log(failures ? `${failures} route/viewport combinations overflow` : 'no horizontal overflow');
process.exitCode = failures ? 1 : 0;
