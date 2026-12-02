#!/usr/bin/env node
/**
 * Still-image pipeline (docs/asset-register.md). Reads scripts/media/images.config.json, takes each
 * master PNG from assets-master/ (git-ignored), crops to the slot ratio and writes AVIF / WebP / JPEG
 * widths plus a generated manifest to public/media/images/<version>/. Never hand-edit the manifest.
 *   node scripts/media/build-images.mjs          build
 *   node scripts/media/build-images.mjs --check  verify every manifest file exists (CI)
 */
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const cfg = JSON.parse(readFileSync(path.join(ROOT, 'scripts/media/images.config.json'), 'utf8'));
const outRel = `media/images/${cfg.version}`;
const outDir = path.join(ROOT, 'public', outRel);
const manifestPath = path.join(outDir, 'images.json');

if (process.argv.includes('--check')) {
  const m = JSON.parse(readFileSync(manifestPath, 'utf8'));
  let missing = 0;
  for (const [id, img] of Object.entries(m.images)) {
    for (const f of img.files) if (!existsSync(path.join(ROOT, 'public', f.src))) { missing++; console.error(`missing ${id}: ${f.src}`); }
  }
  if (missing) process.exit(1);
  console.log('images manifest OK');
  process.exit(0);
}

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
const images = {};
for (const item of cfg.images) {
  const master = path.join(ROOT, item.master);
  if (!existsSync(master)) throw new Error(`master missing: ${item.master}`);
  const meta = await sharp(master).metadata();
  const [rw, rh] = item.ratio.split(':').map(Number);
  // Largest crop of the requested ratio; `position` picks which part survives (sharp gravity).
  let cw = meta.width, ch = Math.round((meta.width * rh) / rw);
  if (ch > meta.height) { ch = meta.height; cw = Math.round((meta.height * rw) / rh); }
  const files = [];
  for (const w of item.widths.filter((x) => x <= cw)) {
    const h = Math.round((w * rh) / rw);
    const base = sharp(master).resize({ width: cw, height: ch, fit: 'cover', position: item.position ?? 'centre' }).resize(w, h);
    for (const [fmt, opts] of [['avif', { quality: 52, effort: 6 }], ['webp', { quality: 74 }], ['jpg', { quality: 78, mozjpeg: true }]]) {
      const name = `${item.id}-${w}.${fmt}`;
      const file = path.join(outDir, name);
      await base.clone().toFormat(fmt === 'jpg' ? 'jpeg' : fmt, opts).toFile(file);
      files.push({ src: `/${outRel}/${name}`, width: w, format: fmt, bytes: statSync(file).size });
    }
  }
  const largest = Math.max(...files.map((f) => f.width));
  images[item.id] = { brief: item.brief, ratio: item.ratio, width: largest, height: Math.round((largest * rh) / rw), files };
  console.log(item.id, files.filter((f) => f.width === largest).map((f) => `${f.format} ${Math.round(f.bytes / 1024)} KB`).join(' · '));
}
writeFileSync(manifestPath, JSON.stringify({ version: cfg.version, generated: 'scripts/media/build-images.mjs', images }, null, 2) + '\n');
