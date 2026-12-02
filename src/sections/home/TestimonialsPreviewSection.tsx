import { TestimonialCard } from "@/components/cards/TestimonialCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FadeIn } from "@/components/common/FadeIn";
import { useReviewData } from "@/store/ReviewDataContext";

type SectionTone = "light" | "dark";

export function TestimonialsPreviewSection({
  tone = "light",
}: {
  tone?: SectionTone;
}) {
  const { reviews } = useReviewData();
  const testimonials = reviews.slice(0, 3);
  if (testimonials.length === 0) return null;

  return (
    <section
      className={`border-t border-border ${tone === "light" ? "bg-surface/60" : "bg-background"}`}
    >
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <SectionHeading
          eyebrow="Customer Notes"
          title="What customers say after their orders arrive"
          align="center"
        />

        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <FadeIn
              as="li"
              key={testimonial.id}
              delay={index * 80}
              className="h-full"
            >
              <TestimonialCard testimonial={testimonial} />
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  );
}
