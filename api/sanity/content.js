import { getSanityConfig, isDevLogging } from "../config.js";
import {
  aboutPageQuery,
  deliveryReturnsQuery,
  faqsQuery,
  homePageQuery,
  siteSettingsQuery,
} from "./queries.js";

function buildSanityQueryUrl(query) {
  const { projectId, dataset, apiVersion } = getSanityConfig();
  const queryParams = new URLSearchParams({
    query,
    returnQuery: "false",
  });

  return {
    projectId,
    dataset,
    apiVersion,
    url: `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?${queryParams.toString()}`,
  };
}


async function fetchSanityQuery(query) {
  const { url } = buildSanityQueryUrl(query);

  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result?.error?.description || result?.message || "Sanity request failed.",
    );
  }

  return result?.result || null;
}

export async function handleSanityContent(req) {
  if (req.method !== "GET") {
    return { status: 405, body: { message: "Method not allowed." } };
  }

  const { projectId, dataset, apiVersion } =
    buildSanityQueryUrl(siteSettingsQuery);

  try {
    const [siteSettings, homePage, aboutPage, faqs, deliveryReturns] =
      await Promise.all([
        fetchSanityQuery(siteSettingsQuery),
        fetchSanityQuery(homePageQuery),
        fetchSanityQuery(aboutPageQuery),
        fetchSanityQuery(faqsQuery),
        fetchSanityQuery(deliveryReturnsQuery),
      ]);

    return {
      status: 200,
      body: {
        siteSettings,
        homePage,
        aboutPage,
        faqs: faqs || [],
        deliveryReturns,
      },
    };
  } catch (error) {
    const errorDetails = {
      name: error instanceof Error ? error.name : "UnknownError",
      message: error instanceof Error ? error.message : "Unknown error",
      cause:
        error instanceof Error && typeof error.cause !== "undefined"
          ? String(error.cause)
          : undefined,
      code:
        typeof error === "object" && error !== null && "code" in error
          ? String(error.code)
          : undefined,
      host: `${projectId}.api.sanity.io`,
      dataset,
      apiVersion,
      path: `/v${apiVersion}/data/query/${dataset}`,
    };

    console.error("[sanity/content] fetch failed", errorDetails);

    const isDevelopment = isDevLogging();

    return {
      status: 500,
      body: {
        message: isDevelopment
          ? `Unable to load Sanity site content. ${errorDetails.message}`
          : "Unable to load Sanity site content.",
        ...(isDevelopment
          ? {
              details: {
                errorName: errorDetails.name,
                errorCode: errorDetails.code || null,
                errorCause: errorDetails.cause || null,
                projectId,
                dataset,
                apiVersion,
                host: `${projectId}.api.sanity.io`,
              },
            }
          : {}),
      },
    };
  }
}

export default async function handler(req, res) {
  const result = await handleSanityContent(req);
  return res.status(result.status).json(result.body);
}
