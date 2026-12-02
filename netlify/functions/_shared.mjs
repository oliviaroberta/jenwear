function normalizeBody(bodyText) {
  if (!bodyText) return {};

  try {
    return JSON.parse(bodyText);
  } catch {
    throw new Error("Invalid request body.");
  }
}

function toHeaderObject(headers) {
  return Object.fromEntries(headers.entries());
}

export function createNetlifyJsonHandler(handler) {
  return async (request) => {
    try {
      const bodyText = request.method === "GET" || request.method === "HEAD" ? "" : await request.text();
      const result = await handler({
        method: request.method,
        headers: toHeaderObject(request.headers),
        body: normalizeBody(bodyText),
      });

      return Response.json(result.body, {
        status: result.status,
      });
    } catch (error) {
      const message =
        error instanceof Error && error.message === "Invalid request body."
          ? error.message
          : "Invalid request body.";

      return Response.json(
        {
          message,
        },
        {
          status: 400,
        },
      );
    }
  };
}
