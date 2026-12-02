import { handleSanityCatalog } from "../../api/sanity/catalog.js";
import { createNetlifyJsonHandler } from "./_shared.mjs";

export default createNetlifyJsonHandler(handleSanityCatalog);
