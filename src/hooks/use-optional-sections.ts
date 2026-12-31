import { useEffect, useState } from "react";
import { fetchGalleryItems } from "@/lib/sanity/gallery";
import { useStorefrontData } from "@/store/StorefrontDataContext";

/**
 * Sale and Client Cam only appear once there is something to show:
 * Sale when at least one product is ticked "On sale" in Sanity,
 * Client Cam when at least one Client Cam photo or video is published.
 * Until Sanity answers, both stay hidden (so no link appears and then vanishes).
 */
export function useOptionalSections() {
  const { products, isLoading } = useStorefrontData();
  const [clientCamCount, setClientCamCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    fetchGalleryItems()
      .then((items) => {
        if (active) setClientCamCount(items.length);
      })
      .catch(() => {
        if (active) setClientCamCount(0);
      });
    return () => {
      active = false;
    };
  }, []);

  return {
    showSale: products.some((product) => product.onSale),
    showClientCam: (clientCamCount ?? 0) > 0,
    /** True once we know for sure (used to send visitors away from an empty page). */
    saleChecked: !isLoading,
    clientCamChecked: clientCamCount !== null,
  };
}
