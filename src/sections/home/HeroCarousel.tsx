import { useEffect, useRef, useState, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { AccentText } from "@/components/common/AccentText";
import { PrimaryButton } from "@/components/common/Buttons";
import type { HeroSlide } from "@/types/business";

/** How long each slide stays on screen. */
const SLIDE_MS = 5000;
/** After a manual choice (arrow, dot, swipe, key), autoplay waits this long before resuming. */
const RESUME_AFTER_INTERACTION_MS = 8000;
/** Horizontal swipe distance, in px, that counts as a swipe. */
const SWIPE_PX = 50;

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia(REDUCED_MOTION_QUERY).matches,
  );

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION_QUERY);
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

/** Transparent with a white outline over the photo; fills white on hover. */
const buttonClass =
  "border border-white bg-transparent text-white hover:bg-white hover:text-black max-sm:min-h-11 max-sm:px-6 max-sm:py-3 max-sm:text-[12px]";

/**
 * Full-screen banner carousel for the homepage. Slides come from Sanity (Home page > Banner slides).
 * Autoplays every few seconds with a soft crossfade. Pauses on hover, when the tab is hidden, and for a
 * while after the visitor chooses a slide. No autoplay and no fade when the visitor prefers reduced motion.
 */
export function HeroCarousel({
  slides,
  variant = "full",
}: {
  slides: HeroSlide[];
  /** "full": the whole screen. "banner": a shorter app-style banner at the top of the shop. */
  variant?: "full" | "banner";
}) {
  const banner = variant === "banner";
  const count = slides.length;
  const [rawIndex, setRawIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [tabHidden, setTabHidden] = useState(() => typeof document !== "undefined" && document.hidden);
  const [interacting, setInteracting] = useState(false);
  const resumeTimer = useRef<number | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const reduced = usePrefersReducedMotion();

  // If the slide list gets shorter, keep the index in range.
  const index = count > 0 && rawIndex < count ? rawIndex : 0;
  const canCycle = count > 1;
  const autoplay = canCycle && !reduced && playing && !hovered && !tabHidden && !interacting;

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Advance after SLIDE_MS. The timer restarts whenever the slide changes.
  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => setRawIndex((current) => (current + 1) % count), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [autoplay, index, count]);

  useEffect(
    () => () => {
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    },
    [],
  );

  const pauseForInteraction = () => {
    setInteracting(true);
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setInteracting(false), RESUME_AFTER_INTERACTION_MS);
  };

  const goTo = (target: number) => {
    setRawIndex(((target % count) + count) % count);
    pauseForInteraction();
  };
  const previous = () => goTo(index - 1);
  const next = () => goTo(index + 1);

  const onTouchStart = (event: TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
  };

  const onTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const start = touchStart.current;
    const touch = event.changedTouches[0];
    touchStart.current = null;
    if (!start || !touch || !canCycle) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) next();
      else previous();
    }
  };

  if (count === 0) return null;

  const fade = reduced ? "" : "transition-opacity duration-[800ms] ease-in-out";

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured"
      tabIndex={0}
      aria-live={autoplay ? "off" : "polite"}
      onKeyDown={(event) => {
        if (!canCycle) return;
        if (event.key === "ArrowLeft") previous();
        if (event.key === "ArrowRight") next();
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className={`group relative isolate overflow-hidden bg-foreground text-white focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-ring ${
        banner ? "h-[320px] sm:h-[420px] lg:h-[540px]" : "h-svh min-h-[560px]"
      }`}
    >
      {slides.map((slide, slideIndex) => {
        const active = slideIndex === index;
        const first = slideIndex === 0;
        // In the banner, the shop page has its own h1.
        const HeadingTag = first && !banner ? "h1" : "h2";
        const onSite = (slide.buttonLink || "").startsWith("/");

        return (
          <div
            key={slide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${slideIndex + 1} of ${count}`}
            aria-hidden={!active}
            inert={!active}
            className={`absolute inset-0 ${fade} ${active ? "z-[1] opacity-100" : "z-0 opacity-0"}`}
          >
            <picture className="absolute inset-0 block h-full w-full">
              {slide.mobileImage ? (
                <source media="(max-width: 640px)" srcSet={slide.mobileImage} />
              ) : null}
              <img
                src={slide.image}
                alt={slide.imageAlt}
                loading={first ? "eager" : "lazy"}
                fetchPriority={first ? "high" : "auto"}
                decoding="async"
                // A light blur (scaled up slightly so the edges stay sharp) keeps the text readable on busy photos.
                className="h-full w-full scale-105 object-cover object-[50%_20%] blur-[3px]"
              />
            </picture>

            {/* Shade: a little darker at the top for the navbar, and darker at the bottom for the text. */}
            <div
              className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/50"
              aria-hidden="true"
            />

            {/* Text sits on the photo, in the lower third. */}
            <div
              className={`absolute inset-x-0 bottom-0 flex flex-col items-center px-5 text-center ${
                banner ? "pb-10 sm:pb-14 lg:pb-16" : "pb-24 sm:pb-28 lg:pb-32"
              }`}
            >
              {slide.eyebrow ? (
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-white">
                  {slide.eyebrow}
                </p>
              ) : null}
              <HeadingTag
                className={`max-w-[900px] font-heading font-semibold leading-[1.05] text-white [&_.accent-word]:text-white ${
                  banner
                    ? "mt-2 text-[26px] sm:text-[40px] lg:text-[52px]"
                    : "mt-4 text-[40px] sm:text-[56px] lg:text-[64px]"
                }`}
              >
                <AccentText text={slide.heading} />
              </HeadingTag>
              {slide.text ? (
                <p
                  className={`mx-auto max-w-[520px] leading-relaxed text-white/90 ${
                    banner ? "mt-2 hidden text-sm sm:block" : "mt-5 text-base"
                  }`}
                >
                  {slide.text}
                </p>
              ) : null}
              {slide.buttonLabel ? (
                <div className={banner ? "mt-4 sm:mt-6" : "mt-8"}>
                  {onSite ? (
                    <PrimaryButton to={slide.buttonLink} className={buttonClass}>
                      {slide.buttonLabel}
                    </PrimaryButton>
                  ) : (
                    <PrimaryButton href={slide.buttonLink} className={buttonClass}>
                      {slide.buttonLabel}
                    </PrimaryButton>
                  )}
                </div>
              ) : null}
            </div>
          </div>
        );
      })}

      {canCycle ? (
        <>
          {/* Slim arrows at the sides, shown on hover (and when keyboard focus is inside). */}
          <button
            type="button"
            onClick={previous}
            aria-label="Previous slide"
            className="absolute left-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/70 bg-black/20 text-white opacity-0 transition-opacity duration-200 hover:bg-black/40 focus-visible:opacity-100 group-hover:opacity-100 md:inline-flex"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="absolute right-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/70 bg-black/20 text-white opacity-0 transition-opacity duration-200 hover:bg-black/40 focus-visible:opacity-100 group-hover:opacity-100 md:inline-flex xl:right-24"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Dots at the bottom, and a pause button for people who want the slides to stay still. */}
          <div
            className={`absolute inset-x-0 z-10 flex items-center justify-center gap-1 ${
              banner ? "bottom-0" : "bottom-4"
            }`}
          >
            {slides.map((slide, slideIndex) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => goTo(slideIndex)}
                aria-label={`Go to slide ${slideIndex + 1}`}
                aria-current={slideIndex === index ? "true" : undefined}
                className="flex h-11 w-7 items-center justify-center"
              >
                <span
                  className={`block h-[3px] transition-all duration-300 ${
                    slideIndex === index ? "w-8 bg-accent" : "w-4 bg-white/60"
                  }`}
                />
              </button>
            ))}
            {reduced ? null : (
              <button
                type="button"
                onClick={() => setPlaying((current) => !current)}
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                className="ml-2 inline-flex h-11 w-11 items-center justify-center text-white"
              >
                {playing ? (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </>
      ) : null}
    </section>
  );
}
