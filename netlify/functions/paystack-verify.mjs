import { handleVerifyTransaction } from "../../api/paystack/verify.js";
import { createNetlifyJsonHandler } from "./_shared.mjs";

export default createNetlifyJsonHandler(handleVerifyTransaction);
