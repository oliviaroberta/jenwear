import { ServiceCard } from "@/components/cards/ServiceCard";
import { EmptyState } from "@/components/common/EmptyState";
import { PageHeader } from "@/components/common/PageHeader";
import { businessContent } from "@/business";
import { Navigate } from "react-router-dom";
import { useStorefrontData } from "@/store/StorefrontDataContext";

export function SalePage() {
  const { products, isLoading } = useStorefrontData();
  const saleProducts = products.filter((product) => product.onSale);

  // No sale yet: the page is hidden, so an old link goes to the shop.
  if (!isLoading && saleProducts.length === 0) return <Navigate to="/" replace />;

  return (
    <>
      <PageHeader
        title={businessContent.copy.sale.title}
        description={businessContent.copy.sale.description}
        tone="dark"
        compact
        compactTitle
        stylizedTitle
      />

      <section>
        <div className="container-page section-space">
          {saleProducts.length === 0 ? (
            <EmptyState
              title={businessContent.copy.sale.emptyTitle}
              description={businessContent.copy.sale.emptyDescription}
            />
          ) : (
            <ul className="grid grid-cols-2 gap-x-2.5 gap-y-5 md:grid-cols-3 md:gap-x-4 md:gap-y-7 xl:grid-cols-4">
              {saleProducts.map((service) => (
                <li key={service.id} className="h-full">
                  <ServiceCard service={service} variant="feed" />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
