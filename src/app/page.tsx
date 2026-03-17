import { HeroSection } from "@/components/sections/hero-section";
import { TrendingTemplatesSection } from "@/components/sections/trending-templates-section";
import { CreatorsSection } from "@/components/sections/creators-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { CtaSection } from "@/components/sections/cta-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrendingTemplatesSection />
      <CreatorsSection />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
