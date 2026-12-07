import { site, newsData, esc, img, icon, btn, consultBtn, sectionHead, pageHead, newsCard, newsUrl, renderContent, catObject, objUrl, CONSTRUCTION_CATS, breadcrumbs, images } from '../lib/core.mjs';

export const PER_PAGE = 12;
const GROUPS = [
  { key: 'all', label: 'Усі матеріали', href: 'news/' },
  { key: 'novosti-kompanii', label: 'Новини компанії', href: 'news/novosti-kompanii/' },
  { key: 'construction', label: 'Хід будівництва', href: 'news/hid-budivnytstva/' },
  { key: 'articles', label: 'Корисні статті', href: 'news/articles/' },
];

export function newsItemsFor(key) {
  const all = newsData.items;
  if (key === 'all') return all;
  if (key === 'construction') return all.filter((n) => CONSTRUCTION_CATS.includes(n.cat));
  return all.filter((n) => n.cat === key);
}

function tabs(r, activeKey, activeCat) {
  const main = GROUPS.map((g) => {
    const on = g.key === activeKey || (g.key === 'construction' && CONSTRUCTION_CATS.includes(activeKey));
    return `<a class="seg__btn${on ? ' is-active' : ''}" href="${r}${g.href}"${on ? ' aria-current="page"' : ''}>${g.label} <span>${newsItemsFor(g.key).length}</span></a>`;
  }).join('');
  const isCons = activeKey === 'construction' || CONSTRUCTION_CATS.includes(activeKey);
  const sub = isCons ? `<nav class="pills" aria-label="Житлові комплекси">
    <a class="pill${activeKey === 'construction' ? ' is-active' : ''}" href="${r}news/hid-budivnytstva/">Усі ЖК</a>
    ${CONSTRUCTION_CATS.map((c) => `<a class="pill${activeKey === c ? ' is-active' : ''}" href="${r}news/${c}/"${activeKey === c ? ' aria-current="page"' : ''}>${esc(newsData.categories[c])} <span>${newsItemsFor(c).length}</span></a>`).join('')}
  </nav>` : '';
  return `<div class="newsnav"><nav class="seg seg--scroll" aria-label="Категорії новин">${main}</nav>${sub}</div>`;
}

function pager(r, base, page, pages) {
  if (pages < 2) return '';
  const href = (p) => `${r}${base}${p > 1 ? `page/${p}/` : ''}`;
  const nums = [];
  for (let p = 1; p <= pages; p++) {
    if (p === 1 || p === pages || Math.abs(p - page) <= 1) nums.push(p);
    else if (nums[nums.length - 1] !== '…') nums.push('…');
  }
  return `<nav class="pager" aria-label="Сторінки">
    ${page > 1 ? `<a class="pager__arrow" href="${href(page - 1)}" rel="prev" aria-label="Попередня сторінка">${icon('chevL')}</a>` : `<span class="pager__arrow is-disabled" aria-hidden="true">${icon('chevL')}</span>`}
    ${nums.map((p) => p === '…' ? '<span class="pager__gap">…</span>' : `<a class="pager__num${p === page ? ' is-active' : ''}" href="${href(p)}"${p === page ? ' aria-current="page"' : ''}>${p}</a>`).join('')}
    ${page < pages ? `<a class="pager__arrow" href="${href(page + 1)}" rel="next" aria-label="Наступна сторінка">${icon('chevR')}</a>` : `<span class="pager__arrow is-disabled" aria-hidden="true">${icon('chevR')}</span>`}
  </nav>`;
}

/** Listing page for a key (all | category | construction). */
export function newsList(r, key, page, base) {
  const items = newsItemsFor(key);
  const pages = Math.ceil(items.length / PER_PAGE);
  const slice = items.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const titleMap = { all: 'Новини та акції', construction: 'Хід будівництва' };
  const leadMap = {
    all: 'Новини, акції та статті про нерухомість від компанії-забудовника «Строїтель-П».',
    construction: 'Фото- та відеозвіти з будівельних майданчиків житлових комплексів «Строїтель-П».',
    articles: 'Статті про ринок нерухомості та квартири в новобудовах від фахівців компанії «Строїтель-П».',
    'novosti-kompanii': 'Події, анонси, акції та оголошення компанії «Строїтель-П» — забудовника житлових комплексів у Дніпрі.',
  };
  const catTitle = titleMap[key] || newsData.categories[key];
  const o = catObject[key];
  const lead = leadMap[key] || `Хід будівництва, фотозвіти та новини ${catTitle} від забудовника «Строїтель-П».`;
  const crumbs = key === 'all' ? [['Новини та акції', null]] : [['Новини та акції', `${r}news/`], [catTitle, null]];
  const feature = page === 1 && key === 'all';
  const cards = feature
    ? `<div class="news-home news-home--list">${newsCard(r, slice[0], { feature: true, headingTag: 'h2' })}<div class="news-home__list">${slice.slice(1, 4).map((n) => newsCard(r, n, { headingTag: 'h2' })).join('')}</div></div><div class="ngrid">${slice.slice(4).map((n) => newsCard(r, n, { headingTag: 'h2' })).join('')}</div>`
    : `<div class="ngrid">${slice.map((n) => newsCard(r, n, { headingTag: 'h2' })).join('')}</div>`;
  const aside = o ? btn(`Сторінка ${esc(o.name)}`, `${r}${objUrl(o)}`, { variant: 'ghost', iconName: 'arrowUR' }) : '';
  return {
    title: `${catTitle}${page > 1 ? ` — сторінка ${page}` : ''} | Строїтель-П`,
    description: lead,
    body: pageHead(r, { title: esc(catTitle) + (page > 1 ? ` <span class="phead__page">· ${page}</span>` : ''), lead, crumbs, eyebrowText: 'Медіацентр', aside }) +
      `<section class="section section--tight"><div class="container">${tabs(r, key)}${cards}${pager(r, base, page, pages)}</div></section>`,
    pages,
  };
}

export function articlePage(r, n, idx, all) {
  const label = newsData.categories[n.cat];
  const sameCat = all.filter((x) => x.cat === n.cat);
  const pos = sameCat.indexOf(n);
  const prev = sameCat[pos + 1];
  const next = sameCat[pos - 1];
  const related = sameCat.filter((x) => x !== n).slice(0, 3);
  const o = catObject[n.cat];
  const url = `${site.url}/${newsUrl(n)}`;
  const content = renderContent(r, n.content, 'article');
  const hasGrid = /photo-grid/.test(content);
  const coverInContent = n.cover && n.content.includes(`data-key="${n.cover}"`);
  const body = `<article class="article">
  <header class="ahead">
    <div class="container ahead__inner">
      ${breadcrumbs(r, [['Новини та акції', `${r}news/`], [label, `${r}news/${n.cat}/`], [n.title, null]])}
      <p class="ahead__meta"><a class="badge badge--cat" href="${r}news/${n.cat}/">${esc(label)}</a><time datetime="${n.iso}">${icon('calendar')}${esc(n.date)}</time>${n.photos > 1 ? `<span>${icon('camera')}${n.photos} фото</span>` : ''}</p>
      <h1 class="ahead__title">${esc(n.title)}</h1>
      ${n.sub && n.sub !== n.title ? `<p class="ahead__lead">${esc(n.sub)}</p>` : ''}
    </div>
  </header>
  <div class="container article__grid">
    <div class="article__main">
      ${n.cover && !coverInContent && !hasGrid ? `<figure class="article__cover">${img(r, n.cover, { alt: n.title, eager: true, sizes: '(min-width: 1024px) 760px, 100vw' })}</figure>` : ''}
      <div class="prose prose--article">${content}</div>
      <footer class="article__foot">
        <div class="share">
          <span>Поділитися:</span>
          <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}" target="_blank" rel="noopener" aria-label="Поділитися у Facebook">${icon('facebook')}</a>
          <a href="https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(n.title)}" target="_blank" rel="noopener" aria-label="Поділитися у Telegram">${icon('telegram')}</a>
          <button type="button" data-copy="${esc(url)}" aria-label="Скопіювати посилання">${icon('link')}</button>
        </div>
        <nav class="prevnext" aria-label="Інші матеріали категорії">
          ${prev ? `<a class="prevnext__a" href="${r}${newsUrl(prev)}" rel="prev"><span>${icon('arrowL')} Попередній</span><b>${esc(prev.title)}</b></a>` : '<span></span>'}
          ${next ? `<a class="prevnext__a prevnext__a--next" href="${r}${newsUrl(next)}" rel="next"><span>Наступний ${icon('arrow')}</span><b>${esc(next.title)}</b></a>` : '<span></span>'}
        </nav>
      </footer>
    </div>
    <aside class="article__aside">
      ${o ? `<a class="aobj" href="${r}${objUrl(o)}">${img(r, o.cover, { alt: '', small: true, sizes: '320px' })}<span class="aobj__body"><span class="aobj__k">Житловий комплекс</span><b>${esc(o.name)}</b><span>${esc(o.city)}, ${esc(o.address)}</span><span class="tlink">Про комплекс ${icon('arrow')}</span></span></a>` : ''}
      <div class="acta">
        <p class="acta__title">Маєте питання щодо покупки квартири?</p>
        <p>Консультація у відділі продажу — безкоштовна.</p>
        ${consultBtn('Отримати консультацію', 'primary', '', 'btn--block')}
        <a class="acta__phone" href="${site.phones[0].href}">${icon('phone')}${site.phones[0].label}</a>
      </div>
    </aside>
  </div>
</article>
${related.length ? `<section class="section section--paper" aria-labelledby="rel-title"><div class="container">
  ${sectionHead({ title: `Ще в розділі «${esc(label)}»`, id: 'rel-title', action: btn('Усі матеріали', `${r}news/${n.cat}/`, { variant: 'link' }) })}
  <div class="ngrid ngrid--3">${related.map((x) => newsCard(r, x)).join('')}</div>
</div></section>` : ''}`;
  const ld = {
    '@context': 'https://schema.org', '@type': 'NewsArticle', headline: n.title, datePublished: n.iso,
    image: n.cover && images[n.cover] ? [`${site.url}/img/${images[n.cover].path}.webp`] : undefined,
    publisher: { '@type': 'Organization', name: 'Строїтель-П' }, mainEntityOfPage: url,
  };
  return { body, ld };
}
