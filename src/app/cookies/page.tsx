import { routeMeta } from '@/content/meta';
import { cookiesPage as copy } from '@/content/pages/legal';
import { pageMetadata } from '@/lib/metadata';
import { LegalArticle } from '@/sections/shared/LegalArticle';
import styles from '@/sections/shared/LegalArticle.module.css';

export const metadata = pageMetadata({ ...routeMeta.cookies, path: '/cookies' });

/** Describes the ACTUAL storage used (spec §17.2). Update content/pages/legal.ts if that changes. */
export default function CookiesPage() {
  return (
    <LegalArticle eyebrow={copy.eyebrow} title={copy.title}>
      <p>{copy.intro}</p>
      <div className={styles.tableWrap}>
        <table>
          <caption>{copy.tableCaption}</caption>
          <thead>
            <tr>{copy.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
          </thead>
          <tbody>
            {copy.rows.map((r) => (
              <tr key={r[0]}>
                <th scope="row"><code>{r[0]}</code></th>
                {r.slice(1).map((cell) => <td key={cell}>{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>{copy.footer}</p>
    </LegalArticle>
  );
}
