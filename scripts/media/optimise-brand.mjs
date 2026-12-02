#!/usr/bin/env node
/**
 * Derives web copies of the approved logo SVGs (decision D07):
 *  - strips the embedded C2PA <metadata> (originals in public/brand/logo keep it)
 *  - tightens the viewBox to the measured glyph bounds (originals carry ~8% padding)
 * Output: public/brand/web/logo-on-dark.svg, logo-on-light.svg
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const pairs = [
  ['public/brand/logo/digital-commerce-logo-dark-transparent.svg', 'public/brand/web/logo-on-dark.svg'],
  ['public/brand/logo/digital-commerce-logo-light-transparent.svg', 'public/brand/web/logo-on-light.svg'],
];
mkdirSync(path.join(ROOT, 'public/brand/web'), { recursive: true });

for (const [from, to] of pairs) {
  let svg = readFileSync(path.join(ROOT, from), 'utf8').replace(/<metadata>[\s\S]*?<\/metadata>/, '').replace(/\s+xmlns:c2pa="[^"]*"/, '');
  const [vx, vy] = svg.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
  // Rasterise 1 unit = 1 px, trim transparent edges, convert back to viewBox units.
  const { info } = await sharp(Buffer.from(svg), { density: 72 }).trim({ threshold: 1 }).toBuffer({ resolveWithObject: true });
  const pad = 2;
  const box = [vx - info.trimOffsetLeft - pad, vy - info.trimOffsetTop - pad, info.width + pad * 2, info.height + pad * 2];
  svg = svg.replace(/viewBox="[^"]+"/, `viewBox="${box.join(' ')}" role="img" aria-label="Digital Commerce"`);
  if (!/<title>/.test(svg)) svg = svg.replace(/(<svg[^>]*>)/, '$1<title>Digital Commerce</title>');
  writeFileSync(path.join(ROOT, to), svg);
  console.log(`${to}  viewBox ${box.join(' ')}  ${Buffer.byteLength(svg)} B  (ratio ${(box[2] / box[3]).toFixed(4)})`);
}
