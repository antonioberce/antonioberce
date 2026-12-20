// Berceon · interacciones mínimas. Sin dependencias, sin cookies, sin terceros.
(() => {
  const doc = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Cabecera: filete al desplazarse
  const header = $('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('stuck', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  // La franja · Firma: una pasada de luz por la costura del símbolo. Solo al llegar a la portada
  // y cuando se señala el logo; nunca en bucle. Con movimiento reducido no se mueve nada.
  const logo = $('.site-header .wordmark');
  if (logo && $('.bz-light', logo)) {
    const sign = () => {
      if (still() || logo.classList.contains('is-signing')) return;
      logo.classList.add('is-signing');
      $('.bz-light', logo).addEventListener('animationend', () => logo.classList.remove('is-signing'), { once: true });
    };
    if (/^\/(en\/)?$/.test(location.pathname)) setTimeout(sign, 400);
    logo.addEventListener('mouseenter', sign);
    logo.addEventListener('focus', sign);
  }

  // La B de cristal: la misma firma de luz, una vez, cuando aparece.
  const art = $('.ph-art');
  if (art && $('.bz-light', art) && !still()) {
    setTimeout(() => art.classList.add('is-signing'), 600);
  }

  // La franja · Trazo de lectura: en los artículos, la franja de la cabecera avanza con la lectura.
  const prose = $('.article-head') && $('.prose');
  if (header && prose) {
    const bar = document.createElement('div');
    bar.className = 'read-progress';
    bar.setAttribute('aria-hidden', 'true');
    bar.append(document.createElement('i'));
    header.append(bar);
    const update = () => {
      const r = prose.getBoundingClientRect();
      const total = r.height - innerHeight * 0.6;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
      bar.style.setProperty('--p', p.toFixed(4));
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
  }

  // Menú de productos (escritorio)
  const trigger = $('[data-mega-trigger]');
  const mega = $('#mega');
  if (trigger && mega) {
    let timer;
    const set = (open) => {
      mega.classList.toggle('open', open);
      trigger.setAttribute('aria-expanded', String(open));
    };
    const item = trigger.parentElement;
    let hoveredAt = 0;
    trigger.addEventListener('click', () => {
      // Si acaba de abrirse al pasar el cursor, el clic no debe cerrarlo.
      if (Date.now() - hoveredAt < 400) { set(true); return; }
      set(trigger.getAttribute('aria-expanded') !== 'true');
    });
    item.addEventListener('mouseenter', () => { clearTimeout(timer); if (matchMedia('(hover: hover)').matches) { if (trigger.getAttribute('aria-expanded') !== 'true') hoveredAt = Date.now(); set(true); } });
    item.addEventListener('mouseleave', () => { timer = setTimeout(() => set(false), 140); });
    item.addEventListener('focusout', (e) => { if (!item.contains(e.relatedTarget)) set(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && trigger.getAttribute('aria-expanded') === 'true') { set(false); trigger.focus(); }
    });
    document.addEventListener('click', (e) => { if (!item.contains(e.target)) set(false); });
  }

  // Menú móvil
  const burger = $('.burger');
  const drawer = $('#drawer');
  if (burger && drawer) {
    const set = (open) => {
      drawer.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('locked', open);
      if (open) drawer.removeAttribute('inert'); else drawer.setAttribute('inert', '');
    };
    set(false);
    burger.addEventListener('click', () => set(burger.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { set(false); burger.focus(); }
    });
    matchMedia('(min-width: 60.01rem)').addEventListener('change', (e) => { if (e.matches) set(false); });
  }

  // Aparición al entrar en pantalla
  const items = $$('.reveal');
  if (items.length) {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in'));
    } else {
      const io = new IntersectionObserver((entries) => {
        for (const en of entries) if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      items.forEach((el) => io.observe(el));
    }
  }

  // Buscador del Journal
  const input = $('#journal-search');
  if (input) {
    const list = $('#search-results');
    const status = $('#search-status');
    const normal = $('#journal-list');
    let index = null;
    const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const run = async () => {
      const q = norm(input.value.trim());
      if (q.length < 2) { list.hidden = true; status.textContent = ''; if (normal) normal.hidden = false; return; }
      if (!index) {
        try { index = await (await fetch(input.dataset.index)).json(); } catch { index = []; }
      }
      const words = q.split(/\s+/);
      const hits = index.filter((p) => words.every((w) => p.k.includes(w)));
      list.innerHTML = hits.map((p) => `<li><a href="${esc(p.u)}"><strong>${esc(p.t)}</strong><span>${esc(p.c)} · ${esc(p.d)}</span></a></li>`).join('');
      list.hidden = false;
      if (normal) normal.hidden = true;
      status.textContent = hits.length ? input.dataset.found.replace('{n}', hits.length) : input.dataset.none;
    };
    input.addEventListener('input', run);
  }

  // Vista previa opcional de una demo: el marco solo se carga al desplegarla
  $$('details.demo-preview').forEach((d) => {
    d.addEventListener('toggle', () => {
      if (!d.open || !d.offsetWidth || $('iframe', d)) return;
      const frame = document.createElement('iframe');
      frame.title = d.dataset.title;
      frame.src = d.dataset.frame;
      d.append(frame);
    });
  });

  doc.classList.add('ready');
})();
