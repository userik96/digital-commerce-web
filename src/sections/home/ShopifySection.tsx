import Link from 'next/link';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { shopifyVisual } from '@/content/media';
import { homeShopify as copy } from '@/content/pages/home';
import { shopifyPage } from '@/content/pages/shopify';
import styles from './ShopifySection.module.css';

/** §04 Shopify & omnichannel: porcelain split, device image + four capability cards. */
export function ShopifySection() {
  return (
    <section id="shopify" className="section" data-theme="light" aria-labelledby="shopify-title">
      <div className={`container ${styles.split}`}>
        <div className={styles.copy}>
          <SectionHeader id="shopify-title" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />
          <ul role="list" className={styles.cards}>
            {shopifyPage.cards.map((c) => (
              <li key={c.id} className={`${styles.card} reveal`}>
                <Link href={`/shopify#${c.id}`} className={styles.cardLink}>
                  <span className={styles.cardName}>{c.name}</span>
                  <span className={styles.cardSummary}>{c.summary}</span>
                  <Icon name="arrow-right" size={18} className={styles.cardArrow} />
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.omni}>
            <h3 className="t-h3">{copy.secondaryTitle}</h3>
            <p className="t-muted">{copy.secondaryBody}</p>
          </div>
          <ButtonLink href={copy.cta.href}>{copy.cta.label}</ButtonLink>
        </div>
        <figure className={styles.visual}>
          <picture>
            <source type="image/avif" srcSet={shopifyVisual.avif} sizes="(min-width: 64rem) 40vw, 100vw" />
            <source type="image/webp" srcSet={shopifyVisual.webp} sizes="(min-width: 64rem) 40vw, 100vw" />
            <img src={shopifyVisual.jpg} width={shopifyVisual.width} height={shopifyVisual.height} alt={copy.imageAlt} loading="lazy" decoding="async" />
          </picture>
        </figure>
      </div>
    </section>
  );
}
