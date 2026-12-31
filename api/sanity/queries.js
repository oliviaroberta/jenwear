/**
 * The one set of GROQ queries for the Jenwear storefront.
 *
 * Used by the server routes in api/sanity/*.js and, through src/lib/sanity/queries.ts, by the
 * browser fallback. Change a field here and both sides pick it up. Every query skips drafts.
 */

export const imageFields = `
  alt,
  hotspot,
  crop,
  asset->{
    _id,
    url
  }
`;

export const videoFields = `
  title,
  accessibilityLabel,
  autoplay,
  loop,
  videoFile{
    asset->{
      _id,
      url,
      mimeType,
      originalFilename
    }
  },
  posterImage{
    ${imageFields}
  }
`;

export const categoryFields = `
  _id,
  title,
  "slug": slug.current,
  shortDescription,
  sortOrder,
  image{
    ${imageFields}
  }
`;

export const productFields = `
  _id,
  name,
  "slug": slug.current,
  price,
  onSale,
  salePrice,
  shortDescription,
  fullDescription,
  inStock,
  "sizes": sizes[]{ size, inStock },
  "shades": shades[]{
    name,
    colour,
    inStock,
    image{
      ${imageFields}
    }
  },
  featured,
  bestseller,
  newArrival,
  launchDate,
  sortOrder,
  mainImage{
    ${imageFields}
  },
  galleryImages[]{
    ${imageFields}
  },
  category->{
    ${categoryFields}
  }
`;

/** The fields checkout re-prices from. Same names as productFields, so the cart and Paystack agree. */
export const checkoutProductFields = `
  _id,
  name,
  price,
  onSale,
  salePrice,
  inStock,
  "sizes": sizes[]{ size, inStock },
  "shades": shades[]{
    name,
    colour,
    inStock,
    image{
      ${imageFields}
    }
  }
`;

/** All categories, in the order she sets. Used when no homepage selection is made. */
export const categoriesQuery = `
  *[
    _type == "category" &&
    !(_id in path("drafts.**"))
  ] | order(coalesce(sortOrder, 0) asc, title asc) {
    ${categoryFields}
  }
`;

/**
 * Every product, including sold-out ones. The storefront shows a "Sold out" badge and disables
 * buying, so customers can still see the piece.
 */
export const productsQuery = `
  *[
    _type == "product" &&
    !(_id in path("drafts.**"))
  ] | order(coalesce(sortOrder, 0) asc, name asc) {
    ${productFields}
  }
`;

export const siteSettingsQuery = `
  *[
    _type == "siteSettings" &&
    !(_id in path("drafts.**"))
  ][0]{
    announcementBarEnabled,
    announcementBarText,
    contactEmail,
    phoneNumbers[]{
      value
    },
    whatsappNumber,
    whatsappMessage,
    location,
    openingHours[]{
      day,
      hours
    },
    instagramHandle,
    tiktokHandle,
    snapchatHandle,
    footerTagline
  }
`;

export const homePageQuery = `
  *[
    _type == "homePage" &&
    !(_id in path("drafts.**"))
  ][0]{
    bannerEyebrow,
    bannerHeading,
    bannerItalicWord,
    bannerText,
    bannerButtonLabel,
    bannerButtonLink,
    bannerPhotos[]{
      ${imageFields}
    },
    heroSlides[]{
      eyebrow,
      heading,
      italicWord,
      text,
      buttonLabel,
      buttonLink,
      desktopImage{
        ${imageFields}
      },
      mobileImage{
        ${imageFields}
      }
    },
    featuredCategories[]->{
      ${categoryFields}
    },
    featuredProducts[]->{
      ${productFields}
    },
    whyHeading,
    whyChooseUsItems[]{
      title,
      description
    },
    howToOrderHeading,
    howToOrderSteps[]{
      title,
      description
    },
    promotionalBanner{
      enabled,
      heading,
      text,
      buttonLabel,
      buttonLink,
      image{
        ${imageFields}
      }
    }
  }
`;

export const aboutPageQuery = `
  *[
    _type == "aboutPage" &&
    !(_id in path("drafts.**"))
  ][0]{
    storyHeading,
    storyParagraphs,
    storyPhoto{
      ${imageFields}
    },
    founderName,
    brandStatement,
    values[]{
      title,
      description
    },
    ctaHeading,
    ctaText
  }
`;

export const faqsQuery = `
  *[
    _type == "faq" &&
    !(_id in path("drafts.**"))
  ] | order(coalesce(sortOrder, 0) asc, question asc) {
    _id,
    question,
    answer
  }
`;

export const deliveryReturnsQuery = `
  *[
    _type == "deliveryReturns" &&
    !(_id in path("drafts.**"))
  ][0]{
    heading,
    body
  }
`;

/** Client Cam items. Visible ones only, featured first, then sort order, then newest. */
export const galleryItemsQuery = `
  *[
    _type == "galleryItem" &&
    visible == true &&
    !(_id in path("drafts.**"))
  ] | order(coalesce(sortOrder, 0) asc, _createdAt desc) {
    _id,
    title,
    mediaType,
    image{
      ${imageFields}
    },
    video{
      ${videoFields}
    },
    caption,
    customerName,
    instagramHandle,
    product->{
      _id,
      name,
      "slug": slug.current
    },
    featured,
    sortOrder
  }
`;

export const customerReviewsQuery = `
  *[
    _type == "customerReview" &&
    featured == true &&
    !(_id in path("drafts.**"))
  ] | order(coalesce(sortOrder, 0) asc, customerName asc) {
    _id,
    customerName,
    review,
    rating,
    customerImage{
      ${imageFields}
    },
    reviewImage{
      ${imageFields}
    },
    reviewVideo{
      ${videoFields}
    },
    product->{
      name,
      "slug": slug.current
    }
  }
`;
