import { HeroSection } from "@/components/sections/hero-section";
import { StatsSection } from "@/components/sections/stats-section";
import { StackDiscoverySection } from "@/components/sections/stack-discovery-section";
import { TrendingTemplatesSection } from "@/components/sections/trending-templates-section";
import { CreatorsSection } from "@/components/sections/creators-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { CtaSection } from "@/components/sections/cta-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <StackDiscoverySection />
      <TrendingTemplatesSection />
      <CreatorsSection />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
