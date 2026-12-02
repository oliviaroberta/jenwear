import { handleEnquirySubmission } from "../../api/enquiries.js";
import { createNetlifyJsonHandler } from "./_shared.mjs";

export default createNetlifyJsonHandler(handleEnquirySubmission);
