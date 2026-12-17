const fs = require("fs");
const http = require("http");
const path = require("path");

const port = Number(process.env.PORT || 3001);
const distDir = path.join(__dirname, ".vitepress", "dist");

const contentTypes = new Map([
  [".css", "text/css; charset=utf-8"],
  [".gif", "image/gif"],
  [".html", "text/html; charset=utf-8"],
  [".ico", "image/x-icon"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".txt", "text/plain; charset=utf-8"],
  [".webp", "image/webp"],
  [".woff2", "font/woff2"],
  [".xml", "application/xml; charset=utf-8"],
]);

// Multi-language Blog & News (SEO 2026-12-15 spec 01, see I18N.md). A translation is
// served only when its page was built; every other /<locale>/ URL 307s to the English
// page (never English content under a locale URL), and an empty language list 307s too.
const I18N_ROUTE = /^\/(ja|ko|es)\/(blog|page\/news)(?:\/([^/]+))?$/;

function i18nRoute(cleanPath) {
  const match = cleanPath.match(I18N_ROUTE);
  if (!match) return null;
  const [, locale, section, slug] = match;
  const english = `/${section}${slug ? `/${slug}` : ""}`;
  if (slug !== undefined && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return { english };
  const file = section === "blog"
    ? path.join(distDir, "i18n", locale, slug ? `posts/${slug}.html` : "index.html")
    : path.join(distDir, "i18n", locale, slug ? `news/${slug}.html` : "news.html");
  return { english, file: fs.existsSync(file) ? file : null };
}

function resolveFile(urlPath) {
  const cleanPath = decodeURIComponent(urlPath.split("?")[0] || "/");

  const localized = i18nRoute(cleanPath);
  if (localized) return localized.file;

  // Build paths of translations are only reachable through their /<locale>/ URLs.
  if (cleanPath.startsWith("/blog/i18n/") || cleanPath.startsWith("/page/blog/i18n/")) {
    return null;
  }

  if (cleanPath === "/blog" || cleanPath === "/blog/") {
    return path.join(distDir, "index.html");
  }

  if (cleanPath === "/page/news" || cleanPath === "/page/news/") {
    return path.join(distDir, "news.html");
  }

  if (cleanPath.startsWith("/page/news/")) {
    const relativePath = cleanPath.slice("/page/news/".length);
    const directPath = path.join(distDir, "news", relativePath);

    if (path.extname(directPath)) {
      return directPath;
    }

    return path.join(distDir, "news", `${relativePath}.html`);
  }

  if (cleanPath.startsWith("/blog/")) {
    const relativePath = cleanPath.slice("/blog/".length);
    const directPath = path.join(distDir, relativePath);
    return path.extname(directPath) ? directPath : `${directPath}.html`;
  }

  if (cleanPath.startsWith("/page/blog/")) {
    const relativePath = cleanPath.slice("/page/blog/".length);
    const directPath = path.join(distDir, relativePath);

    if (path.extname(directPath)) {
      return directPath;
    }

    return path.join(distDir, `${relativePath}.html`);
  }

  return null;
}

function redirectTarget(urlPath) {
  const cleanPath = decodeURIComponent(urlPath.split("?")[0] || "/");
  const query = urlPath.includes("?") ? `?${urlPath.split("?").slice(1).join("?")}` : "";

  // The blog sitemap (dist/sitemap.xml) is served at /blog/sitemap.xml and lists
  // only /blog URLs. The retired /page/sitemap.xml and /page/blog/sitemap.xml
  // point there instead of advertising legacy /page/* routes.
  if (cleanPath === "/page/sitemap.xml" || cleanPath === "/page/blog/sitemap.xml") {
    return "/blog/sitemap.xml";
  }

  // The Seedance 2.5 landing page moved to the main site.
  if (cleanPath === "/page/seedance-2-5" || cleanPath === "/page/seedance-2-5/") {
    return `/seedance/2.5${query}`;
  }

  // /ja/blog/ and /ja/blog/<slug>/ (or .html) → the canonical URL without a trailing slash.
  const i18nAlias = cleanPath.match(/^(\/(?:ja|ko|es)\/(?:blog|page\/news)(?:\/[^/]+?)?)(?:\.html|\/)$/);
  if (i18nAlias) return `${i18nAlias[1]}${query}`;

  if (cleanPath === "/page/blog/news" || cleanPath === "/page/blog/news/") {
    return `/page/news${query}`;
  }

  if (cleanPath.startsWith("/page/blog/news/")) {
    return `/page/news/${cleanPath.slice("/page/blog/news/".length)}${query}`;
  }

  if (/^\/page\/blog\/?$/.test(cleanPath) || cleanPath === "/blog/") {
    return `/blog${query}`;
  }

  const legacyPost = cleanPath.match(/^\/page\/blog\/posts\/([^/]+?)\/?$/);
  if (legacyPost) return `/blog/${legacyPost[1].replace(/\.html$/, "")}${query}`;
  const blogPost = cleanPath.match(/^\/blog\/([^/]+?)(?:\.html|\/)$/);
  if (blogPost) return `/blog/${blogPost[1]}${query}`;

  return null;
}

const server = http.createServer((request, response) => {
  const requestUrl = request.url || "/";
  try { decodeURIComponent(requestUrl); } catch {
    response.writeHead(400); response.end("Bad request"); return;
  }
  const redirect = redirectTarget(requestUrl);

  if (redirect) {
    response.writeHead(301, { Location: redirect });
    response.end();
    return;
  }

  // Untranslated /<locale>/blog[/slug] and /<locale>/page/news[/slug] → English page (307).
  const [requestPath, ...queryParts] = requestUrl.split("?");
  const localized = i18nRoute(decodeURIComponent(requestPath));
  if (localized && !localized.file) {
    const query = queryParts.length ? `?${queryParts.join("?")}` : "";
    response.writeHead(307, { Location: `${localized.english}${query}`, "Cache-Control": "no-cache" });
    response.end();
    return;
  }

  const filePath = resolveFile(requestUrl);
  const safeRoot = `${distDir}${path.sep}`;

  if (!filePath || !filePath.startsWith(safeRoot) || !fs.existsSync(filePath)) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  const ext = path.extname(filePath);
  response.writeHead(200, {
    "Cache-Control": [".html", ".xml", ".txt"].includes(ext) ? "no-cache" : "public, max-age=31536000, immutable",
    "Content-Type": path.basename(filePath) === "rss.xml"
      ? "application/rss+xml; charset=utf-8"
      : contentTypes.get(ext) || "application/octet-stream",
  });
  fs.createReadStream(filePath).pipe(response);
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Plot Party page server listening on ${port}`);
});
