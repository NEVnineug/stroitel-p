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
  // Illustrated 404: a tower crane is still lowering the "0" into place between two "4" buildings.
  const links = [
    ['Житлові комплекси', 'objects/'],
    ['Планування', 'layouts/'],
    ['Хід будівництва', 'news/hid-budivnytstva/'],
    ['Про компанію', 'company/'],
    ['Документація', 'company/documentation/'],
    ['Інвесторам', 'investors/'],
    ['Новини', 'news/'],
    ['Контакти', 'contacts/'],
  ];
  const tel = site.phones[0];
  return `<style>
.sp404{position:relative;overflow:hidden;background:var(--paper);padding:clamp(3rem,2rem + 4vw,6rem) 0 clamp(4rem,3rem + 5vw,7.5rem)}
.sp404::before{content:"";position:absolute;inset:0;background-image:linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px);background-size:48px 48px;opacity:.55;-webkit-mask-image:radial-gradient(ellipse 70% 80% at 75% 45%,#000 30%,transparent 75%);mask-image:radial-gradient(ellipse 70% 80% at 75% 45%,#000 30%,transparent 75%);pointer-events:none}
.sp404__grid{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);gap:clamp(2rem,1rem + 4vw,5rem);align-items:center}
.sp404__tag{display:inline-flex;align-items:center;gap:.75rem;margin-bottom:1.1rem;font-size:.75rem;font-weight:650;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.sp404__tag b{display:inline-grid;place-items:center;min-width:3.2em;height:1.9em;padding:0 .55em;border-radius:var(--radius);background:var(--ink);color:var(--amber);letter-spacing:.08em}
.sp404 h1{font-size:clamp(2rem,1.45rem + 2.3vw,3.5rem);letter-spacing:-.035em;line-height:1.05}
.sp404 h1 em{font-style:normal;color:var(--ink);background:linear-gradient(var(--amber),var(--amber)) 0 88%/100% .28em no-repeat}
.sp404__lead{margin-top:1.1rem;max-width:36em;color:var(--muted);font-size:clamp(1rem,.95rem + .25vw,1.125rem)}
.sp404__actions{display:flex;flex-wrap:wrap;gap:.75rem;margin-top:1.75rem}
.sp404__search{position:relative;display:flex;align-items:center;max-width:480px;margin-top:1.5rem;background:var(--white);border:1.5px solid var(--line-2);border-radius:var(--radius);transition:border-color .2s,box-shadow .2s}
.sp404__search:focus-within{border-color:var(--ink);box-shadow:0 0 0 3px rgba(255,182,0,.35)}
.sp404__search .i{position:absolute;left:1rem;width:1.15rem;height:1.15rem;color:var(--muted);pointer-events:none}
.sp404__search input{flex:1;min-width:0;height:50px;padding:0 .75rem 0 2.85rem;border:0;background:none;font:inherit;font-size:.9375rem;color:var(--ink);outline:none}
.sp404__search input::placeholder{color:var(--muted)}
.sp404__search button{flex:none;height:40px;margin:4px;padding:0 1rem;border-radius:3px;background:var(--ink);color:var(--white);font-weight:650;font-size:.875rem;transition:background-color .2s}
.sp404__search button:hover{background:var(--ink-2)}
.sp404__label{margin:2rem 0 .75rem;font-size:.75rem;font-weight:650;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.sp404__links{display:flex;flex-wrap:wrap;gap:.5rem}
.sp404__links a{display:inline-flex;align-items:center;min-height:38px;padding:.35rem .9rem;border:1px solid var(--line-2);border-radius:99px;background:rgba(255,255,255,.6);font-size:.8125rem;font-weight:600;color:var(--ink-2);transition:background-color .2s,border-color .2s,color .2s}
.sp404__links a:hover{background:var(--amber);border-color:var(--amber);color:var(--ink)}
.sp404__phone{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem .6rem;margin-top:1.5rem;font-size:.9375rem;color:var(--muted)}
.sp404__phone .i{color:var(--amber-text)}
.sp404__phone a{font-weight:700;color:var(--ink);white-space:nowrap;background:linear-gradient(var(--amber),var(--amber)) 0 100%/100% 2px no-repeat;padding-bottom:1px}
.sp404__phone a:hover{background-size:100% 100%}

.sp404__art{position:relative;width:100%;max-width:620px;justify-self:center;padding-bottom:5rem}
.sp404__art svg{width:100%;height:auto;overflow:visible}
.sp404__load{transform-origin:300px 105px;animation:sp404Sway 5.5s ease-in-out infinite}
.sp404__trolley{animation:sp404Trolley 5.5s ease-in-out infinite}
.sp404__beacon{animation:sp404Blink 1.4s steps(2,jump-none) infinite}
.sp404__lit{animation:sp404Lit 7s ease-in-out infinite}
.sp404__lit--b{animation-delay:-3.5s}
.sp404__cloud{animation:sp404Drift 26s linear infinite}
.sp404__cloud--b{animation-duration:34s;animation-delay:-14s}
.sp404__card{position:absolute;left:0;bottom:0;width:min(290px,64%);background:var(--white);border-radius:var(--radius-lg);box-shadow:var(--shadow-2);border-top:4px solid var(--amber);padding:.9rem 1rem 1rem;font-size:.8125rem;line-height:1.45}
.sp404__card h2{display:flex;align-items:center;gap:.5rem;margin:0 0 .6rem;font-size:.6875rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.sp404__card h2 .i{width:1rem;height:1rem;color:var(--amber-text)}
.sp404__card dl{display:grid;grid-template-columns:auto 1fr;gap:.3rem .75rem}
.sp404__card dt{color:var(--muted)}
.sp404__card dd{font-weight:650;color:var(--ink)}
.sp404__card dd.is-ok{color:var(--ok)}

@keyframes sp404Sway{0%,100%{transform:rotate(-2.2deg)}50%{transform:rotate(2.2deg)}}
@keyframes sp404Trolley{0%,100%{transform:translateX(-4px)}50%{transform:translateX(4px)}}
@keyframes sp404Blink{0%{opacity:1}100%{opacity:.15}}
@keyframes sp404Lit{0%,40%,100%{opacity:1}50%,85%{opacity:.25}}
@keyframes sp404Drift{from{transform:translateX(-80px)}to{transform:translateX(700px)}}
@media (max-width:960px){
  .sp404__grid{grid-template-columns:1fr}
  .sp404__art{max-width:560px}
}
@media (max-width:520px){
  .sp404__actions .btn{flex:1 1 100%}
  .sp404__card{position:relative;width:100%;margin-top:-1.5rem}
  .sp404__art{padding-bottom:0}
  .sp404__search button{padding:0 .8rem}
}
@media (prefers-reduced-motion:reduce){
  .sp404__load,.sp404__trolley,.sp404__beacon,.sp404__lit,.sp404__cloud{animation:none}
}
</style>
<section class="sp404" aria-labelledby="sp404-title">
  <div class="container sp404__grid">
    <div class="sp404__text">
      <p class="sp404__tag"><b>404</b>Помилка адреси</p>
      <h1 class="sp404__title" id="sp404-title">Цю сторінку <em>ще не звели</em></h1>
      <p class="sp404__lead">За цією адресою поки лише будмайданчик: сторінку перенесли, перейменували або вона так і лишилася в проекті. Фундамент сайту на місці — оберіть потрібний розділ або скористайтеся пошуком.</p>
      <div class="sp404__actions">${btn('На головну', r, { variant: 'primary' })}${btn('Житлові комплекси', `${r}objects/`, { variant: 'dark' })}</div>
      <form class="sp404__search" role="search" action="${r}search/" method="get">
        <label class="visually-hidden" for="sp404-q">Пошук по сайту</label>
        ${icon('search')}
        <input id="sp404-q" name="q" type="search" placeholder="Наприклад: Панорама, планування" autocomplete="off">
        <button type="submit">Знайти</button>
      </form>
      <p class="sp404__label">Популярні розділи</p>
      <nav class="sp404__links" aria-label="Популярні розділи">${links.map(([t, u]) => `<a href="${r}${u}">${t}</a>`).join('')}</nav>
      <p class="sp404__phone">${icon('phone')}Відділ продажу: <a href="${tel.href}">${tel.label}</a></p>
    </div>
    <div class="sp404__art" aria-hidden="true">
      <svg viewBox="0 0 640 520" focusable="false">
        <defs>
          <pattern id="sp404Win" width="22" height="20" patternUnits="userSpaceOnUse">
            <rect width="22" height="20" fill="#2E2C29"/>
            <rect x="5" y="5" width="12" height="9" rx="1" fill="#4A4743"/>
          </pattern>
          <pattern id="sp404WinLit" width="66" height="40" patternUnits="userSpaceOnUse">
            <rect x="5" y="5" width="12" height="9" rx="1" fill="#FFC52E"/>
            <rect x="49" y="25" width="12" height="9" rx="1" fill="#FFC52E"/>
          </pattern>
          <pattern id="sp404WinLit2" width="88" height="60" patternUnits="userSpaceOnUse">
            <rect x="27" y="5" width="12" height="9" rx="1" fill="#FFE3A3"/>
            <rect x="71" y="45" width="12" height="9" rx="1" fill="#FFC52E"/>
          </pattern>
          <pattern id="sp404Tape" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="24" height="24" fill="#FFB600"/><rect width="12" height="24" fill="#1C1B19"/>
          </pattern>
          <pattern id="sp404Truss" width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M0 0L22 22M22 0L0 22" stroke="#3A3835" stroke-width="1.6"/>
          </pattern>
          <linearGradient id="sp404Zero" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC52E"/><stop offset="1" stop-color="#F0A500"/></linearGradient>
        </defs>

        <!-- clouds -->
        <g fill="#fff" opacity=".9">
          <path class="sp404__cloud" d="M30 150a18 18 0 0 1 30-14 24 24 0 0 1 44 6 15 15 0 0 1 4 29H36a14 14 0 0 1-6-21z"/>
          <path class="sp404__cloud sp404__cloud--b" d="M10 60a13 13 0 0 1 22-10 18 18 0 0 1 33 5 11 11 0 0 1 3 21H15a10 10 0 0 1-5-16z" opacity=".8"/>
        </g>

        <!-- crane mast -->
        <rect x="566" y="96" width="24" height="380" fill="url(#sp404Truss)"/>
        <path d="M566 96V476M590 96V476" stroke="#1C1B19" stroke-width="3"/>
        <!-- apex & ties -->
        <path d="M566 96L578 34L590 96" fill="none" stroke="#1C1B19" stroke-width="3" stroke-linejoin="round"/>
        <path d="M578 36L150 86M578 36L636 86" stroke="#1C1B19" stroke-width="1.6"/>
        <circle class="sp404__beacon" cx="578" cy="30" r="4.5" fill="#E5483B"/>
        <!-- jib -->
        <rect x="140" y="86" width="460" height="14" fill="url(#sp404Truss)"/>
        <path d="M140 86H600M140 100H600" stroke="#1C1B19" stroke-width="2.6"/>
        <path d="M140 86V100" stroke="#1C1B19" stroke-width="2.6"/>
        <!-- counter-jib + weight -->
        <path d="M590 86H640M590 100H640" stroke="#1C1B19" stroke-width="2.6"/>
        <rect x="608" y="100" width="30" height="30" fill="#5C5852"/>
        <rect x="608" y="100" width="30" height="7" fill="#FFB600"/>
        <!-- cab -->
        <rect x="548" y="100" width="26" height="24" rx="2" fill="#FFB600"/>
        <rect x="552" y="104" width="14" height="11" rx="1" fill="#CFE6F2"/>

        <!-- trolley + load (sways) -->
        <g class="sp404__trolley">
          <rect x="286" y="100" width="28" height="9" rx="2" fill="#1C1B19"/>
          <g class="sp404__load">
            <path d="M300 109V144" stroke="#1C1B19" stroke-width="2"/>
            <path d="M292 144h16l-3 10h-10z" fill="#1C1B19"/>
            <path d="M300 154c0 8 7 8 7 1" fill="none" stroke="#1C1B19" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M300 160L258 206M300 160L342 206" stroke="#1C1B19" stroke-width="1.6"/>
            <!-- the missing 0, still on the hook -->
            <text x="300" y="326" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="800" font-size="196" letter-spacing="-4" fill="url(#sp404Zero)" stroke="#E88B00" stroke-width="2">0</text>
            <text x="300" y="326" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="800" font-size="196" letter-spacing="-4" fill="url(#sp404Win)" opacity=".18">0</text>
          </g>
        </g>

        <!-- ground -->
        <rect x="0" y="476" width="640" height="44" fill="#ECE9E2"/>
        <path d="M0 476H640" stroke="#1C1B19" stroke-width="2.5"/>
        <g stroke="#D6D2CB" stroke-width="2"><path d="M20 496h60M120 502h90M260 492h40M350 506h70M470 496h50M560 504h60"/></g>

        <!-- spot for the 0 -->
        <text x="300" y="476" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="800" font-size="196" letter-spacing="-4" fill="none" stroke="#B3AEA6" stroke-width="2" stroke-dasharray="7 7">0</text>

        <!-- the two 4s, built and lived in -->
        <g font-family="Montserrat,Arial,sans-serif" font-weight="800" font-size="196" text-anchor="middle">
          <text x="128" y="476" fill="url(#sp404Win)">4</text>
          <text class="sp404__lit" x="128" y="476" fill="url(#sp404WinLit)">4</text>
          <text x="472" y="476" fill="url(#sp404Win)">4</text>
          <text class="sp404__lit sp404__lit--b" x="472" y="476" fill="url(#sp404WinLit2)">4</text>
        </g>

        <!-- barrier -->
        <rect x="222" y="454" width="156" height="10" rx="2" fill="url(#sp404Tape)"/>
        <path d="M232 464V476M368 464V476" stroke="#1C1B19" stroke-width="3"/>
        <!-- cones -->
        <g><path d="M200 476l9-26h6l9 26z" fill="#E88B00"/><path d="M204 464h16" stroke="#fff" stroke-width="4"/></g>
        <g><path d="M396 476l9-26h6l9 26z" fill="#E88B00"/><path d="M400 464h16" stroke="#fff" stroke-width="4"/></g>
      </svg>
      <div class="sp404__card">
        <h2>${icon('doc')}Паспорт об'єкта</h2>
        <dl>
          <dt>Об'єкт:</dt><dd>сторінка «404»</dd>
          <dt>Стадія:</dt><dd>котлован</dd>
          <dt>Рішення:</dt><dd class="is-ok">перейти на головну</dd>
        </dl>
      </div>
    </div>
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
