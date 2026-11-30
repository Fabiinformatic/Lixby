const fs = require('fs');
const path = require('path');

// Unifica las rutas de la comunidad: la ruta real es /<idioma>/comunidad/.
// Varios archivos generados seguían apuntando a /<idioma>/community/, que no
// existe y aparece como 404 en Search Console.

const ROOT_DIR = process.cwd();
const LOCALES = [
  'bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr',
  'ga', 'hr', 'hu', 'it', 'lt', 'lv', 'mt', 'nl', 'pl', 'pt',
  'ro', 'sk', 'sl', 'sv',
];
const SKIP_DIRS = new Set([
  '.git', '.config', '.firebase', '.githooks', '.github', '.stripe',
  'node_modules', 'scripts', 'dataconnect', 'artifacts', 'tests', 'security', 'y',
]);

function walk(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name) && !entry.name.startsWith('.')) {
        walk(path.join(dir, entry.name), results);
      }
    } else if (entry.isFile() && /\.(?:html|js|json)$/.test(entry.name)) {
      results.push(path.join(dir, entry.name));
    }
  }
  return results;
}

function replacementsFor(locale) {
  const from = `/${locale}/community`;
  const to = `/${locale}/comunidad`;
  return [
    [`${from}/`, `${to}/`],
    [`${from}"`, `${to}"`],
    [`${from}'`, `${to}'`],
    [`${from}\``, `${to}\``],
    [`${from})`, `${to})`],
  ];
}

const files = walk(ROOT_DIR);
let changedFiles = 0;
let changedOccurrences = 0;

for (const file of files) {
  const original = fs.readFileSync(file, 'utf8');
  let updated = original;

  for (const locale of LOCALES) {
    for (const [from, to] of replacementsFor(locale)) {
      const parts = updated.split(from);
      if (parts.length > 1) {
        changedOccurrences += parts.length - 1;
        updated = parts.join(to);
      }
    }
  }

  // Clientes SSR generan la base con una plantilla literal ${lang}.
  const templateParts = updated.split('/${lang}/community');
  if (templateParts.length > 1) {
    changedOccurrences += templateParts.length - 1;
    updated = templateParts.join('/${lang}/comunidad');
  }

  if (updated !== original) {
    let written = false;
    for (let attempt = 0; attempt < 3 && !written; attempt++) {
      try {
        fs.writeFileSync(file, updated, 'utf8');
        written = true;
      } catch (error) {
        if (attempt === 2) {
          console.error(`No se pudo escribir ${path.relative(ROOT_DIR, file)}: ${error.message}`);
          process.exitCode = 1;
        }
      }
    }
    if (written) changedFiles++;
  }
}

console.log(`Rutas de comunidad normalizadas: ${changedOccurrences} en ${changedFiles} archivos`);
