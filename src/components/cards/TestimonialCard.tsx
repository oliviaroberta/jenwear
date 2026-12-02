import { Star } from "lucide-react";
import { VideoPlayer } from "@/components/common/VideoPlayer";
import type { Testimonial } from "@/types/business";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="flex h-full flex-col rounded-card border border-border bg-surface p-8 shadow-card">
      {testimonial.rating ? (
        <div
          className="flex gap-1 text-accent"
          aria-label={`${testimonial.rating} out of 5 stars`}
        >
          {Array.from({ length: testimonial.rating }).map((_, index) => (
            <Star
              key={index}
              className="h-4 w-4 fill-current"
              aria-hidden="true"
            />
          ))}
        </div>
      ) : null}

      <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-foreground">
        "{testimonial.review}"
      </blockquote>

      {testimonial.reviewImage ? (
        <img
          src={testimonial.reviewImage}
          alt={testimonial.reviewImageAlt || testimonial.name}
          loading="lazy"
          className="mt-5 aspect-[4/3] w-full rounded-card object-cover"
        />
      ) : testimonial.reviewVideo ? (
        <div className="mt-5">
          <VideoPlayer
            video={testimonial.reviewVideo}
            autoLoad={false}
            showLoadButton
            className="border-none shadow-none"
            videoClassName="aspect-[4/3] object-cover"
          />
        </div>
      ) : null}

      <footer className="mt-6 border-t border-border pt-5">
        <div className="flex items-center gap-3">
          {testimonial.image ? (
            <img
              src={testimonial.image}
              alt={testimonial.imageAlt || testimonial.name}
              className="h-12 w-12 rounded-full object-cover"
            />
          ) : null}
          <div>
            <p className="text-base text-foreground">{testimonial.name}</p>
            {testimonial.productName ? (
              <p className="mt-1 text-sm text-muted-foreground">
                {testimonial.productName}
              </p>
            ) : testimonial.role ? (
              <p className="mt-1 text-sm text-muted-foreground">
                {testimonial.role}
              </p>
            ) : null}
          </div>
        </div>
      </footer>
    </article>
  );
}
