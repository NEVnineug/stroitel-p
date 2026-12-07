// Checks every internal href/src/srcset in the built site/ for a matching file.
// Usage: node tools/check-links.mjs [siteDir]
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';

const root = resolve(process.argv[2] || 'site');
const htmlFiles = [];
const walk = (d) => {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) { if (e.name !== 'img') walk(p); } else if (e.name.endsWith('.html')) htmlFiles.push(p);
  }
};
walk(root);

const ids = new Map();
const idsOf = (file) => {
  if (!ids.has(file)) ids.set(file, new Set([...readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return ids.get(file);
};
const target = (abs) => {
  if (existsSync(abs) && statSync(abs).isFile()) return abs;
  const idx = join(abs, 'index.html');
  return existsSync(idx) ? idx : null;
};

const broken = [];
let checked = 0;
for (const file of htmlFiles) {
  if (file.endsWith('404.html')) continue; // uses absolute root paths
  const html = readFileSync(file, 'utf8');
  const urls = [];
  for (const m of html.matchAll(/\s(?:href|src|poster)="([^"]*)"/g)) urls.push(m[1]);
  for (const m of html.matchAll(/\ssrcset="([^"]*)"/g)) m[1].split(',').forEach((c) => urls.push(c.trim().split(/\s+/)[0]));
  for (const raw of urls) {
    const u = raw.replace(/&amp;/g, '&');
    if (!u || /^(https?:|mailto:|tel:|data:|javascript:|\/\/)/.test(u)) continue;
    checked++;
    const [pathPart, hash] = u.split('#');
    const clean = decodeURIComponent(pathPart.split('?')[0]);
    const t = clean ? target(resolve(dirname(file), clean)) : file;
    if (!t) { broken.push(`${relative(root, file)} -> ${u}`); continue; }
    if (hash && t.endsWith('.html') && !idsOf(t).has(decodeURIComponent(hash))) broken.push(`${relative(root, file)} -> ${u} (missing #${hash})`);
  }
}
console.log(`${htmlFiles.length} pages, ${checked} internal references checked`);
if (broken.length) {
  console.log(`${broken.length} broken:`);
  [...new Set(broken)].slice(0, 80).forEach((b) => console.log('  ' + b));
  process.exit(1);
}
console.log('No broken internal links.');
