#!/usr/bin/env node
/**
 * Hero media pipeline (spec §7.2–7.4).
 * Reads the git-ignored master video, derives posters + a WebP frame sequence into
 * public/media/hero/<assetVersion>/ and generates manifest.json FROM THE REAL OUTPUTS.
 * Never hand-edit the manifest; change scripts/media/hero.config.json and re-run.
 *
 *   npm run media:hero            build
 *   npm run media:hero -- --check validate an existing manifest only
 */
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const cfg = JSON.parse(readFileSync(path.join(ROOT, 'scripts/media/hero.config.json'), 'utf8'));
const OUT = path.join(ROOT, 'public/media/hero', cfg.assetVersion);
const PUBLIC_BASE = `/media/hero/${cfg.assetVersion}`;

if (process.argv.includes('--check')) {
  validate(JSON.parse(readFileSync(path.join(OUT, 'manifest.json'), 'utf8')));
  console.log('manifest OK');
  process.exit(0);
}

const ffmpeg = require('ffmpeg-static');
const ffprobe = require('ffprobe-static').path;
const src = path.join(ROOT, cfg.source);
if (!existsSync(src)) {
  console.error(`Master not found at ${cfg.source}. Hero stays in poster-less fallback until it is supplied.`);
  process.exit(1);
}

// ---- 1. Probe source --------------------------------------------------------
const probe = JSON.parse(execFileSync(ffprobe, ['-v', 'error', '-show_format', '-show_streams', '-of', 'json', src]));
const v = probe.streams.find((s) => s.codec_type === 'video');
const [num, den] = v.avg_frame_rate.split('/').map(Number);
const sourceInfo = {
  sha256: createHash('sha256').update(readFileSync(src)).digest('hex'),
  durationSeconds: Number(Number(v.duration).toFixed(3)),
  width: v.width,
  height: v.height,
  averageFps: Number((num / den).toFixed(3)),
};
const totalSourceFrames = Number(v.nb_frames);
const { start, end } = cfg.trim;
if (!(start >= 0 && end < totalSourceFrames && end > start)) throw new Error(`Bad trim ${start}-${end} for ${totalSourceFrames} frames`);

// ---- 2. Decode every source frame in range to lossless PNG (temp) ------------
const tmp = mkdtempSync(path.join(tmpdir(), 'dc-hero-'));
execFileSync(ffmpeg, ['-v', 'error', '-i', src, '-an',
  '-vf', `select='between(n\\,${start}\\,${end})'`, '-fps_mode', 'passthrough',
  '-start_number', String(start), path.join(tmp, 'src_%04d.png')]);
const srcFrame = (n) => path.join(tmp, `src_${String(n).padStart(4, '0')}.png`);

// ---- 3. Screen soft-focus mask (interpolated boxes, feathered) ---------------
const sf = cfg.screenSoftFocus;
function boxesAt(n) {
  const k = sf.keyframes;
  if (n <= k[0].frame) return k[0].boxes;
  if (n >= k[k.length - 1].frame) return k[k.length - 1].boxes;
  const i = k.findIndex((kf) => kf.frame >= n);
  const a = k[i - 1], b = k[i];
  const t = (n - a.frame) / (b.frame - a.frame);
  return a.boxes.map((box, j) => box.map((val, m) => Math.round(val + (b.boxes[j][m] - val) * t)));
}
async function softFocus(n) {
  const { width, height } = sourceInfo;
  const rects = boxesAt(n).map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#fff"/>`).join('');
  const maskSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <defs><filter id="f" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="${sf.feather}"/></filter></defs>
    <g filter="url(#f)">${rects}</g></svg>`);
  const blurred = await sharp(srcFrame(n)).blur(sf.sigma).png().toBuffer();
  const blurredMasked = await sharp(blurred).composite([{ input: maskSvg, blend: 'dest-in' }]).png().toBuffer();
  return sharp(srcFrame(n)).composite([{ input: blurredMasked }]).png().toBuffer();
}

// ---- 4. Build output ---------------------------------------------------------
rmSync(OUT, { recursive: true, force: true });
mkdirSync(path.join(OUT, 'frames'), { recursive: true });
mkdirSync(path.join(OUT, 'poster'), { recursive: true });

function bytes(p) { return statSync(p).size; }
const outputs = [];

// Posters: desktop (final + start), mobile square crop of final. AVIF + WebP + JPEG fallback.
async function writePosterSet(name, pipelineFactory, widths) {
  const set = {};
  for (const w of widths) {
    for (const [fmt, opts] of [['avif', { quality: 50, effort: 6 }], ['webp', { quality: 74 }], ['jpg', { quality: 78, mozjpeg: true }]]) {
      const file = `poster/${name}-${w}.${fmt}`;
      const p = path.join(OUT, file);
      const img = (await pipelineFactory()).resize({ width: w });
      await (fmt === 'jpg' ? img.jpeg(opts) : img[fmt](opts)).toFile(p);
      set[`${w}.${fmt}`] = { src: `${PUBLIC_BASE}/${file}`, bytes: bytes(p) };
      outputs.push(p);
    }
  }
  return set;
}
const finalBuf = await softFocus(cfg.posters.finalFrame);
const startBuf = await softFocus(cfg.posters.startFrame);
const mc = cfg.posters.mobileCrop;
const posterSets = {
  desktop: await writePosterSet('desktop-final', () => sharp(finalBuf), cfg.posters.desktopWidths),
  desktopStart: await writePosterSet('desktop-start', () => sharp(startBuf), cfg.posters.desktopWidths),
  mobile: await writePosterSet('mobile-final', () => sharp(finalBuf).extract(mc), cfg.posters.mobileWidths),
};

// Frame sequence: evenly sample `frameCount` source frames across the trim range.
const { frameCount, width: fw, quality } = cfg.desktop;
const picks = Array.from({ length: frameCount }, (_, i) => Math.round(start + (i * (end - start)) / (frameCount - 1)));
const frames = [];
let fh = 0;
for (let i = 0; i < picks.length; i++) {
  const file = `frames/d_${String(i).padStart(4, '0')}.webp`;
  const p = path.join(OUT, file);
  const info = await sharp(await softFocus(picks[i])).resize({ width: fw }).webp({ quality, effort: 5 }).toFile(p);
  fh = info.height;
  frames.push({ index: i, src: `${PUBLIC_BASE}/${file}`, bytes: bytes(p) });
}
rmSync(tmp, { recursive: true, force: true });

// Map chapters from source frames to manifest indices.
const toIndex = (n) => picks.reduce((best, s, i) => (Math.abs(s - n) < Math.abs(picks[best] - n) ? i : best), 0);
const chapters = [];
for (const c of cfg.chapters) {
  const prev = chapters[chapters.length - 1];
  const from = prev ? Math.max(toIndex(c.from), prev.to + 1) : toIndex(c.from);
  chapters.push({ id: c.id, from, to: Math.max(from, toIndex(c.to)) });
}

const manifest = {
  schemaVersion: 1,
  assetVersion: cfg.assetVersion,
  source: sourceInfo,
  poster: {
    desktop: posterSets.desktop[`${cfg.posters.desktopWidths[0]}.webp`].src,
    mobile: posterSets.mobile[`${cfg.posters.mobileWidths[0]}.webp`].src,
    fallback: posterSets.desktop[`${cfg.posters.desktopWidths[0]}.jpg`].src,
  },
  variants: [{ id: 'desktop', width: fw, height: fh, totalBytes: frames.reduce((s, f) => s + f.bytes, 0), frames }],
  chapters,
};
validate(manifest);
writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
writeFileSync(path.join(OUT, 'posters.json'), JSON.stringify({ sourceFrames: { final: cfg.posters.finalFrame, start: cfg.posters.startFrame }, sets: posterSets }, null, 2) + '\n');

const kb = (n) => `${(n / 1024).toFixed(0)} KB`;
console.log(`source  ${sourceInfo.width}x${sourceInfo.height} @ ${sourceInfo.averageFps} fps, ${totalSourceFrames} frames, sha256 ${sourceInfo.sha256.slice(0, 12)}…`);
console.log(`frames  ${frames.length} × ${fw}x${fh} webp q${quality} = ${(manifest.variants[0].totalBytes / 1048576).toFixed(2)} MiB (max ${kb(Math.max(...frames.map((f) => f.bytes)))}, avg ${kb(manifest.variants[0].totalBytes / frames.length)})`);
for (const [k, set] of Object.entries(posterSets)) console.log(`poster  ${k.padEnd(13)} ${Object.entries(set).map(([n, s]) => `${n} ${kb(s.bytes)}`).join(' · ')}`);
console.log(`chapters ${JSON.stringify(chapters)}`);

function validate(m) {
  if (m.schemaVersion !== 1) throw new Error('schemaVersion');
  for (const variant of m.variants) {
    if (!variant.frames.length) throw new Error('no frames');
    let total = 0;
    variant.frames.forEach((f, i) => {
      if (f.index !== i) throw new Error(`non-contiguous index at ${i}`);
      const p = path.join(ROOT, 'public', f.src);
      if (!existsSync(p)) throw new Error(`missing ${f.src}`);
      if (bytes(p) !== f.bytes) throw new Error(`byte mismatch ${f.src}`);
      total += f.bytes;
    });
    if (total !== variant.totalBytes) throw new Error('totalBytes mismatch');
    for (const c of m.chapters) if (!(c.from >= 0 && c.to < variant.frames.length && c.from <= c.to)) throw new Error(`bad chapter ${c.id}`);
  }
  for (const p of Object.values(m.poster)) if (!existsSync(path.join(ROOT, 'public', p))) throw new Error(`missing poster ${p}`);
}
