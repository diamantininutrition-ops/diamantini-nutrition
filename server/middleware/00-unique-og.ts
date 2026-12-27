/**
 * Runs before grok-pwa (alphabetical) so it sees the injected HTML and
 * puts the page title, description and canonical back on og:title,
 * og:description and og:url.
 */
import { applyUniqueOg } from "../../scripts/unique-og.mjs";

interface HtmlEvent {
  url: URL;
  req: { method: string; headers: Headers };
}

export default async function uniqueOgMiddleware(
  event: HtmlEvent,
  next: () => unknown | Promise<unknown>,
): Promise<unknown> {
  const method = (event.req.method ?? "GET").toUpperCase();
  if (method !== "GET") return next();

  const result = await next();
  if (
    !(result instanceof Response) ||
    !result.body ||
    !String(result.headers.get("content-type") ?? "").includes("text/html")
  ) {
    return result;
  }

  const html = applyUniqueOg(await result.text());
  const headers = new Headers(result.headers);
  headers.delete("content-length");
  return new Response(html, {
    status: result.status,
    statusText: result.statusText,
    headers,
  });
}
