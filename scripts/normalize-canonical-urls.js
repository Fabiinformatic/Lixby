/* Normaliza las señales SEO a una única URL pública:
   - host canónico: https://lixby.es (sin www)
   - barras finales: las páginas terminan en "/", igual que el sitemap
   - canonical, hreflang, og:url y JSON-LD "url" deben coincidir.

   Uso:
     node scripts/normalize-canonical-urls.js          -> reescribe los HTML
     node scripts/normalize-canonical-urls.js --check  -> solo informa
*/

const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const checkOnly = process.argv.includes("--check");

const ignoredTopLevel = new Set([
  ".git", ".github", ".firebase", ".config", ".stripe",
  "node_modules", "functions", "src", "dataconnect", "y",
  "scripts", "artifacts", "tests", "security", "Cesta"
]);

const SITE_HOSTS = new Set(["lixby.es", "www.lixby.es"]);

function normalizeUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    return value;
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") return value;
  if (!SITE_HOSTS.has(url.hostname)) return value;

  url.protocol = "https:";
  url.hostname = "lixby.es";

  if (url.pathname !== "/" && !url.pathname.endsWith("/")) {
    const lastSegment = url.pathname.split("/").pop();
    // No añadir barra a archivos (imágenes, JS, XML...).
    if (!/\.[a-z0-9]+$/i.test(lastSegment)) url.pathname += "/";
  }

  return url.toString();
}

function normalizeHead(html) {
  return html.replace(
    /(<head\b[^>]*>)([\s\S]*?)(<\/head>)/i,
    (match, open, body, close) => {
      const normalizedBody = body
        .replace(/(<link\b[^>]*>)/gi, (tag) => {
          if (!/\brel\s*=\s*["'](?:canonical|alternate)["']/i.test(tag)) return tag;
          return tag.replace(
            /(\bhref\s*=\s*["'])([^"']+)(["'])/i,
            (linkMatch, prefix, value, suffix) => `${prefix}${normalizeUrl(value)}${suffix}`
          );
        })
        .replace(/(<meta\b[^>]*\bproperty\s*=\s*["']og:url["'][^>]*>)/gi, (tag) =>
          tag.replace(
            /(\bcontent\s*=\s*["'])([^"']+)(["'])/i,
            (metaMatch, prefix, value, suffix) => `${prefix}${normalizeUrl(value)}${suffix}`
          )
        )
        .replace(/("url"\s*:\s*")(https?:\/\/[^"']+)(")/gi, (jsonMatch, prefix, value, suffix) =>
          `${prefix}${normalizeUrl(value)}${suffix}`
        );

      return `${open}${normalizedBody}${close}`;
    }
  );
}

function collectHtmlFiles(currentDir = rootDir, relativeDir = "") {
  const files = [];
  for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
    const relativePath = relativeDir ? path.posix.join(relativeDir, entry.name) : entry.name;
    const topLevel = relativePath.split("/")[0];

    if (ignoredTopLevel.has(topLevel) || topLevel.startsWith(".")) continue;

    if (entry.isDirectory()) {
      files.push(...collectHtmlFiles(path.join(currentDir, entry.name), relativePath));
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      files.push(path.join(currentDir, entry.name));
    }
  }
  return files;
}

let changed = 0;
let scanned = 0;

for (const file of collectHtmlFiles()) {
  const original = fs.readFileSync(file, "utf8");
  const updated = normalizeHead(original);
  scanned++;
  if (updated === original) continue;
  changed++;
  if (!checkOnly) fs.writeFileSync(file, updated, "utf8");
  console.log(`${checkOnly ? "[check] " : ""}${path.relative(rootDir, file).replace(/\\/g, "/")}`);
}

console.log(
  `${checkOnly ? "Comprobar" : "Normalizados"}: ${changed} de ${scanned} archivos HTML` +
    `${checkOnly ? " necesitan cambios" : ""}.`
);
