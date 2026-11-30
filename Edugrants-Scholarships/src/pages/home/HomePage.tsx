import { PublicLayout } from '@/components/layout/PublicLayout';
import { EligibleClassesSection } from '@/features/home/EligibleClassesSection';
import { HeroSection } from '@/features/home/HeroSection';
import { HowItWorksSection } from '@/features/home/HowItWorksSection';

export function HomePage() {
  return (
    <PublicLayout transparentHeader>
      <HeroSection />
      <HowItWorksSection />
      <EligibleClassesSection />
    </PublicLayout>
  );
}
