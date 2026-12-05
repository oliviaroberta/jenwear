import { useState } from "react";
import { TestimonialCard } from "@/components/cards/TestimonialCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FadeIn } from "@/components/common/FadeIn";
import { useReviewData } from "@/store/ReviewDataContext";

/** Customer reviews as a simple carousel: one review at a time, with small nude dots. */
export function TestimonialsPreviewSection() {
  const { reviews } = useReviewData();
  const testimonials = reviews.slice(0, 3);
  const [index, setIndex] = useState(0);

  if (testimonials.length === 0) return null;

  const current = testimonials[Math.min(index, testimonials.length - 1)];
  if (!current) return null;

  return (
    <section className="bg-background py-14 sm:py-20 lg:py-24">
      <div className="container-page">
        <FadeIn>
          <SectionHeading
            eyebrow="Customer Notes"
            title="What customers say after their orders arrive"
          />
        </FadeIn>

        <div className="mx-auto mt-12 max-w-3xl">
          <TestimonialCard testimonial={current} />

          {testimonials.length > 1 ? (
            <div className="mt-8 flex justify-center gap-3">
              {testimonials.map((testimonial, dotIndex) => (
                <button
                  key={testimonial.id}
                  type="button"
                  onClick={() => setIndex(dotIndex)}
                  aria-label={`Show review ${dotIndex + 1}`}
                  aria-current={dotIndex === index}
                  className={`h-2.5 w-2.5 rounded-full border border-accent transition-colors duration-200 ${
                    dotIndex === index ? "bg-accent" : "bg-background"
                  }`}
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
