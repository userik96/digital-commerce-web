import { ButtonLink } from '@/components/ui/Button';
import { PageHero } from '@/components/ui/PageHero';
import { solutionGroups, solutions, type SolutionGroupId } from '@/content/catalog/solutions';
import { routeMeta } from '@/content/meta';
import { solutionsOverviewPage as copy } from '@/content/pages/solutions';
import { pageMetadata } from '@/lib/metadata';
import { SolutionCard } from '@/sections/shared/SolutionCard';
import styles from './solutions.module.css';

export const metadata = pageMetadata({ ...routeMeta.solutions, path: '/solutions' });

export default function SolutionsPage() {
  const groups = Object.keys(solutionGroups) as SolutionGroupId[];
  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />
      <section className="section" data-theme="light" aria-label={copy.title}>
        <div className={`container ${styles.groups}`}>
          {groups.map((g) => (
            <section key={g} className={styles.group} aria-labelledby={`group-${g}`}>
              <h2 id={`group-${g}`} className={`t-label eyebrow ${styles.groupTitle}`}>{solutionGroups[g].label}</h2>
              <div className={styles.grid}>
                {solutions.filter((s) => s.group === g).map((s) => <SolutionCard key={s.slug} solution={s} />)}
              </div>
            </section>
          ))}
          <aside className={styles.builder} aria-labelledby="solutions-builder-title">
            <h2 id="solutions-builder-title" className="t-h3">{copy.builderCta.title}</h2>
            <p className="t-muted">{copy.builderCta.body}</p>
            <ButtonLink href={copy.builderCta.href}>{copy.builderCta.label}</ButtonLink>
          </aside>
        </div>
      </section>
    </>
  );
}
