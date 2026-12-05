/**
 * Re-exports the single set of GROQ queries in api/sanity/queries.js. The server routes and the
 * browser fallback both read from that file, so there is one source of truth for every query.
 */
export {
  aboutPageQuery,
  categoriesQuery,
  customerReviewsQuery,
  deliveryReturnsQuery,
  faqsQuery,
  galleryItemsQuery,
  homePageQuery,
  productsQuery,
  siteSettingsQuery,
} from "../../../api/sanity/queries.js";
