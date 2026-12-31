import { useSiteContent } from "@/store/SiteContentContext";
import { FadeIn } from "@/components/common/FadeIn";

/** Two columns on desktop, image first on phones. The image sits in front of a nude offset frame. */
export function AboutStorySection() {
  const { content } = useSiteContent();
  const copy = content.copy.about;

  return (
    <section className="bg-background section-space">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <FadeIn>
          <div className="relative mx-auto w-full max-w-md">
            {/* Nude frame offset 18px down and right, behind the image. */}
            <span
              aria-hidden="true"
              className="absolute inset-0 translate-x-[18px] translate-y-[18px] border border-accent"
            />
            <div className="relative aspect-[3/4] w-full bg-placeholder">
              {copy.storyImage ? (
                <img
                  src={copy.storyImage}
                  alt={copy.storyImageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-8 text-center">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {copy.storyImageLabel}
                  </p>
                </div>
              )}
            </div>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="mx-auto max-w-[520px] lg:mx-0">
            <p className="eyebrow">{copy.storyEyebrow}</p>
            <h1 className="mt-4 font-heading text-[2.5rem] font-semibold leading-[1.05] text-foreground sm:text-[3.5rem]">
              {copy.storyHeading}
            </h1>
            <div className="mt-8 space-y-5">
              {copy.storyParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[16px] leading-[1.75] text-muted-foreground sm:text-[17px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            {copy.founderName && !copy.founderName.includes("[") ? (
              <div className="mt-6 sm:mt-8 flex items-center gap-4">
                <span className="h-px w-10 bg-accent" aria-hidden="true" />
                <p className="font-heading text-xl italic text-foreground">
                  {copy.founderName}, {copy.founderTitle}
                </p>
              </div>
            ) : null}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
