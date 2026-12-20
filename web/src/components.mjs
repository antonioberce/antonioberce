// Componentes reutilizables (plantillas de cadena). Sin dependencias.

export const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const BANDS = (top = 'currentColor') => `<path fill="${top}" d="M3 73 L43 33 Q57 19 74 19 H111 Q113 19 112 22 Q104 43 84 44 H73 Q55 44 43 57 L32 68 Q25 75 14 75 H4 Q2 75 3 73Z"/><path fill="#157F83" d="M15 99 L58 58 Q70 47 86 47 H111 Q113 47 111 50 L82 84 Q68 100 48 100 H16 Q14 100 15 99Z"/><path fill="#F1E9DD" d="M42 75 L58 59 Q70 47 86 47 H111 Q106 56 94 58 H79 Q62 58 51 68Z"/>`;

export const symbol = (top) => `<svg viewBox="0 0 116 119" aria-hidden="true" focusable="false">${BANDS(top)}</svg>`;

export const wordmark = ({ href, product, label, tag = 'a' } = {}) => {
  const inner = `${symbol()}<span>Berceon</span>${product ? `<span class="prod">${esc(product)}</span>` : ''}`;
  return href
    ? `<a class="wordmark" href="${href}" aria-label="${esc(label || 'Berceon')}">${inner}</a>`
    : `<${tag === 'a' ? 'span' : tag} class="wordmark">${inner}</${tag === 'a' ? 'span' : tag}>`;
};

// Estado de cada línea (única fuente) y demos públicas (solo datos ficticios).
export const STATUS = { desk: 'functional', core: 'prototype', docs: 'prototype', flow: 'prototype', insights: 'future', labs: 'future' };
export const DEMOS = { core: 'https://core.berceon.es/', flow: 'https://flow.berceon.es/', desk: 'https://desk-demo.berceon.es/' };

export const mono = (letter, size = '') => `<span class="mono ${size}" aria-hidden="true">${esc(letter)}</span>`;

export const pill = (status, c) => `<span class="pill ${status}">${esc(c.status[status])}</span>`;

export const arrow = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>`;
export const arrowOut = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg>`;
export const chevron = `<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5L6 8l3.5-3.5"/></svg>`;
export const searchIcon = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/></svg>`;

export const btn = (label, href, { ghost = false, out = false } = {}) =>
  `<a class="btn${ghost ? ' ghost' : ''}" href="${href}"${out ? ' rel="noopener"' : ''}>${esc(label)}${ghost ? '' : arrow}</a>`;
export const demoBtn = (c, key, { ghost = false } = {}) =>
  `<a class="btn${ghost ? ' ghost' : ''}" href="${DEMOS[key]}" target="_blank" rel="noopener" aria-label="${esc(c.demo.aria.replace('{p}', c.products[key].name))}">${esc(c.demo.cta)}${ghost ? '' : arrow}</a>`;
export const link = (label, href, { out = false } = {}) =>
  `<a class="link" href="${href}"${out ? ' rel="noopener"' : ''}>${esc(label)}${out ? arrowOut : arrow}</a>`;

export const head = ({ kicker, title, lead, level = 2, center = false }) => `
<div class="head${center ? ' center' : ''} reveal">
  ${kicker ? `<p class="kicker">${esc(kicker)}</p>` : ''}
  <h${level}>${title}</h${level}>
  ${lead ? `<p class="lead">${lead}</p>` : ''}
</div>`;

export const productName = (name) => `Berceon <span class="w">${esc(name)}</span>`;

/* ---------- Visuales propios ---------- */

export const miniTasks = (v) => `
<div class="mini-tasks" aria-hidden="true">
  ${v.tasks.map(([txt, time, done]) => `<div class="mini-task${done ? ' done' : ''}"><i></i><span>${esc(txt)}</span><time>${esc(time)}</time></div>`).join('')}
</div>`;

export const miniFlow = (v) => `
<div class="mini-flow" aria-hidden="true">
  ${v.flow.map((s, i) => `${i ? '<i></i>' : ''}<b${i === 1 ? ' class="k"' : ''}>${esc(s)}</b>`).join('')}
</div>`;

export const miniDoc = (v) => `
<div class="mini-doc" aria-hidden="true">
  <div class="sheet"><i></i><i></i><i></i><i></i></div>
  <dl>${v.doc.map(([k, val]) => `<div><dt>${esc(k)}</dt><dd>${esc(val)}</dd></div>`).join('')}</dl>
</div>`;

export const ecosystem = (c, v) => `
<figure class="eco reveal" style="--d:.1s" aria-label="${esc(v.aria)}">
  <svg class="eco-bands" viewBox="0 0 116 119" aria-hidden="true">${BANDS('#F7F5F0')}</svg>
  <div class="eco-top">
    <span class="wordmark">${symbol('#F7F5F0')}<span>Berceon</span></span>
    <span class="t">${esc(v.title)}</span>
  </div>
  <div class="eco-main">
    <a class="eco-tile wide" href="${c.routes.desk}">
      <header><strong>${mono('D', 'sm')}Berceon Desk</strong>${pill(STATUS.desk, c)}</header>
      ${miniTasks(v)}
    </a>
    <a class="eco-tile" href="${c.routes.core}">
      <header><strong>${mono('C', 'sm')}Core</strong>${pill(STATUS.core, c)}</header>
      ${miniFlow(v)}
      <p>${esc(v.coreNote)}</p>
    </a>
    <a class="eco-tile" href="${c.routes.docs}">
      <header><strong>${mono('D', 'sm')}Docs</strong>${pill(STATUS.docs, c)}</header>
      ${miniDoc(v)}
    </a>
  </div>
  <div class="eco-rail">
    ${v.rail.map(([n, d, on]) => `<div class="eco-chip${on ? ' on' : ''}"><strong>${esc(n)}</strong><span>${esc(d)}</span></div>`).join('')}
  </div>
</figure>`;

export const deskWindow = (v) => `
<div class="window" role="img" aria-label="${esc(v.aria)}">
  <div class="window-bar"><span class="dots"><i></i><i></i><i></i></span><span class="wordmark">${symbol()}<span>Berceon</span><span class="prod">Desk</span></span><span class="who">${esc(v.who)}</span></div>
  <div class="desk">
    <div class="desk-side">
      ${v.nav.map((n, i) => `<span${i === 0 ? ' class="on"' : ''}>${esc(n)}</span>`).join('')}
      <div class="vh">${esc(v.areasTitle)}</div>
      ${v.areas.map((n) => `<span>${esc(n)}</span>`).join('')}
    </div>
    <div class="desk-main">
      <header><strong>${esc(v.today)}</strong><span>${esc(v.date)}</span></header>
      <div class="vh">${esc(v.prioTitle)} <b>${esc(v.prioCount)}</b></div>
      <div class="mini-tasks">${v.tasks.map(([txt, time, done]) => `<div class="mini-task${done ? ' done' : ''}"><i></i><span>${esc(txt)}</span><time>${esc(time)}</time></div>`).join('')}</div>
      <div class="vh">${esc(v.dayTitle)}</div>
      <div class="desk-blocks">${v.blocks.map(([n, h], i) => `<div class="desk-block${i ? ' b' : ''}"><strong>${esc(n)}</strong><span>${esc(h)}</span></div>`).join('')}</div>
      <div class="vh">${esc(v.goalTitle)}</div>
      <div class="desk-goal"><div><strong>${esc(v.goal)}</strong><span>${esc(v.goalSteps)}</span></div><span class="bar"><i></i></span></div>
    </div>
  </div>
</div>`;

export const coreArch = (v) => `
<div class="arch" role="img" aria-label="${esc(v.aria)}">
  ${v.layers.map((L) => `
  <div class="arch-layer">
    <div class="vh">${esc(L.title)}</div>
    <div class="arch-row">${L.nodes.map(([n, s, cls]) => `<div class="arch-node ${cls || ''}">${esc(n)}${s ? `<small>${esc(s)}</small>` : ''}</div>`).join('')}</div>
  </div>`).join('')}
</div>`;

export const docFlow = (v) => `
<div class="docflow" role="img" aria-label="${esc(v.aria)}">
  <div class="paper">
    <header><b>${esc(v.paperTitle)}</b><span>${v.paperMeta.map(esc).join('<br>')}</span></header>
    ${v.lines.map(([k, val, hl]) => `<div class="ln${hl ? ' hl' : ''}"><span>${esc(k)}</span><b>${esc(val)}</b></div>`).join('')}
    <div class="bars"><i></i><i></i><i></i></div>
  </div>
  <div class="docflow-arrow"><svg viewBox="0 0 36 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 8h33M28 2l6 6-6 6"/></svg><span>${esc(v.arrow)}</span></div>
  <div class="fields">
    <div class="vh">${esc(v.fieldsTitle)}</div>
    <div class="fl">${v.fields.map(([k, val, st]) => `<div><span class="dt">${esc(k)}</span><span class="dd">${esc(val)}</span><span class="${st}">${esc(v.states[st])}</span></div>`).join('')}</div>
    <p>${esc(v.fieldsNote)}</p>
  </div>
</div>`;

export const cta = (c, t) => `
<section class="section dark cta">
  <div class="wrap grid">
    <div class="cta-a reveal">
      <p class="kicker">${esc(t.kicker)}</p>
      <h2>${t.title}</h2>
    </div>
    <div class="cta-b reveal" style="--d:.1s">
      <p class="lead">${t.lead}</p>
      <div class="actions">${btn(t.primary, c.routes.contact)}${t.secondary ? btn(t.secondary[0], t.secondary[1], { ghost: true }) : ''}</div>
    </div>
  </div>
</section>`;
