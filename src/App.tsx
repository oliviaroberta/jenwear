import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { businessConfig, businessContent, theme } from "@/business";
import { MainLayout } from "@/layouts/MainLayout";
import { AboutPage } from "@/pages/AboutPage";
import { CartPage } from "@/pages/CartPage";
import { PrivacyPage, TermsPage } from "@/pages/LegalPages";
import { DeliveryReturnsPage } from "@/pages/DeliveryReturnsPage";
import { ContactPage } from "@/pages/ContactPage";
import { CheckoutPage } from "@/pages/CheckoutPage";
import { CheckoutSuccessPage } from "@/pages/CheckoutSuccessPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { GalleryPage } from "@/pages/GalleryPage";
import { SalePage } from "@/pages/SalePage";
import { ServiceDetailPage } from "@/pages/ServiceDetailPage";
import { ServicesPage } from "@/pages/ServicesPage";

function RouteMeta() {
  const location = useLocation();

  useEffect(() => {
    const page =
      location.pathname === "/cart"
        ? {
            metaTitle: `Cart | ${businessConfig.businessName}`,
            metaDescription: `Review the items in your cart before checkout at ${businessConfig.businessName}.`,
          }
        : location.pathname === "/checkout"
          ? {
              metaTitle: `Checkout | ${businessConfig.businessName}`,
              metaDescription: `Complete your purchase securely with ${businessConfig.businessName}.`,
            }
          : location.pathname === "/sale"
            ? {
                metaTitle: `Sale | ${businessConfig.businessName}`,
                metaDescription: `Shop current sale products from ${businessConfig.businessName}.`,
              }
            : location.pathname === "/client-cam"
              ? businessContent.pages.gallery
              : location.pathname === "/checkout/success"
                ? {
                    metaTitle: `Order Confirmed | ${businessConfig.businessName}`,
                    metaDescription: `Your ${businessConfig.businessName} order has been confirmed.`,
                  }
                : location.pathname === "/"
                  ? businessContent.pages.home
                  : location.pathname === "/about"
                    ? businessContent.pages.about
                    : location.pathname === "/shop" ||
                        location.pathname.startsWith("/shop/")
                      ? businessContent.pages.services
                      : location.pathname === "/delivery-returns"
                        ? {
                            metaTitle: `Delivery & Returns | ${businessConfig.businessName}`,
                            metaDescription: `Delivery areas, costs, times and the return policy for ${businessConfig.businessName}.`,
                          }
                        : location.pathname === "/privacy"
                          ? {
                              metaTitle: `Privacy Policy | ${businessConfig.businessName}`,
                              metaDescription: `How ${businessConfig.businessName} collects, uses and protects your personal information.`,
                            }
                        : location.pathname === "/terms"
                          ? {
                              metaTitle: `Terms of Sale | ${businessConfig.businessName}`,
                              metaDescription: `The terms that apply when you buy from ${businessConfig.businessName}.`,
                            }
                        : location.pathname === "/contact"
                          ? businessContent.pages.contact
                          : businessContent.pages.notFound;

    document.title = page.metaTitle;

    const absoluteUrl = (value: string) =>
      new URL(value, window.location.origin).toString();
    const canonicalUrl = absoluteUrl(location.pathname);
    const brandImage = absoluteUrl(businessConfig.ogImage);

    const ensureMeta = (selector: string, attrs: Record<string, string>) => {
      let element = document.head.querySelector(
        selector,
      ) as HTMLMetaElement | null;
      if (!element) {
        element = document.createElement("meta");
        Object.entries(attrs).forEach(([key, value]) =>
          element!.setAttribute(key, value),
        );
        document.head.appendChild(element);
      }
      return element;
    };

    const ensureLink = (selector: string, attrs: Record<string, string>) => {
      let element = document.head.querySelector(
        selector,
      ) as HTMLLinkElement | null;
      if (!element) {
        element = document.createElement("link");
        Object.entries(attrs).forEach(([key, value]) =>
          element!.setAttribute(key, value),
        );
        document.head.appendChild(element);
      }
      return element;
    };

    ensureMeta('meta[name="description"]', {
      name: "description",
    }).setAttribute("content", page.metaDescription);
    ensureMeta('meta[name="author"]', { name: "author" }).setAttribute(
      "content",
      businessConfig.businessName,
    );
    ensureMeta('meta[name="theme-color"]', {
      name: "theme-color",
    }).setAttribute("content", theme.colors.background);
    ensureMeta('meta[property="og:site_name"]', {
      property: "og:site_name",
    }).setAttribute("content", businessConfig.businessName);
    ensureMeta('meta[property="og:type"]', {
      property: "og:type",
    }).setAttribute("content", "website");
    ensureMeta('meta[property="og:title"]', {
      property: "og:title",
    }).setAttribute("content", page.metaTitle);
    ensureMeta('meta[property="og:description"]', {
      property: "og:description",
    }).setAttribute("content", page.metaDescription);
    ensureMeta('meta[property="og:url"]', { property: "og:url" }).setAttribute(
      "content",
      canonicalUrl,
    );
    ensureMeta('meta[property="og:image"]', {
      property: "og:image",
    }).setAttribute("content", brandImage);
    ensureMeta('meta[name="twitter:card"]', {
      name: "twitter:card",
    }).setAttribute("content", "summary_large_image");
    ensureMeta('meta[name="twitter:title"]', {
      name: "twitter:title",
    }).setAttribute("content", page.metaTitle);
    ensureMeta('meta[name="twitter:description"]', {
      name: "twitter:description",
    }).setAttribute("content", page.metaDescription);
    ensureMeta('meta[name="twitter:image"]', {
      name: "twitter:image",
    }).setAttribute("content", brandImage);
    ensureLink('link[rel="canonical"]', { rel: "canonical" }).setAttribute(
      "href",
      canonicalUrl,
    );
    // Favicons and app icons are static tags in index.html (they never change per route).
  }, [location.pathname]);

  return null;
}

/** Old /services URLs redirect to the shop, keeping any product and query string (filters, search). */
function LegacyRedirect() {
  const { serviceId } = useParams();
  const { search } = useLocation();
  return (
    <Navigate
      to={serviceId ? `/shop/${serviceId}${search}` : `/${search}`}
      replace
    />
  );
}

/** The shop is the main page now: /shop?category=… goes to /?category=…, keeping the filters. */
function ShopRedirect() {
  const { search } = useLocation();
  return <Navigate to={`/${search}`} replace />;
}

export function App() {
  return (
    <>
      <RouteMeta />
      <MainLayout>
        <Routes>
          <Route path="/" element={<ServicesPage />} />
          <Route path="/wishlist" element={<Navigate to="/" replace />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/sale" element={<SalePage />} />
          <Route path="/client-cam" element={<GalleryPage />} />
          <Route path="/gallery" element={<Navigate to="/client-cam" replace />} />
          <Route path="/shop" element={<ShopRedirect />} />
          <Route path="/shop/:serviceId" element={<ServiceDetailPage />} />
          <Route path="/services" element={<LegacyRedirect />} />
          <Route path="/new-in" element={<Navigate to="/" replace />} />
          <Route path="/services/:serviceId" element={<LegacyRedirect />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/checkout/success" element={<CheckoutSuccessPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/delivery-returns" element={<DeliveryReturnsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </MainLayout>
    </>
  );
}
