// Static site generator for the new stroitel-p.com.
// Usage: node src/build.mjs  → writes HTML/CSS/JS into ./site (images in ./site/img are kept).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { site, objects, layouts, docs, newsData, esc, objUrl, newsUrl, images } from './lib/core.mjs';
import { page } from './lib/layout.mjs';
import { home } from './pages/home.mjs';
import { objectsList, objectPage, objectJsonLd, layoutsIndex, layoutsSection } from './pages/objects.mjs';
import { companyPage, documentationPage, docPage, vacanciesPage, investorsPage, contactsPage, policyPage, notFoundPage, searchPage } from './pages/company.mjs';
import { newsList, newsItemsFor, articlePage, PER_PAGE } from './pages/news.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'site');
// cache-busting token: changes only when the CSS or JS changes
const V = createHash('sha1').update(fs.readFileSync(path.join(ROOT, 'src/assets/css/main.css'))).update(fs.readFileSync(path.join(ROOT, 'src/assets/js/main.js'))).digest('hex').slice(0, 8);
const written = [];

// Pick a usable meta description: the source's own text when it is complete and Ukrainian,
// otherwise the next candidate; short candidates are joined; result clipped to ~160 chars.
const RU = /[ыэъё]/i;
const clip = (t) => (t.length > 160 ? t.slice(0, 157).replace(/[\s,;:.–—-]+\S*$/, '') + '…' : t);
function metaDesc(...cands) {
  const ok = cands.map((c) => (c || '').replace(/\s+/g, ' ').trim()).filter((c) => c.length > 15 && !RU.test(c) && !/\s$/.test(c));
  const good = ok.find((c) => c.length >= 70);
  if (good) return clip(good);
  let out = '';
  for (const c of ok) { if (out.length >= 70) break; out += (out ? (/[.!?…]$/.test(out) ? ' ' : '. ') : '') + c; }
  return clip(out);
}

// clean previous output except optimized images
for (const f of fs.readdirSync(OUT, { withFileTypes: true })) {
  if (f.name === 'img') continue;
  fs.rmSync(path.join(OUT, f.name), { recursive: true, force: true });
}

function write(p, html) {
  const file = p.endsWith('.html') || p.endsWith('.xml') || p.endsWith('.txt') || p.endsWith('.json') ? path.join(OUT, p) : path.join(OUT, p, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  if (!/\.(xml|txt|json)$/.test(p) && p !== '404.html' && !/http-equiv="refresh"/.test(html)) written.push(p);
}
const rootFor = (p) => (p ? '../'.repeat(p.split('/').filter(Boolean).length) : './');

function render(p, opts) {
  const r = rootFor(p);
  const body = typeof opts.body === 'function' ? opts.body(r) : opts.body;
  write(p, page({ ...opts, r, path: p, body, v: V }));
}

const ORG = {
  '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness', name: 'Строїтель-П', legalName: site.legalName,
  url: site.url, logo: `${site.url}/assets/img/logo.svg`, foundingDate: String(site.founded), email: site.email,
  telephone: site.phones.map((p) => p.href.replace('tel:', '')),
  address: { '@type': 'PostalAddress', addressLocality: 'Дніпро', streetAddress: 'вул. Сімферопольська, 2М', addressCountry: 'UA' },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '19:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '10:00', closes: '15:00' },
  ],
  sameAs: site.social.map((s) => s.href),
};

// ------------------------------------------------------------------ pages
render('', {
  title: 'Забудовник Строїтель-П — квартири в новобудовах Дніпра від забудовника',
  description: 'Купити квартиру в новобудові в Дніпрі від надійного забудовника «Строїтель-П». З 1995 року — понад 300 зданих об’єктів. ЖК Панорама, Bartolomeo, Грані.',
  active: 'home', body: home, jsonld: [ORG], bodyClass: 'is-home no-ftr-cta',
});

render('objects/', {
  title: 'Житлові комплекси — продаж квартир у новобудовах від забудовника | Строїтель-П',
  description: 'Продаж квартир у новобудовах від забудовника Строїтель-П: житлові комплекси у продажу та реалізовані проекти в Дніпрі, Києві та Новомосковську.',
  active: 'objects', body: objectsList, bodyClass: 'no-ftr-cta',
  extraHead: '', extraScripts: '',
});
// legacy level "В Україні" → redirect to the listing
write('objects/v-ukraine/', `<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><title>Житлові комплекси — Строїтель-П</title><meta name="robots" content="noindex"><link rel="canonical" href="${site.url}/objects/"><meta http-equiv="refresh" content="0; url=../"></head><body><p><a href="../">Житлові комплекси</a></p></body></html>`);

write('layouts/', `<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><title>Планування — Строїтель-П</title><meta name="robots" content="noindex"><link rel="canonical" href="${site.url}/objects/"><meta http-equiv="refresh" content="0; url=../objects/"></head><body><p><a href="../objects/">Житлові комплекси</a></p></body></html>`);
for (const o of objects) {
  render(objUrl(o), {
    title: `${o.name} — ${o.kind === 'Житловий будинок' ? 'квартири' : (o.slug === 'bartolomeo-resort-town' ? 'апартаменти' : 'квартири')} від забудовника, ${o.city} | Строїтель-П`,
    description: metaDesc(o.meta_description, `${o.name}: ${o.kind === 'Житловий будинок' ? 'житловий будинок' : 'житловий комплекс'} від забудовника «Строїтель-П», ${o.full_address}. ${o.sale === 'sale' ? 'Квартири у продажу, планування, хід будівництва та документи.' : `${o.built || 'Об’єкт зданий в експлуатацію'}. Фото, характеристики та документи.`}`),
    active: 'objects', body: (r) => objectPage(r, o), image: o.hero, jsonld: [objectJsonLd(o)], bodyClass: 'is-object no-ftr-cta',
  });
}

for (const [slug, L] of Object.entries(layouts)) {
  render(`layouts/${slug}/`, { title: `${L.title} | Строїтель-П`, description: `${L.title}: планування квартир від забудовника Строїтель-П.`, active: 'objects', body: (r) => layoutsIndex(r, slug), bodyClass: 'no-ftr-cta' });
  if (L.sections.length > 1) {
    for (const s of L.sections) {
      render(`layouts/${slug}/${s.slug}/`, { title: `${s.name} — ${L.title} | Строїтель-П`, description: `${L.title}, ${s.name}: поверхові плани та планування квартир.`, active: 'objects', body: (r) => layoutsSection(r, slug, s), bodyClass: 'no-ftr-cta' });
    }
  }
}

render('company/', { title: 'Про компанію — надійний забудовник Строїтель-П', description: 'ПБМП «Строїтель-П» — будівельна компанія, заснована в 1995 році. Понад 300 об’єктів житлової та комерційної нерухомості, нагороди та сертифікати.', active: 'company', body: companyPage, image: 'dafi-big' });
render('company/documentation/', { title: 'Документація — Строїтель-П', description: 'Документація від будівельної компанії Строїтель-П: загальні документи забудовника та дозвільна документація по житлових комплексах.', active: 'company', body: documentationPage });
for (const d of docs) render(`company/documentation/${d.slug}/`, { title: `${d.title} | Строїтель-П`, description: `${d.title}. Документація від будівельної компанії Строїтель-П.`, active: 'company', body: (r) => docPage(r, d) });
render('company/vacancies/', { title: 'Вакансії — Строїтель-П', description: 'Вакантні посади в будівельній компанії «Строїтель-П», Дніпро. Надсилайте резюме — ми відкриті до співпраці з фахівцями.', active: 'company', body: vacanciesPage });
render('investors/', { title: 'Інвесторам — інвестиції в нерухомість від Строїтель-П', description: 'Інвестувати в нерухомість від компанії Строїтель-П: індивідуальні знижки, накопичувальна програма, пріоритетний вибір планувань, прибуток від 20%.', active: 'investors', body: investorsPage, image: 'barto/mini/01' });
render('contacts/', { title: 'Контакти — відділ продажу Строїтель-П, Дніпро', description: 'Центральний відділ продажу Строїтель-П: м. Дніпро, вул. Сімферопольська, 2М. Телефони +38 (066) 22-111-22, +38 (068) 22-111-22.', active: 'contacts', body: contactsPage, jsonld: [ORG], bodyClass: 'no-ftr-cta' });
render('policy/', { title: 'Політика конфіденційності та cookies — Строїтель-П', description: 'Політика конфіденційності та використання cookies на сайті stroitel-p.com.', body: policyPage });
render('search/', { title: 'Пошук по сайту — Строїтель-П', description: 'Пошук житлових комплексів, новин та статей на сайті Строїтель-П.', body: searchPage, noindex: true });

// news listings
const listings = [['all', 'news/'], ['construction', 'news/hid-budivnytstva/'], ...Object.keys(newsData.categories).map((c) => [c, `news/${c}/`])];
for (const [key, base] of listings) {
  const first = newsList('', key, 1, base);
  for (let p = 1; p <= first.pages; p++) {
    const pathP = p === 1 ? base : `${base}page/${p}/`;
    const r = rootFor(pathP);
    const res = newsList(r, key, p, base);
    write(pathP, page({ r, path: pathP, title: res.title, description: res.description, active: 'news', body: res.body, v: V }));
  }
}
newsData.items.forEach((n, i) => {
  const p = newsUrl(n);
  const r = rootFor(p);
  const res = articlePage(r, n, i, newsData.items);
  write(p, page({ r, path: p, title: n.meta_title && !/^Строїтель-П$/.test(n.meta_title) && !RU.test(n.meta_title) ? n.meta_title : `${n.title} | Строїтель-П`, description: metaDesc(n.meta_description, n.excerpt, n.title, `${newsData.categories[n.cat] || 'Новини'} — «Строїтель-П», забудовник у Дніпрі з 1995 року.`), active: 'news', body: res.body, image: n.cover, jsonld: [res.ld], v: V }));
});

// 404: served for any missing path, so its links cannot be relative to its own URL.
// A <base> is computed at runtime: the folder up to ".../site/" when the site is published
// as a subfolder (GitHub Pages from the branch root), otherwise the domain root.
// Set SITE_BASE (e.g. "/") to emit a fixed base instead.
// The base must be known before any relative URL is requested, so asset tags are written by
// the script (the browser's preload scanner would otherwise fetch them against the wrong URL).
const nfRaw = page({ r: './', path: '404', title: 'Сторінку не знайдено — Строїтель-П', description: 'Сторінку не знайдено. Перейдіть на головну або до каталогу житлових комплексів «Строїтель-П».', body: notFoundPage('./'), noindex: true, v: V });
const headAssets = (nfRaw.match(/<link rel="(?:icon|apple-touch-icon|preload|stylesheet)"[^>]*>/g) || []);
const mainJs = nfRaw.match(/<script src="([^"]*main\.js[^"]*)" defer><\/script>/);
let nfHtml = nfRaw;
for (const t of [...headAssets, mainJs[0]]) nfHtml = nfHtml.replace(t, '');
const baseExpr = process.env.SITE_BASE
  ? JSON.stringify(process.env.SITE_BASE)
  : `(function(){var p=location.pathname,m=p.match(/^(.*?\\/site\\/)/);return m?m[1]:(/\\.github\\.io$/.test(location.hostname)?'/'+(p.split('/')[1]||'')+'/site/':'/')})()`;
const notFound = nfHtml
  .replace('<meta charset="utf-8">', `<meta charset="utf-8">\n<script>document.write('<base href="'+${baseExpr}+'">'+${JSON.stringify(headAssets.join(''))})</script>`)
  .replace('</body>', `<script>(function(){var s=document.createElement('script');s.src=${JSON.stringify(mainJs[1])};document.body.appendChild(s)})()</script>\n</body>`);
write('404.html', notFound);

// ------------------------------------------------------------------ assets
function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const f of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, f.name), d = path.join(dst, f.name);
    f.isDirectory() ? copyDir(s, d) : fs.copyFileSync(s, d);
  }
}
copyDir(path.join(ROOT, 'src/assets'), path.join(OUT, 'assets'));
const fontDir = path.join(ROOT, 'node_modules/@fontsource-variable/montserrat/files');
fs.mkdirSync(path.join(OUT, 'assets/fonts'), { recursive: true });
for (const f of ['montserrat-cyrillic-wght-normal.woff2', 'montserrat-latin-wght-normal.woff2']) fs.copyFileSync(path.join(fontDir, f), path.join(OUT, 'assets/fonts', f));
const lf = path.join(ROOT, 'node_modules/leaflet/dist');
fs.mkdirSync(path.join(OUT, 'assets/vendor/leaflet'), { recursive: true });
for (const f of ['leaflet.js', 'leaflet.css']) fs.copyFileSync(path.join(lf, f), path.join(OUT, 'assets/vendor/leaflet', f));

// search index
const strip = (h) => h.replace(/<[^>]+>/g, ' ').replace(/\{\{root\}\}/g, '').replace(/\s+/g, ' ').trim();
const index = [
  ...objects.map((o) => ({ t: o.name, u: objUrl(o), k: 'Житловий комплекс', d: `${o.city}, ${o.address}. ${o.sale === 'sale' ? 'У продажу' : 'Продано'}`, x: `${o.specs.join(' ')} ${o.prose.join(' ')}`.slice(0, 1200) })),
  { t: 'Про компанію', u: 'company/', k: 'Сторінка', d: 'Надійний забудовник з 1995 року', x: 'історія нагороди сертифікати цінності портфоліо' },
  { t: 'Документація', u: 'company/documentation/', k: 'Сторінка', d: 'Загальні документи та документація по ЖК', x: docs.map((d) => d.title).join(' ') },
  { t: 'Інвесторам', u: 'investors/', k: 'Сторінка', d: 'Вигоди партнерства', x: 'інвестиції знижки прибуток' },
  { t: 'Контакти', u: 'contacts/', k: 'Сторінка', d: `${site.address.city}, ${site.address.street}`, x: 'телефон адреса графік роботи відділ продажу' },
  { t: 'Вакансії', u: 'company/vacancies/', k: 'Сторінка', d: 'Дизайнер інтер’єрів', x: 'робота кар’єра резюме' },
  ...Object.entries(layouts).map(([s, L]) => ({ t: L.title, u: `layouts/${s}/`, k: 'Планування', d: L.sections.map((x) => x.name).join(', '), x: 'планування квартир поверх секція' })),
  ...newsData.items.map((n) => ({ t: n.title, u: newsUrl(n), k: newsData.categories[n.cat], d: n.date, x: strip(n.content).slice(0, 600) })),
];
write('assets/search-index.json', JSON.stringify(index));

// sitemap & robots
const today = new Date().toISOString().slice(0, 10);
const urls = written.filter((p) => !p.startsWith('search')).map((p) => `<url><loc>${esc(`${site.url}/${p}`)}</loc><lastmod>${today}</lastmod></url>`).join('\n');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /search/\nSitemap: ${site.url}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
// GitHub Pages publishes this repository's branch root: point it at site/ and skip Jekyll.
fs.writeFileSync(path.join(ROOT, '.nojekyll'), '');
fs.writeFileSync(path.join(ROOT, '404.html'), notFound);
fs.writeFileSync(path.join(ROOT, 'index.html'), `<!DOCTYPE html>
<html lang="uk"><head><meta charset="utf-8"><title>Строїтель-П</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=site/">
<script>location.replace('site/' + location.search + location.hash);</script>
</head><body><p><a href="site/">Відкрити сайт «Строїтель-П»</a></p></body></html>
`);

// Apache (the original hosting): 404 page, long cache for fingerprinted/static assets, compression
fs.writeFileSync(path.join(OUT, '.htaccess'), `ErrorDocument 404 /404.html
AddType image/webp .webp
AddType font/woff2 .woff2
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType font/woff2 "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
  ExpiresByType text/html "access plus 0 seconds"
</IfModule>
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json image/svg+xml text/xml
</IfModule>
`);

console.log(`Built ${written.length} pages → site/`);
