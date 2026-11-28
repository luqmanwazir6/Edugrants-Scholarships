import { PublicLayout } from '@/components/layout/PublicLayout';
import { CategoriesSection } from '@/features/home/CategoriesSection';
import { CtaSection } from '@/features/home/CtaSection';
import { DocumentsGuideSection } from '@/features/home/DocumentsGuideSection';
import { FaqSection } from '@/features/home/FaqSection';
import { FeaturedScholarshipsSection } from '@/features/home/FeaturedScholarshipsSection';
import { FeaturesSection } from '@/features/home/FeaturesSection';
import { HeroSection } from '@/features/home/HeroSection';
import { HowItWorksSection } from '@/features/home/HowItWorksSection';
import { InstitutionsShowcaseSection } from '@/features/home/InstitutionsShowcaseSection';
import { SupportProgramsSection } from '@/features/home/SupportProgramsSection';
import { TestimonialsSection } from '@/features/home/TestimonialsSection';

export function HomePage() {
  return (
    <PublicLayout transparentHeader>
      <HeroSection />
      <InstitutionsShowcaseSection />
      <CategoriesSection />
      <FeaturedScholarshipsSection />
      <SupportProgramsSection />
      <HowItWorksSection />
      <DocumentsGuideSection />
      <FeaturesSection />
      <TestimonialsSection />
      <CtaSection />
      <FaqSection />
    </PublicLayout>
  );
}
