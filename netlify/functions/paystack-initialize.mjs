import { handleInitializeTransaction } from "../../api/paystack/initialize.js";
import { createNetlifyJsonHandler } from "./_shared.mjs";

export default createNetlifyJsonHandler(handleInitializeTransaction);
