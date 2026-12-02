import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { businessConfig, businessContent, theme } from "@/business";
import { MainLayout } from "@/layouts/MainLayout";
import { AboutPage } from "@/pages/AboutPage";
import { CartPage } from "@/pages/CartPage";
import { ContactPage } from "@/pages/ContactPage";
import { CheckoutPage } from "@/pages/CheckoutPage";
import { CheckoutSuccessPage } from "@/pages/CheckoutSuccessPage";
import { HomePage } from "@/pages/HomePage";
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
            : location.pathname === "/gallery"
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
                    : location.pathname === "/services" ||
                        location.pathname.startsWith("/services/")
                      ? businessContent.pages.services
                      : location.pathname === "/contact"
                        ? businessContent.pages.contact
                        : businessContent.pages.notFound;

    document.title = page.metaTitle;

    const absoluteUrl = (value: string) =>
      new URL(value, window.location.origin).toString();
    const canonicalUrl = absoluteUrl(location.pathname);
    const brandImage = absoluteUrl(businessConfig.logo);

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
    }).setAttribute("content", theme.colors.primary);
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
    ensureLink('link[rel="icon"]', {
      rel: "icon",
      type: "image/png",
    }).setAttribute("href", businessConfig.logo);
    ensureLink('link[rel="shortcut icon"]', {
      rel: "shortcut icon",
      type: "image/png",
    }).setAttribute("href", businessConfig.logo);
    ensureLink('link[rel="apple-touch-icon"]', {
      rel: "apple-touch-icon",
    }).setAttribute("href", businessConfig.logo);
  }, [location.pathname]);

  return null;
}

export function App() {
  return (
    <>
      <RouteMeta />
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/sale" element={<SalePage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:serviceId" element={<ServiceDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/checkout/success" element={<CheckoutSuccessPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </MainLayout>
    </>
  );
}
