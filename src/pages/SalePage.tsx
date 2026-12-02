import { ServiceCard } from "@/components/cards/ServiceCard";
import { EmptyState } from "@/components/common/EmptyState";
import { PageHeader } from "@/components/common/PageHeader";
import { businessContent } from "@/business";
import { useStorefrontData } from "@/store/StorefrontDataContext";

export function SalePage() {
  const { products } = useStorefrontData();
  const saleProducts = products.filter((product) => product.onSale);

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

      <section className="bg-surface/60">
        <div className="container-page py-16 sm:py-20 lg:py-24">
          {saleProducts.length === 0 ? (
            <EmptyState
              title={businessContent.copy.sale.emptyTitle}
              description={businessContent.copy.sale.emptyDescription}
            />
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
              {saleProducts.map((service) => (
                <li key={service.id} className="h-full">
                  <ServiceCard service={service} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
