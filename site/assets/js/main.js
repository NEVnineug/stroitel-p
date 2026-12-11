/* Строїтель-П — site interactions (vanilla JS, no dependencies) */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- header */
  const hdr = $('[data-hdr]');
  const burger = $('.burger');
  const onScroll = () => hdr && hdr.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const setNav = (open) => {
    hdr.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
    document.body.classList.toggle('nav-open', open);
  };
  burger && burger.addEventListener('click', () => setNav(!hdr.classList.contains('is-open')));
  $$('.nav__toggle').forEach((b) => b.addEventListener('click', () => {
    const item = b.closest('.nav__item');
    const open = !item.classList.contains('is-open');
    $$('.nav__item.is-open').forEach((i) => { if (i !== item) { i.classList.remove('is-open'); $('.nav__toggle', i).setAttribute('aria-expanded', 'false'); } });
    item.classList.toggle('is-open', open);
    b.setAttribute('aria-expanded', String(open));
  }));
  $$('.nav a').forEach((a) => a.addEventListener('click', () => setNav(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && hdr && hdr.classList.contains('is-open')) { setNav(false); burger.focus(); }
  });
  window.matchMedia('(min-width: 1180px)').addEventListener('change', (m) => { if (m.matches) setNav(false); });

  /* ---------------------------------------------------------------- modals */
  let lastFocus = null;
  const openModal = (name, subject) => {
    const dlg = document.getElementById(`modal-${name}`);
    if (!dlg || typeof dlg.showModal !== 'function') return false;
    lastFocus = document.activeElement;
    const form = $('form', dlg);
    if (form) {
      resetForm(form);
      const subj = $('[name="form_subject"]', form);
      if (subj) subj.value = subject || subj.defaultValue;
    }
    setNav(false);
    dlg.showModal();
    document.body.classList.add('modal-open');
    const first = $('.field__input', dlg);
    if (first && window.matchMedia('(pointer: fine)').matches) setTimeout(() => first.focus(), 50);
    return true;
  };
  $$('dialog.modal').forEach((dlg) => {
    dlg.addEventListener('close', () => { document.body.classList.remove('modal-open'); lastFocus && lastFocus.focus && lastFocus.focus(); });
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    $$('[data-close]', dlg).forEach((b) => b.addEventListener('click', () => dlg.close()));
  });
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-modal]');
    if (!t) return;
    e.preventDefault();
    if (!openModal(t.dataset.modal, t.dataset.subject)) {
      const f = $('.contact form, form[data-lead-form]');
      f && f.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    }
  });

  /* ---------------------------------------------------------------- forms */
  const digits = (v) => v.replace(/\D/g, '');
  const formatPhone = (value) => {
    let d = digits(value);
    if (!d) return '';
    if (d.startsWith('380')) d = d.slice(2);
    else if (d.startsWith('80')) d = d.slice(1);
    else if (!d.startsWith('0')) d = '0' + d;
    d = d.slice(0, 10); // 0XXXXXXXXX
    let out = '+38 (' + d.slice(0, 3);
    if (d.length >= 3) out += ') ' + d.slice(3, 6);
    if (d.length >= 6) out += '-' + d.slice(6, 8);
    if (d.length >= 8) out += '-' + d.slice(8, 10);
    return out;
  };
  $$('[data-phone]').forEach((inp) => {
    inp.addEventListener('focus', () => {
      if (inp.value) return;
      inp.value = '+38 (0';
      // a click places the caret after focus fires: move it past the prefix afterwards
      setTimeout(() => { const n = inp.value.length; inp.setSelectionRange(n, n); }, 0);
    });
    inp.addEventListener('blur', () => { if (digits(inp.value).length <= 3) inp.value = ''; });
    inp.addEventListener('input', () => {
      const atEnd = inp.selectionStart === inp.value.length;
      inp.value = formatPhone(inp.value);
      if (atEnd) inp.setSelectionRange(inp.value.length, inp.value.length);
    });
  });
  const validate = (form) => {
    let ok = true;
    $$('.field', form).forEach((f) => {
      const inp = $('.field__input', f);
      if (!inp || !inp.required) return;
      let valid = inp.value.trim().length >= 2;
      if (inp.type === 'tel') valid = digits(inp.value).length === 12;
      f.classList.toggle('is-invalid', !valid);
      inp.setAttribute('aria-invalid', String(!valid));
      const err = $('.field__error', f);
      if (err) { err.id = err.id || `${inp.id}-err`; inp.setAttribute('aria-describedby', err.id); }
      if (!valid && ok) { inp.focus(); ok = false; }
    });
    return ok;
  };
  function resetForm(form) {
    form.classList.remove('is-sent');
    const st = $('.lform__status', form); st.textContent = ''; st.className = 'lform__status';
    $$('.field', form).forEach((f) => f.classList.remove('is-invalid'));
  }
  $$('[data-lead-form]').forEach((form) => {
    $$('.field__input', form).forEach((inp) => inp.addEventListener('input', () => {
      const f = inp.closest('.field');
      if (f.classList.contains('is-invalid')) f.classList.remove('is-invalid');
    }));
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = $('.lform__status', form);
      const btn = $('.lform__submit', form);
      if (!validate(form)) return;
      if ($('[name="website"]', form).value) return; // honeypot
      btn.classList.add('is-loading'); btn.disabled = true;
      status.className = 'lform__status'; status.textContent = '';
      const data = new FormData(form);
      data.delete('website');
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 15000);
      try {
        const res = await fetch(form.action, { method: 'POST', body: data, signal: ctrl.signal });
        if (!res.ok) throw new Error(String(res.status));
        form.classList.add('is-sent');
        status.classList.add('is-ok');
        status.innerHTML = '<b>Дякуємо, заявку отримано!</b><br>Менеджер зв’яжеться з вами найближчим часом.';
        form.reset();
        window.dataLayer && window.dataLayer.push({ event: 'lead', form_subject: data.get('form_subject') });
      } catch (err) {
        status.classList.add('is-err');
        status.innerHTML = 'Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте: <a href="tel:+380662211122">+38 (066) 22-111-22</a>.';
      } finally {
        clearTimeout(timer);
        btn.classList.remove('is-loading'); btn.disabled = false;
      }
    });
  });

  /* ---------------------------------------------------------------- lightbox */
  const lb = $('[data-lightbox]');
  if (lb) {
    const lbImg = $('[data-lb-img]', lb), cap = $('[data-lb-caption]', lb), cnt = $('[data-lb-counter]', lb);
    let items = [], idx = 0, opener = null;
    const show = (i) => {
      idx = (i + items.length) % items.length;
      const a = items[idx];
      lb.classList.add('is-loading');
      const im = new Image();
      im.onload = im.onerror = () => { lbImg.src = a.href; lb.classList.remove('is-loading'); };
      im.src = a.href;
      lbImg.alt = ($('img', a) || {}).alt || '';
      cap.textContent = a.dataset.caption || lbImg.alt;
      cnt.textContent = items.length > 1 ? `${idx + 1} / ${items.length}` : '';
      $('[data-lb-prev]', lb).hidden = $('[data-lb-next]', lb).hidden = items.length < 2;
      [idx + 1, idx - 1].forEach((j) => { const n = items[(j + items.length) % items.length]; if (n) new Image().src = n.href; });
    };
    const open = (group, i, from) => {
      items = $$(`[data-lb="${CSS.escape(group)}"]`);
      if (!items.length) return;
      opener = from || document.activeElement;
      lb.hidden = false;
      document.body.classList.add('modal-open');
      show(i);
      $('[data-lb-close]', lb).focus();
    };
    const close = () => { lb.hidden = true; lbImg.removeAttribute('src'); document.body.classList.remove('modal-open'); opener && opener.focus && opener.focus(); };
    document.addEventListener('click', (e) => {
      const a = e.target.closest('[data-lb]');
      if (a) { e.preventDefault(); open(a.dataset.lb, $$(`[data-lb="${CSS.escape(a.dataset.lb)}"]`).indexOf(a), a); return; }
      const all = e.target.closest('[data-lb-open]');
      if (all) open(all.dataset.lbOpen, 0, all);
    });
    $('[data-lb-close]', lb).addEventListener('click', close);
    $('[data-lb-prev]', lb).addEventListener('click', () => show(idx - 1));
    $('[data-lb-next]', lb).addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', (e) => { if (e.target.classList.contains('lightbox__stage')) close(); });
    document.addEventListener('keydown', (e) => {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(idx - 1);
      else if (e.key === 'ArrowRight') show(idx + 1);
      else if (e.key === 'Tab') { // keep focus inside
        const f = $$('button:not([hidden])', lb);
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    let sx = 0, sy = 0;
    lb.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(idx + (dx < 0 ? 1 : -1));
      else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) close();
    });
  }

  /* ---------------------------------------------------------------- home: sale index */
  const rows = $$('[data-sale-idx]');
  if (rows.length) {
    const imgs = $$('[data-sale-img]');
    const activate = (i) => {
      rows.forEach((r, j) => r.classList.toggle('is-active', j === i));
      imgs.forEach((im, j) => im.classList.toggle('is-active', j === i));
    };
    rows.forEach((r, i) => { r.addEventListener('mouseenter', () => activate(i)); r.addEventListener('focusin', () => activate(i)); });
    activate(0);
  }

  /* ---------------------------------------------------------------- home: hero slideshow */
  const heroEl = $('[data-hero]');
  if (heroEl) {
    const slides = $$('[data-hero-slide]', heroEl), picks = $$('[data-hero-pick]', heroEl);
    const T = 6500;
    let cur = 0, timer = null, visible = true, hovering = false;
    const go = (i) => {
      cur = (i + slides.length) % slides.length;
      slides.forEach((s, j) => s.classList.toggle('is-active', j === cur));
      picks.forEach((p) => p.classList.remove('is-active'));
      void heroEl.offsetWidth; // restart the progress bar animation
      picks[cur].classList.add('is-active');
      const ol = picks[cur].closest('ol');
      if (ol.scrollWidth > ol.clientWidth + 4) ol.scrollTo({ left: picks[cur].parentElement.offsetLeft - 8, behavior: reduced ? 'auto' : 'smooth' });
    };
    const stop = () => { clearInterval(timer); timer = null; heroEl.dataset.paused = ''; };
    const play = () => {
      if (reduced || hovering || !visible || document.hidden) return stop();
      clearInterval(timer); delete heroEl.dataset.paused;
      go(cur);
      timer = setInterval(() => go(cur + 1), T);
    };
    heroEl.style.setProperty('--hero-t', `${T}ms`);
    picks.forEach((p, i) => {
      const enter = () => { hovering = true; stop(); go(i); };
      p.addEventListener('mouseenter', enter);
      p.addEventListener('focus', enter);
    });
    const picker = $('.hero__picker', heroEl);
    const leave = () => { hovering = false; play(); };
    picker.addEventListener('mouseleave', leave);
    picker.addEventListener('focusout', (e) => { if (!picker.contains(e.relatedTarget)) leave(); });
    document.addEventListener('visibilitychange', play);
    if ('IntersectionObserver' in window) new IntersectionObserver(([en]) => { visible = en.isIntersecting; play(); }, { threshold: .25 }).observe(heroEl);
    if (reduced) heroEl.dataset.paused = ''; else play();
  }

  /* ---------------------------------------------------------------- spotlight hover on cards */
  if (window.matchMedia('(hover: hover)').matches) {
    document.addEventListener('pointermove', (e) => {
      const el = e.target.closest && e.target.closest('[data-spot]');
      if (!el) return;
      const b = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - b.left}px`);
      el.style.setProperty('--my', `${e.clientY - b.top}px`);
    }, { passive: true });
  }

  /* ---------------------------------------------------------------- timeline scroller */
  const tl = $('[data-tl]');
  if (tl) {
    const step = () => (tl.querySelector('.tl__item') || {}).offsetWidth || 280;
    $('[data-tl-prev]') && $('[data-tl-prev]').addEventListener('click', () => tl.scrollBy({ left: -step() * 2, behavior: reduced ? 'auto' : 'smooth' }));
    $('[data-tl-next]') && $('[data-tl-next]').addEventListener('click', () => tl.scrollBy({ left: step() * 2, behavior: reduced ? 'auto' : 'smooth' }));
  }

  /* ---------------------------------------------------------------- objects: filter + map */
  const grid = $('[data-ogrid]');
  if (grid) {
    const cards = $$('.ocard', grid);
    const empty = $('[data-ogrid-empty]');
    let current = 'all';
    const applyFilter = (f) => {
      current = f;
      let n = 0;
      cards.forEach((c) => { const show = f === 'all' || c.dataset.sale === f; c.hidden = !show; if (show) n++; });
      empty.hidden = n > 0;
      $$('[data-filter]').forEach((b) => { const on = b.dataset.filter === f; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', String(on)); });
      if (map) drawMarkers();
      history.replaceState(null, '', f === 'all' ? location.pathname : `${location.pathname}#${f}`);
    };
    $$('[data-filter]').forEach((b) => b.addEventListener('click', () => applyFilter(b.dataset.filter)));

    let map = null, layer = null;
    const mapWrap = $('[data-objmap]');
    const canvas = $('#objmap');
    const points = canvas ? JSON.parse(canvas.dataset.points) : [];
    const root = (document.querySelector('link[rel="stylesheet"][href*="assets/css"]').getAttribute('href').split('assets/css')[0]);
    const loadLeaflet = () => new Promise((res, rej) => {
      if (window.L) return res();
      const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = `${root}assets/vendor/leaflet/leaflet.css`; document.head.appendChild(css);
      const s = document.createElement('script'); s.src = `${root}assets/vendor/leaflet/leaflet.js`; s.onload = res; s.onerror = rej; document.head.appendChild(s);
    });
    const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    function drawMarkers() {
      if (layer) layer.remove();
      layer = window.L.featureGroup();
      points.filter((p) => current === 'all' || p.s === current).forEach((p) => {
        const icon = window.L.divIcon({ className: '', html: `<div class="mpin${p.s === 'sale' ? ' mpin--sale' : ''}"></div>`, iconSize: [30, 30], iconAnchor: [15, 30], popupAnchor: [0, -28] });
        window.L.marker(p.ll, { icon, title: p.n, keyboard: true })
          .bindPopup(`<div class="mpop"><img src="${p.i}" alt=""><div class="mpop__b"><b>${esc(p.n)}</b><span>${esc(p.a)}</span><a href="${p.u}">Детальніше →</a></div></div>`)
          .addTo(layer);
      });
      layer.addTo(map);
      const dnipro = points.filter((p) => p.ll[0] < 49 && (current === 'all' || p.s === current));
      const b = window.L.latLngBounds((dnipro.length ? dnipro : points).map((p) => p.ll));
      map.fitBounds(b, { padding: [40, 40], maxZoom: 15 });
    }
    const setView = async (v) => {
      $$('[data-view]').forEach((b) => { const on = b.dataset.view === v; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
      mapWrap.hidden = v !== 'map';
      if (v === 'map') {
        try {
          await loadLeaflet();
          if (!map) {
            map = window.L.map(canvas, { scrollWheelZoom: false });
            window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap' }).addTo(map);
          }
          map.invalidateSize();
          drawMarkers();
        } catch (e) { canvas.innerHTML = '<p style="padding:2rem">Не вдалося завантажити карту.</p>'; }
      }
    };
    $$('[data-view]').forEach((b) => b.addEventListener('click', () => setView(b.dataset.view)));
    const h = location.hash.replace('#', '');
    if (h === 'sale' || h === 'sold') applyFilter(h);
  }

  /* ---------------------------------------------------------------- object sub-navigation (scroll spy) */
  const subnav = $('[data-subnav]');
  if (subnav && 'IntersectionObserver' in window) {
    const links = $$('a', subnav);
    const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((l) => l.classList.remove('is-active'));
          const a = map.get(en.target.id);
          if (a) { a.classList.add('is-active'); const ul = a.closest('ul'); ul.scrollLeft = a.offsetLeft - ul.clientWidth / 2 + a.offsetWidth / 2; }
        }
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    map.forEach((a, id) => { const s = document.getElementById(id); s && io.observe(s); });
  }

  /* ---------------------------------------------------------------- map & video facades */
  document.addEventListener('click', (e) => {
    const m = e.target.closest('[data-map-load]');
    if (m) {
      const box = m.closest('[data-map-src]');
      const f = document.createElement('iframe');
      f.src = box.dataset.mapSrc; f.title = 'Карта'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
      box.appendChild(f); box.classList.add('is-loaded');
      return;
    }
    const y = e.target.closest('.yt__btn');
    if (y) {
      const box = y.closest('[data-yt]');
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(box.dataset.yt)}?autoplay=1&rel=0`;
      f.title = 'YouTube відео'; f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture'; f.allowFullscreen = true;
      box.innerHTML = ''; box.appendChild(f);
      return;
    }
    const c = e.target.closest('[data-copy]');
    if (c && navigator.clipboard) {
      navigator.clipboard.writeText(c.dataset.copy).then(() => {
        c.classList.add('is-copied'); c.setAttribute('aria-label', 'Посилання скопійовано');
        setTimeout(() => { c.classList.remove('is-copied'); c.setAttribute('aria-label', 'Скопіювати посилання'); }, 2000);
      });
    }
  });

  /* ---------------------------------------------------------------- reveal on scroll */
  // common blocks below the first screen fade/slide in; above-the-fold content is never hidden
  const AUTO = '.shead, .ocard, .ncard, .seccard, .why__item, .why__fact, .invest__grid li, .story__block, .about__media, .sale__row, .sale__visual, .tl__item, .linkcard, .ledger__item, .values__media, .values__list li, .checklist li, .benefits li, .award, .ccard, .pf__row, .specs li, .status__row, .plans .lb, .docgrid .lb, .quote, .mapbox, .formcard, .contact__form, .oside__card, .ogal';
  if (!reduced) $$(AUTO).forEach((el) => { if (el.getBoundingClientRect().top > window.innerHeight) el.setAttribute('data-reveal', ''); });
  $$('.why__item, .why__fact, .invest__grid li, .linkcard, .story__block, .checklist li, .ledger__item, .benefits li, .ccard, .seccard').forEach((el) => el.setAttribute('data-spot', ''));
  const reveal = $$('[data-reveal]');
  if (reveal.length && 'IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting || en.boundingClientRect.top < 0) {
          const sib = Array.from(en.target.parentElement.children).filter((x) => x.hasAttribute('data-reveal'));
          en.target.style.transitionDelay = `${Math.min(sib.indexOf(en.target), 6) * 80}ms`;
          en.target.classList.add('is-in');
          // hand the element back to its own transitions once it has arrived
          setTimeout(() => { en.target.removeAttribute('data-reveal'); en.target.classList.remove('is-in'); en.target.style.transitionDelay = ''; }, 1400);
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveal.forEach((el) => io.observe(el));
  } else reveal.forEach((el) => el.classList.add('is-in'));

  /* ---------------------------------------------------------------- search */
  const results = $('[data-search-results]');
  if (results) {
    const input = $('[data-search-input]'), meta = $('[data-search-meta]'), form = $('[data-search-form]');
    const root = results.dataset.root;
    let index = null;
    const norm = (s) => s.toLowerCase().replace(/[’'`ʼ]/g, '').replace(/ё/g, 'е');
    const hl = (text, terms) => {
      let out = text.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
      terms.forEach((t) => { if (t.length > 1) out = out.replace(new RegExp(`(${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'ig'), '<mark>$1</mark>'); });
      return out;
    };
    const run = async () => {
      const q = input.value.trim();
      const url = new URL(location.href); q ? url.searchParams.set('q', q) : url.searchParams.delete('q'); history.replaceState(null, '', url);
      if (q.length < 2) { results.innerHTML = ''; meta.textContent = 'Введіть щонайменше 2 символи.'; return; }
      if (!index) { meta.textContent = 'Завантаження…'; index = await fetch(results.dataset.index).then((r) => r.json()); }
      const terms = norm(q).split(/\s+/).filter(Boolean);
      const scored = index.map((it) => {
        const t = norm(it.t), body = norm(`${it.d} ${it.x}`);
        let s = 0;
        for (const term of terms) { if (t.includes(term)) s += 10; else if (body.includes(term)) s += 2; else return null; }
        if (it.k === 'Житловий комплекс' || it.k === 'Сторінка') s += 5;
        return { it, s };
      }).filter(Boolean).sort((a, b) => b.s - a.s).slice(0, 40);
      meta.textContent = scored.length ? `Знайдено: ${scored.length}${scored.length === 40 ? '+' : ''}` : 'Нічого не знайдено. Спробуйте інший запит.';
      results.innerHTML = scored.map(({ it }) => `<li><a href="${root}${it.u}"><small>${hl(it.k || '', [])}</small><b>${hl(it.t, terms)}</b><span>${hl(it.d || '', terms)}</span></a></li>`).join('');
    };
    let tmr;
    input.addEventListener('input', () => { clearTimeout(tmr); tmr = setTimeout(run, 180); });
    form.addEventListener('submit', (e) => { e.preventDefault(); run(); });
    const q0 = new URL(location.href).searchParams.get('q');
    if (q0) { input.value = q0; run(); } else input.focus();
  }
})();
