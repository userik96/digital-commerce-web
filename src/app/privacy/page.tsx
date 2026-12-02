import { routeMeta } from '@/content/meta';
import { privacyPage as copy } from '@/content/pages/legal';
import { pageMetadata } from '@/lib/metadata';
import { LegalArticle } from '@/sections/shared/LegalArticle';

export const metadata = pageMetadata({ ...routeMeta.privacy, path: '/privacy', noindex: !copy.reviewed });

/** Privacy notice — a labelled draft until reviewed (spec §6.7); unreviewed drafts are noindex. */
export default function PrivacyPage() {
  return (
    <LegalArticle eyebrow={copy.eyebrow} title={copy.title} banner={copy.reviewed ? null : copy.draftBanner}>
      {copy.sections.map((s) => (
        <section key={s.title}>
          <h2>{s.title}</h2>
          {s.body.map((p) => <p key={p}>{p}</p>)}
        </section>
      ))}
    </LegalArticle>
  );
}
