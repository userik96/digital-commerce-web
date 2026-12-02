'use client';
import { useEffect } from 'react';
import { StatusPage } from '@/components/layout/StatusPage';
import { Button, ButtonLink } from '@/components/ui/Button';
import { errorCopy } from '@/content/copy';

/**
 * Route-level error boundary (spec §6.7). Retrying re-renders the segment only; form drafts
 * that must survive are persisted by their own components (contact form, Phase 3).
 */
export default function ErrorBoundary({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Non-identifying diagnostic only: the digest, never form content.
    console.error('[dc] route error', error.digest ?? 'no-digest');
  }, [error]);

  return (
    <StatusPage code="Error" title={errorCopy.title}>
      <Button onClick={reset} icon="arrow-right">{errorCopy.retry}</Button>
      <ButtonLink href="/" variant="secondary">{errorCopy.home}</ButtonLink>
    </StatusPage>
  );
}
