const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const functionsDir = path.join(rootDir, "functions");
const dynamicOutputDir = path.join(functionsDir, "generated");
const staticOutputPath = path.join(rootDir, "sitemap.xml");
const dynamicOutputPath = path.join(dynamicOutputDir, "sitemap.xml");
const siteOrigin = "https://lixby.es";

const ignoredTopLevel = new Set([
  ".git",
  ".github",
  ".firebase",
  ".config",
  ".stripe",
  "node_modules",
  "functions",
  "src",
  "dataconnect",
  "y",
  "scripts",
  "artifacts",
  "tests",
  "security"
]);

const excludedPageNames = new Set([
  "account",
  "admin",
  "buscar",
  "buy",
  "cambiar-contrasena",
  "cart",
  "cesta",
  "change-password",
  "cuenta",
  "error404",
  "forget-password",
  "gracias",
  "iniciar-sesion",
  "login",
  "olvidar-contrasena",
  "search",
  "thank-you",
  "thankyou",
  "track",
  "two-step verification",
  "two-step-verification",
  "verificado",
  "verificacion-2-pasos",
  "verified"
]);

function collectHtmlFiles(currentDir, relativeDir = "") {
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const relativePath = relativeDir ? path.posix.join(relativeDir, entry.name) : entry.name;
    const absolutePath = path.join(currentDir, entry.name);
    const topLevel = relativePath.split("/")[0];

    if (ignoredTopLevel.has(topLevel) || topLevel.startsWith(".")) {
      continue;
    }

    if (entry.isDirectory()) {
      files.push(...collectHtmlFiles(absolutePath, relativePath));
      continue;
    }

    if (entry.isFile() && entry.name.endsWith(".html")) {
      files.push({
        absolutePath,
        relativePath
      });
    }
  }

  return files;
}

function isNoindex(html) {
  const getHtmlAttribute = (tag, attributeName) => {
    const attributeMatch = tag.match(
      new RegExp(`\\b${attributeName}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i")
    );

    if (!attributeMatch) {
      return null;
    }

    return (attributeMatch[1] || attributeMatch[2] || "").trim();
  };

  const metaTags = html.match(/<meta\b[^>]*>/gi) || [];

  for (const tag of metaTags) {
    const name = getHtmlAttribute(tag, "name");
    if (!name || name.toLowerCase() !== "robots") {
      continue;
    }

    const content = getHtmlAttribute(tag, "content");
    if (content && /(^|[\s,])noindex([\s,]|$)/i.test(content)) {
      return true;
    }
  }

  return false;
}

function toUrlPath(relativePath) {
  const normalizedPath = relativePath.replace(/\\/g, "/");

  if (normalizedPath === "index.html") {
    return "/";
  }

  if (normalizedPath.endsWith("/index.html")) {
    return `/${normalizedPath.slice(0, -"index.html".length)}`;
  }

  return `/${normalizedPath}`;
}

function toAbsoluteUrl(relativePath) {
  const urlPath = toUrlPath(relativePath);
  const encodedPath = urlPath
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/")
    .replace(/%2F/g, "/");

  return new URL(encodedPath, siteOrigin).toString();
}

function getSitemapUrlVariants(relativePath) {
  const canonicalUrl = toAbsoluteUrl(relativePath);
  const urlPath = toUrlPath(relativePath);

  if (!urlPath.endsWith(".html")) {
    return [canonicalUrl];
  }

  const extensionlessPath = urlPath.slice(0, -".html".length);
  const extensionlessUrl = new URL(
    extensionlessPath
      .split("/")
      .map((segment) => encodeURIComponent(segment))
      .join("/")
      .replace(/%2F/g, "/"),
    siteOrigin
  ).toString();

  return [canonicalUrl, extensionlessUrl];
}

function isExcludedFromSitemap(relativePath) {
  const normalizedPath = relativePath.replace(/\\/g, "/");
  const segments = normalizedPath
    .split("/")
    .map((segment) => segment.replace(/\.html$/i, "").toLowerCase());
  return segments.some((segment) => excludedPageNames.has(segment));
}

/* Traduce una URL del sitemap a su archivo local para poder aplicar los
   mismos filtros a entradas heredadas que a las páginas recién descubiertas. */
function toLocalPath(sitemapUrl) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(sitemapUrl).pathname);
  } catch {
    pathname = new URL(sitemapUrl).pathname;
  }

  const relativePath = pathname.replace(/^\/+/, "");
  if (!relativePath) return "index.html";
  return relativePath.endsWith("/") ? `${relativePath}index.html` : relativePath;
}

function isExcludedSitemapUrl(sitemapUrl) {
  const localPath = toLocalPath(sitemapUrl);
  if (isExcludedFromSitemap(localPath)) return true;

  const absolutePath = path.join(rootDir, localPath);
  if (!fs.existsSync(absolutePath) || !fs.statSync(absolutePath).isFile()) return false;

  return isNoindex(fs.readFileSync(absolutePath, "utf8"));
}

function getSitemapMeta(urlPath) {
  const normalizedUrlPath = urlPath.endsWith(".html")
    ? urlPath.slice(0, -".html".length)
    : urlPath;

  if (normalizedUrlPath === "/" || /^\/[a-z]{2}\/?$/.test(normalizedUrlPath)) {
    return { changefreq: "weekly", priority: "1.0" };
  }

  if (
    /\/(centro-ayuda|help-center|centre-aide|pagalbos-centras|помощен-център)(\/|$)/u.test(normalizedUrlPath) ||
    /\/(support|поддръжка|střední)$/.test(normalizedUrlPath)
  ) {
    return { changefreq: "weekly", priority: "0.7" };
  }

  if (
    /\/(comprar-cascos|buy-headphones)\/lixbuds-one\/?$/.test(normalizedUrlPath) ||
    /\/pages\/products\//.test(normalizedUrlPath)
  ) {
    return { changefreq: "monthly", priority: "0.8" };
  }

  return { changefreq: "monthly", priority: "0.5" };
}

function xmlEscape(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/* Reutiliza metadatos de URLs canónicas ya existentes, pero solo emite las
   páginas indexables que existen hoy como directorio con `index.html`. Así
   las rutas legacy, sin barra o `.html` no se perpetúan en el sitemap. */
function readExistingEntries() {
  const map = new Map();
  if (!fs.existsSync(staticOutputPath)) return map;

  const xml = fs.readFileSync(staticOutputPath, "utf8");
  for (const block of xml.match(/<url>[\s\S]*?<\/url>/g) || []) {
    const get = (tag) => (block.match(new RegExp(`<${tag}>([^<]*)</${tag}>`)) || [])[1];
    const loc = get("loc");
    if (!loc || isExcludedSitemapUrl(loc)) continue;

    map.set(loc, {
      canonicalUrl: loc,
      lastmod: get("lastmod") || "",
      changefreq: get("changefreq") || "monthly",
      priority: get("priority") || "0.5"
    });
  }
  return map;
}

/* Solo páginas reales: directorios con index.html. Los .html sueltos son
   redirecciones y no deben generar URLs adicionales. */
function collectIndexFiles(currentDir, relativeDir = "") {
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const relativePath = relativeDir ? path.posix.join(relativeDir, entry.name) : entry.name;
    const absolutePath = path.join(currentDir, entry.name);
    const topLevel = relativePath.split("/")[0];

    if (ignoredTopLevel.has(topLevel) || topLevel.startsWith(".")) continue;

    if (entry.isDirectory()) {
      files.push(...collectIndexFiles(absolutePath, relativePath));
    } else if (entry.isFile() && entry.name === "index.html") {
      files.push({ absolutePath, relativePath });
    }
  }

  return files;
}

function buildSitemapEntries() {
  const existingEntries = readExistingEntries();
  const entriesByUrl = new Map();

  for (const file of collectIndexFiles(rootDir)) {
    if (isExcludedFromSitemap(file.relativePath)) continue;

    const html = fs.readFileSync(file.absolutePath, "utf8");
    if (isNoindex(html)) continue;

    const sitemapUrl = toAbsoluteUrl(file.relativePath);
    if (entriesByUrl.has(sitemapUrl)) continue;

    const urlPath = new URL(sitemapUrl).pathname;
    const meta = getSitemapMeta(urlPath);
    const existing = existingEntries.get(sitemapUrl);

    entriesByUrl.set(sitemapUrl, {
      canonicalUrl: sitemapUrl,
      lastmod: existing?.lastmod || fs.statSync(file.absolutePath).mtime.toISOString().slice(0, 10),
      changefreq: existing?.changefreq || meta.changefreq,
      priority: existing?.priority || meta.priority
    });
  }

  return [...entriesByUrl.values()].sort((a, b) => a.canonicalUrl.localeCompare(b.canonicalUrl));
}

function buildXml(entries) {
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
  ];

  for (const entry of entries) {
    lines.push("  <url>");
    lines.push(`    <loc>${xmlEscape(entry.canonicalUrl)}</loc>`);
    lines.push(`    <lastmod>${entry.lastmod}</lastmod>`);
    lines.push(`    <changefreq>${entry.changefreq}</changefreq>`);
    lines.push(`    <priority>${entry.priority}</priority>`);
    lines.push("  </url>");
  }

  lines.push("</urlset>", "");
  return lines.join("\n");
}

function main() {
  const entries = buildSitemapEntries();
  const xml = buildXml(entries);

  fs.mkdirSync(dynamicOutputDir, { recursive: true });
  fs.writeFileSync(staticOutputPath, xml, "utf8");
  fs.writeFileSync(dynamicOutputPath, xml, "utf8");

  console.log(`Generated sitemap assets with ${entries.length} URLs.`);
}

main();
