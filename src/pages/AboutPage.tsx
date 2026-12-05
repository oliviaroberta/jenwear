import { AboutBrandStatementSection } from "@/sections/about/AboutBrandStatementSection";
import { AboutCtaSection } from "@/sections/about/AboutCtaSection";
import { AboutStandForSection } from "@/sections/about/AboutStandForSection";
import { AboutStorySection } from "@/sections/about/AboutStorySection";

export function AboutPage() {
  return (
    <>
      <AboutStorySection />
      <AboutBrandStatementSection />
      <AboutStandForSection />
      <AboutCtaSection />
    </>
  );
}
