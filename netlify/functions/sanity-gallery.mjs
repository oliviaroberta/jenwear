import { handleSanityGallery } from "../../api/sanity/gallery.js";
import { createNetlifyJsonHandler } from "./_shared.mjs";

export default createNetlifyJsonHandler(handleSanityGallery);
