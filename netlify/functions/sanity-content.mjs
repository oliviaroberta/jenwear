import { handleSanityContent } from "../../api/sanity/content.js";
import { createNetlifyJsonHandler } from "./_shared.mjs";

export default createNetlifyJsonHandler(handleSanityContent);
