import { areaLabel, site, objects, layouts, docs, newsData, esc, img, imgUrl, icon, eyebrow, btn, consultBtn, sectionHead, objUrl, newsUrl, newsCard, objectCard, saleBadge, pageHead, lbThumb, ytFacade, mapFacade, breadcrumbs, images, objBySlug } from '../lib/core.mjs';
import { contactSection } from './home.mjs';

export function objectsList(r) {
  const nSale = objects.filter((o) => o.sale === 'sale').length;
  const nSold = objects.length - nSale;
  const points = objects.filter((o) => o.latlng).map((o) => ({ n: o.name, a: `${o.city}, ${o.address}`, ll: o.latlng, u: `${r}${objUrl(o)}`, s: o.sale, i: imgUrl(r, o.cover, true) }));
  const head = pageHead(r, {
    title: 'Житлові комплекси',
    lead: 'Продаж квартир у новобудовах від забудовника «Строїтель-П». Обирайте серед комплексів, що зараз у продажу, або перегляньте реалізовані проекти компанії.',
    crumbs: [['Житлові комплекси', null]],
    eyebrowText: 'Україна · Дніпро · Київ',
    aside: `<dl class="phead__stats"><div><dt>У продажу</dt><dd>${nSale}</dd></div><div><dt>Реалізовано</dt><dd>${nSold}</dd></div></dl>`,
  });
  const body = `<section class="section section--tight">
  <div class="container">
    <div class="toolbar" id="sale" role="toolbar" aria-label="Фільтр об’єктів">
      <div class="seg" role="tablist" aria-label="Статус">
        <button class="seg__btn is-active" type="button" role="tab" aria-selected="true" data-filter="all">Усі <span>${objects.length}</span></button>
        <button class="seg__btn" type="button" role="tab" aria-selected="false" data-filter="sale">У продажу <span>${nSale}</span></button>
        <button class="seg__btn" type="button" role="tab" aria-selected="false" data-filter="sold">Продано <span>${nSold}</span></button>
      </div>
      <div class="seg seg--view" aria-label="Вигляд">
        <button class="seg__btn is-active" type="button" data-view="grid" aria-pressed="true">${icon('grid')}<span>Список</span></button>
        <button class="seg__btn" type="button" data-view="map" aria-pressed="false">${icon('map')}<span>На карті</span></button>
      </div>
    </div>
    <div class="objmap" data-objmap hidden>
      <div class="objmap__canvas" id="objmap" data-points='${esc(JSON.stringify(points))}'></div>
    </div>
    <div class="ogrid" data-ogrid>
      ${objects.map((o) => objectCard(r, o, { headingTag: 'h2' })).join('')}
    </div>
    <p class="ogrid__empty" hidden data-ogrid-empty>Немає об’єктів за обраним фільтром.</p>
  </div>
</section>
${contactSection(r, { title: 'Допоможемо обрати квартиру', lead: 'Порівняємо комплекси за розташуванням, площами та плануваннями і підберемо варіант під ваш бюджет.' })}`;
  return head + body;
}

function statusBlock(o) {
  if (!o.status.length) return '';
  const rows = o.status.map(([k, v]) => v
    ? `<li class="status__row"><span class="status__k">${esc(k)}</span><span class="status__v">${esc(v)}</span></li>`
    : `<li class="status__group">${esc(k)}</li>`).join('');
  return `<ol class="status">${rows}</ol>`;
}

export function objectPage(r, o) {
  const others = objects.filter((x) => x.slug !== o.slug && x.sale === 'sale').slice(0, 3);
  const rel = o.sale === 'sold' ? objects.filter((x) => x.slug !== o.slug && x.sale === 'sale').slice(0, 3) : others;
  const news = o.news_cat ? newsData.items.filter((n) => n.cat === o.news_cat).slice(0, 3) : [];
  const docGroup = o.docs ? docs.find((d) => d.slug === o.docs) : null;
  const lay = o.layouts ? layouts[o.layouts.split('/')[1]] : null;

  const subnav = [
    ['gallery', 'Галерея', o.gallery.length > 1],
    ['about', 'Про комплекс', true],
    ['specs', 'Характеристики', o.specs.length],
    ['status', 'Будівництво', o.status.length || news.length],
    ['layouts', 'Планування', true],
    ['docs', 'Документи', !!docGroup],
    ['location', 'Розташування', !!o.latlng],
  ].filter((x) => x[2]);

  const hero = `<header class="ohero">
  <div class="ohero__media">${img(r, o.hero, { alt: `${o.name} — ${o.full_address}`, eager: true, sizes: '100vw' })}</div>
  <div class="ohero__shade" aria-hidden="true"></div>
  <div class="container ohero__inner">
    ${breadcrumbs(r, [['Житлові комплекси', `${r}objects/`], [o.name, null]])}
    <div class="ohero__content">
      <div class="ohero__tags">${saleBadge(o)}<span class="ohero__kind">${esc(o.kind)}</span></div>
      <h1 class="ohero__title">${esc(o.name)}</h1>
      <p class="ohero__addr">${icon('pin')}${esc(o.city)}, ${esc(o.address)}</p>
      <div class="ohero__actions">
        ${o.sale === 'sale' ? consultBtn('Дізнатися ціни та наявність', 'primary', `Консультация: ${o.name}`) : consultBtn('Підібрати схожу квартиру', 'primary', `Консультация: похожий на ${o.name}`)}
        ${lay ? btn('Планування', `${r}${o.layouts}`, { variant: 'ghost-light', iconName: 'plan' }) : (o.gallery.length > 1 ? btn('Фотогалерея', '#gallery', { variant: 'ghost-light', iconName: 'camera' }) : '')}
      </div>
    </div>
    <dl class="ofacts">${o.facts.map(([v, l]) => `<div><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  </div>
</header>
<nav class="subnav container" aria-label="Розділи сторінки" data-subnav>
  <div class="subnav__inner">
    <ul>${subnav.map(([id, l]) => `<li><a href="#${id}">${l}</a></li>`).join('')}</ul>
    ${consultBtn('Консультація', 'primary', `Консультация: ${o.name}`, 'btn--sm subnav__cta')}
  </div>
</nav>`;

  const gallery = o.gallery.length > 1 ? `<section class="section section--tight" id="gallery" aria-labelledby="gal-title">
  <div class="container">
    ${sectionHead({ eyebrowText: 'Свіжі', title: 'Фотографії та візуалізації', id: 'gal-title', action: `<span class="muted">${o.gallery.length} фото</span>` })}
    <div class="ogal ogal--${Math.min(o.gallery.length, 5)}">
      ${o.gallery.map((k, i) => lbThumb(r, k, { alt: `${o.name} — фото ${i + 1}`, group: 'obj', cls: i === 0 ? 'ogal__main' : (i > 4 ? 'ogal__more' : ''), sizes: i === 0 ? '(min-width: 1024px) 60vw, 100vw' : '(min-width: 1024px) 20vw, 50vw' })).join('')}
      ${o.gallery.length > 5 ? `<button class="ogal__all" type="button" data-lb-open="obj">${icon('grid')}<span>Усі ${o.gallery.length} фото</span></button>` : ''}
    </div>
  </div>
</section>` : '';

  const aboutText = o.prose.length ? o.prose.map((p, i) => `<p${i === 0 ? ' class="lead-p"' : ''}>${esc(p)}</p>`).join('') : `<p class="lead-p">${esc(o.subtitle)}.</p>`;
  const infra = o.infra.length ? `<div class="infra"><h3 class="h4">Інфраструктура міста-курорту</h3><ul class="ticks">${o.infra.map((x) => `<li>${icon('check')}${esc(x)}</li>`).join('')}</ul></div>` : '';
  const about = `<section class="section" id="about" aria-labelledby="about-title">
  <div class="container oabout">
    <div class="oabout__text">
      ${sectionHead({ eyebrowText: 'Детально', title: `Про ${o.kind === 'Житловий будинок' ? 'будинок' : 'комплекс'}`, id: 'about-title' })}
      <div class="prose">${aboutText}</div>
      ${infra}
    </div>
    <aside class="oside">
      <div class="oside__card">
        <p class="oside__title">${esc(o.name)}</p>
        <dl class="oside__list">
          <div><dt>Адреса</dt><dd>${esc(o.city)}, ${esc(o.address)}</dd></div>
          <div><dt>Статус продажу</dt><dd>${o.sale === 'sale' ? 'У продажу' : 'Продано'}</dd></div>
          ${o.built ? `<div><dt>Будівництво</dt><dd>${esc(o.built)}</dd></div>` : ''}
        </dl>
        ${o.sale === 'sale' ? consultBtn('Отримати консультацію', 'primary', `Консультация: ${o.name}`, 'btn--block') : consultBtn('Підібрати схожий варіант', 'primary', `Консультация: похожий на ${o.name}`, 'btn--block')}
        <a class="oside__phone" href="${site.phones[0].href}">${icon('phone')}${site.phones[0].label}</a>
      </div>
    </aside>
  </div>
</section>`;

  const specs = o.specs.length ? `<section class="section section--paper" id="specs" aria-labelledby="specs-title">
  <div class="container">
    ${sectionHead({ eyebrowText: 'Технічно', title: 'Характеристики', id: 'specs-title' })}
    <ul class="specs">${o.specs.map((s) => `<li>${icon('check')}<span>${esc(s)}</span></li>`).join('')}</ul>
    ${o.video.length ? `<div class="ovideo">${o.video.map((v) => ytFacade(v, o.name)).join('')}</div>` : ''}
  </div>
</section>` : '';

  const status = (o.status.length || news.length) ? `<section class="section" id="status" aria-labelledby="status-title">
  <div class="container ostatus">
    <div>
      ${sectionHead({ eyebrowText: 'Актуальний', title: 'Статус будівництва', id: 'status-title' })}
      ${statusBlock(o)}
    </div>
    ${news.length ? `<div class="ostatus__news">
      <div class="ostatus__head"><h3 class="h4">Хід будівництва та новини</h3><a class="tlink" href="${r}news/${o.news_cat}/">Усі матеріали ${icon('arrow')}</a></div>
      <div class="nlist">${news.map((n) => newsCard(r, n, { headingTag: 'h4' })).join('')}</div>
    </div>` : ''}
  </div>
</section>` : '';

  const layoutsSec = `<section class="section section--ink" id="layouts" aria-labelledby="lay-title">
  <div class="container olay">
    <div>
      ${sectionHead({ eyebrowText: 'Подивитися', title: lay ? 'Планування та ціни' : 'Планування та ціни — за запитом', id: 'lay-title', cls: 'shead--light',
        lead: lay ? 'Оберіть секцію та поверх, щоб переглянути планування квартир. Актуальні ціни та наявність уточнюйте у відділі продажу.' : 'Надішлемо актуальні планування й ціни або розповімо про них телефоном. Відділ продажу працює з понеділка по суботу.' })}
      <div class="olay__actions">
        ${lay ? btn('Переглянути планування', `${r}${o.layouts}`, { variant: 'primary', iconName: 'plan' }) : ''}
        ${consultBtn(lay ? 'Дізнатися ціни' : 'Запитати планування та ціни', lay ? 'ghost-light' : 'primary', `Планировки и цены: ${o.name}`)}
      </div>
    </div>
    ${lay ? `<a class="olay__preview" href="${r}${o.layouts}">${img(r, lay.sections[0].plans[1] || lay.sections[0].plans[0], { alt: `Планування ${o.name}`, small: true })}<span>${icon('plan')}${lay.sections.length > 1 ? `${lay.sections.length} розділи` : 'Планування поверхів'}</span></a>` : `<div class="olay__icon" aria-hidden="true">${icon('plan')}</div>`}
  </div>
</section>`;

  const docsSec = docGroup ? `<section class="section section--tight" id="docs" aria-labelledby="docs-title">
  <div class="container">
    ${sectionHead({ eyebrowText: 'Офіційно', title: 'Документація', id: 'docs-title', lead: 'Дозвільні документи на будівництво комплексу.', action: btn('Уся документація', `${r}company/documentation/`, { variant: 'link' }) })}
    <div class="docgrid">${docGroup.files.map((k, i) => lbThumb(r, k, { alt: `${docGroup.title} — документ ${i + 1}`, group: 'docs', cls: 'doc', sizes: '220px' })).join('')}</div>
  </div>
</section>` : '';

  const loc = o.latlng ? `<section class="section section--paper" id="location" aria-labelledby="loc-title">
  <div class="container oloc">
    <div class="oloc__text">
      ${sectionHead({ eyebrowText: 'Адреса', title: 'Розташування', id: 'loc-title' })}
      <p class="oloc__addr">${icon('pin')}<span>${esc(o.city)}, ${esc(o.address)}</span></p>
      ${areaLabel(o) !== o.city ? `<p class="muted">${esc(areaLabel(o))}</p>` : '<div class="oloc__gap"></div>'}
      ${consultBtn('Записатися на перегляд', 'dark', `Запись на просмотр: ${o.name}`)}
      <div class="share">
        <span>Поділитися:</span>
        <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${site.url}/${objUrl(o)}`)}" target="_blank" rel="noopener" aria-label="Поділитися у Facebook">${icon('facebook')}</a>
        <a href="https://t.me/share/url?url=${encodeURIComponent(`${site.url}/${objUrl(o)}`)}&text=${encodeURIComponent(o.name)}" target="_blank" rel="noopener" aria-label="Поділитися у Telegram">${icon('telegram')}</a>
        <button type="button" data-copy="${esc(`${site.url}/${objUrl(o)}`)}" aria-label="Скопіювати посилання">${icon('link')}</button>
      </div>
    </div>
    ${mapFacade(r, { lat: o.latlng[0], lng: o.latlng[1], label: `${o.name} · ${o.address}` })}
  </div>
</section>` : '';

  const more = `<section class="section" aria-labelledby="more-title">
  <div class="container">
    ${sectionHead({ eyebrowText: 'Подивитися', title: o.sale === 'sale' ? 'Інші комплекси у продажу' : 'Зараз у продажу', id: 'more-title', action: btn('Усі житлові комплекси', `${r}objects/`, { variant: 'link' }) })}
    <div class="ogrid ogrid--3">${rel.map((x) => objectCard(r, x)).join('')}</div>
  </div>
</section>`;

  return hero + gallery + about + specs + status + layoutsSec + docsSec + loc + more +
    contactSection(r, { title: `Консультація щодо ${o.name}`, lead: 'Розповімо про планування, ціни та умови придбання, організуємо перегляд.', subject: `Консультация: ${o.name}` });
}

export function objectJsonLd(o) {
  return {
    '@context': 'https://schema.org', '@type': 'Residence', name: o.name,
    address: { '@type': 'PostalAddress', addressLocality: o.city, streetAddress: o.address, addressCountry: 'UA' },
    ...(o.latlng ? { geo: { '@type': 'GeoCoordinates', latitude: o.latlng[0], longitude: o.latlng[1] } } : {}),
    image: o.gallery.slice(0, 3).map((k) => `${site.url}/img/${images[k].path}.webp`),
  };
}

// ------------------------------------------------------------------ layouts
export function layoutsIndex(r, slug) {
  const L = layouts[slug];
  const o = objBySlug[L.object];
  const crumbs = [['Житлові комплекси', `${r}objects/`], [o.name, `${r}${objUrl(o)}`], ['Планування', null]];
  if (L.sections.length === 1) {
    const s = L.sections[0];
    return pageHead(r, { title: L.title, lead: `Планування квартир житлового комплексу ${o.name.replace('ЖК ', '«')}${o.name.startsWith('ЖК') ? '»' : ''}. Натисніть на план, щоб збільшити.`, crumbs, eyebrowText: `${o.city}, ${o.address}` }) +
      plansGrid(r, s, o) + contactSection(r, { title: 'Дізнайтеся ціни та наявність', lead: `Менеджер розповість про вільні квартири в ${o.name} і допоможе обрати планування.`, subject: `Планировки и цены: ${o.name}` });
  }
  return pageHead(r, { title: L.title, lead: 'Оберіть секцію, щоб переглянути поверхові плани та планування квартир.', crumbs, eyebrowText: `${o.city}, ${o.address}` }) +
    `<section class="section section--tight"><div class="container"><div class="secgrid">
      ${L.sections.map((s, i) => `<a class="seccard" href="${r}layouts/${slug}/${s.slug}/">
        <span class="seccard__media">${img(r, s.cover, { alt: s.name, sizes: '(min-width: 900px) 33vw, 100vw' })}</span>
        <span class="seccard__body"><span class="seccard__num">${String(i + 1).padStart(2, '0')}</span><span class="seccard__name">${esc(s.name)}</span><span class="seccard__meta">${s.plans.length} ${s.plans.length > 4 ? 'планів' : 'плани'} ${icon('arrow')}</span></span>
      </a>`).join('')}
    </div></div></section>` +
    contactSection(r, { title: 'Дізнайтеся ціни та наявність', lead: `Менеджер розповість про вільні квартири в ${o.name} і допоможе обрати планування.`, subject: `Планировки и цены: ${o.name}` });
}

function plansGrid(r, s, o) {
  return `<section class="section section--tight"><div class="container">
    <div class="plans">${s.plans.map((k, i) => lbThumb(r, k, { alt: `${o.name}: ${s.name} — план ${i + 1}`, group: 'plans', cls: 'plan', sizes: '(min-width: 1024px) 33vw, (min-width: 600px) 50vw, 100vw', caption: `${s.name} · план ${i + 1}` })).join('')}</div>
  </div></section>`;
}

export function layoutsSection(r, slug, s) {
  const L = layouts[slug];
  const o = objBySlug[L.object];
  const siblings = L.sections.map((x) => `<a class="pill${x.slug === s.slug ? ' is-active' : ''}" href="${r}layouts/${slug}/${x.slug}/"${x.slug === s.slug ? ' aria-current="page"' : ''}>${esc(x.name)}</a>`).join('');
  return pageHead(r, {
    title: `${esc(s.name)}`, lead: `${o.name} · планування. Натисніть на план, щоб збільшити.`,
    crumbs: [['Житлові комплекси', `${r}objects/`], [o.name, `${r}${objUrl(o)}`], ['Планування', `${r}layouts/${slug}/`], [s.name, null]],
    eyebrowText: L.title,
  }) + `<div class="container"><nav class="pills" aria-label="Секції">${siblings}</nav></div>` + plansGrid(r, s, o) +
    `<div class="container back-row"><a class="tlink" href="${r}layouts/${slug}/">${icon('arrowL')} Назад до вибору секції</a></div>` +
    contactSection(r, { title: 'Дізнайтеся ціни та наявність', lead: `Менеджер розповість про вільні квартири в ${o.name} і допоможе обрати планування.`, subject: `Планировки и цены: ${o.name}` });
}
