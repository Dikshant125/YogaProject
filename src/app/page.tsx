import { HeroSection } from '@/components/sections/hero-section';
import { PosesSection } from '@/components/sections/poses-section';
import { BenefitsSection } from '@/components/sections/benefits-section';
import { AboutSection } from '@/components/sections/about-section';

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <HeroSection />
      <PosesSection />
      <BenefitsSection />
      <AboutSection />
    </main>
  );
}
