/**
 * Media references. Hero poster paths come from the GENERATED posters.json
 * (scripts/build-hero.mjs) so they can never drift from the real files.
 */
import heroPosters from '../../public/media/hero/v1/posters.json';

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

/**
 * Device still for the homepage Shopify section (§04): the square "final" crop of the hero
 * sequence, reused until approved Higgsfield imagery replaces it (docs/image-briefs.md, IMG-02).
 */
export const shopifyVisual = {
  width: 828,
  height: 828,
  avif: `${src('mobile', '640.avif')} 640w, ${src('mobile', '828.avif')} 828w`,
  webp: `${src('mobile', '640.webp')} 640w, ${src('mobile', '828.webp')} 828w`,
  jpg: src('mobile', '828.jpg'),
} as const;
