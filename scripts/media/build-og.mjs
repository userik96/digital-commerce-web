// Generates the default Open Graph image (1200×630) from the production logo vector.
// Colours are read from src/styles/tokens.css so the image can never drift from the palette.
// Usage: node scripts/media/build-og.mjs   → public/og/default.png
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const tokens = readFileSync(join(ROOT, 'src/styles/tokens.css'), 'utf8');
const token = (name) => {
  const m = tokens.match(new RegExp(`--${name}:[ ]*(#[0-9a-fA-F]{6})`));
  if (!m) throw new Error(`token --${name} not found`);
  return m[1];
};
const [obsidian, forest, teal, border] = ['dc-obsidian', 'dc-forest', 'dc-teal', 'dc-border-dark'].map(token);

const W = 1200, H = 630;
const lines = Array.from({ length: 14 }, (_, i) => `<line x1="${i * 96}" y1="0" x2="${i * 96}" y2="${H}" />`).join('') +
  Array.from({ length: 7 }, (_, i) => `<line x1="0" y1="${i * 96}" x2="${W}" y2="${i * 96}" />`).join('');
const background = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="g" cx="85%" cy="0%" r="90%"><stop offset="0" stop-color="${forest}"/><stop offset="0.6" stop-color="${obsidian}"/></radialGradient>
    <radialGradient id="glow" cx="50%" cy="100%" r="55%"><stop offset="0" stop-color="${teal}" stop-opacity="0.22"/><stop offset="1" stop-color="${teal}" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <g stroke="${border}" stroke-opacity="0.35" stroke-width="1">${lines}</g>
  <rect width="100%" height="100%" fill="url(#glow)"/>
  <rect x="96" y="${H - 120}" width="14" height="14" fill="${teal}"/>
</svg>`);

const logo = await sharp(join(ROOT, 'public/brand/web/logo-on-dark.svg'), { density: 300 }).resize({ width: 760 }).png().toBuffer();
const meta = await sharp(logo).metadata();
mkdirSync(join(ROOT, 'public/og'), { recursive: true });
await sharp(background)
  .composite([{ input: logo, left: Math.round((W - meta.width) / 2), top: Math.round((H - meta.height) / 2) - 10 }])
  .png({ compressionLevel: 9 })
  .toFile(join(ROOT, 'public/og/default.png'));
console.log('public/og/default.png written');
