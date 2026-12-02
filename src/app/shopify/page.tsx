import Link from 'next/link';
import { ButtonLink } from '@/components/ui/Button';
import { CtaBand } from '@/components/ui/CtaBand';
import { Icon } from '@/components/ui/Icon';
import { PageHero } from '@/components/ui/PageHero';
import { routeMeta } from '@/content/meta';
import { homeFinalCta } from '@/content/pages/home';
import { shopifyPage as copy } from '@/content/pages/shopify';
import { pageMetadata } from '@/lib/metadata';
import styles from './shopify.module.css';

export const metadata = pageMetadata({ ...routeMeta.shopify, path: '/shopify' });

export default function ShopifyPage() {
  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        intro={copy.intro}
        aside={
          <ul role="list" className={styles.cards}>
            {copy.cards.map((c) => (
              <li key={c.id}>
                <Link href={`#${c.id}`} className={styles.card}>
                  <span className={styles.cardName}>{c.name}</span>
                  <span className={styles.cardSummary}>{c.summary}</span>
                  <Icon name="arrow-down-right" size={18} className={styles.cardIcon} />
                </Link>
              </li>
            ))}
          </ul>
        }
      />

      <section className="section" data-theme="light" aria-label={copy.title}>
        <div className={`container ${styles.layout}`}>
          <nav className={styles.toc} aria-label={copy.eyebrow}>
            <ol role="list">
              {copy.sections.map((s) => (
                <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>
              ))}
            </ol>
          </nav>
          <div className={styles.sections}>
            {copy.sections.map((s, i) => (
              <section key={s.id} id={s.id} className={`${styles.section} reveal`} aria-labelledby={`${s.id}-title`}>
                <span className={`t-label ${styles.index}`}>{String(i + 1).padStart(2, '0')}</span>
                <h2 id={`${s.id}-title`} className="t-h3">{s.title}</h2>
                <p className={styles.body}>{s.body}</p>
                <ul className={styles.points}>
                  {s.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <ButtonLink href="/contact" variant="ghost" aria-describedby={`${s.id}-title`}>{copy.cardCta}</ButtonLink>
              </section>
            ))}
            <p className={styles.note}>{copy.availabilityNote}</p>
          </div>
        </div>
      </section>

      <section className="section" data-theme="dark" aria-labelledby="checklist-title">
        <div className="container">
          <p className="t-label eyebrow">{copy.eyebrow}</p>
          <h2 id="checklist-title" className={`t-display ${styles.checklistTitle}`}>{copy.checklist.title}</h2>
          <p className="t-lead">{copy.checklist.lead}</p>
          <ol role="list" className={styles.checklist}>
            {copy.checklist.items.map((item) => (
              <li key={item.title}>
                <Icon name="check" size={20} className={styles.check} />
                <div>
                  <h3 className={styles.checkTitle}>{item.title}</h3>
                  <p className="t-muted">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand id="shopify-cta" title={homeFinalCta.title} body={homeFinalCta.body} cta={homeFinalCta.cta} />
    </>
  );
}
