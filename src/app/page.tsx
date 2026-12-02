import { HeroStatic } from '@/features/hero/HeroStatic';
import { BuilderSection } from '@/sections/home/BuilderSection';
import { EcosystemSection } from '@/sections/home/EcosystemSection';
import { FinalCtaSection } from '@/sections/home/FinalCtaSection';
import { PrinciplesSection } from '@/sections/home/PrinciplesSection';
import { ProcessSection } from '@/sections/home/ProcessSection';
import { ShopifySection } from '@/sections/home/ShopifySection';
import { SimulatorSection } from '@/sections/home/SimulatorSection';
import { ServicesSection } from '@/sections/home/ServicesSection';
import { SolutionsSection } from '@/sections/home/SolutionsSection';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({ path: '/' });

/** Homepage — section order and anchors fixed by spec §5 (01–10). */
export default function HomePage() {
  return (
    <>
      <HeroStatic />
      <SolutionsSection />
      <EcosystemSection />
      <ShopifySection />
      <SimulatorSection />
      <ServicesSection />
      <BuilderSection />
      <ProcessSection />
      <PrinciplesSection />
      <FinalCtaSection />
    </>
  );
}
