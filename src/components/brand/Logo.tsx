import { brandAssets } from '@/content/site';

type Props = {
  /** Surface the logo sits on. */
  on?: 'dark' | 'light';
  /** Rendered height in px; width follows the wordmark's aspect ratio. */
  height?: number;
  className?: string;
  /** Decorative when wrapped in a link that already carries the accessible name. */
  decorative?: boolean;
  priority?: boolean;
};

/** Official wordmark (production vector, never retyped as text). */
export function Logo({ on = 'dark', height = 32, className, decorative = false, priority = false }: Props) {
  const asset = on === 'dark' ? brandAssets.logoOnDark : brandAssets.logoOnLight;
  const width = Math.round((asset.width / asset.height) * height);
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static SVG; no optimisation needed
    <img
      src={asset.src}
      width={width}
      height={height}
      alt={decorative ? '' : 'Digital Commerce'}
      className={className}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      draggable={false}
    />
  );
}
