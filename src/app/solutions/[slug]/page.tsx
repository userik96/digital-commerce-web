import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ConnectionMap } from '@/components/illustrations/ConnectionMap';
import { JsonLd } from '@/components/seo/JsonLd';
import { ButtonLink } from '@/components/ui/Button';
import { CtaBand } from '@/components/ui/CtaBand';
import { Faq } from '@/components/ui/Faq';
import { FlowDiagram } from '@/components/ui/FlowDiagram';
import { PageHero } from '@/components/ui/PageHero';
import { getSolution, solutionHref, solutions, solutionSlugs } from '@/content/catalog/solutions';
import { homeFinalCta } from '@/content/pages/home';
import { solutionDetailCopy as copy } from '@/content/pages/solutions';
import { AddToProjectButton } from '@/features/builder/AddToProjectButton';
import { canonicalOrigin } from '@/lib/config';
import { pageMetadata } from '@/lib/metadata';
import { SolutionCard } from '@/sections/shared/SolutionCard';
import styles from './solution.module.css';

type Props = { params: Promise<{ slug: string }> };

/** Only catalog slugs exist; anything else is a 404 (spec §6.2). */
export const dynamicParams = false;
export function generateStaticParams() {
  return solutionSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSolution((await params).slug);
  return s ? pageMetadata({ title: s.meta.title, description: s.meta.description, path: solutionHref(s.slug) }) : {};
}

export default async function SolutionPage({ params }: Props) {
  const s = getSolution((await params).slug);
  if (!s) notFound();
  const crumbs = [
    { label: copy.breadcrumbHome, href: '/' },
    { label: copy.breadcrumbSolutions, href: '/solutions' },
    { label: s.name },
  ];
  const origin = canonicalOrigin;
  const related = s.related.map((slug) => solutions.find((x) => x.slug === slug)!);

  return (
    <>
      {origin ? (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: crumbs.map((c, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: c.label,
              item: new URL(c.href ?? solutionHref(s.slug), origin).href,
            })),
          }}
        />
      ) : null}
      <PageHero
        breadcrumbs={crumbs}
        eyebrow={s.name}
        title={s.title}
        intro={s.intro}
        actions={
          <>
            <ButtonLink href="/contact" size="lg">{copy.discuss}</ButtonLink>
            <AddToProjectButton capability={s.capability} labels={{ add: copy.addToProject, added: copy.addedToProject }} />
          </>
        }
        aside={<ConnectionMap glyph={s.glyph} label={s.name} satellites={s.connects.map((c) => c.label)} />}
      />

      <section className="section" data-theme="light" aria-labelledby="use-cases">
        <div className="container">
          <h2 id="use-cases" className={`t-display ${styles.h2}`}>{copy.useCasesTitle}</h2>
          <ol role="list" className={styles.useCases}>
            {s.useCases.map((u, i) => (
              <li key={u.title} className={`${styles.useCase} reveal`}>
                <span className={`t-label ${styles.index}`}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className="t-h3">{u.title}</h3>
                <p className="t-muted">{u.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" data-theme="dark" aria-labelledby="connects">
        <div className={`container ${styles.connectsLayout}`}>
          <div>
            <h2 id="connects" className={`t-display ${styles.h2}`}>{copy.connectsTitle}</h2>
            <dl className={styles.connects}>
              {s.connects.map((c) => (
                <div key={c.label} className={styles.connect}>
                  <dt>{c.label}</dt>
                  <dd>{c.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 id="flow" className={`t-h3 ${styles.flowTitle}`}>{copy.flowTitle}</h2>
            <FlowDiagram steps={s.flow.steps} caption={s.flow.caption} />
          </div>
        </div>
      </section>

      <section className="section" data-theme="light" aria-labelledby="considerations">
        <div className={`container ${styles.twoCol}`}>
          <div>
            <h2 id="considerations" className={`t-display ${styles.h2}`}>{copy.considerationsTitle}</h2>
            <ul role="list" className={styles.considerations}>
              {s.considerations.map((c) => (
                <li key={c.title}>
                  <h3 className={styles.considerationTitle}>{c.title}</h3>
                  <p className="t-muted">{c.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 id="faq" className={`t-display ${styles.h2}`}>{copy.faqTitle}</h2>
            <Faq items={s.faqs} />
          </div>
        </div>
      </section>

      <section className={`section ${styles.relatedSection}`} data-theme="light" aria-labelledby="related">
        <div className="container">
          <h2 id="related" className={`t-h3 ${styles.relatedTitle}`}>{copy.relatedTitle}</h2>
          <div className={styles.related}>
            {related.map((r) => <SolutionCard key={r.slug} solution={r} />)}
          </div>
        </div>
      </section>

      <CtaBand id="solution-cta" title={homeFinalCta.title} body={homeFinalCta.body} cta={homeFinalCta.cta} />
    </>
  );
}
