const imageFields = `
  alt,
  hotspot,
  crop,
  asset->{
    _id,
    url
  }
`;

const videoFields = `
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

const categoryFields = `
  _id,
  title,
  "slug": slug.current,
  shortDescription,
  sortOrder,
  image{
    ${imageFields}
  }
`;

const productFields = `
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
  featured,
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

export const categoriesQuery = `
  *[
    _type == "category" &&
    !(_id in path("drafts.**"))
  ] | order(coalesce(sortOrder, 0) asc, title asc) {
    ${categoryFields}
  }
`;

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
    contactEmail,
    phoneNumbers[]{
      value
    },
    whatsappNumber,
    instagramHandle,
    tiktokHandle,
    openingHours[]{
      day,
      hours
    },
    announcementBarText
  }
`;

export const homePageQuery = `
  *[
    _type == "homePage" &&
    !(_id in path("drafts.**"))
  ][0]{
    heroHeading,
    heroSubtext,
    heroImage{
      ${imageFields}
    },
    featuredCategories[]->{
      ${categoryFields}
    },
    featuredProducts[]->{
      ${productFields}
    },
    whyChooseUsItems[]{
      title,
      description
    },
    brandStatement,
    brandStatementImage{
      ${imageFields}
    },
    howToOrderSteps[]{
      title,
      description
    }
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
    showInGallery,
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
      _id,
      name,
      "slug": slug.current
    }
  }
`;

export const galleryItemsQuery = `
  *[
    _type == "galleryItem" &&
    visible == true &&
    !(_id in path("drafts.**"))
  ] | order(coalesce(sortOrder, 0) asc, title asc) {
    _id,
    title,
    "slug": slug.current,
    mediaType,
    image{
      ${imageFields}
    },
    video{
      ${videoFields}
    },
    caption,
    customerName,
    category->{
      title,
      "slug": slug.current
    },
    product->{
      name,
      "slug": slug.current
    },
    featured,
    sortOrder
  }
`;
