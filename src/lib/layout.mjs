import { site, esc, icon, logoSvg, phoneLinks, socialLinks, leadForm, objects, objUrl, images } from './core.mjs';

export const NAV = [
  { label: 'Житлові комплекси', href: 'objects/', key: 'objects', children: () => objects.map((o) => ({ label: o.name, href: objUrl(o), note: o.sale === 'sale' ? 'У продажу' : '' })) },
  { label: 'Про компанію', href: 'company/', key: 'company', children: () => [
    { label: 'Про компанію', href: 'company/' },
    { label: 'Документація', href: 'company/documentation/' },
    { label: 'Вакансії', href: 'company/vacancies/' },
  ] },
  { label: 'Інвесторам', href: 'investors/', key: 'investors' },
  { label: 'Новини', href: 'news/', key: 'news' },
  { label: 'Контакти', href: 'contacts/', key: 'contacts' },
];

function header(r, active) {
  const items = NAV.map((n) => {
    const cur = active === n.key ? ' aria-current="page"' : '';
    if (!n.children) return `<li class="nav__item"><a class="nav__link"${cur} href="${r}${n.href}">${n.label}</a></li>`;
    const kids = n.children();
    const isObjects = n.key === 'objects';
    const list = kids.map((k) => `<li><a href="${r}${k.href}">${esc(k.label)}${k.note ? `<span class="nav__tag">${k.note}</span>` : ''}</a></li>`).join('');
    return `<li class="nav__item nav__item--has">
      <a class="nav__link"${cur} href="${r}${n.href}">${n.label}</a>
      <button class="nav__toggle" type="button" aria-expanded="false" aria-label="Підменю: ${n.label}">${icon('chevD')}</button>
      <div class="nav__drop${isObjects ? ' nav__drop--wide' : ''}">
        ${isObjects ? `<p class="nav__drop-title"><a href="${r}objects/">Усі житлові комплекси <span>${kids.length}</span></a></p>` : ''}
        <ul>${list}</ul>
      </div>
    </li>`;
  }).join('');
  return `<a class="skip" href="#main">Перейти до змісту</a>
<header class="hdr" data-hdr>
  <div class="container hdr__inner">
    <a class="logo" href="${r}" aria-label="Строїтель-П — на головну">${logoSvg}</a>
    <nav class="nav" id="nav" aria-label="Головне меню">
      <ul class="nav__list">${items}</ul>
      <div class="nav__mobile-extra">
        <div class="nav__phones">${phoneLinks('nav__phone')}</div>
        <button class="btn btn--primary btn--block" type="button" data-modal="consult"><span>Безкоштовна консультація</span>${icon('arrow')}</button>
        ${socialLinks('social social--dark')}
      </div>
    </nav>
    <div class="hdr__actions">
      <a class="hdr__search" href="${r}search/" aria-label="Пошук по сайту">${icon('search')}</a>
      <div class="hdr__phone">
        <a href="${site.phones[0].href}">${site.phones[0].label}</a>
        <button type="button" class="hdr__callback" data-modal="callback">Зворотний дзвінок</button>
      </div>
      <a class="hdr__call" href="${site.phones[0].href}" aria-label="Зателефонувати ${site.phones[0].label}">${icon('phone')}</a>
      <button class="btn btn--primary btn--sm hdr__cta" type="button" data-modal="consult"><span>Консультація</span></button>
      <button class="burger" type="button" aria-controls="nav" aria-expanded="false" aria-label="Відкрити меню"><span></span><span></span><span></span></button>
    </div>
  </div>
</header>`;
}

function footer(r) {
  const col = (title, links) => `<div class="ftr__col"><p class="ftr__title">${title}</p><ul>${links.map(([l, h]) => `<li><a href="${r}${h}">${l}</a></li>`).join('')}</ul></div>`;
  const sale = objects.filter((o) => o.sale === 'sale').map((o) => [esc(o.name), objUrl(o)]);
  return `<footer class="ftr">
  <div class="strata strata--top" aria-hidden="true"></div>
  <div class="container">
    <div class="ftr__cta">
      <div>
        <p class="ftr__cta-kicker">Купуйте напряму у забудовника</p>
        <p class="ftr__cta-title">Підберемо квартиру під ваші задачі — безкоштовно</p>
      </div>
      <button class="btn btn--primary" type="button" data-modal="consult"><span>Отримати консультацію</span>${icon('arrow')}</button>
    </div>
    <div class="ftr__grid">
      <div class="ftr__brand">
        <a class="logo logo--light" href="${r}" aria-label="Строїтель-П — на головну">${logoSvg}</a>
        <p class="ftr__about">${esc(site.legalName)} — приватне будівельно-монтажне підприємство. Будуємо в Дніпрі з ${site.founded} року.</p>
        ${socialLinks('social')}
      </div>
      ${col('Житлові комплекси', [...sale, ['Усі об\'єкти →', 'objects/']])}
      ${col('Компанія', [['Про компанію', 'company/'], ['Інвесторам', 'investors/'], ['Документація', 'company/documentation/'], ['Вакансії', 'company/vacancies/'], ['Новини та акції', 'news/'], ['Контакти', 'contacts/']])}
      <div class="ftr__col ftr__contacts">
        <p class="ftr__title">Відділ продажу</p>
        <address>
          <p>${icon('pin')}<span>${site.address.city}<br>${site.address.street}</span></p>
          <p>${icon('clock')}<span>${site.hours.map((h) => `${h.days}: ${h.time}`).join('<br>')}</span></p>
          <p>${icon('phone')}<span>${phoneLinks()}</span></p>
          <p>${icon('mail')}<span><a href="mailto:${site.email}">${site.email}</a></span></p>
        </address>
      </div>
    </div>
    <div class="ftr__bottom">
      <p>© 2017–${new Date().getFullYear()} Строїтель-П. Усі права захищено.</p>
      <a href="${r}policy/">Політика конфіденційності</a>
    </div>
  </div>
</footer>`;
}

function modals(r) {
  return `<dialog class="modal" id="modal-consult" aria-labelledby="mc-title">
  <div class="modal__box">
    <button class="modal__close" type="button" data-close aria-label="Закрити">${icon('close')}</button>
    <div class="modal__head">
      <p class="eyebrow"><span class="eyebrow__line"></span>Безкоштовно</p>
      <h2 class="modal__title" id="mc-title">Отримайте консультацію</h2>
      <p class="modal__lead">Залиште контакти — менеджер відділу продажу зателефонує, розповість про актуальні квартири, планування та ціни.</p>
    </div>
    ${leadForm({ r, subject: 'Запис на консультацію', id: 'mc', withObject: true })}
  </div>
</dialog>
<dialog class="modal" id="modal-callback" aria-labelledby="mcb-title">
  <div class="modal__box">
    <button class="modal__close" type="button" data-close aria-label="Закрити">${icon('close')}</button>
    <div class="modal__head">
      <h2 class="modal__title" id="mcb-title">Зворотний дзвінок</h2>
      <p class="modal__lead">Передзвонимо в робочий час: ${site.hours[0].days} ${site.hours[0].time}, ${site.hours[1].days} ${site.hours[1].time}.</p>
    </div>
    ${leadForm({ r, subject: 'Запрос обратного звонка', id: 'mcb', submit: 'Чекаю на дзвінок' })}
  </div>
</dialog>
<div class="lightbox" hidden data-lightbox role="dialog" aria-modal="true" aria-label="Перегляд зображень">
  <div class="lightbox__stage"><img alt="" data-lb-img></div>
  <p class="lightbox__caption" data-lb-caption></p>
  <p class="lightbox__counter" data-lb-counter></p>
  <button class="lightbox__btn lightbox__close" type="button" data-lb-close aria-label="Закрити">${icon('close')}</button>
  <button class="lightbox__btn lightbox__prev" type="button" data-lb-prev aria-label="Попереднє">${icon('chevL')}</button>
  <button class="lightbox__btn lightbox__next" type="button" data-lb-next aria-label="Наступне">${icon('chevR')}</button>
</div>`;
}

/**
 * Full HTML document.
 * opts: { r, path, title, description, active, body, image, jsonld, bodyClass, noindex, extraHead, extraScripts }
 */
export function page(opts) {
  const { r, path: p, title, description, active = '', body, image = 'panorama/panorama-01', jsonld = [], bodyClass = '', noindex = false, extraHead = '', extraScripts = '' } = opts;
  const canonical = `${site.url}/${p}`;
  const ogImg = images[image] ? `${site.url}/img/${images[image].path}.webp` : '';
  const ld = jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n');
  return `<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="utf-8">
<script>document.documentElement.classList.add('js')</script>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index,follow">'}
<link rel="canonical" href="${esc(canonical)}">
<meta name="theme-color" content="#202833">
<meta property="og:type" content="website">
<meta property="og:locale" content="uk_UA">
<meta property="og:site_name" content="Строїтель-П">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canonical)}">
${ogImg ? `<meta property="og:image" content="${esc(ogImg)}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${r}assets/img/favicon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="${r}assets/img/favicon-192.png">
<link rel="preload" href="${r}assets/fonts/montserrat-cyrillic-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}assets/css/main.css?v=${opts.v || 1}">
${extraHead}
${ld}
</head>
<body class="${bodyClass}">
${header(r, active)}
<main id="main">
${body}
</main>
${footer(r)}
${modals(r)}
<script src="${r}assets/js/main.js?v=${opts.v || 1}" defer></script>
${extraScripts}
</body>
</html>`;
}
