import { handleSanityReviews } from "../../api/sanity/reviews.js";
import { createNetlifyJsonHandler } from "./_shared.mjs";

export default createNetlifyJsonHandler(handleSanityReviews);
