/* Repara los clusters de hreflang del sitio multiidioma de Lixby.
 *
 * Problema que corrige:
 *   Algunas plantillas declaran solo una parte de los idiomas (p. ej. solo
 *   `es-ES`) o se olvidan de `x-default`. Eso deja clusters incompletos y
 *   no recíprocos, y Google acaba agrupando/ignorando versiones de idioma.
 *
 * Estrategia:
 *   1. Cada `index.html` es un nodo. Se unen en un mismo grupo las páginas
 *      que ya se referencian entre sí mediante hreflang (union-find).
 *   2. Para cada grupo se reconstruye el bloque completo de alternates con
 *      las URLs canónicas reales de cada idioma + `x-default` (EN).
 *   3. En páginas `noindex` se eliminan los hreflang (no aportan nada).
 *   4. La raíz `/` se trata aparte: es una redirección JS, no una versión
 *      de idioma, así que se le quitan los hreflang no recíprocos.
 *
 * Uso:
 *   node scripts/repair-hreflang-clusters.js          -> reescribe los HTML
 *   node scripts/repair-hreflang-clusters.js --check  -> solo informa
 */

const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const checkOnly = process.argv.includes("--check");

const LANGS = [
  "bg", "cs", "da", "de", "el", "en", "es", "et", "fi", "fr", "ga", "hr",
  "hu", "it", "lt", "lv", "mt", "nl", "pl", "pt", "ro", "sk", "sl", "sv"
];

const LANG_TAG = {
  bg: "bg-BG", cs: "cs-CZ", da: "da-DK", de: "de-DE", el: "el-GR",
  en: "en-US", es: "es-ES", et: "et-EE", fi: "fi-FI", fr: "fr-FR",
  ga: "ga-IE", hr: "hr-HR", hu: "hu-HU", it: "it-IT", lt: "lt-LT",
  lv: "lv-LV", mt: "mt-MT", nl: "nl-NL", pl: "pl-PL", pt: "pt-PT",
  ro: "ro-RO", sk: "sk-SK", sl: "sl-SI", sv: "sv-SE"
};

const ignoredTopLevel = new Set([
  ".git", ".github", ".firebase", ".config", ".stripe", "node_modules",
  "functions", "src", "dataconnect", "y", "scripts", "artifacts", "tests",
  "security", "Cesta"
]);

function collectIndexFiles(currentDir = rootDir, relativeDir = "") {
  const files = [];
  for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
    const relativePath = relativeDir
      ? path.posix.join(relativeDir, entry.name)
      : entry.name;
    const topLevel = relativePath.split("/")[0];
    if (ignoredTopLevel.has(topLevel) || topLevel.startsWith(".")) continue;

    const absolutePath = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectIndexFiles(absolutePath, relativePath));
    } else if (entry.isFile() && entry.name === "index.html") {
      files.push({
        absolutePath,
        relativePath: relativePath.replace(/\\/g, "/")
      });
    }
  }
  return files;
}

function urlToRelative(href) {
  try {
    const url = new URL(href);
    if (url.hostname !== "lixby.es" && url.hostname !== "www.lixby.es") return null;
    let pathname = decodeURIComponent(url.pathname).replace(/^\/+/, "");
    if (!pathname || pathname.endsWith("/")) pathname += "index.html";
    return pathname;
  } catch {
    return null;
  }
}

function getLanguage(relativePath) {
  const first = relativePath.split("/")[0];
  return LANGS.includes(first) ? first : null;
}

function parsePage(file) {
  const html = fs.readFileSync(file.absolutePath, "utf8");
  const headMatch = html.match(/<head\b[^>]*>[\s\S]*?<\/head>/i);
  const head = headMatch ? headMatch[0] : html;
  const headOffset = headMatch ? headMatch.index : 0;
  const canonicalTag =
    head.match(/<link\b[^>]*\brel\s*=\s*["']canonical["'][^>]*>/i) ||
    head.match(/<link\b[^>]*\bhref\s*=\s*["'][^"']+["'][^>]*\brel\s*=\s*["']canonical["'][^>]*>/i);
  const canonical = canonicalTag
    ? (canonicalTag[0].match(/\bhref\s*=\s*["']([^"']+)["']/i) || [])[1] || ""
    : "";
  const robots = (head.match(/<meta\b[^>]*\bname\s*=\s*["']robots["'][^>]*\bcontent\s*=\s*["']([^"']*)["']/i) || [])[1] || "";

  const alternates = [];
  for (const match of head.matchAll(/<link\b[^>]*>/gi)) {
    const tag = match[0];
    if (!/\brel\s*=\s*["']alternate["']/i.test(tag)) continue;
    if (!/\bhreflang\s*=/i.test(tag)) continue;
    const href = (tag.match(/\bhref\s*=\s*["']([^"']+)["']/i) || [])[1] || "";
    const hreflang = (tag.match(/\bhreflang\s*=\s*["']([^"']+)["']/i) || [])[1] || "";
    alternates.push({ tag, href, hreflang, index: headOffset + match.index });
  }

  return {
    ...file,
    html,
    head,
    canonical,
    canonicalRelative: canonical ? urlToRelative(canonical) : null,
    noindex: /\bnoindex\b/i.test(robots),
    alternates
  };
}

/* --- Union-find para agrupar traducciones ------------------------------- */
const parent = new Map();
function find(x) {
  if (!parent.has(x)) parent.set(x, x);
  let root = x;
  while (parent.get(root) !== root) root = parent.get(root);
  while (parent.get(x) !== root) {
    const next = parent.get(x);
    parent.set(x, root);
    x = next;
  }
  return root;
}
function union(a, b) {
  const ra = find(a);
  const rb = find(b);
  if (ra !== rb) parent.set(rb, ra);
}

const files = collectIndexFiles();
const pages = files.map(parsePage);
const pageByRelative = new Map(pages.map((p) => [p.relativePath, p]));
const rootPage = pageByRelative.get("index.html") || null;

for (const page of pages) {
  if (page === rootPage) continue;
  find(page.relativePath);
}
for (const page of pages) {
  if (page === rootPage) continue;
  for (const alt of page.alternates) {
    if (alt.hreflang.toLowerCase() === "x-default") {
      // x-default también sirve para unir grupos incompletos.
    }
    const target = urlToRelative(alt.href);
    if (target && pageByRelative.has(target)) {
      union(page.relativePath, target);
    }
  }
}

const groups = new Map();
for (const page of pages) {
  if (page === rootPage) continue;
  const key = find(page.relativePath);
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(page);
}

/* --- Reescritura del bloque hreflang ------------------------------------ */
function lineIndentBefore(html, index) {
  const before = html.slice(0, index);
  const match = before.match(/(^|\r?\n)([ \t]*)$/);
  return match ? match[2] : "";
}

function detectEol(html) {
  return html.includes("\r\n") ? "\r\n" : "\n";
}

function contiguousBlockRange(html, alternates) {
  if (alternates.length === 0) return null;
  const first = alternates[0];
  const last = alternates[alternates.length - 1];
  let cursor = first.index + first.tag.length;
  for (let i = 1; i < alternates.length; i += 1) {
    const between = html.slice(cursor, alternates[i].index);
    if (!/^\s*$/.test(between)) return null;
    cursor = alternates[i].index + alternates[i].tag.length;
  }
  return { start: first.index, end: last.index + last.tag.length };
}

function buildAlternateLines(group, indent, eol) {
  const byLang = new Map();
  const duplicates = [];
  for (const page of group) {
    const lang = getLanguage(page.relativePath);
    if (!lang) continue;
    if (byLang.has(lang)) {
      duplicates.push({ lang, a: byLang.get(lang).relativePath, b: page.relativePath });
      continue;
    }
    byLang.set(lang, page);
  }
  if (duplicates.length > 0) {
    return { error: `idioma duplicado en el grupo: ${JSON.stringify(duplicates)}` };
  }

  const ordered = LANGS.filter((lang) => byLang.has(lang));
  if (ordered.length < 2) {
    return { error: "el grupo tiene menos de 2 idiomas" };
  }

  const lines = ordered.map((lang) => {
    const page = byLang.get(lang);
    if (!page.canonical) {
      return { error: `falta canonical en ${page.relativePath}` };
    }
    return { lang, href: page.canonical };
  });
  if (lines.some((line) => line.error)) return { error: lines.find((l) => l.error).error };

  const xDefaultLang = byLang.has("en") ? "en" : byLang.has("es") ? "es" : ordered[0];
  const xDefaultHref = byLang.get(xDefaultLang).canonical;

  const tags = lines.map(
    ({ lang, href }) => `<link rel="alternate" href="${href}" hreflang="${LANG_TAG[lang]}">`
  );
  tags.push(`<link rel="alternate" href="${xDefaultHref}" hreflang="x-default">`);

  return { text: tags.join(eol + indent) };
}

function rebuildPage(page) {
  const eol = detectEol(page.html);
  const alternates = page.alternates;

  // noindex: los hreflang no aportan nada y solo generan ruido.
  // La raíz es una redirección JS, no una versión de idioma: sus hreflang
  // nunca son recíprocos, así que también se eliminan.
  if (page.noindex || page.relativePath === "index.html") {
    if (alternates.length === 0) return { changed: false };
    const range = contiguousBlockRange(page.html, alternates);
    if (!range) {
      return { error: "bloque hreflang no contiguo (noindex), se omite" };
    }
    const lineStart = page.html.lastIndexOf("\n", range.start) + 1;
    let end = range.end;
    if (page.html.slice(end, end + eol.length) === eol) end += eol.length;
    const updated = page.html.slice(0, lineStart) + page.html.slice(end);
    return { changed: updated !== page.html, html: updated };
  }

  const group = groups.get(find(page.relativePath));
  if (!group) return { changed: false };

  const existingIndent = alternates.length > 0 ? lineIndentBefore(page.html, alternates[0].index) : "";
  const canonicalIndex = page.html.search(/<link\b[^>]*\brel\s*=\s*["']canonical["'][^>]*>/i);
  const fallbackIndent = canonicalIndex >= 0 ? lineIndentBefore(page.html, canonicalIndex) : "  ";
  const indent = existingIndent || fallbackIndent;

  const built = buildAlternateLines(group, indent, eol);
  if (built.error) return { error: built.error };

  if (alternates.length > 0) {
    const range = contiguousBlockRange(page.html, alternates);
    if (!range) return { error: "bloque hreflang no contiguo, se omite" };
    const updated = page.html.slice(0, range.start) + built.text + page.html.slice(range.end);
    return { changed: updated !== page.html, html: updated };
  }

  // Sin hreflang previo: insertar justo después del canonical.
  const canonicalTagMatch = page.html.match(/<link\b[^>]*\brel\s*=\s*["']canonical["'][^>]*>/i);
  if (!canonicalTagMatch) return { error: "sin canonical y sin hreflang, se omite" };
  const insertAt = canonicalTagMatch.index + canonicalTagMatch[0].length;
  const updated = page.html.slice(0, insertAt) + eol + indent + built.text + page.html.slice(insertAt);
  return { changed: updated !== page.html, html: updated };
}

let scanned = 0;
let changed = 0;
let skipped = 0;
const errors = [];

for (const page of pages) {
  scanned += 1;
  const result = rebuildPage(page);
  if (result.error) {
    skipped += 1;
    errors.push(`${page.relativePath}: ${result.error}`);
    continue;
  }
  if (!result.changed) continue;
  changed += 1;
  if (!checkOnly) fs.writeFileSync(page.absolutePath, result.html, "utf8");
  if (checkOnly) console.log(`[check] ${page.relativePath}`);
}

console.log(
  `${checkOnly ? "Comprobar" : "Reparados"}: ${changed} de ${scanned} archivos index.html` +
    `${checkOnly ? " necesitan cambios" : ""}; omitidos: ${skipped}.`
);
for (const error of errors) console.log(`  - ${error}`);
