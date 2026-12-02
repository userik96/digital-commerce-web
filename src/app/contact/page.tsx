import { PageHero } from '@/components/ui/PageHero';
import { routeMeta } from '@/content/meta';
import { contactPage as copy } from '@/content/pages/contact';
import { site } from '@/content/site';
import { InquiryForm } from '@/features/contact/InquiryForm';
import { inquiryDeliveryMode } from '@/lib/config';
import { pageMetadata } from '@/lib/metadata';
import styles from './contact.module.css';

export const metadata = {
  ...pageMetadata({ title: routeMeta.contact.title, description: routeMeta.contact.description, path: '/contact' }),
  title: { absolute: routeMeta.contact.absoluteTitle },
};

/** /contact (spec §6.6). Contact methods render only when verified (site.ts); none are invented. */
export default function ContactPage() {
  const methods = [site.publicEmail, site.publicPhone, site.address].filter((m): m is string => Boolean(m));
  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />
      <section className="section" data-theme="light" aria-label={copy.title}>
        <div className={`container ${styles.layout}`}>
          <InquiryForm preview={inquiryDeliveryMode === 'mock'} />
          <aside className={styles.aside}>
            <section aria-labelledby="next-title">
              <h2 id="next-title" className="t-h3">{copy.expectTitle}</h2>
              <ol role="list" className={styles.steps}>
                {copy.expect.map((e, i) => (
                  <li key={e}><span className="t-label">{String(i + 1).padStart(2, '0')}</span>{e}</li>
                ))}
              </ol>
            </section>
            <section aria-labelledby="methods-title">
              <h2 id="methods-title" className="t-h3">{copy.methodsTitle}</h2>
              {methods.length ? (
                <ul role="list" className={styles.methods}>{methods.map((m) => <li key={m}>{m}</li>)}</ul>
              ) : (
                <p className="t-muted">{copy.methodsPending}</p>
              )}
            </section>
          </aside>
        </div>
      </section>
    </>
  );
}
