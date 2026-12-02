import { businessContent } from "@/business";
import { FadeIn } from "@/components/common/FadeIn";

export function AboutStorySection() {
  const copy = businessContent.copy.about;

  return (
    <section className="container-page py-16 sm:py-20 lg:py-24">
      <FadeIn className="mx-auto max-w-4xl text-center">
        <p className="eyebrow">{copy.storyEyebrow}</p>
        <h2 className="mt-4 text-3xl leading-tight text-foreground sm:text-4xl">
          {copy.storyHeading}
        </h2>
        <div className="mt-7 space-y-5 text-left">
          {copy.storyParagraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
