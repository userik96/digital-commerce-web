/**
 * Media references. Hero poster paths come from the GENERATED posters.json
 * (scripts/build-hero.mjs) so they can never drift from the real files.
 */
import heroPosters from '../../public/media/hero/v1/posters.json';
import stills from '../../public/media/images/v1/images.json';

type PosterFile = { src: string; bytes: number };
const sets = heroPosters.sets as Record<'desktop' | 'desktopStart' | 'mobile', Record<string, PosterFile>>;
const src = (set: keyof typeof sets, key: string) => {
  const file = sets[set][key];
  if (!file) throw new Error(`hero poster ${set}/${key} missing — run npm run media:hero`);
  return file.src;
};

export const heroPoster = {
  /** Complete composition (final frame). Width/height = intrinsic ratio for layout reservation. */
  desktop: {
    width: 1920,
    height: 1080,
    avif: `${src('desktop', '1280.avif')} 1280w, ${src('desktop', '1920.avif')} 1920w`,
    webp: `${src('desktop', '1280.webp')} 1280w, ${src('desktop', '1920.webp')} 1920w`,
    jpg: src('desktop', '1920.jpg'),
  },
  mobile: {
    width: 828,
    height: 828,
    avif: `${src('mobile', '640.avif')} 640w, ${src('mobile', '828.avif')} 828w`,
    webp: `${src('mobile', '640.webp')} 640w, ${src('mobile', '828.webp')} 828w`,
    jpg: src('mobile', '828.jpg'),
  },
  manifest: '/media/hero/v1/manifest.json',
} as const;

/** A responsive still: srcset strings per format plus the intrinsic size of the largest file. */
export type ImageSet = { width: number; height: number; avif: string; webp: string; jpg: string; alt: string };

type StillId = keyof typeof stills.images;
/** Builds an ImageSet from the GENERATED stills manifest (scripts/media/build-images.mjs). */
const still = (id: StillId, alt: string): ImageSet => {
  const img = stills.images[id];
  const srcset = (fmt: string) => img.files.filter((f) => f.format === fmt).map((f) => `${f.src} ${f.width}w`).join(', ');
  const jpg = img.files.filter((f) => f.format === 'jpg').at(-1);
  if (!jpg) throw new Error(`still ${id} has no jpg — run npm run media:images`);
  return { width: img.width, height: img.height, avif: srcset('avif'), webp: srcset('webp'), jpg: jpg.src, alt };
};

/*
 * Higgsfield stills (docs/image-briefs.md, docs/asset-register.md). alt '' = decorative: the image adds
 * atmosphere only and must not be announced. Informative images carry a factual description.
 */
/** IMG-02 · homepage §04 Shopify section. */
export const shopifyVisual = still('shopify-devices', 'Laptop, phone and card terminal on a dark platform, linked by teal light lines: one commerce setup across online and in-store channels.');
/** IMG-01 · background of every closing call-to-action band (decorative). */
export const ctaBackdrop = still('cta-horizon', '');
/** IMG-03 · /about hero aside (decorative). */
export const aboutVisual = still('about-network', '');
/** IMG-04 · /shopify hero backdrop (decorative). */
export const shopifyHeroBackdrop = still('shopify-counter', '');
