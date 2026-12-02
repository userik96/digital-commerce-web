import type { ImageSet } from '@/content/media';

type Props = {
  image: ImageSet;
  /** The `sizes` attribute: how wide the image renders at each breakpoint. */
  sizes: string;
  className?: string;
  imgClassName?: string;
  /** Above-the-fold images (LCP candidates) load eagerly with high priority; everything else is lazy. */
  priority?: boolean;
};

/**
 * AVIF → WebP → JPEG <picture> for a generated still (src/content/media.ts). Width/height reserve
 * the layout box (no CLS). An empty alt marks the image decorative and hides it from assistive tech.
 */
export function ResponsiveImage({ image, sizes, className, imgClassName, priority = false }: Props) {
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={image.avif} sizes={sizes} />
      <source type="image/webp" srcSet={image.webp} sizes={sizes} />
      <img
        className={imgClassName}
        src={image.jpg}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  );
}
