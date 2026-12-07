"""One-off importer: converts content scraped from the original stroitel-p.com
into clean JSON used by the static site generator (src/build.mjs).

Usage: python3 tools/import_content.py <scratch_dir> <out_dir>

<scratch_dir> must contain: pages/ (+index.json), objects.json, news.json, extra/ (section layouts)
Image paths are rewritten to the optimized WebP files described in src/data/images.json.
Content HTML uses the token {{root}} for the site root; the generator replaces it per page.
"""
import json, os, re, sys
from bs4 import BeautifulSoup, Comment

SCRATCH, OUT = sys.argv[1], sys.argv[2]
IMAGES = json.load(open(os.path.join(OUT, 'images.json')))
IDX = json.load(open(os.path.join(SCRATCH, 'pages/index.json')))
BASE = 'https://www.stroitel-p.com/'


def page(url):
    return BeautifulSoup(open(os.path.join(SCRATCH, 'pages', IDX[BASE + url] + '.html')).read(), 'html.parser')


def key_of(src):
    s = re.sub(r'^https?://www\.stroitel-p\.com', '', src.split('?')[0]).lstrip('/')
    s = s.replace('assets/cache_image/', '')
    s = re.sub(r'_\d+x\d+_[0-9a-f]{3}(?=\.\w+$)', '', s)
    k = re.sub(r'^assets/img/', '', s)
    return re.sub(r'\.\w+$', '', k)


def img(src):
    """Return image key if we have an optimized copy, else None."""
    k = key_of(src)
    return k if k in IMAGES else None


def clean_text(t):
    return re.sub(r'\s+', ' ', t).strip()


# ---------------------------------------------------------------- objects
CURATED = {
    # facts are taken verbatim from the original object pages (lists / status tables)
    'zhk-panorama': dict(kind='Житловий комплекс', city='Дніпро', district='Нагірний район', sale='sale',
        address='вул. Сімферопольська, 2К',
        facts=[('1008', 'квартир'), ('46,3–121 м²', 'площа квартир'), ('19–24', 'поверхи'), ('5', 'будинків бізнес-класу')],
        built='Зданий у 2017 р.'),
    'bartolomeo-resort-town': dict(kind='Житловий комплекс', city='Дніпро', district='Центр, набережна', sale='sale',
        address='вул. Набережна Перемоги, 9Б',
        facts=[('1350', 'апартаментів'), ('42,37–140,98 м²', 'площа апартаментів'), ('3,02 м', 'висота стелі'), ('6,5 га', 'тематичний парк')],
        built='Введення в експлуатацію — 1 кв. 2019 р.'),
    'zhk-pyatyij-kontinent': dict(kind='Житловий комплекс', city='Дніпро', district='ж/м Перемога', sale='sale',
        address='пр. Героїв, 1А',
        facts=[('355', 'квартир'), ('37,81–149,31 м²', 'площа квартир'), ('10–17', 'поверхів'), ('5', 'секцій')],
        built='Введення в експлуатацію — 3 кв. 2020 р.'),
    'zhk-granі': dict(kind='Житловий комплекс', city='Дніпро', district='бульвар Зоряний', sale='sale',
        address='бульвар Зоряний, 1',
        facts=[('340', 'квартир'), ('39,08–185,92 м²', 'площа квартир'), ('19 і 25', 'поверхів'), ('3,02 м', 'висота стелі')],
        built='Закінчення будівництва — 3 кв. 2020 р.'),
    'zhk-na-vul-o-gonchara': dict(kind='Житловий комплекс', city='Дніпро', district='вул. Олеся Гончара', sale='sale',
        address='вул. Олеся Гончара, 40',
        facts=[('94', 'квартири'), ('36,75–146,77 м²', 'площа квартир'), ('4 і 10', 'поверхів'), ('3,02 м', 'висота стелі')],
        built='Закінчення будівництва — 2 кв. 2022 р.'),
    'zhk-dom-na-titova': dict(kind='Житловий комплекс', city='Дніпро', district='Чечелівський район', sale='sold',
        address='вул. Титова, 17А',
        facts=[('120', 'квартир'), ('43,2–78,7 м²', 'площа квартир'), ('10', 'поверхів'), ('2,7 м', 'висота стелі')],
        built=''),
    'zhk-salyut': dict(kind='Житловий комплекс', city='Дніпро', district='ж/м Перемога', sale='sold',
        address='бульвар Слави, 2',
        facts=[('337', 'квартир'), ('47–98 м²', 'площа квартир'), ('5', 'секцій'), ('2,7 м', 'висота стелі')],
        built='Зданий у 2017 р.'),
    'zhk-na-ul-lazaryana': dict(kind='Житловий комплекс', city='Дніпро', district='вул. Лазаряна', sale='sold',
        address='вул. Лазаряна, 2',
        facts=[('186', 'квартир'), ('45,19–166,23 м²', 'площа квартир'), ('2,7 м', 'висота стелі')],
        built='Введення в експлуатацію — 4 кв. 2015 р.'),
    'zhk-na-ul-pogrebnyaka': dict(kind='Житловий комплекс', city='Дніпро', district='вул. Погребняка', sale='sold',
        address='вул. Погребняка, 10Б',
        facts=[('77', 'квартир'), ('75,66–236,27 м²', 'площа квартир'), ('2,85 м', 'висота стелі')],
        built='Введення в експлуатацію — 2 кв. 2011 р.'),
    'zhk-zhukoffskij': dict(kind='Житловий комплекс', city='Дніпро', district='вул. Василя Жуковського', sale='sold',
        address='вул. Василя Жуковського, 16-24',
        facts=[('530', 'квартир'), ('36–200 м²', 'площа квартир'), ('8', 'секцій'), ('2,8 м', 'висота стелі')],
        built='Зданий у 2017 р.'),
    'zhk-sherwood': dict(kind='Житловий комплекс', city='Київ', district='вул. Авіаконструктора Антонова', sale='sold',
        address='вул. Авіаконструктора Антонова, 2-Б',
        facts=[('263', 'квартири'), ('58,3–127 м²', 'площа квартир'), ('3,0 м', 'висота стелі'), ('150', 'машиномісць')],
        built='Введення в експлуатацію — 4 кв. 2016 р.'),
    'zhiloj-dom': dict(kind='Житловий будинок', city='Новомосковськ', district='вул. Головко', sale='sold',
        address='вул. Головко, 14',
        facts=[('53–84 м²', 'площа квартир'), ('2,7 м', 'висота стелі')],
        built=''),
}
# translations of Russian fragments left on the original Ukrainian pages
STAT_TR = {'Начало строительства': 'Початок будівництва', 'Срок окончания строительства': 'Термін закінчення будівництва',
           'Срок ввода в эксплуатацию': 'Термін введення в експлуатацію'}
LAYOUTS = {'zhk-pyatyij-kontinent': 'layouts/planirovki-pyatyij-kontinent/', 'zhk-granі': 'layouts/planirovki-zhk-grani/'}
DOCS = {'zhk-pyatyij-kontinent': 'dokumentaczіya-po-zhk-pyatij-kontinent', 'zhk-granі': 'dokumentaczіya-po-zhk-granі',
        'zhk-dom-na-titova': 'dokumentaczіya-po-zhk-budinok-na-titova'}
NEWS_CAT = {'zhk-na-vul-o-gonchara': 'rc-on-the-olesya-gonchara-street', 'zhk-pyatyij-kontinent': 'zhk-pyatyij-kontinent',
            'zhk-granі': 'zhk-granі', 'zhk-panorama': 'zhk-panorama', 'zhk-dom-na-titova': 'zhk-dom-na-titova',
            'zhk-salyut': 'zhk-salyut'}

objects = []
for o in json.load(open(os.path.join(SCRATCH, 'objects.json'))):
    slug = o['href'].split('/')[-1]
    c = CURATED[slug]
    desc = BeautifulSoup(o['desc_html'] or '', 'html.parser')
    specs, prose, extra_lists = [], [], []
    infra = []
    for el in desc.find_all(['ul', 'p']):
        if el.name == 'ul':
            items = [clean_text(li.get_text(' ')).rstrip(';.').strip() for li in el.find_all('li')]
            items = [i for i in items if i and i != 'Всього в комплексі квартир']
            if slug == 'bartolomeo-resort-town' and not infra:
                infra = items
            else:
                specs += items
        else:
            t = clean_text(el.get_text(' '))
            if not t or t.startswith('Технічні характеристики'):
                continue
            prose.append(t)
    # Sherwood: drop the outdated sentence pointing to a third-party site and future tense
    prose = [p.replace(' Вже з першого кварталу 2016 року будинок буде зданий в експлуатацію.', '')
              .replace(' Продаж квартир в ЖК Шервуд від забудовника вже почалася, з цінами та умовами продажу можна ознайомитись, відвідавши офіційний сайт самого комплексу.', '')
             for p in prose]
    prose = [p for p in prose if p]
    stat = []
    for k, v in o['stat']:
        k = STAT_TR.get(k, k).rstrip(':')
        v = v.replace('Пятый Континент', 'П’ятий Континент').replace('сдана', 'здана').replace(' эт.', ' пов.').replace('г.', 'р.')
        stat.append([k, v])
    stat = [s for s in stat if s[1] or any(x[1] for x in stat[stat.index(s) + 1:])]
    if all(not v for _, v in stat):
        stat = []
    gallery = [img(g) for g in o['gallery']]
    gallery = [g for g in gallery if g]
    cover = img(o['cover'])
    objects.append(dict(
        slug=slug, name=o['name'], subtitle=o['subtitle'], meta_title=o['title'], meta_description=o['meta'],
        kind=c['kind'], city=c['city'], district=c['district'], address=c['address'],
        full_address=f"{c['city']}, {c['address']}", sale=c['sale'], facts=c['facts'], built=c['built'],
        cover=cover, hero=gallery[0] if gallery else cover, gallery=gallery, specs=specs, infra=infra, prose=prose,
        status=stat, latlng=o['latlng'], video=[v.split('/embed/')[1].split('?')[0] for v in o['video']],
        layouts=LAYOUTS.get(slug), docs=DOCS.get(slug), news_cat=NEWS_CAT.get(slug)))

# ---------------------------------------------------------------- layouts
layouts = {
    'planirovki-pyatyij-kontinent': dict(title="Планування ЖК «П'ятий Континент»", object='zhk-pyatyij-kontinent', sections=[]),
    'planirovki-zhk-grani': dict(title='Планування ЖК «Грані»', object='zhk-granі', sections=[]),
}
for sec_slug, name, cover in [('chetvertaya-sekcziya', 'Четверта секція', '5c/3'), ('pyataya-sekcziya', "П'ята секція", '5c/2'),
                              ('parking', 'Паркінг та комерція', '5c/5')]:
    h = open(os.path.join(SCRATCH, 'extra', f'layouts_planirovki-pyatyij-kontinent_{sec_slug}.html')).read()
    plans = []
    for m in re.findall(r'assets/img/5c/layouts/ua/[^"\']+\.jpg', h):
        k = img(m)
        if k and k not in plans and '_small' not in m:
            plans.append(k)
    layouts['planirovki-pyatyij-kontinent']['sections'].append(dict(slug=sec_slug, name=name, cover=cover, plans=plans))
s = page('layouts/planirovki-zhk-grani')
plans = []
for a in s.select('a[href]'):
    k = img(a['href']) if a['href'].endswith('.jpg') else None
    if k and k not in plans:
        plans.append(k)
layouts['planirovki-zhk-grani']['sections'].append(dict(slug='', name='Усі поверхи', cover=None, plans=plans))

# ---------------------------------------------------------------- documentation
docs = []
for slug, title in [('zagalnі-dokumenti-zabudovnika-stroїtel-p', 'Загальні документи забудовника «Строїтель-П»'),
                    ('dokumentaczіya-po-zhk-pyatij-kontinent', "Документація по ЖК «П'ятий Континент»"),
                    ('dokumentaczіya-po-zhk-granі', 'Документація по ЖК «Грані»'),
                    ('dokumentaczіya-po-zhk-budinok-na-titova', 'Документація по ЖК «Будинок на Титова»')]:
    s = page('company/documentation/' + slug)
    files = []
    for a in s.select('a[href]'):
        if '/doc/' in a['href']:
            k = img(a['href'])
            if k and k not in files:
                files.append(k)
    obj = {v: k for k, v in DOCS.items()}.get(slug)
    docs.append(dict(slug=slug, title=title, object=obj, files=files))

# ---------------------------------------------------------------- company: certificates & values
s = page('company')
certs = []
for a in s.select('a[href*="cert_"]'):
    im = a.find('img')
    k = img(a['href'])
    alt = im.get('alt', '') if im else ''
    alt = {'Выбор Украины 2016 года': 'Вибір України 2016 року', 'Предприятие 2010 года': 'Підприємство 2010 року',
           'Предприятие 2011 года': 'Підприємство 2011 року', 'Предприятие 2012 года': 'Підприємство 2012 року',
           'Предприятие 2013 года': 'Підприємство 2013 року'}.get(alt, alt)
    certs.append(dict(img=k, title=alt))
values = []
for im in s.select('img'):
    src = im.get('src', '')
    if '_1000x0_' in src:
        values.append(dict(img=img(src), title=im.get('alt')))

# ---------------------------------------------------------------- policy
s = page('policy')
pc = s.select_one('.article-page__content')
for t in pc.find_all(True):
    for a in ('style', 'class', 'dir', 'align'):
        if t.has_attr(a):
            del t[a]
policy_html = pc.decode_contents().strip()

# ---------------------------------------------------------------- news
CAT_LABEL = {'novosti-kompanii': 'Новини компанії', 'articles': 'Корисні статті',
             'rc-on-the-olesya-gonchara-street': 'ЖК на вул. Олеся Гончара', 'zhk-pyatyij-kontinent': "ЖК П'ятий Континент",
             'zhk-granі': 'ЖК Грані', 'zhk-panorama': 'ЖК Панорама', 'zhk-dom-na-titova': 'ЖК Будинок на Титова',
             'zhk-salyut': 'ЖК Салют'}
YT = re.compile(r'youtube(?:-nocookie)?\.com/embed/([\w-]+)')


def clean_content(html):
    soup = BeautifulSoup(html, 'html.parser')
    for c in soup.find_all(string=lambda t: isinstance(t, Comment)):
        c.extract()
    for t in soup.find_all(True):
        for a in ('style', 'class', 'dir', 'align', 'id', 'width', 'height', 'frameborder', 'targer'):
            if t.has_attr(a) and not (t.name == 'iframe' and a in ('width', 'height')):
                del t[a]
    for d in soup.find_all(['div', 'span']):
        d.unwrap()
    # iframes -> youtube facade
    for f in soup.find_all('iframe'):
        m = YT.search(f.get('src', ''))
        if m:
            f.replace_with(BeautifulSoup(f'<div class="yt" data-yt="{m.group(1)}"></div>', 'html.parser'))
        else:
            f.decompose()
    for v in soup.find_all('video'):
        src = v.get('src', '')
        poster = v.get('poster')
        pk = img(poster) if poster else None
        new = f'<video class="content-video" controls preload="none" src="{BASE}{src}"' + \
              (f' poster="{{{{root}}}}img/{IMAGES[pk]["path"]}.webp"' if pk else '') + '></video>'
        v.replace_with(BeautifulSoup(new, 'html.parser'))
    for i in soup.find_all('img'):
        k = img(i.get('src', ''))
        if not k:
            i.decompose()
            continue
        i.attrs = {'data-key': k, 'alt': i.get('alt', '')}
    for a in soup.find_all('a'):
        h = a.get('href', '')
        if h.startswith(BASE):
            h = h[len(BASE):]
        if h.startswith('/'):
            h = h[1:]
        if not re.match(r'^(https?:|mailto:|tel:|#)', h) and h:
            path = h.strip('./')
            a['href'] = '{{root}}' + (path + '/' if path else '')
        elif h.startswith('http'):
            a['target'] = '_blank'
            a['rel'] = 'noopener'
    # paragraphs that only wrap an image -> unwrap
    for p in soup.find_all('p'):
        if p.find('img') and not clean_text(p.get_text()):
            p.unwrap()
    for p in soup.find_all(['p', 'h2', 'h3']):
        if not clean_text(p.get_text()) and not p.find(['img', 'video']) and not p.find(class_='yt'):
            p.decompose()
    for br in soup.find_all('br'):
        if br.parent is soup:
            br.decompose()
    out = str(soup)
    # group consecutive images into photo grids
    out = re.sub(r'(?:\s*<img [^>]+/?>\s*){2,}', lambda m: '<div class="photo-grid">' + m.group(0) + '</div>', out)
    return out.strip()


news = []
for o in json.load(open(os.path.join(SCRATCH, 'news.json'))):
    d = o['date']
    iso = f'{d[6:10]}-{d[3:5]}-{d[0:2]}' if re.match(r'\d\d\.\d\d\.\d{4}', d) else ''
    content = clean_content(o['content'])
    cover = img(o['cover']) if o['cover'] else None
    keys = re.findall(r'data-key="([^"]+)"', content)
    plain = clean_text(BeautifulSoup(content, 'html.parser').get_text(' '))
    news.append(dict(cat=o['cat'], slug=o['slug'], title=o['title'], sub=o['sub'], date=d, iso=iso,
                     cover=cover or (keys[0] if keys else None), content=content,
                     excerpt=(o['sub'] or plain)[:220], photos=len(keys), meta_title=o['mtitle'],
                     meta_description=o['meta'] or o['sub'] or plain[:160]))

# ---------------------------------------------------------------- write
def dump(name, data):
    json.dump(data, open(os.path.join(OUT, name), 'w'), ensure_ascii=False, indent=1)

dump('objects.json', objects)
dump('layouts.json', layouts)
dump('docs.json', docs)
dump('news.json', dict(categories=CAT_LABEL, items=news))
dump('company.json', dict(certs=certs, values=values))
open(os.path.join(OUT, 'policy.html'), 'w').write(policy_html)
print('objects', len(objects), 'news', len(news), 'docs', len(docs), 'certs', len(certs), 'values', len(values))
