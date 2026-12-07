import { site, objects, docs, company, policyHtml, esc, img, icon, eyebrow, btn, consultBtn, sectionHead, objUrl, pageHead, lbThumb, leadForm, phoneLinks, socialLinks, mapFacade, objBySlug } from '../lib/core.mjs';
import { contactSection } from './home.mjs';

const PORTFOLIO = [
  ['два житлових 10-ти поверхових будинки по вул. Погребняка', 'Дніпро', 'zhk-na-ul-pogrebnyaka'],
  ['житловий будинок по вул. Лазаряна', 'Дніпро', 'zhk-na-ul-lazaryana'],
  ['житловий комплекс «Жукоffський», що складається з 8 секцій', 'Дніпро', 'zhk-zhukoffskij'],
  ['житловий комплекс «САЛЮТ», що складається з 5 секцій', 'Дніпро', 'zhk-salyut'],
  ['житловий комплекс «PANORAMA»: 5 житлових будинків, 3-рівневий підземний паркінг, паркова зона з дитячими майданчиками, спортивний комплекс преміум класу, медичний центр, дитячий центр розвитку, косметологічний салон', 'Дніпро', 'zhk-panorama'],
  ['житловий комплекс «Sherwood»', 'Київ', 'zhk-sherwood'],
  ['житловий будинок по вул. Титова, що складається з 2 секцій', 'Дніпро', 'zhk-dom-na-titova'],
  ['ресторан-пивоварня «Барон Разгуляеff»', 'Дніпро', null],
  ['водно-лижний комплекс SENTOSA Cable Park', 'Дніпро', null],
];

export function companyPage(r) {
  const head = pageHead(r, {
    title: 'Надійний забудовник',
    lead: 'ПБМП «Строїтель-П» — велика будівельна компанія, заснована в 1995 році. Сьогодні ми — один з лідерів українського ринку новобудов.',
    crumbs: [['Про компанію', null]], eyebrowText: 'Про компанію', image: 'dafi-big',
  });
  const stats = `<section class="section section--tight">
  <div class="container"><ul class="ledger ledger--dark">${site.stats.map((s) => `<li class="ledger__item"><b class="ledger__value">${s.value}</b><span class="ledger__label">${s.label}</span></li>`).join('')}</ul></div>
</section>`;

  const story = `<section class="section" aria-labelledby="story-title">
  <div class="container story">
    ${sectionHead({ eyebrowText: 'Відповідальність', title: 'Більш ніж 20 років бездоганної репутації', id: 'story-title' })}
    <div class="story__grid">
      <article class="story__block" data-reveal>
        <span class="story__icon">${icon('building')}</span>
        <h3>Повний цикл будівництва</h3>
        <p>На рахунку компанії понад 300 об'єктів житлової та комерційної нерухомості — кожен з них побудовано і здано в експлуатацію точно в строк.</p>
        <p>Як забудовник, ми беремо на себе весь комплекс будівельних робіт — від нульових циклів до висотного багатоповерхового будівництва. Крім того, надаємо послуги з проектування інтер'єрів та виконання ремонтних робіт для покупців наших квартир. Це дозволяє контролювати робочі процеси на всіх етапах, а отже — точно відстежувати терміни і якість забудови.</p>
      </article>
      <article class="story__block" data-reveal>
        <span class="story__icon">${icon('shield')}</span>
        <h3>Репутація — найбільша цінність</h3>
        <p>За минулі роки «Строїтель-П» набув статусу надійного забудовника в Дніпрі та в Україні. У 2017 році ми вийшли на європейський ринок — проектуємо і зводимо будівлі в Німеччині, Іспанії та Чорногорії.</p>
        <p>Міжнародний напрямок розвитку підвищує надійність компанії та безпеку інвестицій у її проекти.</p>
      </article>
      <article class="story__block" data-reveal>
        <span class="story__icon">${icon('spark')}</span>
        <h3>Наука і технології</h3>
        <p>«Строїтель-П» тісно співпрацює з фахівцями вищих навчальних закладів — Придніпровською державною академією будівництва та архітектури, Дніпропетровським національним університетом залізничного транспорту імені академіка В. Лазаряна та іншими.</p>
        <p>Результат — унікальні технології, що забезпечують короткі терміни виконання робіт, високу якість забудови і зниження підсумкових цін на житло.</p>
      </article>
      <article class="story__block" data-reveal>
        <span class="story__icon">${icon('doc')}</span>
        <h3>Досвід і документи</h3>
        <p>Керівний склад підприємства має великий досвід роботи як у державних, так і в комерційних структурах. Ми завжди маємо всі дозвільні документи на будівництво, яке проводимо.</p>
        <p><a class="tlink" href="${r}company/documentation/">Переглянути документацію ${icon('arrow')}</a></p>
      </article>
    </div>
    <blockquote class="quote">Надійний забудовник — це перше, що спадає на думку нашим клієнтам при згадці словосполучення «Строїтель-П».</blockquote>
  </div>
</section>`;

  const portfolio = `<section class="section section--paper" aria-labelledby="pf-title">
  <div class="container pf">
    ${sectionHead({ eyebrowText: 'Портфоліо', title: 'Ось лише деякі з популярних об’єктів забудовника', id: 'pf-title' })}
    <ol class="pf__list">
      ${PORTFOLIO.map(([t, c, slug], i) => {
        const inner = `<span class="pf__num">${String(i + 1).padStart(2, '0')}</span><span class="pf__name">${esc(t.charAt(0).toUpperCase() + t.slice(1))}</span><span class="pf__city">${c}</span>${slug ? `<span class="pf__go">${icon('arrowUR')}</span>` : '<span class="pf__go"></span>'}`;
        return `<li>${slug ? `<a class="pf__row" href="${r}${objUrl(objBySlug[slug])}">${inner}</a>` : `<div class="pf__row">${inner}</div>`}</li>`;
      }).join('')}
    </ol>
  </div>
</section>`;

  const values = `<section class="section" aria-labelledby="val-title">
  <div class="container values">
    <div class="values__media">${img(r, 'dafi-big', { alt: 'Візуалізація ЖК Грані', sizes: '(min-width: 1024px) 45vw, 100vw' })}</div>
    <div>
      ${sectionHead({ eyebrowText: 'Перш за все', title: 'Наші цінності та цілі', id: 'val-title' })}
      <ol class="values__list">${company.values.map((v, i) => `<li data-reveal><span>${String(i + 1).padStart(2, '0')}</span>${esc(v.title.replace('впорядкованого прибудинкової ландшафту', 'впорядкованого прибудинкового ландшафту'))}</li>`).join('')}</ol>
    </div>
  </div>
</section>`;

  const awards = `<section class="section section--ink" aria-labelledby="aw-title">
  <div class="container">
    ${sectionHead({ eyebrowText: 'Заслуги', title: 'Нагороди та сертифікати', id: 'aw-title', cls: 'shead--light' })}
    <div class="awards">${company.certs.map((c) => `<figure class="award">${lbThumb(r, c.img, { alt: c.title, group: 'certs', caption: c.title, sizes: '(min-width: 1024px) 20vw, 45vw' })}<figcaption>${esc(c.title)}</figcaption></figure>`).join('')}</div>
  </div>
</section>`;

  const more = `<section class="section" aria-label="Більше про компанію">
  <div class="container linkcards">
    <a class="linkcard" href="${r}company/documentation/">${icon('doc')}<span><b>Документація</b>Загальні документи забудовника та документація по ЖК</span>${icon('arrow', 'linkcard__go')}</a>
    <a class="linkcard" href="${r}investors/">${icon('key')}<span><b>Інвесторам</b>Вигоди партнерства зі «Строїтель-П»</span>${icon('arrow', 'linkcard__go')}</a>
    <a class="linkcard" href="${r}company/vacancies/">${icon('user')}<span><b>Вакансії</b>Приєднуйтесь до команди</span>${icon('arrow', 'linkcard__go')}</a>
  </div>
</section>`;

  return head + stats + story + portfolio + values + awards + more;
}

export function documentationPage(r) {
  return pageHead(r, {
    title: 'Документація', lead: 'Дозвільні та загальні документи будівельної компанії «Строїтель-П». Натисніть на документ, щоб переглянути його повністю.',
    crumbs: [['Про компанію', `${r}company/`], ['Документація', null]], eyebrowText: 'Офіційно',
  }) + `<section class="section section--tight"><div class="container">
    <nav class="pills" aria-label="Розділи документації">${docs.map((d) => `<a class="pill" href="#${d.slug}">${esc(d.title.replace('Документація по ', '').replace('Загальні документи забудовника «Строїтель-П»', 'Загальні документи'))}</a>`).join('')}</nav>
    ${docs.map((d) => docGroup(r, d)).join('')}
  </div></section>`;
}

function docGroup(r, d, standalone = false) {
  const o = d.object ? objBySlug[d.object] : null;
  return `<section class="docsec" id="${d.slug}" aria-labelledby="h-${d.slug}">
    <div class="docsec__head">
      <${standalone ? 'h2' : 'h2'} class="docsec__title" id="h-${d.slug}">${esc(d.title)}</${standalone ? 'h2' : 'h2'}>
      <p class="muted">${d.files.length} ${d.files.length > 4 ? 'документів' : 'документи'}${o ? ` · <a class="tlink" href="${r}${objUrl(o)}">Сторінка ${esc(o.name)}</a>` : ''}${!standalone ? ` · <a class="tlink" href="${r}company/documentation/${d.slug}/">Окрема сторінка</a>` : ''}</p>
    </div>
    <div class="docgrid">${d.files.map((k, i) => lbThumb(r, k, { alt: `${d.title} — документ ${i + 1}`, group: d.slug, cls: 'doc', caption: `${d.title} — документ ${i + 1}`, sizes: '240px' })).join('')}</div>
  </section>`;
}

export function docPage(r, d) {
  return pageHead(r, {
    title: esc(d.title), lead: 'Натисніть на документ, щоб переглянути його повністю.',
    crumbs: [['Про компанію', `${r}company/`], ['Документація', `${r}company/documentation/`], [d.title, null]], eyebrowText: 'Документація',
  }) + `<section class="section section--tight"><div class="container">${docGroup(r, d, true).replace(/<h2 class="docsec__title"[^>]*>.*?<\/h2>/, '')}
    <div class="back-row"><a class="tlink" href="${r}company/documentation/">${icon('arrowL')} Уся документація</a></div>
  </div></section>`;
}

export function vacanciesPage(r) {
  return pageHead(r, {
    title: 'Вакансії', lead: 'Вакантні посади в будівельній компанії «Строїтель-П».',
    crumbs: [['Про компанію', `${r}company/`], ['Вакансії', null]], eyebrowText: 'Кар’єра',
  }) + `<section class="section section--tight"><div class="container vac">
  <article class="vac__card">
    <div class="vac__head">
      <div>
        <p class="vac__date">Опубліковано <time datetime="2018-01-02">02.01.2018</time></p>
        <h2 class="vac__title">Дизайнер інтер'єрів (початківець)</h2>
        <ul class="chips"><li>Офіс у центрі Дніпра</li><li>Пн–Пт, 9:00–19:00</li><li>Повний соцпакет</li></ul>
      </div>
      ${img(r, 'articles/designer', { alt: 'Шукаємо дизайнера', small: true, cls: 'vac__img' })}
    </div>
    <div class="vac__body prose">
      <p class="lead-p">Компанія «Строїтель-П» запрошує в колектив початківця дизайнера інтер'єрів для спільної творчої діяльності.</p>
      <p><b>Кого ми шукаємо в команду:</b> молодого і талановитого фахівця, «хворіючого» улюбленою справою, креативного, з художнім смаком, який постійно перебуває в гущі подій і завжди в курсі сучасних трендів.</p>
      <div class="vac__cols">
        <div><h3>Вимоги</h3><ul>
          <li>вища освіта за фахом (дизайн інтер'єру/архітектура);</li>
          <li>знання норм і правил проектування і будівництва;</li>
          <li>знання сучасного ринку освітлення, сантехніки, декору, текстилю, меблів, оздоблювальних матеріалів тощо;</li>
          <li>розуміння особливостей і характерів стилів дизайну інтер'єру;</li>
          <li>досвід роботи з клієнтами (приватні та комерційні приміщення) на об'єктах: заміри, грамотні консультації з урахуванням завдань, генерація ідей на місці;</li>
          <li>вільне володіння ArchiCAD, Photoshop, а також 3Dmax + V-ray;</li>
          <li>наявність портфоліо вітається;</li>
          <li>вміння чути і правильно розуміти поставлені завдання, позитивність і неконфліктність.</li>
        </ul></div>
        <div><h3>Обов'язки</h3><ul>
          <li>розробка концепції дизайну інтер'єру;</li>
          <li>розробка робочих креслень;</li>
          <li>декорування;</li>
          <li>авторський нагляд (підбір матеріалів і супровід реалізації проектів).</li>
        </ul>
        <h3>Умови</h3><ul>
          <li>офіс у центрі Дніпра, робочий час 9–19;</li>
          <li>повний соцпакет.</li>
        </ul></div>
      </div>
      <h3>Відбір</h3>
      <p>Безпосередньо перед співбесідою обов'язково виконання короткого тестового завдання (не візуалізація) для розуміння вашого поточного рівня. Головне, що ми хочемо бачити в результаті завдання, — ваші креатив, смак, сучасність і стиль.</p>
      <p>За умови відповідності всім вимогам вакансії і успішного виконання завдання — готові розглянути спеціаліста з мінімальним формальним досвідом (можна студенти останніх курсів).</p>
    </div>
    <div class="vac__foot">
      <p>Надсилайте резюме на <a href="mailto:info@stroitel-p.com.ua">info@stroitel-p.com.ua</a></p>
      ${btn('Надіслати резюме', 'mailto:info@stroitel-p.com.ua?subject=' + encodeURIComponent("Резюме: дизайнер інтер'єрів"), { variant: 'primary', iconName: 'mail' })}
    </div>
  </article>
</div></section>`;
}

export function investorsPage(r) {
  const sale = objects.filter((o) => o.sale === 'sale');
  return pageHead(r, {
    title: 'Інвесторам', lead: 'Інвестувати в нерухомість від компанії «Строїтель-П» — вигідно і надійно.',
    crumbs: [['Інвесторам', null]], eyebrowText: 'Вигідно', image: 'barto/mini/01',
  }) + `<section class="section" aria-labelledby="inv1">
  <div class="container inv">
    <div>
      ${sectionHead({ eyebrowText: 'Надійно', title: 'Інвестуйте в надійного забудовника', id: 'inv1' })}
      <div class="prose">
        <p class="lead-p">Для досвідчених інвесторів не секрет, що існують певні ризики при вкладенні капіталу в нерухомість, що будується.</p>
        <p>Тому насамперед необхідно з'ясувати, як довго той чи інший забудовник присутній на ринку, які проекти він уже реалізував, якої якості споруди. Довіряйте надійним і перевіреним часом компаніям.</p>
        <p>Будівельно-монтажне підприємство «Строїтель-П» успішно працює з 1995 року і сьогодні займає одну з лідируючих позицій на ринку новобудов. <b>Всі наші будівельні об'єкти без винятку здані в експлуатацію.</b></p>
      </div>
    </div>
    <ul class="checklist" aria-label="Що варто перевірити">
      <li><span>${icon('calendar')}</span><div><b>Скільки років на ринку</b>На ринку з 1995 року</div></li>
      <li><span>${icon('building')}</span><div><b>Які проекти реалізовано</b>Понад 300 об'єктів житлової та комерційної нерухомості</div></li>
      <li><span>${icon('shield')}</span><div><b>Чи здані об'єкти</b>Всі без винятку здані в експлуатацію</div></li>
    </ul>
  </div>
</section>
<section class="section section--ink" aria-labelledby="inv2">
  <div class="container">
    ${sectionHead({ eyebrowText: 'Значно', title: 'Основні вигоди партнерства зі «Строїтель-П»', id: 'inv2', cls: 'shead--light' })}
    <ol class="benefits">${site.investorBenefits.map((b, i) => `<li data-reveal><span class="benefits__n">${String(i + 1).padStart(2, '0')}</span><b>${esc(b.value)}</b><p>${esc(b.text)}</p></li>`).join('')}</ol>
  </div>
</section>
<section class="section" aria-labelledby="inv3">
  <div class="container inv-form">
    <div>
      ${sectionHead({ eyebrowText: 'Партнерство', title: 'Заповніть форму і отримайте всі вигоди партнерства', id: 'inv3', lead: 'Менеджер зв’яжеться з вами, розповість про умови для інвесторів та об’єкти, що зараз у продажу.' })}
      <ul class="mini-objs">${sale.map((o) => `<li><a href="${r}${objUrl(o)}">${img(r, o.cover, { alt: '', small: true, sizes: '64px' })}<span><b>${esc(o.name)}</b>${esc(o.address)}</span>${icon('arrowUR')}</a></li>`).join('')}</ul>
    </div>
    <div class="formcard">${leadForm({ r, subject: 'Заявка инвестора', id: 'inv', submit: 'Отримати умови' })}</div>
  </div>
</section>`;
}

export function contactsPage(r) {
  return pageHead(r, {
    title: 'Контакти', lead: 'Контактні дані будівельної компанії «Строїтель-П». Приїжджайте до центрального відділу продажу або зателефонуйте нам.',
    crumbs: [['Контакти', null]], eyebrowText: 'Офіційно',
  }) + `<section class="section section--tight">
  <div class="container cgrid">
    <div class="ccards">
      <div class="ccard ccard--accent">
        <p class="ccard__k">${icon('phone')}Телефони</p>
        <div class="ccard__big">${phoneLinks()}</div>
        <button class="tlink" type="button" data-modal="callback">Замовити зворотний дзвінок ${icon('arrow')}</button>
      </div>
      <div class="ccard">
        <p class="ccard__k">${icon('pin')}Адреса</p>
        <p class="ccard__v">${site.address.city}<br>${site.address.street}</p>
      </div>
      <div class="ccard">
        <p class="ccard__k">${icon('clock')}Графік роботи</p>
        <dl class="hours">${site.hours.map((h) => `<div><dt>${h.days}</dt><dd>${h.time}</dd></div>`).join('')}</dl>
      </div>
      <div class="ccard">
        <p class="ccard__k">${icon('mail')}E-mail</p>
        <p class="ccard__v"><a href="mailto:${site.email}">${site.email}</a></p>
        <p class="ccard__k ccard__k--sm">Ми в соцмережах</p>
        ${socialLinks('social social--dark')}
      </div>
    </div>
    ${mapFacade(r, { query: site.address.mapQuery, label: `Відділ продажу · ${site.address.street}` })}
  </div>
</section>
<section class="section section--paper" aria-labelledby="dir-title">
  <div class="container why why--compact">
    ${sectionHead({ eyebrowText: 'Центральний відділ продажу', title: 'Купуючи квартиру безпосередньо у забудовника, ви отримуєте:', id: 'dir-title' })}
    <ol class="why__list why__list--grid">${site.directBenefits.map((b, i) => `<li class="why__item" data-reveal><span class="why__num">${String(i + 1).padStart(2, '0')}</span><div><h3>${esc(b.title)}</h3><p>${esc(b.text)}</p></div></li>`).join('')}</ol>
  </div>
</section>
${contactSection(r, { title: 'Отримати консультацію', lead: 'Залиште контакти — і менеджер відділу продажу зателефонує вам найближчим часом.', eyebrowText: 'Зручно' })}`;
}

export function policyPage(r) {
  return pageHead(r, { title: 'Політика конфіденційності та cookies', crumbs: [['Політика конфіденційності', null]] }) +
    `<section class="section section--tight"><div class="container"><div class="prose prose--doc">${policyHtml.replace(/&shy;/g, '')}</div></div></section>`;
}

export function notFoundPage(r) {
  return `<section class="nf">
  <div class="container nf__inner">
    <p class="nf__code" aria-hidden="true">404</p>
    <h1 class="nf__title">Сторінку не знайдено</h1>
    <p class="nf__lead">Можливо, її було переміщено або адресу введено з помилкою. Спробуйте почати з головної або оберіть житловий комплекс.</p>
    <div class="nf__actions">${btn('На головну', r, { variant: 'primary' })}${btn('Житлові комплекси', `${r}objects/`, { variant: 'dark' })}</div>
  </div>
</section>`;
}

export function searchPage(r) {
  return pageHead(r, { title: 'Пошук по сайту', crumbs: [['Пошук', null]] }) + `<section class="section section--tight"><div class="container search">
  <form class="search__form" role="search" data-search-form action="">
    <label class="visually-hidden" for="q">Пошуковий запит</label>
    ${icon('search')}
    <input id="q" name="q" type="search" placeholder="Наприклад: Панорама, планування, документи" autocomplete="off" data-search-input>
    <button class="btn btn--primary btn--sm" type="submit"><span>Знайти</span></button>
  </form>
  <p class="search__meta muted" data-search-meta aria-live="polite"></p>
  <ul class="search__results" data-search-results data-index="${r}assets/search-index.json" data-root="${r}"></ul>
</div></section>`;
}
