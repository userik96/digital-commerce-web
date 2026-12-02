#!/usr/bin/env node
// Verifies the hero sequence in a real browser: eligibility, frame budget, scroll scrub, fallbacks.
//   node scripts/qa/check-hero.mjs [outDir] [baseUrl]
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
const out = process.argv[2] ?? 'docs/screenshots/phase4';
const base = process.argv[3] ?? 'http://localhost:3100';
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const results = {};

async function session(name, ctxOpts, fn) {
  const ctx = await browser.newContext(ctxOpts);
  const page = await ctx.newPage();
  const frames = new Set();
  const errors = [];
  page.on('request', (r) => r.url().includes('/frames/') && frames.add(r.url()));
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(base + '/', { waitUntil: 'load' });
  await page.waitForTimeout(1200);
  results[name] = { ...(await fn(page)), frameRequests: frames.size, errors };
  await ctx.close();
}

await session('desktop', { viewport: { width: 1440, height: 900 } }, async (page) => {
  const seq = await page.evaluate(() => document.querySelector('section[data-sequence]')?.getAttribute('data-sequence') ?? null);
  const height = await page.evaluate(() => document.querySelector('section')?.getBoundingClientRect().height);
  const shots = [];
  for (const p of [0, 0.33, 0.66, 1]) {
    await page.evaluate((p) => { const s = document.querySelector('section'); const top = s.getBoundingClientRect().top + scrollY; window.scrollTo(0, top + (s.offsetHeight - innerHeight) * p); }, p);
    await page.waitForTimeout(900);
    const chapter = await page.evaluate(() => document.querySelector('[data-chapter]')?.getAttribute('data-chapter'));
    await page.screenshot({ path: `${out}/hero-scrub-${Math.round(p * 100)}.png` });
    shots.push({ p, chapter });
  }
  const ready = await page.evaluate(() => document.querySelector('canvas')?.dataset.ready ?? null);
  // Reverse scroll is deterministic: back to top shows the first chapter again.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(600);
  const back = await page.evaluate(() => document.querySelector('[data-chapter]')?.getAttribute('data-chapter'));
  // Skip link is keyboard-reachable and jumps past the story.
  const skip = await page.getByRole('link', { name: 'Skip animation' }).isVisible();
  return { sequence: seq, heroHeight: Math.round(height), canvasReady: ready, shots, reverseChapter: back, skipVisible: skip };
});

await session('reduced-motion', { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }, async (page) => ({
  sequence: await page.evaluate(() => document.querySelector('section[data-sequence]') ? 'on' : 'off'),
  heroHeight: Math.round(await page.evaluate(() => document.querySelector('section').getBoundingClientRect().height)),
}));

await session('mobile', { viewport: { width: 390, height: 844 } }, async (page) => ({
  sequence: await page.evaluate(() => document.querySelector('section[data-sequence]') ? 'on' : 'off'),
}));

await session('site-toggle', { viewport: { width: 1440, height: 900 } }, async (page) => {
  await page.getByRole('switch', { name: /reduce motion/i }).click();
  await page.waitForTimeout(500);
  return { sequence: await page.evaluate(() => document.querySelector('section[data-sequence]') ? 'on' : 'off') };
});

await browser.close();
console.log(JSON.stringify(results, null, 2));
