// @ts-nocheck
/**
 * The platform head injector strips og:title, og:description and og:url, then
 * writes one site-wide title. This restores the page title, meta description
 * and canonical URL onto those three tags. Idempotent.
 */
const OG_IMAGE = "https://diamantini-nutrition.fr/og.jpg";

const AMP = "&" + "amp;";
const LT = "&" + "lt;";
const GT = "&" + "gt;";
const QUOT = "&" + "quot;";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", AMP)
    .replaceAll("<", LT)
    .replaceAll(">", GT)
    .replaceAll('"', QUOT);
}

function unescapeHtml(value) {
  return String(value)
    .replaceAll(LT, "<")
    .replaceAll(GT, ">")
    .replaceAll(QUOT, '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&#x27;", "'")
    .replaceAll("&#X27;", "'")
    .replaceAll(AMP, "&");
}

function readTitle(html) {
  const match = String(html).match(/<title\b[^>]*>([^<]*)<\/title>/i);
  return match ? unescapeHtml(match[1]).trim() : "";
}

function readMetaContent(html, attr, key) {
  const re = new RegExp(
    `<meta\\b(?=[^>]*\\b${attr}\\s*=\\s*["']${key}["'])(?=[^>]*\\bcontent\\s*=\\s*["']([^"']*)["'])[^>]*>`,
    "i",
  );
  const match = String(html).match(re);
  return match ? unescapeHtml(match[1]).trim() : "";
}

function readCanonical(html) {
  const match = String(html).match(
    /<link\b(?=[^>]*\brel\s*=\s*["']canonical["'])(?=[^>]*\bhref\s*=\s*["']([^"']+)["'])[^>]*>/i,
  );
  return match ? unescapeHtml(match[1]).trim() : "";
}

function setMeta(html, attr, key, content) {
  const re = new RegExp(
    `<meta\\b(?=[^>]*\\b${attr}\\s*=\\s*["']${key}["'])[^>]*>`,
    "gi",
  );
  const stripped = html.replace(re, "");
  const tag = `<meta ${attr}="${key}" content="${escapeHtml(content)}">`;
  if (/<\/head>/i.test(stripped)) return stripped.replace(/<\/head>/i, `${tag}</head>`);
  return stripped;
}

export function applyUniqueOg(html) {
  if (typeof html !== "string" || !/<\/head>/i.test(html)) return html;
  const title = readTitle(html);
  const description = readMetaContent(html, "name", "description");
  const url = readCanonical(html);
  let next = html;
  if (title) next = setMeta(next, "property", "og:title", title);
  if (description) next = setMeta(next, "property", "og:description", description);
  if (url) next = setMeta(next, "property", "og:url", url);
  next = setMeta(next, "property", "og:image", OG_IMAGE);
  next = setMeta(next, "property", "og:locale", "fr_FR");
  next = setMeta(next, "name", "twitter:card", "summary_large_image");
  return next;
}

function attach(middlewares) {
  middlewares.use((req, res, next) => {
    const method = (req.method ?? "GET").toUpperCase();
    const accept = String(req.headers.accept ?? "");
    if (method !== "GET" || !accept.includes("text/html")) {
      next();
      return;
    }

    const downstreamWrite = res.write.bind(res);
    const downstreamEnd = res.end.bind(res);
    const chunks = [];

    const toBuffer = (chunk, encoding) => {
      if (Buffer.isBuffer(chunk)) return chunk;
      if (typeof chunk === "string") {
        return Buffer.from(chunk, typeof encoding === "string" ? encoding : "utf8");
      }
      return Buffer.from(chunk);
    };

    res.write = (chunk, encoding, cb) => {
      const done = typeof encoding === "function" ? encoding : cb;
      if (chunk) chunks.push(toBuffer(chunk, encoding));
      if (typeof done === "function") done();
      return true;
    };

    res.end = (chunk, encoding, cb) => {
      const done = typeof encoding === "function" ? encoding : cb;
      if (chunk) chunks.push(toBuffer(chunk, encoding));
      let body = Buffer.concat(chunks);
      const type = String(res.getHeader("content-type") ?? "");
      if (type.includes("text/html")) {
        body = Buffer.from(applyUniqueOg(body.toString("utf8")));
        if (!res.headersSent) res.removeHeader("content-length");
      }
      downstreamWrite(body);
      return downstreamEnd(undefined, undefined, done);
    };

    next();
  });
}

export function uniqueOgPlugin() {
  return {
    name: "diamantini-unique-og",
    configureServer(server) {
      attach(server.middlewares);
    },
    configurePreviewServer(server) {
      return () => {
        attach(server.middlewares);
      };
    },
  };
}
