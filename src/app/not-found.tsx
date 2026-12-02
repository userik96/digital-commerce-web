import { StatusPage } from '@/components/layout/StatusPage';
import { ButtonLink } from '@/components/ui/Button';
import { notFoundCopy } from '@/content/copy';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({ title: 'Page not found', path: '/404', noindex: true });

export default function NotFound() {
  const [home, ...rest] = notFoundCopy.links;
  return (
    <StatusPage code="404" title={notFoundCopy.title} body={notFoundCopy.body}>
      <ButtonLink href={home.href}>{home.label}</ButtonLink>
      {rest.map((l) => (
        <ButtonLink key={l.href} href={l.href} variant="secondary">{l.label}</ButtonLink>
      ))}
    </StatusPage>
  );
}
