import { ButtonLink } from '@/components/ui/Button';
import { routeMeta } from '@/content/meta';
import { thankYouPage as copy } from '@/content/pages/contact';
import { pageMetadata } from '@/lib/metadata';
import { StatusPage } from '@/components/layout/StatusPage';

export const metadata = pageMetadata({ title: copy.title, description: routeMeta.contact.description, path: '/contact/thank-you', noindex: true });

/** Confirmation after a 202 (JS) or 303 (no-JS) response. Promises no response time (spec §11.1). */
export default function ThankYouPage() {
  return (
    <StatusPage title={copy.title} body={copy.body} connected>
      {copy.links.map((l, i) => (
        <ButtonLink key={l.href} href={l.href} variant={i === 0 ? 'primary' : 'secondary'}>{l.label}</ButtonLink>
      ))}
    </StatusPage>
  );
}
