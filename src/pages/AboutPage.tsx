import { AboutStorySection } from "@/sections/about/AboutStorySection";
import { AboutTimelineSection } from "@/sections/about/AboutTimelineSection";
import { AboutValuesSection } from "@/sections/about/AboutValuesSection";

export function AboutPage() {
  return (
    <>
      <AboutStorySection />
      <AboutValuesSection />
      <AboutTimelineSection />
    </>
  );
}
