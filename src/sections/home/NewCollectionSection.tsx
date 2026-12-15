import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { TextLink } from "@/components/common/Buttons";
import { FadeIn } from "@/components/common/FadeIn";
import { ProductCardSkeleton } from "@/components/common/Skeletons";
import { SectionHeading } from "@/components/common/SectionHeading";
import { businessContent } from "@/business";
import { useStorefrontData } from "@/store/StorefrontDataContext";

/** Newest first: launch date, then sort order, then name. */
function compareNewArrivals(
  first: { launchDate?: string; name: string; sortOrder?: number },
  second: { launchDate?: string; name: string; sortOrder?: number },
) {
  const firstDate = first.launchDate
    ? Date.parse(first.launchDate)
    : Number.NEGATIVE_INFINITY;
  const secondDate = second.launchDate
    ? Date.parse(second.launchDate)
    : Number.NEGATIVE_INFINITY;

  if (firstDate !== secondDate) {
    return secondDate - firstDate;
  }

  const firstSortOrder = first.sortOrder ?? 0;
  const secondSortOrder = second.sortOrder ?? 0;
  if (firstSortOrder !== secondSortOrder) {
    return firstSortOrder - secondSortOrder;
  }

  return first.name.localeCompare(second.name);
}

/**
 * Up to 8 products marked as new arrivals, newest first. Hidden when there are none.
 * Phones and tablets: a swipe row. Desktop: one row of four cards, scrolled with the arrows.
 */
export function NewCollectionSection() {
  const { products, isLoading } = useStorefrontData();
  const railRef = useRef<HTMLUListElement>(null);
  const newArrivals = products
    .filter((product) => product.newArrival === true)
    .sort(compareNewArrivals)
    .slice(0, 8);

  if (!isLoading && newArrivals.length === 0) {
    return null;
  }

  /** Scrolls the desktop row by one card (plus its gap). */
  const scrollByCard = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.firstElementChild as HTMLElement | null;
    const step = card ? card.getBoundingClientRect().width + 24 : rail.clientWidth;
    rail.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section className="bg-background section-space">
      <div className="container-page">
        <FadeIn>
          <SectionHeading title={businessContent.copy.home.newCollectionHeading} />
          <div className="mt-6 flex justify-center">
            <span className="lg:hidden">
              <TextLink to="/shop">{businessContent.copy.home.newCollectionCta}</TextLink>
            </span>
            <span className="hidden lg:inline-flex">
              <TextLink to="/shop?sort=newest">View all</TextLink>
            </span>
          </div>
        </FadeIn>

        {/* Desktop only: arrows to scroll the row. */}
        <div className="mt-6 hidden justify-end gap-2 lg:flex">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous new arrivals"
            className="inline-flex h-11 w-11 items-center justify-center border border-accent bg-background text-foreground transition-colors duration-200 hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next new arrivals"
            className="inline-flex h-11 w-11 items-center justify-center border border-accent bg-background text-foreground transition-colors duration-200 hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <ul
          ref={railRef}
          className="mt-6 sm:mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 max-sm:-mx-5 max-sm:scroll-px-5 max-sm:gap-3 max-sm:overscroll-x-contain max-sm:px-5 max-sm:pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-none lg:grid-flow-col lg:auto-cols-[calc((100%-4.5rem)/4)] lg:gap-6 lg:overflow-x-auto lg:pb-2"
        >
          {isLoading
            ? Array.from({ length: 4 }).map((_, index) => (
                <li key={index} className="h-full snap-start max-sm:w-[44%] max-sm:shrink-0 sm:min-w-0">
                  <ProductCardSkeleton />
                </li>
              ))
            : newArrivals.map((service, index) => (
                <FadeIn
                  as="li"
                  key={service.id}
                  delay={index * 90}
                  className="h-full snap-start max-sm:w-[44%] max-sm:shrink-0 sm:min-w-0"
                >
                  <ServiceCard service={service} rowCard />
                </FadeIn>
              ))}
        </ul>
      </div>
    </section>
  );
}
