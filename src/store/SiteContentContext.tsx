import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { businessConfig, businessContent } from "@/business";
import {
  fetchResolvedSiteContent,
  type ResolvedSiteContent,
} from "@/lib/sanity/siteContent";
import { getDefaultPhoneNumbers } from "@/lib/site-settings";

/** loaded: false until Sanity has answered (or failed), so pages can wait instead of flashing defaults. */
type SiteContentContextValue = ResolvedSiteContent & { loaded: boolean };

const defaultSiteContent: ResolvedSiteContent = {
  config: {
    ...businessConfig,
    phoneNumbers: getDefaultPhoneNumbers(),
    deliveryFee: 0,
    openingHoursEntries: businessConfig.openingHours
      ? [{ day: "Hours", hours: businessConfig.openingHours }]
      : [],
  },
  content: {
    ...businessContent,
    heroSlides: [
      {
        id: "hero-fallback",
        eyebrow: businessContent.hero.eyebrow,
        heading: businessContent.hero.heading,
        text: businessContent.hero.text,
        buttonLabel: businessConfig.primaryCta.label,
        buttonLink: businessConfig.primaryCta.href,
        image: businessContent.hero.image,
        imageAlt: businessContent.hero.imageAlt,
      },
    ],
    banner: {
      eyebrow: businessContent.hero.eyebrow,
      heading: businessContent.hero.heading,
      text: businessContent.hero.text,
      buttonLabel: businessConfig.primaryCta.label,
      buttonLink: "/",
      photos: [],
    },
    featuredCategoryCards: [],
    featuredProductCards: [],
    whyChooseUsItems: businessContent.benefits,
    howToOrderSteps: [
      { title: "Browse the collection.", description: "" },
      { title: "Select your preferred products.", description: "" },
      { title: "Add your items to cart.", description: "" },
      {
        title: "Complete secure checkout and confirm delivery.",
        description: "",
      },
    ],
  },
  deliveryReturns: {
    heading: "Delivery & returns",
    body: [],
  },
};

const SiteContentContext = createContext<SiteContentContextValue>({
  ...defaultSiteContent,
  loaded: false,
});

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [value, setValue] = useState<SiteContentContextValue>({
    ...defaultSiteContent,
    loaded: false,
  });

  useEffect(() => {
    let active = true;

    const load = async () => {
      const nextValue = await fetchResolvedSiteContent();
      if (!active) return;
      setValue({ ...nextValue, loaded: true });
    };

    void load();

    return () => {
      active = false;
    };
  }, []);

  const memoizedValue = useMemo(() => value, [value]);

  return (
    <SiteContentContext.Provider value={memoizedValue}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
