// Shared helpers & UI components for the static site generator.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const DATA = path.join(here, '..', 'data');
const read = (f) => JSON.parse(fs.readFileSync(path.join(DATA, f), 'utf8'));

export const site = read('site.json');
export const images = read('images.json');
export const objects = read('objects.json');
export const layouts = read('layouts.json');
export const docs = read('docs.json');
export const company = read('company.json');
export const newsData = read('news.json');
export const policyHtml = fs.readFileSync(path.join(DATA, 'policy.html'), 'utf8');

export const esc = (s = '') => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const objBySlug = Object.fromEntries(objects.map((o) => [o.slug, o]));
/** District label only when it adds information beyond the street address. */
export const areaLabel = (o) => (/^(вул\.|бульвар|пр\.)/.test(o.district) ? o.city : `${o.city}, ${o.district}`);
export const objUrl = (o) => `objects/v-ukraine/${o.slug}/`;
export const newsUrl = (n) => `news/${n.cat}/${n.slug}/`;

export const CONSTRUCTION_CATS = ['rc-on-the-olesya-gonchara-street', 'zhk-pyatyij-kontinent', 'zhk-granі', 'zhk-panorama', 'zhk-dom-na-titova', 'zhk-salyut'];
export const catObject = Object.fromEntries(objects.filter((o) => o.news_cat).map((o) => [o.news_cat, o]));

/** Responsive <img>. key = images.json key. */
export function img(r, key, { alt = '', cls = '', sizes = '100vw', eager = false, small = false, attrs = '' } = {}) {
  const m = images[key];
  if (!m) return '';
  const L = `${r}img/${m.path}.webp`;
  const S = `${r}img/${m.path}-sm.webp`;
  const hasSmall = m.sw < m.w;
  const src = small ? S : L;
  const w = small ? m.sw : m.w;
  const h = small ? m.sh : m.h;
  const srcset = hasSmall && !small ? ` srcset="${S} ${m.sw}w, ${L} ${m.w}w" sizes="${sizes}"` : '';
  return `<img src="${src}"${srcset} width="${w}" height="${h}" alt="${esc(alt)}"${cls ? ` class="${cls}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${attrs ? ' ' + attrs : ''}>`;
}
export const imgUrl = (r, key, small = false) => (images[key] ? `${r}img/${images[key].path}${small ? '-sm' : ''}.webp` : '');

/** Lightbox-enabled thumbnail (links to the large image). */
export function lbThumb(r, key, { alt = '', group = 'g', cls = '', sizes = '(min-width: 1024px) 25vw, 50vw', caption = '' } = {}) {
  const m = images[key];
  if (!m) return '';
  return `<a class="lb ${cls}" href="${imgUrl(r, key)}" data-lb="${group}" data-w="${m.w}" data-h="${m.h}"${caption ? ` data-caption="${esc(caption)}"` : ''}>${img(r, key, { alt, sizes, small: true })}<span class="lb__zoom" aria-hidden="true">${icon('expand')}</span></a>`;
}

// ------------------------------------------------------------------ icons (inline SVG, stroke-based)
const ICONS = {
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowUR: '<path d="M7 17 17 7M8 7h9v9"/>',
  arrowL: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  chevL: '<path d="m15 18-6-6 6-6"/>',
  chevR: '<path d="m9 18 6-6-6-6"/>',
  chevD: '<path d="m6 9 6 6 6-6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  check: '<path d="m5 12 5 5L20 7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  play: '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
  expand: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
  doc: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  plan: '<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 10h7v11M10 3v4M14 21v-7h7M14 10h7"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  map: '<path d="m9 4-6 2v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  grid: '<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>',
  share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".8" fill="currentColor"/>',
  youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>',
  telegram: '<path d="m21 4-18 7 6 2 2 6 3-4 5 4z"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l2 2M15 8l2 2"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  ruler: '<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',
  building: '<path d="M4 21V5l8-2v18M12 8l8 2v11M3 21h18M8 8v.01M8 12v.01M8 16v.01M16 13v.01M16 17v.01"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
};
export function icon(name, cls = '') {
  return `<svg class="i${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ''}</g></svg>`;
}

export const logoSvg = fs.readFileSync(path.join(here, '..', 'assets', 'img', 'logo.svg'), 'utf8')
  .replace('<svg ', '<svg class="logo__svg" role="img" aria-label="Строїтель-П" ');

// ------------------------------------------------------------------ small components
export function eyebrow(text, cls = '') {
  return `<p class="eyebrow ${cls}"><span class="eyebrow__line" aria-hidden="true"></span>${esc(text)}</p>`;
}
export function btn(label, href, { variant = 'primary', iconName = 'arrow', attrs = '', cls = '' } = {}) {
  const tag = href ? 'a' : 'button';
  const h = href ? ` href="${href}"` : ' type="button"';
  return `<${tag} class="btn btn--${variant} ${cls}"${h}${attrs ? ' ' + attrs : ''}><span>${label}</span>${iconName ? icon(iconName) : ''}</${tag}>`;
}
export const consultBtn = (label = 'Отримати консультацію', variant = 'primary', subject = '', cls = '') =>
  btn(label, null, { variant, attrs: `data-modal="consult"${subject ? ` data-subject="${esc(subject)}"` : ''}`, iconName: 'arrow', cls });

export function saleBadge(o) {
  return o.sale === 'sale'
    ? '<span class="badge badge--sale"><span class="badge__dot"></span>У продажу</span>'
    : '<span class="badge badge--sold">Продано</span>';
}

export function breadcrumbs(r, items) {
  // items: [[label, href|null], ...]
  const all = [['Головна', r], ...items];
  const li = all.map(([l, h], i) => i < all.length - 1
    ? `<li><a href="${h}">${esc(l)}</a></li>`
    : `<li aria-current="page">${esc(l)}</li>`).join('');
  const ld = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: all.map(([l, h], i) => ({ '@type': 'ListItem', position: i + 1, name: l })),
  };
  return `<nav class="crumbs" aria-label="Навігаційний ланцюжок"><ol>${li}</ol></nav><script type="application/ld+json">${JSON.stringify(ld)}</script>`;
}

/** Inner-page hero ("page head"). */
export function pageHead(r, { title, lead = '', crumbs = [], eyebrowText = '', image = null, aside = '', cls = '' }) {
  return `<header class="phead ${image ? 'phead--image' : ''} ${cls}">
  ${image ? `<div class="phead__media">${img(r, image, { alt: '', eager: true, sizes: '100vw' })}</div>` : ''}
  <div class="container phead__inner">
    ${breadcrumbs(r, crumbs)}
    <div class="phead__row">
      <div class="phead__text">
        ${eyebrowText ? eyebrow(eyebrowText) : ''}
        <h1 class="phead__title">${title}</h1>
        ${lead ? `<p class="phead__lead">${lead}</p>` : ''}
      </div>
      ${aside ? `<div class="phead__aside">${aside}</div>` : ''}
    </div>
  </div>
  <div class="strata" aria-hidden="true"></div>
</header>`;
}

export function sectionHead({ eyebrowText = '', title, lead = '', action = '', cls = '', id = '' }) {
  return `<div class="shead ${cls}">
  <div class="shead__text">
    ${eyebrowText ? eyebrow(eyebrowText) : ''}
    <h2 class="shead__title"${id ? ` id="${id}"` : ''}>${title}</h2>
    ${lead ? `<p class="shead__lead">${lead}</p>` : ''}
  </div>
  ${action ? `<div class="shead__action">${action}</div>` : ''}
</div>`;
}

/** Project card used in listings. */
export function objectCard(r, o, { headingTag = 'h3', sizes = '(min-width: 1100px) 33vw, (min-width: 640px) 50vw, 100vw' } = {}) {
  const facts = o.facts.slice(0, 2).map(([v, l]) => `<li><b>${esc(v)}</b><span>${esc(l)}</span></li>`).join('');
  return `<article class="ocard" data-sale="${o.sale}">
  <a class="ocard__link" href="${r}${objUrl(o)}" aria-label="${esc(o.name)} — детальніше">
    <div class="ocard__media">${img(r, o.cover, { alt: o.name, sizes })}${saleBadge(o)}</div>
    <div class="ocard__body">
      <p class="ocard__place">${icon('pin')}<span>${esc(o.city)}, ${esc(o.address)}</span></p>
      <${headingTag} class="ocard__title">${esc(o.name)}</${headingTag}>
      <ul class="ocard__facts">${facts}</ul>
      <span class="ocard__more">Детальніше ${icon('arrow')}</span>
    </div>
  </a>
</article>`;
}

/** News card. */
export function newsCard(r, n, { headingTag = 'h3', feature = false } = {}) {
  const label = newsData.categories[n.cat] || '';
  return `<article class="ncard${feature ? ' ncard--feature' : ''}">
  <a class="ncard__link" href="${r}${newsUrl(n)}">
    <div class="ncard__media">${n.cover ? img(r, n.cover, { alt: '', small: !feature, sizes: feature ? '(min-width: 1024px) 50vw, 100vw' : '' }) : ''}${n.photos > 1 ? `<span class="ncard__count">${icon('camera')}${n.photos}</span>` : ''}</div>
    <div class="ncard__body">
      <p class="ncard__meta"><span>${esc(label)}</span><time datetime="${n.iso}">${esc(n.date)}</time></p>
      <${headingTag} class="ncard__title">${esc(n.title)}</${headingTag}>
      ${feature ? `<p class="ncard__excerpt">${esc(n.excerpt)}</p>` : ''}
    </div>
  </a>
</article>`;
}

/** Lead form. kind: 'consult' | 'callback' | 'investor' */
export function leadForm({ subject = 'Запис на консультацію', id = 'f' + Math.random().toString(36).slice(2, 7), r = '', submit = 'Надіслати заявку', dark = false, withObject = false, compact = false } = {}) {
  const objOptions = objects.filter((o) => o.sale === 'sale').map((o) => `<option>${esc(o.name)}</option>`).join('');
  return `<form class="lform${dark ? ' lform--dark' : ''}${compact ? ' lform--compact' : ''}" action="${r}${site.formEndpoint}" method="post" novalidate data-lead-form>
  <input type="hidden" name="project_name" value="Строитель-П">
  <input type="hidden" name="admin_email" value="${esc(site.adminEmail)}">
  <input type="hidden" name="form_subject" value="${esc(subject)}">
  <div class="hp" aria-hidden="true"><label>Не заповнюйте<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
  <div class="lform__fields">
    <div class="field">
      <input class="field__input" id="${id}-name" type="text" name="Имя" autocomplete="name" maxlength="60" required placeholder=" ">
      <label class="field__label" for="${id}-name">Ваше ім'я</label>
      <p class="field__error" data-error-for="Имя">Вкажіть, будь ласка, ім'я</p>
    </div>
    <div class="field">
      <input class="field__input" id="${id}-phone" type="tel" name="Телефон" autocomplete="tel" inputmode="tel" maxlength="20" required placeholder=" " data-phone>
      <label class="field__label" for="${id}-phone">Телефон</label>
      <p class="field__error" data-error-for="Телефон">Вкажіть номер у форматі +38 (0XX) XXX-XX-XX</p>
    </div>
    ${withObject ? `<div class="field field--select">
      <select class="field__input" id="${id}-obj" name="Объект">
        <option value="">Будь-який</option>${objOptions}
      </select>
      <label class="field__label field__label--static" for="${id}-obj">Житловий комплекс</label>
      ${icon('chevD', 'field__chev')}
    </div>` : ''}
  </div>
  <button class="btn btn--primary lform__submit" type="submit"><span>${submit}</span>${icon('arrow')}</button>
  <p class="lform__note">Натискаючи кнопку, ви погоджуєтесь з <a href="${r}policy/">політикою конфіденційності</a>.</p>
  <div class="lform__status" role="status" aria-live="polite"></div>
</form>`;
}

export const phoneLinks = (cls = '') => site.phones.map((p) => `<a class="${cls}" href="${p.href}">${p.label}</a>`).join('');
export const socialLinks = (cls = 'social') => `<ul class="${cls}">${site.social.map((s) => `<li><a href="${s.href}" target="_blank" rel="noopener" aria-label="${s.name}">${icon(s.icon)}</a></li>`).join('')}</ul>`;

/** Rewrite {{root}} tokens and data-key images inside imported article HTML. */
export function renderContent(r, html, group = 'article') {
  let out = html.replace(/\{\{root\}\}/g, r);
  out = out.replace(/<div class="photo-grid">([\s\S]*?)<\/div>/g, (m, inner) => {
    const items = [...inner.matchAll(/<img alt="([^"]*)" data-key="([^"]+)"\/?>/g)];
    return `<div class="photo-grid">${items.map(([, alt, key]) => lbThumb(r, key, { alt, group, sizes: '(min-width: 900px) 33vw, 50vw' })).join('')}</div>`;
  });
  out = out.replace(/<img alt="([^"]*)" data-key="([^"]+)"\/?>/g, (m, alt, key) => `<figure class="content-figure">${lbThumb(r, key, { alt, group, sizes: '(min-width: 900px) 760px, 100vw' }).replace(/-sm\.webp"/, '.webp"')}</figure>`);
  out = out.replace(/<div class="yt" data-yt="([^"]+)"><\/div>/g, (m, id) => ytFacade(id));
  return out;
}

export function ytFacade(id, title = 'Відео') {
  return `<div class="yt" data-yt="${esc(id)}">
  <button class="yt__btn" type="button" aria-label="Відтворити відео: ${esc(title)}">
    <img src="https://i.ytimg.com/vi/${esc(id)}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360">
    <span class="yt__play">${icon('play')}</span>
  </button>
</div>`;
}

export function mapFacade(r, { lat, lng, query, label }) {
  const q = query ? encodeURIComponent(query) : `${lat},${lng}`;
  const embed = `https://maps.google.com/maps?q=${q}&z=16&hl=uk&output=embed`;
  const link = `https://www.google.com/maps/search/?api=1&query=${q}`;
  return `<div class="mapbox" data-map-src="${esc(embed)}">
  <div class="mapbox__placeholder">
    <div class="mapbox__grid" aria-hidden="true"></div>
    <div class="mapbox__pin" aria-hidden="true">${icon('pin')}</div>
    <p class="mapbox__label">${esc(label)}</p>
    <div class="mapbox__actions">
      <button class="btn btn--dark btn--sm" type="button" data-map-load>${icon('map')}<span>Показати карту</span></button>
      <a class="btn btn--ghost btn--sm" href="${link}" target="_blank" rel="noopener"><span>Google Maps</span>${icon('arrowUR')}</a>
    </div>
  </div>
</div>`;
}
