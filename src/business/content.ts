import type { BusinessContent } from "@/types/business";

/**
 * Business content for the Jenwear storefront. Keep the shape aligned with src/types/business.ts.
 *
 * Anything marked TODO is waiting on the client. Images are placeholders in /public/placeholders.
 * These values are the fallbacks used when Sanity has no content for a field.
 */
export const businessContent: BusinessContent = {
  // Empty means the announcement bar is hidden. Sanity supplies the real text.
  announcement: "",

  hero: {
    eyebrow: "Welcome to Jenwear",
    heading: "Fashion, accessories and *lifestyle*",
    text: "Discover dresses, sets, swimwear and beauty essentials, thoughtfully chosen for the modern woman who values quality, comfort and quiet confidence.",
    image: "/brand/hero-campaign.jpg",
    imageAlt: "Three models in fitted sleeveless dresses in black, nude and chocolate brown",
    trustIndicators: [],
  },

  pages: {
    home: {
      title: "Quality Is Our Signature",
      description: "Fashion and beauty from Jenwear. Quality Is Our Signature.",
      metaTitle: "Jenwear | Quality Is Our Signature",
      metaDescription: "Quality Is Our Signature. Shop fashion and beauty from Jenwear.",
    },
    about: {
      eyebrow: "Our Story",
      title: "TODO: about page title",
      description: "TODO: about page description",
      metaTitle: "About | Jenwear",
      metaDescription: "TODO: about page meta description",
    },
    services: {
      eyebrow: "Shop",
      title: "TODO: shop page title",
      description: "TODO: shop page description",
      metaTitle: "Shop | Jenwear",
      metaDescription: "TODO: shop page meta description",
    },
    gallery: {
      eyebrow: "Client Cam",
      title: "Client Cam",
      description: "Our Jenwear girls, styled their way.",
      metaTitle: "Client Cam | Jenwear",
      metaDescription: "Photos and videos of Jenwear customers with their favourite Jenwear products.",
    },
    contact: {
      eyebrow: "Contact",
      title: "TODO: contact page title",
      description: "TODO: contact page description",
      metaTitle: "Contact | Jenwear",
      metaDescription: "TODO: contact page meta description",
    },
    notFound: {
      title: "This page could not be found",
      description:
        "The page you were looking for is no longer here. Return to Jenwear.",
      metaTitle: "Page Not Found | Jenwear",
      metaDescription: "The page you requested could not be found.",
    },
  },

  benefits: [
    {
      id: "benefit-1",
      icon: "sparkles",
      title: "Quality you can feel",
      description: "Every product is carefully chosen for its quality, feel and finish, so it looks beautiful and lasts.",
    },
    {
      id: "benefit-2",
      icon: "heart",
      title: "Effortless style",
      description: "Versatile designs that move easily from workdays to weekends, so getting dressed feels simple.",
    },
    {
      id: "benefit-3",
      icon: "clock",
      title: "Fast, reliable delivery",
      description: "Orders are packed with care and delivered quickly to your door.",
    },
    {
      id: "benefit-4",
      icon: "truck",
      title: "Easy, secure checkout",
      description: "Pay safely with card or mobile money through Paystack, or order directly on WhatsApp.",
    },
  ],

  // FAQs are written in Sanity (FAQs). With none added, the FAQ section stays hidden.
  faqs: [],

  // Hidden while the heading is empty. Sanity supplies the real banner.
  promotion: {
    heading: "",
    text: "",
    buttonLabel: "Shop the Collection",
    buttonLink: "/shop",
    backgroundImage: "/placeholders/brand.svg",
  },

  copy: {
    clientCam: {
      heading: "Client Cam",
      tagline: "Our Jenwear girls, styled their way.",
      emptyTitle: "Client photos coming soon",
      ctaHeading: "Wearing Jenwear?",
      ctaText: "Tag @jenwear on Instagram or send us your photo on WhatsApp to be featured.",
    },
    footer: {
      tagline: "Quality Is Our Signature",
    },
    about: {
      storyEyebrow: "Our Story",
      storyHeading: "Meet Jenwear",
      storyParagraphs: [
        "Jenwear began with a simple idea: every woman deserves products that make her feel easy and beautiful. What started as [how it started, e.g. a small collection shared with friends] has grown into a boutique for women who love effortless, elegant style.",
        "Every product is chosen with care, from its quality and finish to the details, so you can enjoy it with confidence, whether it's a busy weekday or a special occasion.",
      ],
      // Leave empty to show the placeholder frame. Add a Jenwear photo path to replace it.
      storyImage: "",
      storyImageAlt: "Photo for the Jenwear story",
      storyImageLabel: "Photo of [founder] or the collection",
      founderName: "[Founder name]",
      founderTitle: "Founder",
      brandStatement:
        "We believe style should feel effortless, and that the right outfit can change how you feel about your whole day.",
      valuesEyebrow: "Our values",
      valuesHeading: "What we stand for",
      values: [
        {
          title: "Thoughtful quality",
          description: "Quality and finish chosen to look beautiful and last.",
        },
        {
          title: "Effortless style",
          description: "Versatile favourites that work for every part of your day.",
        },
        {
          title: "Care in every order",
          description: "From packing to delivery, every order is handled with attention.",
        },
      ],
      ctaHeading: "Find your next favourite",
      ctaText: "Explore the collection or see how our customers style Jenwear.",
      ctaShop: "Shop the collection",
      ctaClientCam: "See Client Cam",
    },
    home: {
      whyEyebrow: "Why Jenwear?",
      whyHeading: "Made to make you feel good",
      howToOrderEyebrow: "How to Order",
      howToOrderHeading: "Ordering through the website is simple and direct",
      howToOrderDescription:
        "Follow these quick steps to place your order, pay securely and confirm delivery with ease.",
      newCollectionEyebrow: "",
      newCollectionHeading: "New in",
      newCollectionDescription: "",
      newCollectionCta: "Shop all",
    },
    contact: {
      detailsEyebrow: "Contact Details",
      detailsHeading: "Ask about products, delivery or help with your order",
      detailsText:
        "Use the contact form for product questions, delivery support, restocks and general order help.",
      shopCta: "Shop the Collection",
      faqEyebrow: "Frequently Asked",
      faqHeading: "Questions we answer before you order",
      faqDescription:
        "Everything from product selection to payment and delivery is clarified upfront so shopping stays simple.",
      enquiryFailure:
        "We couldn’t send your enquiry right now. Please try again or contact us on WhatsApp.",
    },
    services: {
      categoryHint:
        "Move through the collection by category and search directly for the products you want.",
      collectionDescriptionFallback: "Explore this collection.",
    },
    sale: {
      title: "Current offers",
      description:
        "Shop in-stock products currently available at a reduced price.",
      emptyTitle: "No sale products are available right now.",
      emptyDescription: "Please check back soon for the next offers.",
    },
    checkoutSuccess: {
      heading: "Payment completed successfully",
      description:
        "Your Paystack payment has been submitted and your order details are now on record.",
      thankYou: "Thank you for shopping with Jenwear.",
      followUp:
        "Keep your payment reference for follow-up if needed. We will use your delivery details to process the order.",
    },
    product: {
      categoryFallback: "Uncategorized",
      descriptionFallback: "Product details coming soon.",
      qualityTitle: "Quality",
      qualityText: "Selected to deliver a finish that fits the Jenwear style.",
      checkoutTitle: "Checkout and delivery flow",
      checkoutText:
        "Add this item to cart, complete secure checkout, and confirm delivery details on the website.",
      helpTitle: "Need product help?",
      helpText:
        "Use the WhatsApp button or contact page if you want help before placing your order.",
      orderMessage: (productName: string, size?: string, shade?: string) => {
        const option = [size ? `size ${size}` : "", shade ? `shade ${shade}` : ""]
          .filter(Boolean)
          .join(", ");
        return option
          ? `Hello, I would like to order ${productName} in ${option} from Jenwear.`
          : `Hello, I would like to order ${productName} from Jenwear.`;
      },
    },
  },
};
