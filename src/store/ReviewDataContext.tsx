import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Testimonial } from "@/types/business";
import { fetchCustomerReviews } from "@/lib/sanity/reviews";

type ReviewDataContextValue = {
  reviews: Testimonial[];
};

const ReviewDataContext = createContext<ReviewDataContextValue>({
  reviews: [],
});

export function ReviewDataProvider({ children }: { children: ReactNode }) {
  const [reviews, setReviews] = useState<Testimonial[]>([]);

  useEffect(() => {
    let active = true;

    const load = async () => {
      const nextReviews = await fetchCustomerReviews();
      if (!active) return;
      setReviews(nextReviews);
    };

    void load();

    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(() => ({ reviews }), [reviews]);

  return (
    <ReviewDataContext.Provider value={value}>
      {children}
    </ReviewDataContext.Provider>
  );
}

export function useReviewData() {
  return useContext(ReviewDataContext);
}
