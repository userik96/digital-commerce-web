import { notFound } from 'next/navigation';
import { Logo } from '@/components/brand/Logo';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Icon, type IconName } from '@/components/ui/Icon';
import { isPreview } from '@/lib/config';
import { pageMetadata } from '@/lib/metadata';
import { Swatches } from './Swatches';
import styles from './styleguide.module.css';

export const metadata = pageMetadata({ title: 'Design system (internal)', path: '/styleguide', noindex: true });

/**
 * INTERNAL design-system board. Not linked, noindex, excluded from the sitemap, and 404 in
 * production unless PREVIEW_MODE=true. Contains no public copy (labels describe tokens).
 */
export default function StyleguidePage() {
  if (process.env.NODE_ENV === 'production' && !isPreview) notFound();

  const icons: IconName[] = ['arrow-right', 'arrow-up', 'arrow-down-right', 'chevron-down', 'menu', 'close', 'check', 'plus'];
  return (
    <>
      <section className="section" data-theme="dark">
        <div className="container">
          <p className="t-label eyebrow">Internal · Design system</p>
          <h1 className="t-display">DC — Commerce in Motion</h1>
          <p className="t-lead">Tokens, type and components. Values are read live from tokens.css.</p>

          <h2 className={`t-h3 ${styles.h}`}>Wordmark</h2>
          <div className={styles.logos}>
            <div className={styles.logoTile} data-theme="dark"><Logo on="dark" height={64} /></div>
            <div className={styles.logoTile} data-theme="light"><Logo on="light" height={64} /></div>
          </div>

          <h2 className={`t-h3 ${styles.h}`}>Colour</h2>
          <Swatches />
        </div>
      </section>

      <section className="section" data-theme="light">
        <div className="container">
          <h2 className={`t-h3 ${styles.h}`}>Type specimen — porcelain</h2>
          <TypeSpecimen />
          <h2 className={`t-h3 ${styles.h}`}>Buttons — light</h2>
          <div className={styles.row}>
            <ButtonLink href="#">Primary action</ButtonLink>
            <ButtonLink href="#" variant="secondary">Secondary</ButtonLink>
            <ButtonLink href="#" variant="ghost">Text link</ButtonLink>
            <Button disabled>Disabled</Button>
          </div>
          <p className={styles.para}>Inline <a href="#">link on porcelain</a> uses deep teal with an underline.</p>
        </div>
      </section>

      <section className="section" data-theme="dark">
        <div className="container">
          <h2 className={`t-h3 ${styles.h}`}>Type specimen — obsidian</h2>
          <TypeSpecimen />
          <h2 className={`t-h3 ${styles.h}`}>Buttons — dark</h2>
          <div className={styles.row}>
            <ButtonLink href="#" size="lg">Build your commerce</ButtonLink>
            <ButtonLink href="#" variant="secondary" size="lg" icon="arrow-down-right">Explore the ecosystem</ButtonLink>
            <ButtonLink href="#" variant="ghost">Explore all solutions</ButtonLink>
          </div>
          <h2 className={`t-h3 ${styles.h}`}>Icons (one family, 1.75 stroke, square caps)</h2>
          <div className={styles.row}>
            {icons.map((n) => (
              <span key={n} className={styles.icon} title={n}><Icon name={n} size={24} /></span>
            ))}
          </div>
          <h2 className={`t-h3 ${styles.h}`}>Spacing · radii · motif</h2>
          <div className={styles.spaces}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
              <div key={n} className={styles.space}>
                <span style={{ width: `var(--space-${n})` }} />
                <code>--space-{n}</code>
              </div>
            ))}
          </div>
          <div className={styles.row}>
            {['sm', 'btn', 'card', 'lg'].map((r) => (
              <div key={r} className={styles.radius} style={{ borderRadius: `var(--radius-${r})` }}><code>{r}</code></div>
            ))}
            <div className={styles.motif} aria-hidden="true"><span /><i /><span /><i /><span /></div>
          </div>
        </div>
      </section>
    </>
  );
}

function TypeSpecimen() {
  return (
    <div className={styles.type}>
      <p className="t-label eyebrow">Eyebrow · IBM Plex Mono 500 · 13px · +0.08em</p>
      <p className="t-hero">One platform. Every channel.</p>
      <p className="t-display">Everything works together.</p>
      <p className="t-h3">Shopify ecommerce</p>
      <p className="t-lead">We connect your online store, retail locations and business operations into one seamless commerce experience.</p>
      <p className={`measure ${styles.para}`}>
        Body — Inter 400, 16–18px, line-height 1.6, measure 66ch. Explore how products, orders, inventory, payments and customer
        information move between systems. <strong>Semibold emphasis</strong> stays readable at every size.
      </p>
    </div>
  );
}
