import { areaLabel, site, objects, newsData, esc, img, icon, eyebrow, btn, consultBtn, sectionHead, objUrl, newsCard, leadForm, phoneLinks, saleBadge, objBySlug } from '../lib/core.mjs';

// completion chronology, wording taken from the objects' status tables
const TIMELINE = [
  ['2011', 'zhk-na-ul-pogrebnyaka', 'Введення в експлуатацію — 2 кв. 2011 р.'],
  ['2014–2017', 'zhk-panorama', 'П’ять черг здано з 1 кв. 2014 р. по 4 кв. 2017 р.'],
  ['2015', 'zhk-na-ul-lazaryana', 'Введення в експлуатацію — 4 кв. 2015 р.'],
  ['2016', 'zhk-sherwood', 'Введення в експлуатацію — 4 кв. 2016 р.'],
  ['2016–2017', 'zhk-zhukoffskij', 'Чотири черги здано з 1 кв. 2016 р. по 2 кв. 2017 р.'],
  ['2016–2017', 'zhk-salyut', 'П’ять секцій здано з 3 кв. 2016 р. по 2 кв. 2017 р.'],
  ['2019', 'bartolomeo-resort-town', 'Введення в експлуатацію — 1 кв. 2019 р.'],
  ['2020', 'zhk-pyatyij-kontinent', 'Введення в експлуатацію — 3 кв. 2020 р.'],
  ['2020', 'zhk-granі', 'Термін закінчення будівництва — 3 кв. 2020 р.'],
  ['2022', 'zhk-na-vul-o-gonchara', 'Термін закінчення будівництва — 2 кв. 2022 р.'],
];

export function home(r) {
  const sale = objects.filter((o) => o.sale === 'sale');
  const stats = site.stats.map((s) => `<li class="ledger__item"><b class="ledger__value">${s.value}</b><span class="ledger__label">${s.label}</span></li>`).join('');

  const hero = `<section class="hero" aria-labelledby="hero-title" data-hero>
  <div class="hero__frame">
    <div class="hero__slides" aria-hidden="true">
      ${sale.map((o, i) => `<div class="hero__slide${i === 0 ? ' is-active' : ''}" data-hero-slide>${img(r, o.hero, { alt: '', eager: i === 0, sizes: '100vw', attrs: i ? 'fetchpriority="low"' : '' })}</div>`).join('')}
    </div>
    <div class="hero__shade" aria-hidden="true"></div>
    <div class="container hero__inner">
      <div class="hero__text">
        ${eyebrow('Забудовник у Дніпрі · з 1995 року', 'eyebrow--light')}
        <h1 class="hero__title" id="hero-title">Квартири в новобудовах від <em>надійного забудовника</em></h1>
        <p class="hero__lead">«Строїтель-П» побудував і здав в експлуатацію понад 300 об'єктів житлової та комерційної нерухомості. Купуйте напряму у забудовника — без посередників.</p>
        <div class="hero__actions">
          ${btn('Обрати житловий комплекс', '#sale', { variant: 'primary', iconName: 'arrow' })}
          ${consultBtn('Безкоштовна консультація', 'ghost-light', '', '')}
        </div>
      </div>
      <nav class="hero__picker" aria-label="Житлові комплекси у продажу">
        <p class="hero__picker-title"><span>Зараз у продажу</span><a href="${r}objects/#sale">Усі ${icon('arrowUR')}</a></p>
        <ol class="hero__picks">
          ${sale.map((o, i) => `<li><a class="hero__pick${i === 0 ? ' is-active' : ''}" href="${r}${objUrl(o)}" data-hero-pick="${i}"><span class="hero__pick-name">${esc(o.name)}</span><span class="hero__pick-addr">${esc(o.address)}</span>${icon('arrowUR')}<span class="hero__pick-bar" aria-hidden="true"><i></i></span></a></li>`).join('')}
        </ol>
      </nav>
    </div>
  </div>
  <div class="container">
    <ul class="ledger" aria-label="Компанія в цифрах">${stats}</ul>
  </div>
</section>`;

  const saleRows = sale.map((o, i) => `<li class="sale__row" data-sale-idx="${i}">
    <a class="sale__link" href="${r}${objUrl(o)}">
      <span class="sale__num">${String(i + 1).padStart(2, '0')}</span>
      <span class="sale__thumb">${img(r, o.cover, { alt: '', small: true, sizes: '120px' })}</span>
      <span class="sale__main">
        <span class="sale__name">${esc(o.name)}</span>
        <span class="sale__addr">${esc(o.city)}, ${esc(o.address)}</span>
      </span>
      <span class="sale__facts">${o.facts.slice(0, 2).map(([v, l]) => `<span><b>${esc(v)}</b> ${esc(l)}</span>`).join('')}</span>
      <span class="sale__arrow">${icon('arrow')}</span>
    </a>
  </li>`).join('');
  const saleVisual = sale.map((o, i) => `<div class="sale__img${i === 0 ? ' is-active' : ''}" data-sale-img="${i}">${img(r, o.hero, { alt: '', sizes: '(min-width: 1024px) 42vw, 0px' })}<span class="sale__img-tag">${esc(areaLabel(o))}</span></div>`).join('');

  const saleSection = `<section class="section" id="sale" aria-labelledby="sale-title">
  <div class="container">
    ${sectionHead({ eyebrowText: 'Встигнути', title: 'Зараз у продажу', id: 'sale-title', lead: 'П’ять житлових комплексів у Дніпрі, де можна придбати квартиру або апартаменти напряму у забудовника.', action: btn(`Усі житлові комплекси <span class="count">${objects.length}</span>`, `${r}objects/`, { variant: 'link' }) })}
    <div class="sale">
      <ol class="sale__list">${saleRows}</ol>
      <div class="sale__visual" aria-hidden="true">${saleVisual}</div>
    </div>
  </div>
</section>`;

  const marquee = `<section class="marquee" aria-label="Ми особливі">
  <p class="visually-hidden">Ми особливі: ${site.special.join(', ')}.</p>
  <div class="marquee__track" aria-hidden="true">
    ${[0, 1].map(() => `<ul>${site.special.map((s) => `<li>${esc(s)}<span class="marquee__dot"></span></li>`).join('')}</ul>`).join('')}
  </div>
</section>`;

  const why = `<section class="section section--paper" aria-labelledby="why-title">
  <div class="container why">
    <div class="why__intro">
      ${sectionHead({ eyebrowText: 'Безпечно', title: 'Чому вигідно купувати у забудовника', id: 'why-title', lead: 'Купуючи квартиру безпосередньо у «Строїтель-П», ви отримуєте ряд переваг, яких не дасть жоден посередник.' })}
      <div class="why__facts">
        <a class="why__fact" href="${r}company/documentation/">${icon('doc')}<span><b>Усі дозвільні документи</b>Документація забудовника та по житлових комплексах — у відкритому доступі</span>${icon('arrowUR', 'why__go')}</a>
        <a class="why__fact" href="${r}company/">${icon('shield')}<span><b>Усі об'єкти здані в експлуатацію</b>Без винятку — з 1995 року</span>${icon('arrowUR', 'why__go')}</a>
      </div>
    </div>
    <ol class="why__list">
      ${site.directBenefits.map((b, i) => `<li class="why__item" data-reveal><span class="why__num">${String(i + 1).padStart(2, '0')}</span><div><h3>${esc(b.title)}</h3><p>${esc(b.text)}</p></div></li>`).join('')}
    </ol>
  </div>
</section>`;

  const about = `<section class="section" aria-labelledby="about-title">
  <div class="container about">
    <div class="about__media" data-reveal>
      ${img(r, 'projects', { alt: 'Проекти компанії «Строїтель-П»', sizes: '(min-width: 1024px) 40vw, 100vw' })}
      <div class="about__since"><b>1995</b><span>рік заснування ПБМП «Строїтель-П»</span></div>
    </div>
    <div class="about__text">
      ${sectionHead({ eyebrowText: 'Завжди', title: 'Ми створюємо дивовижні проекти і робимо це вчасно', id: 'about-title' })}
      <p class="about__lead">З 1995 року ми побудували та здали в експлуатацію понад 300 об'єктів житлового та комерційного призначення — і стали одним з найбільш надійних забудовників Дніпра та України.</p>
      <div class="about__cols">
        <p>Багаторічна співпраця з провідними фахівцями України у сфері будівництва, державними та комерційними організаціями дозволила нам розробити адаптовані для України будівельні технології: конкурентна собівартість, висока швидкість монтажу та преміальна якість.</p>
        <p>Десятки інвесторів уже оцінили надійність і відповідальність нашої компанії. У 2017 році ми вийшли на міжнародний ринок і реалізуємо проекти в інших країнах.</p>
      </div>
      <ul class="chips" aria-label="Країни міжнародних проектів"><li>Україна</li><li>Чорногорія</li><li>Іспанія</li><li>Німеччина</li></ul>
      ${btn('Дізнатися більше про компанію', `${r}company/`, { variant: 'dark' })}
    </div>
  </div>
</section>`;

  const timeline = `<section class="section section--ink" aria-labelledby="tl-title">
  <div class="container">
    ${sectionHead({ eyebrowText: 'Гарантовано', title: 'Здаємо об’єкти, а не обіцянки', id: 'tl-title', lead: '«Строїтель-П» — це завжди більше, ніж очікуєш. Хронологія житлових комплексів компанії — за даними сторінок об’єктів.', cls: 'shead--light', action: `<div class="tl__ctrl"><button class="iconbtn" type="button" data-tl-prev aria-label="Прокрутити назад">${icon('chevL')}</button><button class="iconbtn" type="button" data-tl-next aria-label="Прокрутити вперед">${icon('chevR')}</button></div>` })}
  </div>
  <div class="tl" data-tl tabindex="0" aria-label="Хронологія проектів">
    <ol class="tl__track">
      ${TIMELINE.map(([y, slug, note]) => { const o = objBySlug[slug]; return `<li class="tl__item"><a href="${r}${objUrl(o)}">
        <span class="tl__year">${y}</span>
        <span class="tl__dot" aria-hidden="true"></span>
        <span class="tl__img">${img(r, o.cover, { alt: '', small: true, sizes: '260px' })}</span>
        <span class="tl__name">${esc(o.name)}</span>
        <span class="tl__note">${esc(note)}</span>
      </a></li>`; }).join('')}
    </ol>
  </div>
</section>`;

  const investors = `<section class="section" aria-labelledby="inv-title">
  <div class="container">
    <div class="invest">
      <div class="invest__text">
        ${sectionHead({ eyebrowText: 'Вигідно', title: 'Інвестуйте в надійного забудовника', id: 'inv-title', lead: 'Будівельно-монтажне підприємство «Строїтель-П» успішно працює з 1995 року, і всі наші будівельні об’єкти без винятку здані в експлуатацію.' })}
        ${btn('Умови для інвесторів', `${r}investors/`, { variant: 'dark' })}
      </div>
      <ul class="invest__grid">
        ${site.investorBenefits.map((b) => `<li data-reveal><b>${esc(b.value)}</b><span>${esc(b.text)}</span></li>`).join('')}
      </ul>
    </div>
  </div>
</section>`;

  const items = newsData.items;
  const latest = items.slice(0, 4);
  const news = `<section class="section section--paper" aria-labelledby="news-title">
  <div class="container">
    ${sectionHead({ eyebrowText: 'Актуально', title: 'Свіжі новини компанії', id: 'news-title', action: btn('Усі новини', `${r}news/`, { variant: 'link' }) })}
    <div class="news-home">
      ${newsCard(r, latest[0], { feature: true })}
      <div class="news-home__list">${latest.slice(1).map((n) => newsCard(r, n)).join('')}</div>
    </div>
  </div>
</section>`;

  const contact = contactSection(r, { title: 'Безкоштовна консультація', lead: 'Розкажемо про актуальні квартири, планування та умови придбання. Зателефонуйте або залиште заявку — ми передзвонимо.' });

  return hero + saleSection + marquee + why + about + timeline + investors + news + contact;
}

export function contactSection(r, { title, lead, subject = 'Запис на консультацію', eyebrowText = 'Зв’язатися' }) {
  return `<section class="section section--ink contact" aria-labelledby="contact-title">
  <div class="container contact__grid">
    <div class="contact__text">
      ${sectionHead({ eyebrowText, title, id: 'contact-title', lead, cls: 'shead--light' })}
      <ul class="contact__list">
        <li>${icon('phone')}<div><span>Телефони</span>${phoneLinks()}</div></li>
        <li>${icon('pin')}<div><span>Центральний відділ продажу</span><a href="${r}contacts/">${site.address.city}, ${site.address.street}</a></div></li>
        <li>${icon('clock')}<div><span>Графік роботи</span>${site.hours.map((h) => `<p>${h.days}: ${h.time}</p>`).join('')}</div></li>
      </ul>
    </div>
    <div class="contact__form">
      <p class="contact__form-title">Залиште заявку</p>
      ${leadForm({ r, subject, id: 'cs', dark: true, withObject: true })}
    </div>
  </div>
</section>`;
}
