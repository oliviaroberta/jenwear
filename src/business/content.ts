import type { BusinessContent } from "@/types/business";

/**
 * Business content for the Jenwear storefront. Keep the shape aligned with src/types/business.ts.
 *
 * Anything marked TODO is waiting on the client. Images are placeholders in /public/placeholders.
 * These values are the fallbacks used when Sanity has no content for a field.
 */
export const businessContent: BusinessContent = {
  announcement: "TODO: announcement bar text",

  hero: {
    eyebrow: "TODO: hero eyebrow",
    heading: "TODO: hero heading",
    text: "TODO: hero introduction text describing what Jenwear sells.",
    image: "/placeholders/hero.svg",
    imageAlt: "TODO: hero image description",
    trustIndicators: [],
  },

  pages: {
    home: {
      title: "TODO: homepage title",
      description: "TODO: homepage description",
      metaTitle: "Jenwear | TODO",
      metaDescription: "TODO: homepage meta description",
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
      eyebrow: "Gallery",
      title: "TODO: gallery page title",
      description: "TODO: gallery page description",
      metaTitle: "Gallery | Jenwear",
      metaDescription: "TODO: gallery page meta description",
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

  about: {
    eyebrow: "Our Story",
    heading: "TODO: about heading",
    image: "/placeholders/about.svg",
    paragraphs: [
      "TODO: about paragraph 1 (founder story and what Jenwear sells).",
      "TODO: about paragraph 2.",
      "TODO: about paragraph 3.",
    ],
    highlights: [
      {
        title: "TODO: highlight 1",
        description: "TODO: highlight 1 description",
      },
      {
        title: "TODO: highlight 2",
        description: "TODO: highlight 2 description",
      },
      {
        title: "TODO: highlight 3",
        description: "TODO: highlight 3 description",
      },
    ],
    values: [
      { title: "TODO: value 1", description: "TODO: value 1 description" },
      { title: "TODO: value 2", description: "TODO: value 2 description" },
      { title: "TODO: value 3", description: "TODO: value 3 description" },
      { title: "TODO: value 4", description: "TODO: value 4 description" },
    ],
    milestones: [
      {
        year: "TODO",
        title: "TODO: milestone",
        description: "TODO: milestone description",
      },
    ],
  },

  benefits: [
    {
      id: "benefit-1",
      icon: "sparkles",
      title: "TODO: benefit 1 title",
      description: "TODO: benefit 1 description",
    },
    {
      id: "benefit-2",
      icon: "heart",
      title: "TODO: benefit 2 title",
      description: "TODO: benefit 2 description",
    },
    {
      id: "benefit-3",
      icon: "clock",
      title: "TODO: benefit 3 title",
      description: "TODO: benefit 3 description",
    },
    {
      id: "benefit-4",
      icon: "truck",
      title: "TODO: benefit 4 title",
      description: "TODO: benefit 4 description",
    },
  ],

  faqs: [
    {
      id: "f1",
      question: "How do I place an order?",
      answer:
        "Browse the collection, add products to your cart, and complete payment securely through the website checkout.",
    },
    {
      id: "f2",
      question: "TODO: FAQ question 2",
      answer: "TODO: FAQ answer 2",
    },
    {
      id: "f3",
      question: "TODO: FAQ question 3",
      answer: "TODO: FAQ answer 3",
    },
  ],

  promotion: {
    heading: "TODO: promotion heading",
    text: "TODO: promotion text",
    buttonLabel: "Shop the Collection",
    backgroundImage: "/placeholders/brand.svg",
  },

  copy: {
    about: {
      heroEyebrow: "About Jenwear",
      heroHeading: "TODO: about hero heading",
      heroText: "TODO: about hero text",
      heroImageAlt: "TODO: about hero image description",
      storyEyebrow: "Our Story",
      storyHeading: "Meet Jenwear",
      storyParagraphs: [
        "TODO: story paragraph 1",
        "TODO: story paragraph 2",
        "TODO: story paragraph 3",
      ],
      offersEyebrow: "What We Offer",
      offersHeading: "TODO: offers heading",
      offers: [
        {
          title: "TODO: offer 1",
          description: "TODO: offer 1 description",
          icon: "sparkles",
        },
        {
          title: "TODO: offer 2",
          description: "TODO: offer 2 description",
          icon: "heart",
        },
        {
          title: "TODO: offer 3",
          description: "TODO: offer 3 description",
          icon: "stars",
        },
      ],
      valuesEyebrow: "Brand Belief",
      valuesHeading: "TODO: values heading",
      valuesText: "TODO: brand belief paragraph",
      whyEyebrow: "Why Jenwear?",
      whyHeading: "TODO: why Jenwear heading",
      whyReasons: [
        { title: "TODO: reason 1", description: "TODO: reason 1 description" },
        { title: "TODO: reason 2", description: "TODO: reason 2 description" },
        { title: "TODO: reason 3", description: "TODO: reason 3 description" },
      ],
    },
    home: {
      whyEyebrow: "Why Jenwear?",
      whyHeading: "TODO: homepage why heading",
      howToOrderEyebrow: "How to Order",
      howToOrderHeading: "Ordering through the website is simple and direct",
      howToOrderDescription:
        "Follow these quick steps to place your order, pay securely and confirm delivery with ease.",
      newCollectionEyebrow: "New Arrivals",
      newCollectionHeading: "New Arrivals",
      newCollectionDescription:
        "The latest additions to the Jenwear collection.",
      newCollectionCta: "Shop New Arrivals",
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
      newArrivalsHint:
        "You are viewing the newest additions. Combine the New Arrivals view with category filters or search.",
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
      orderMessage: (productName: string) =>
        `Hello, I would like to order ${productName} from Jenwear.`,
    },
  },
};
