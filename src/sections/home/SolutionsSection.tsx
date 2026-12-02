import { ButtonLink } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { solutions, type SolutionSlug } from '@/content/catalog/solutions';
import { homeSolutions as copy } from '@/content/pages/home';
import { SolutionCard, type CardSize } from '../shared/SolutionCard';
import styles from './SolutionsSection.module.css';

/**
 * Bento composition (spec §5 #02): Shopify largest, retail + integrations adjacent, smaller
 * transaction/customer cards. Presentation order only — the catalog order is unchanged.
 */
const bento: readonly [SolutionSlug, CardSize][] = [
  ['ecommerce', 'feature'],
  ['omnichannel-retail', 'wide'],
  ['integrations-automation', 'wide'],
  ['payments', 'compact'],
  ['flexible-payments', 'compact'],
  ['fiscalization', 'compact'],
  ['erp-operations', 'wide'],
  ['customer-loyalty', 'wide'],
];

export function SolutionsSection() {
  return (
    <section id="solutions" className="section" data-theme="light" aria-labelledby="solutions-title">
      <div className="container">
        <SectionHeader
          id="solutions-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          lead={copy.lead}
          align="split"
          action={<ButtonLink href={copy.link.href} variant="secondary">{copy.link.label}</ButtonLink>}
        />
        <div className={styles.bento}>
          {bento.map(([slug, size]) => {
            const s = solutions.find((x) => x.slug === slug)!;
            return (
              <div key={slug} className={styles[size]}>
                <SolutionCard solution={s} size={size} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
