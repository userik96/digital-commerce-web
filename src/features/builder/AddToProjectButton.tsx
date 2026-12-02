'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import type { CapabilityId } from '@/content/catalog/capabilities';
import { toggleCapability } from './selection';
import { setSelection, useBuilderSelection } from './store';

type Labels = { add: string; added: string; remove?: string };

/**
 * "Add to my project" (spec §8.2, §10.2): updates the shared selection and announces success
 * without navigating. Pressing again removes it (aria-pressed reflects the state).
 */
export function AddToProjectButton({ capability, labels, variant = 'secondary' }: { capability: CapabilityId; labels: Labels; variant?: 'secondary' | 'ghost' }) {
  const selected = useBuilderSelection().capabilities.includes(capability);
  const [announce, setAnnounce] = useState('');
  return (
    <>
      <Button
        variant={variant}
        icon={selected ? 'check' : 'plus'}
        aria-pressed={selected}
        onClick={() => {
          setSelection((s) => toggleCapability(s, capability, !selected));
          setAnnounce(selected ? '' : labels.added);
        }}
      >
        {selected ? labels.added : labels.add}
      </Button>
      <span className="visually-hidden" role="status">{announce}</span>
    </>
  );
}
