import { Star } from "lucide-react";
import { VideoPlayer } from "@/components/common/VideoPlayer";
import type { Testimonial } from "@/types/business";

/** One customer review, centred, with a large nude quote mark. */
export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="flex h-full flex-col items-center bg-background px-4 py-6 text-center">
      {testimonial.rating ? (
        <div
          className="flex gap-1 text-accent-text"
          aria-label={`${testimonial.rating} out of 5 stars`}
        >
          {Array.from({ length: testimonial.rating }).map((_, index) => (
            <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
          ))}
        </div>
      ) : null}

      <span
        className="mt-2 font-heading text-[96px] leading-none text-accent"
        aria-hidden="true"
      >
        “
      </span>

      <blockquote className="-mt-4 max-w-2xl font-heading text-[1.5rem] italic leading-snug text-foreground sm:text-[1.9rem]">
        {testimonial.review}
      </blockquote>

      {testimonial.reviewImage ? (
        <img
          src={testimonial.reviewImage}
          alt={testimonial.reviewImageAlt || testimonial.name}
          loading="lazy"
          className="mt-8 aspect-[4/3] w-full max-w-md object-cover"
        />
      ) : testimonial.reviewVideo ? (
        <div className="mt-8 w-full max-w-md">
          <VideoPlayer
            video={testimonial.reviewVideo}
            autoLoad={false}
            showLoadButton
            className="border-none shadow-none"
            videoClassName="aspect-[4/3] object-cover"
          />
        </div>
      ) : null}

      <footer className="mt-8 flex flex-col items-center gap-2">
        {testimonial.image ? (
          <img
            src={testimonial.image}
            alt={testimonial.imageAlt || testimonial.name}
            className="h-12 w-12 object-cover"
          />
        ) : null}
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent-text">
          {testimonial.name}
        </p>
        {testimonial.productName ? (
          <p className="text-sm text-muted-foreground">{testimonial.productName}</p>
        ) : testimonial.role ? (
          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
        ) : null}
      </footer>
    </article>
  );
}
