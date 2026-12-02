import { HeroStatic } from '@/components/hero/HeroStatic';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({ path: '/' });

/** Homepage. Phase 1: hero only; sections 02–10 arrive in Phase 2 (spec §5). */
export default function HomePage() {
  return <HeroStatic />;
}
