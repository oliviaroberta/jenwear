import { getSanityConfig, isDevLogging } from "../config.js";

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

const imageFields = `
  alt,
  hotspot,
  crop,
  asset->{
    _id,
    url
  }
`;

const videoFields = `
  title,
  accessibilityLabel,
  autoplay,
  loop,
  videoFile{
    asset->{
      _id,
      url,
      mimeType,
      originalFilename
    }
  },
  posterImage{
    ${imageFields}
  }
`;

const categoriesQuery = `
  *[
    _type == "category" &&
    !(_id in path("drafts.**"))
  ] | order(coalesce(sortOrder, 0) asc, title asc) {
    _id,
    title,
    "slug": slug.current,
    shortDescription,
    sortOrder,
    image{
      ${imageFields}
    }
  }
`;

const productsQuery = `
  *[
    _type == "product" &&
    !(_id in path("drafts.**")) &&
    inStock == true
  ] | order(coalesce(sortOrder, 0) asc, name asc) {
    _id,
    name,
    "slug": slug.current,
    price,
    onSale,
    salePrice,
    shortDescription,
    fullDescription,
    inStock,
    featured,
    newArrival,
    launchDate,
    sortOrder,
    mainImage{
      ${imageFields}
    },
    galleryImages[]{
      ${imageFields}
    },
    category->{
      _id,
      title,
      "slug": slug.current,
      shortDescription,
      sortOrder,
      image{
        ${imageFields}
      }
    }
  }
`;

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

  return result?.result || [];
}

export async function handleSanityCatalog(req) {
  if (req.method !== "GET") {
    return { status: 405, body: { message: "Method not allowed." } };
  }

  const { projectId, dataset, apiVersion } =
    buildSanityQueryUrl(categoriesQuery);

  try {
    const [categories, products] = await Promise.all([
      fetchSanityQuery(categoriesQuery),
      fetchSanityQuery(productsQuery),
    ]);

    return {
      status: 200,
      body: {
        categories,
        products,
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

    console.error("[sanity/catalog] fetch failed", errorDetails);

    const isDevelopment = isDevLogging();

    return {
      status: 500,
      body: {
        message: isDevelopment
          ? `Unable to load Sanity catalog. ${errorDetails.message}`
          : "Unable to load Sanity catalog.",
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
  const result = await handleSanityCatalog(req);
  return res.status(result.status).json(result.body);
}
