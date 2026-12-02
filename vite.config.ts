// @ts-expect-error local dev server imports JS handlers directly
import { handleInitializeTransaction } from "./api/paystack/initialize";
// @ts-expect-error local dev server imports JS handlers directly
import { handleVerifyTransaction } from "./api/paystack/verify";
// @ts-expect-error local dev server imports JS handlers directly
import { handleSanityCatalog } from "./api/sanity/catalog";
// @ts-expect-error local dev server imports JS handlers directly
import { handleSanityContent } from "./api/sanity/content";
// @ts-expect-error local dev server imports JS handlers directly
import { handleSanityReviews } from "./api/sanity/reviews";
// @ts-expect-error local dev server imports JS handlers directly
import { handleSanityGallery } from "./api/sanity/gallery";
// @ts-expect-error local dev server imports JS handlers directly
import { handleEnquirySubmission } from "./api/enquiries";
import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type ViteDevServer } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";
import type { IncomingMessage, ServerResponse } from "node:http";

type ApiRequest = {
  method: string | undefined;
  headers: IncomingMessage["headers"];
  body: unknown;
};

type ApiResult = {
  status: number;
  body: unknown;
};

function createJsonHandler(
  handler: (request: ApiRequest) => Promise<ApiResult>,
) {
  return async (req: IncomingMessage, res: ServerResponse) => {
    let rawBody = "";

    req.on("data", (chunk: Buffer) => {
      rawBody += chunk;
    });

    req.on("end", async () => {
      try {
        const body = rawBody ? JSON.parse(rawBody) : {};
        const result = await handler({
          method: req.method,
          headers: req.headers,
          body,
        });

        res.statusCode = result.status;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(result.body));
      } catch {
        res.statusCode = 400;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ message: "Invalid request body." }));
      }
    });
  };
}

function localPaystackApiPlugin() {
  return {
    name: "local-api-routes",
    configureServer(server: ViteDevServer) {
      server.middlewares.use(
        "/api/paystack/initialize",
        createJsonHandler(handleInitializeTransaction),
      );
      server.middlewares.use(
        "/api/paystack/verify",
        createJsonHandler(handleVerifyTransaction),
      );
      server.middlewares.use(
        "/api/sanity/catalog",
        createJsonHandler(handleSanityCatalog),
      );
      server.middlewares.use(
        "/api/sanity/content",
        createJsonHandler(handleSanityContent),
      );
      server.middlewares.use(
        "/api/sanity/reviews",
        createJsonHandler(handleSanityReviews),
      );
      server.middlewares.use(
        "/api/sanity/gallery",
        createJsonHandler(handleSanityGallery),
      );
      server.middlewares.use(
        "/api/enquiries",
        createJsonHandler(handleEnquirySubmission),
      );
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  Object.assign(process.env, env);

  return {
    plugins: [
      tailwindcss(),
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
      viteReact(),
      localPaystackApiPlugin(),
    ],
  };
});
