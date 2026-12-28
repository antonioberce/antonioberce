import {
  esc, mono, pill, arrow, arrowOut, btn, link, head, productName, searchIcon,
  ecosystem, deskWindow, coreArch, docFlow, cta, wordmark, symbol, demoBtn, STATUS, DEMOS,
} from './components.mjs';
import { glass } from './marca.mjs';

const tag = (c, key, status) =>
  `<p class="product-tag">${mono(key)}<span class="name">${productName(c.products[key].name)}</span>${pill(status, c)}</p>`;
const ticks = (items) => `<ul class="ticks">${items.map((t) => `<li><span>${esc(t)}</span></li>`).join('')}</ul>`;
const paras = (arr, cls = '') => arr.map((p) => `<p${cls ? ` class="${cls}"` : ''}>${p}</p>`).join('');

/* ---------- Bloques compartidos ---------- */
const featureCore = (c, t) => `
<section class="section dark feature" id="core">
  <div class="wrap grid">
    <div class="feature-copy reveal">
      ${tag(c, 'core', STATUS.core, 'C')}
      <h2>${esc(t.title)}</h2>
      <p class="lead">${esc(t.lead)}</p>
      ${ticks(t.ticks)}
      <div class="actions">${demoBtn(c, 'core')}${btn(t.cta, c.routes.core, { ghost: true })}</div>
    </div>
    <figure class="feature-visual reveal" style="--d:.1s">
      ${coreArch(c.visuals.core)}
      <figcaption class="caption">${esc(t.caption)}</figcaption>
    </figure>
  </div>
</section>`;

const featureDesk = (c, t) => `
<section class="section feature flip" id="desk">
  <div class="wrap grid">
    <div class="feature-copy reveal">
      ${tag(c, 'desk', STATUS.desk, 'D')}
      <h2>${esc(t.title)}</h2>
      <p class="lead">${esc(t.lead)}</p>
      ${ticks(t.ticks)}
      <div class="actions">${demoBtn(c, 'desk')}${btn(t.cta, c.routes.desk, { ghost: true })}</div>
    </div>
    <figure class="feature-visual reveal" style="--d:.1s">
      ${deskWindow(c.visuals.desk)}
      <figcaption class="caption">${esc(t.caption)}</figcaption>
    </figure>
  </div>
</section>`;

const featureDocs = (c, t) => `
<section class="section ivory feature" id="docs">
  <div class="wrap grid">
    <div class="feature-copy reveal">
      ${tag(c, 'docs', STATUS.docs, 'D')}
      <h2>${esc(t.title)}</h2>
      <p class="lead">${esc(t.lead)}</p>
      ${ticks(t.ticks)}
      <div class="actions">${btn(t.cta, c.routes.docs)}</div>
    </div>
    <figure class="feature-visual reveal" style="--d:.1s">
      ${docFlow(c.visuals.docs)}
      <figcaption class="caption">${esc(t.caption)}</figcaption>
    </figure>
  </div>
</section>`;

const futureLines = (c, t, crystal = false) => `
<section class="section" id="futuro">
  <div class="wrap">
    ${head({ kicker: t.kicker, title: esc(t.title), lead: esc(t.lead) })}
    <div class="cols${t.items.length === 4 ? ' four' : ''}">
      ${t.items.map(([n, d, from], i) => {
        const k = n.toLowerCase();
        return `
      <article class="col reveal" style="--d:${i * 0.08}s">
        <h3>${crystal ? crystalSymbol(k) : mono(n, 'sm')}<span>${productName(n)}</span></h3>
        <p>${esc(d)}</p>
        <p class="from"><b>${esc(t.today)}</b> ${esc(from)}</p>
        ${pill(STATUS[k], c)}
        ${DEMOS[k] ? `<div class="actions">${demoBtn(c, k)}</div>` : ''}
      </article>`;
      }).join('')}
    </div>
    <details class="demo-preview" data-frame="${DEMOS.flow}" data-title="${esc(c.demo.flowFrame)}">
      <summary>${esc(c.demo.flowPreview)}</summary>
    </details>
  </div>
</section>`;

export const postCard = (c, p, { featured = false, h = 3 } = {}) => {
  const j = c.journal;
  const meta = `<p class="meta"><span class="cat">${esc(j.categories[p.category] || p.category)}</span><time datetime="${p.dateISO}">${esc(p.dateText)}</time><span>${p.minutes} ${esc(j.minutes)}</span>${p.draft ? `<span class="draft-flag">${esc(j.draft)}</span>` : ''}</p>`;
  if (featured) {
    return `<a class="post featured reveal" href="${p.url}"><div>${meta}<h${h}>${esc(p.title)}</h${h}></div><div><p>${esc(p.lead || p.description)}</p></div></a>`;
  }
  return `<a class="post reveal" href="${p.url}">${meta}<h${h}>${esc(p.title)}</h${h}><p>${esc(p.description)}</p></a>`;
};

const upcoming = (c, h = 3) => {
  const j = c.journal;
  return `
<div class="empty">
  <div class="empty-copy reveal">
    <h${h}>${esc(j.empty.title)}</h${h}>
    <p>${esc(j.empty.body)}</p>
    <p class="small">${esc(j.empty.note)}</p>
  </div>
  <ol class="upcoming reveal" style="--d:.1s">
    ${j.upcoming.map(([t, cat], i) => `<li><span class="n">${String(i + 1).padStart(2, '0')}</span><div><strong>${esc(t)}</strong><span class="c">${esc(j.categories[cat])}</span></div></li>`).join('')}
  </ol>
</div>`;
};

// Los emblemas conservan la geometría del sistema de marca.
const crystalSymbol = (key) => mono(key, 'lg')
    .replaceAll('#0A3FCB', '#2464db').replaceAll('#1250E6', '#badcff')
    .replaceAll('#2168F5', '#71aaff').replaceAll('#0831AC', '#123ca6')
    .replaceAll('#0B49D8', '#558fff').replaceAll('#C2E2FF', '#fff4bd')
    .replaceAll('#A9CDFF', '#ffcdef');
const crystalArt = (key) => `<div class="crystal-art" aria-hidden="true">${crystalSymbol(key)}</div>`;

/* ---------- Inicio ---------- */
export function home(c, { posts }) {
  const t = c.home;
  return `
<section class="hero">
  <div class="wrap grid">
    <div class="hero-copy">
      <p class="kicker reveal">${esc(t.hero.kicker)}</p>
      <h1 class="reveal" style="--d:.05s">${t.hero.title}</h1>
      <p class="lead reveal" style="--d:.1s">${esc(t.hero.lead)}</p>
      <div class="actions reveal" style="--d:.15s">${btn(t.hero.primary, '#ecosistema')}${btn(t.hero.secondary, c.routes.about, { ghost: true })}</div>
    </div>
    <div class="hero-visual"><div class="sculpture">
      <div id="crystal" tabindex="0" role="group" aria-label="${esc(t.hero.crystal.label)}">
        <div class="shadow"></div><canvas aria-hidden="true"></canvas>
        <img src="/assets/crystal/front.webp" width="720" height="720" alt="Berceon" draggable="false" fetchpriority="high">
      </div>
      <div class="rotate" hidden>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M7 16C-2 13 1 7 12 7S27 15 13 17M16 13L12 17L16 20"/></svg>
        <button id="turn" type="button" data-pause="${esc(t.hero.crystal.pause)}">${esc(t.hero.crystal.rotate)}</button>
        <button type="button" id="home">${esc(t.hero.crystal.front)}</button>
      </div>
    </div></div>
  </div>
</section>

<section class="section rule" id="ecosistema">
  <div class="wrap">
    ${head({ kicker: t.eco.kicker, title: esc(t.eco.title), lead: esc(t.eco.lead) })}
    <div class="index">
      ${t.eco.rows.map(([key, name, desc, st], i) => {
        const inner = `<span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${mono(name, 'sm')}<span>${productName(name)}</span></h3><p>${esc(desc)}</p>${pill(STATUS[name.toLowerCase()] || st, c)}`;
        return key
          ? `<a class="index-row reveal" href="${c.routes[key]}">${inner}${arrow.replace('<svg', '<svg class="go"')}</a>`
          : `<div class="index-row reveal">${inner}<span></span></div>`;
      }).join('')}
    </div>
  </div>
</section>

${featureCore(c, t.core)}
${featureDesk(c, t.desk)}
${featureDocs(c, t.docs)}
${futureLines(c, t.future)}

<section class="section dark" id="metodo">
  <div class="wrap">
    ${head({ kicker: t.method.kicker, title: esc(t.method.title) })}
    <div class="cols four">
      ${t.method.items.map(([h, p], i) => `
      <article class="col reveal" style="--d:${i * 0.07}s">
        <span class="n">${String(i + 1).padStart(2, '0')}</span>
        <h3>${esc(h)}</h3>
        <p>${esc(p)}</p>
      </article>`).join('')}
    </div>
  </div>
</section>

<section class="section" id="journal">
  <div class="wrap">
    <div class="journal-head">
      ${head({ kicker: t.journal.kicker, title: esc(t.journal.title), lead: esc(t.journal.lead) })}
      <div class="reveal">${link(t.journal.cta, c.routes.journal)}</div>
    </div>
    ${posts.length ? `<div class="posts">${posts.slice(0, 3).map((p) => postCard(c, p)).join('')}</div>` : upcoming(c)}
  </div>
</section>

<section class="section ivory creator" id="creador">
  <div class="wrap grid">
    <div class="c-a reveal">
      <p class="kicker">${esc(t.creator.kicker)}</p>
      <p class="quote" style="margin-top:var(--s-5)">${t.creator.quote}</p>
    </div>
    <div class="c-b reveal" style="--d:.1s">
      ${paras(t.creator.body.map(esc))}
      <div class="sig"><span class="avatar" aria-hidden="true">AR</span><div><strong>Antonio Rodríguez Berceruelo</strong><span>${esc(t.creator.role)}</span></div></div>
      <div class="links">${link(t.creator.about, c.routes.about)}${link('LinkedIn', c.links.linkedin, { out: true })}</div>
    </div>
  </div>
</section>

${cta(c, t.cta)}`;
}

/* ---------- Productos ---------- */
export function products(c) {
  const t = c.productsPage;
  return `
<section class="page-hero">
  <div class="wrap grid">
    <div class="ph-copy">
      <p class="kicker reveal">${esc(t.kicker)}</p>
      <h1 class="reveal" style="--d:.05s">${esc(t.h1)}</h1>
      <p class="lead reveal" style="--d:.1s">${esc(t.lead)}</p>
    </div>
    <div class="ph-side reveal" style="--d:.15s">
      <img class="family-logo" src="/assets/crystal/front.webp" alt="" width="720" height="720">
      <h2 class="micro muted" style="font-weight:600;letter-spacing:.08em;text-transform:uppercase;margin-bottom:.75rem">${esc(t.legendTitle)}</h2>
      <dl class="facts">${t.legend.map(([st, d]) => `<div style="grid-template-columns:8.5rem 1fr"><dt>${pill(st, c)}</dt><dd style="font-weight:400" class="muted">${esc(d)}</dd></div>`).join('')}</dl>
    </div>
  </div>
</section>
${featureDesk(c, c.home.desk)}
${featureCore(c, c.home.core)}
${featureDocs(c, c.home.docs)}
${futureLines(c, c.home.future, true)}
${cta(c, c.home.cta)}`;
}

export function product(c, key) {
  const t = c.product[key];
  const L = c.product.labels;
  const shots = t.shots ? `<div class="shots">
    <div class="window"><div class="window-bar"><span class="dots"><i></i><i></i><i></i></span></div>
      <img src="/assets/desk/hoy-1440.webp" width="1440" height="900" alt="${esc(t.shots.desktop)}" loading="lazy" decoding="async">
    </div>
    <div class="phone"><img src="/assets/desk/hoy-390.webp" width="780" height="1688" alt="${esc(t.shots.mobile)}" loading="lazy" decoding="async"></div>
  </div>` : '';
  const visual = shots ? shots : key === 'desk' ? deskWindow(c.visuals.desk) : key === 'core' ? coreArch(c.visuals.core) : docFlow(c.visuals.docs);
  const dark = key === 'core';
  return `
<section class="page-hero">
  <div class="wrap grid">
    <div class="ph-copy">
      <nav aria-label="breadcrumb" class="reveal"><ol class="crumbs"><li><a href="${c.routes.products}">${esc(c.nav.products)}</a></li><li aria-current="page">${esc(t.title)}</li></ol></nav>
      <div class="reveal" style="margin-top:var(--s-6);--d:.05s">${tag(c, key, STATUS[key])}</div>
      <h1 class="long reveal" style="--d:.08s">${esc(t.h1)}</h1>
      <p class="lead reveal" style="--d:.12s">${esc(t.lead)}</p>
      <div class="actions reveal" style="--d:.16s">${DEMOS[key] ? demoBtn(c, key) : ''}${btn(t.cta[0], c.routes[t.cta[1]], { ghost: !!DEMOS[key] })}</div>
    </div>
    <div class="ph-side reveal" style="--d:.2s">
      ${crystalArt(key)}
      <dl class="facts">${t.facts.map(([k, v]) => `<div><dt>${esc(L[k])}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    </div>
  </div>
</section>

<section class="section${dark ? ' dark' : ' ivory'}" style="padding-block:clamp(2.5rem,5vw,5rem)">
  <div class="wrap" style="max-width:${key === 'docs' ? '60rem' : '68rem'}">
    <figure class="reveal">
      ${visual}
      <figcaption class="caption">${esc(t.caption)}</figcaption>
    </figure>
  </div>
</section>

${t.demoGuide ? `
<section class="section" aria-labelledby="recorrido-demo">
  <div class="wrap split">
    <div class="a reveal">
      <h2 id="recorrido-demo">${esc(t.demoGuide.title)}</h2>
      <div class="actions" style="margin-top:1.5rem">${demoBtn(c, key)}</div>
    </div>
    <div class="b reveal">
      <dl class="deflist">${t.demoGuide.steps.map(([action, detail]) => `<div><dt>${esc(action)}</dt><dd>${esc(detail)}</dd></div>`).join('')}</dl>
    </div>
  </div>
</section>` : ''}

<section class="section">
  <div class="wrap split">
    <div class="a reveal"><p class="kicker">${esc(L.problem)}</p><h2>${esc(t.problem.title)}</h2></div>
    <div class="b reveal" style="--d:.1s">${paras(t.problem.body.map(esc))}</div>
  </div>
</section>

${t.features ? `
<section class="section rule">
  <div class="wrap split">
    <div class="a reveal"><p class="kicker">${esc(L.today)}</p><h2>${esc(t.featuresTitle || c.product.labels.today)}</h2></div>
    <div class="b reveal" style="--d:.1s">
      <dl class="deflist">${t.features.map(([h, d], i) => `<div><dt><span class="n">${String(i + 1).padStart(2, '0')}</span>${esc(h)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>
    </div>
  </div>
</section>` : ''}

${t.modules ? `
<section class="section dark">
  <div class="wrap">
    ${head({ kicker: L.modules, title: esc(c.home.core.title), lead: esc(t.modulesLead) })}
    <div class="modules">
      ${t.modules.map(([h, d], i) => `<article class="module reveal"><h3><span class="n">${String(i + 1).padStart(2, '0')}</span>${esc(h)}</h3><p>${esc(d)}</p></article>`).join('')}
    </div>
  </div>
</section>
${t.principles ? `
<section class="section">
  <div class="wrap split">
    <div class="a reveal"><p class="kicker">${esc(L.principles)}</p><h2>${esc(c.home.method.items[1][0])}.</h2></div>
    <div class="b reveal" style="--d:.1s">
      <dl class="deflist">${t.principles.map(([h, d], i) => `<div><dt><span class="n">${String(i + 1).padStart(2, '0')}</span>${esc(h)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>
    </div>
  </div>
</section>` : ''}` : ''}

<section class="section ivory">
  <div class="wrap split">
    <div class="a reveal"><p class="kicker">${esc(L.audience)}</p><h2>${esc(t.audience.title)}</h2></div>
    <div class="b reveal" style="--d:.1s"><p>${esc(t.audience.body)}</p></div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${head({ kicker: L.vision, title: `${esc(L.now)}, ${esc(L.next).toLowerCase()} ${c.lang === 'es' ? 'y' : 'and'} ${esc(L.later).toLowerCase()}.` })}
    <div class="cols">
      ${t.roadmap.map(([h, d], i) => `<article class="col reveal" style="--d:${i * 0.08}s"><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${esc(h)}</h3><p>${esc(d)}</p></article>`).join('')}
    </div>
  </div>
</section>

<section class="section rule">
  <div class="wrap">
    ${head({ kicker: L.related, title: esc(c.home.eco.title) })}
    <div class="cols">
      ${t.related.map(([n, d], i) => {
        const k = n.toLowerCase();
        const href = c.routes[k];
        return `<article class="col reveal" style="--d:${i * 0.08}s"><h3>${mono(n, 'sm')}<span>${productName(n)}</span></h3><p>${esc(d)}</p>${href ? `<p style="margin-top:1rem">${link(`Berceon ${n}`, href)}</p>` : ''}</article>`;
      }).join('')}
    </div>
  </div>
</section>

${cta(c, t.ctaBlock)}`;
}

/* ---------- Journal ---------- */
const jTools = (c, { current, cats }) => {
  const j = c.journal;
  return `
<div class="jtools">
  <nav class="chips" aria-label="${esc(j.categoryTitle)}">
    <a class="chip" href="${c.routes.journal}"${!current ? ' aria-current="page"' : ''}>${esc(j.all)}</a>
    ${Object.entries(j.categories).map(([k, n]) => cats.has(k)
      ? `<a class="chip" href="${j.categoryBase}${k}/"${current === k ? ' aria-current="page"' : ''}>${esc(n)}</a>`
      : `<span class="chip off">${esc(n)}</span>`).join('')}
  </nav>
  <div class="search" role="search">
    <label class="sr" for="journal-search">${esc(j.searchLabel)}</label>
    ${searchIcon}
    <input id="journal-search" type="search" placeholder="${esc(j.searchPlaceholder)}" autocomplete="off" data-index="/journal/search-${c.lang}.json" data-found="${esc(j.found)}" data-none="${esc(j.none)}">
  </div>
</div>
<p class="sr" id="search-status" role="status" aria-live="polite"></p>
<ul class="search-results" id="search-results" hidden></ul>`;
};

export function journalIndex(c, { posts, cats, filter }) {
  const j = c.journal;
  const list = filter ? posts.filter(filter.fn) : posts;
  const [first, ...rest] = list;
  const rules = `
<section class="section ivory">
  <div class="wrap">
    ${head({ kicker: j.rules.kicker, title: esc(j.rules.title) })}
    <div class="cols">${j.rules.items.map(([h, p], i) => `<article class="col reveal" style="--d:${i * 0.08}s"><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('')}</div>
  </div>
</section>`;
  return `
<section class="page-hero" style="padding-bottom:0">
  <div class="wrap">
    ${filter ? '' : crystalArt('journal')}
    <p class="kicker reveal">${esc(filter ? filter.kicker : j.kicker)}</p>
    <h1 class="long reveal" style="--d:.05s">${esc(filter ? filter.title : j.h1)}</h1>
    ${filter ? '' : `<p class="lead reveal" style="--d:.1s">${esc(j.lead)}</p>`}
    ${jTools(c, { current: filter && filter.cat, cats })}
  </div>
</section>
<section class="section" style="padding-top:0">
  <div class="wrap" id="journal-list">
    ${list.length ? `<div class="posts">${!filter && first ? postCard(c, first, { featured: true, h: 2 }) + rest.map((p) => postCard(c, p, { h: 2 })).join('') : list.map((p) => postCard(c, p, { h: 2 })).join('')}</div>` : upcoming(c, 2)}
    <p style="margin-top:var(--s-7)">${filter ? link(j.back, c.routes.journal) : c.lang === 'es' ? link(j.empty.rss, '/journal/feed.xml') : ''}</p>
  </div>
</section>
${filter ? '' : rules}`;
}

export function article(c, { post, related }) {
  const j = c.journal;
  return `
<article>
  <header class="article-head">
    <div class="wrap">
      <nav aria-label="breadcrumb"><ol class="crumbs"><li><a href="${c.routes.journal}">Journal</a></li><li><a href="${j.categoryBase}${post.category}/">${esc(j.categories[post.category] || post.category)}</a></li></ol></nav>
      <h1>${esc(post.title)}</h1>
      ${post.lead ? `<p class="lead">${esc(post.lead)}</p>` : ''}
      <p class="byline"><span>${esc(j.by)} <strong>${esc(post.author)}</strong></span><time datetime="${post.dateISO}">${esc(post.dateText)}</time><span>${post.minutes} ${esc(j.minutes)}</span></p>
      ${post.draft ? `<p class="notice"><strong>${esc(j.draft)}.</strong> ${esc(j.draftNotice)}</p>` : ''}
    </div>
  </header>
  <div class="wrap prose-wrap">
    <div class="prose">${post.html}</div>
    ${post.sources.length ? `
    <section class="sources" aria-labelledby="fuentes">
      <h2 id="fuentes">${esc(j.sources)}</h2>
      <ol>${post.sources.map((s, i) => `<li id="fuente-${i + 1}">${esc(s.publisher ? s.publisher + '. ' : '')}<a href="${esc(s.url)}" rel="noopener">${esc(s.title)}</a>${s.accessed ? ` (${esc(j.accessed)} ${esc(s.accessedText)})` : ''}.</li>`).join('')}</ol>
    </section>` : ''}
    ${post.tags.length ? `<div class="tags" aria-label="${esc(j.tagsLabel)}">${post.tags.map((tg) => `<a class="chip" href="${j.tagBase}${tg}/">#${esc(tg)}</a>`).join('')}</div>` : ''}
  </div>
</article>
${related.length ? `
<section class="section">
  <div class="wrap">
    ${head({ kicker: 'Journal', title: esc(j.related) })}
    <div class="posts">${related.map((p) => postCard(c, p)).join('')}</div>
  </div>
</section>` : '<div style="height:var(--section)"></div>'}`;
}

/* ---------- Casos ---------- */
export function cases(c) {
  const t = c.cases;
  return `
<section class="page-hero">
  <div class="wrap grid">
    <div class="ph-copy">
      <p class="kicker reveal">${esc(t.kicker)}</p>
      <h1 class="long reveal" style="--d:.05s">${esc(t.h1)}</h1>
      <p class="lead reveal" style="--d:.1s">${esc(t.lead)}</p>
    </div>
    <div class="ph-side reveal" style="--d:.15s">
      <div class="notice" style="margin:0"><strong>${esc(t.stateTitle)}</strong> ${esc(t.state)}</div>
    </div>
  </div>
</section>
<section class="section rule">
  <div class="wrap split">
    <div class="a reveal"><p class="kicker">${esc(t.structureKicker)}</p><h2>${esc(t.structureTitle)}</h2></div>
    <div class="b reveal" style="--d:.1s"><dl class="deflist">${t.structure.map(([h, d], i) => `<div><dt><span class="n">${String(i + 1).padStart(2, '0')}</span>${esc(h)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl></div>
  </div>
</section>
<section class="section dark">
  <div class="wrap">
    ${head({ kicker: t.evidenceKicker, title: esc(t.evidenceTitle) })}
    <div class="cols">${t.evidence.map(([h, d], i) => `<article class="col reveal" style="--d:${i * 0.08}s"><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${esc(h)}</h3><p>${esc(d)}</p></article>`).join('')}</div>
  </div>
</section>
${cta({ ...c }, { ...t.cta, kicker: t.cta.kicker }).replace('section dark cta', 'section cta')}`;
}

/* ---------- Sobre ---------- */
export function about(c) {
  const t = c.about;
  const split = (s, extra = '') => `
<section class="section ${extra}">
  <div class="wrap split">
    <div class="a reveal"><p class="kicker">${esc(s.kicker)}</p><h2>${esc(s.title)}</h2></div>
    <div class="b reveal" style="--d:.1s">${s.body ? paras(s.body.map(esc)) : `<dl class="deflist">${s.items.map(([h, d]) => `<div><dt>${esc(h)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>`}</div>
  </div>
</section>`;
  return `
<section class="page-hero about-hero">
  <div class="wrap grid">
    <div class="ph-copy">
      <p class="kicker reveal">${esc(t.kicker)}</p>
      <h1 class="reveal" style="--d:.05s;font-size:var(--fs-display);letter-spacing:-.03em;max-width:14ch">${esc(t.h1)}</h1>
      <p class="lead reveal" style="--d:.1s">${esc(t.lead)}</p>
    </div>
    <div class="ph-art" aria-hidden="true">${glass()}</div>
  </div>
</section>
${split(t.what, 'rule')}
${split(t.isnt, 'dark')}
${split(t.how)}
<section class="section ivory" id="perfil">
  <div class="wrap split">
    <div class="a reveal">
      <p class="kicker">${esc(t.creator.kicker)}</p>
      <h2>${esc(t.creator.title)}</h2>
      <p class="muted" style="margin-top:.75rem">${esc(t.creator.role)}</p>
      <div class="links" style="margin-top:var(--s-5);display:flex;gap:.75rem 1.5rem;flex-wrap:wrap">${link('LinkedIn', c.links.linkedin, { out: true })}${link('GitHub', c.links.github, { out: true })}</div>
    </div>
    <div class="b reveal" style="--d:.1s">
      ${paras(t.creator.body.map(esc))}
      <dl class="facts" style="margin-top:var(--s-6)">${t.creator.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    </div>
  </div>
</section>
${cta(c, t.cta)}`;
}

/* ---------- Contacto ---------- */
export function contact(c) {
  const t = c.contact;
  return `
<section class="page-hero">
  <div class="wrap">
    <p class="kicker reveal">${esc(t.kicker)}</p>
    <h1 class="reveal" style="--d:.05s;font-size:var(--fs-display);letter-spacing:-.03em">${esc(t.h1)}</h1>
    <p class="lead reveal" style="--d:.1s">${esc(t.lead)}</p>
  </div>
</section>
<section class="section" style="padding-top:0">
  <div class="wrap split">
    <div class="b reveal" style="grid-column:1 / span 7">
      <div class="contact-list">
        ${t.items.map(([k, v, href]) => `<a href="${href}"${href.startsWith('http') ? ' rel="noopener me"' : ''}><span class="k">${esc(k)}</span><span class="v">${esc(v)}</span>${arrowOut}</a>`).join('')}
      </div>
    </div>
    <aside class="a reveal" style="grid-column:9 / -1;--d:.1s" aria-label="${esc(t.asideTitle)}">
      <h2 class="micro muted" style="font-weight:600;letter-spacing:.08em;text-transform:uppercase;margin-bottom:.75rem;font-size:var(--fs-micro)">${esc(t.asideTitle)}</h2>
      <dl class="facts">${t.aside.map(([k, v]) => `<div style="grid-template-columns:1fr"><dt style="color:var(--graphite);font-weight:600">${esc(k)}</dt><dd style="font-weight:400;margin-top:-.6rem" class="muted">${esc(v)}</dd></div>`).join('')}</dl>
    </aside>
  </div>
</section>`;
}

/* ---------- Legal ---------- */
export function legal(c, key) {
  const t = c[key];
  return `
<section class="page-hero" style="padding-bottom:var(--s-6)">
  <div class="wrap">
    <p class="kicker">${esc(t.kicker)}</p>
    <h1>${esc(t.h1)}</h1>
    <p class="muted small" style="margin-top:var(--s-4)">${esc(t.updated)}</p>
  </div>
</section>
<section class="section" style="padding-top:0">
  <div class="wrap"><div class="legal">
    ${t.sections.map(([h, ps]) => `<h2>${esc(h)}</h2>${ps.map((p) => `<p>${p}</p>`).join('')}`).join('')}
  </div></div>
</section>`;
}

/* ---------- 404 ---------- */
export function notFound(c) {
  const t = c.notFound;
  return `
<section class="page-hero" style="min-height:60vh">
  <div class="wrap">
    <p class="kicker">${esc(t.kicker)}</p>
    <h1>${esc(t.h1)}</h1>
    <p class="lead">${esc(t.lead)}</p>
    <div class="actions">${btn(t.primary, c.routes.home)}${btn(t.secondary, c.routes.products, { ghost: true })}</div>
  </div>
</section>`;
}

/* ---------- Sistema de diseño ---------- */
export function system(c) {
  const t = c.system;
  const S = t.sections;
  const sec = (title, inner, cls = '') => `
<section class="section rule ${cls}" style="padding-block:var(--s-8)">
  <div class="wrap split">
    <div class="a"><h2>${esc(title)}</h2></div>
    <div class="b">${inner}</div>
  </div>
</section>`;
  const light = (hex) => ['#A9CBFF', '#E9EFFF', '#F2F1EC', '#FBFAF7', '#FFFFFF'].includes(hex);
  return `
<section class="page-hero">
  <div class="wrap">
    <p class="kicker">${esc(t.kicker)}</p>
    <h1>${esc(t.h1)}</h1>
    <p class="lead">${esc(t.lead)}</p>
  </div>
</section>
${sec(S.color, `<div class="swatches">${t.colors.map(([n, hex, use]) => `<div class="swatch"><i style="background:${hex}${light(hex) ? ';box-shadow:inset 0 -1px 0 var(--line)' : ''}"></i><div><strong>${esc(n)}</strong><code>${hex}</code><br>${esc(use)}</div></div>`).join('')}</div>`)}
${sec(S.type, `<p class="muted" style="margin-bottom:var(--s-6)">${esc(t.typeNote)}</p><div class="spec">
  ${t.samples.map(([n, s], i) => `<div class="spec-row"><span>${esc(n)}</span><div style="${['font-family:var(--font-display);font-size:var(--fs-display);font-weight:620;letter-spacing:-.03em;line-height:1.04', 'font-family:var(--font-display);font-size:var(--fs-h2);font-weight:620;letter-spacing:-.024em;line-height:1.08', 'font-family:var(--font-display);font-size:var(--fs-h3);font-weight:620;letter-spacing:-.02em', 'font-size:var(--fs-lead);color:var(--muted)', '', 'font-size:var(--fs-micro);color:var(--muted)'][i]}">${esc(s)}</div></div>`).join('')}
</div>`)}
${sec(S.space, `<p class="muted">${esc(t.spaceNote)}</p><div class="demo" style="margin-top:var(--s-5);align-items:flex-end">${[4, 8, 12, 16, 24, 32, 48, 64, 96].map((n) => `<div style="text-align:center" class="micro muted"><div style="width:${n}px;height:${n}px;background:var(--mineral);border-radius:2px;margin:0 auto .4rem"></div>${n}</div>`).join('')}</div>
<div class="demo" style="margin-top:var(--s-6)">${[6, 10, 16, 21, 28].map((r) => `<div style="width:5rem;height:5rem;border-radius:${r}px;background:var(--ivory);box-shadow:inset 0 0 0 1px var(--line-strong);display:grid;place-items:center" class="micro muted">${r}px</div>`).join('')}</div>`)}
${sec(S.brand, `<div class="demo">${wordmark()}${wordmark({ product: 'Desk' })}${wordmark({ product: 'Core' })}${wordmark({ product: 'Docs' })}</div>
<div class="demo dark pad" style="margin-top:var(--s-5)"><span class="wordmark">${symbol(true)}<span>Berceon</span></span><span class="wordmark">${symbol(true)}<span>Berceon</span><span class="prod">Journal</span></span></div>
<div class="demo" style="margin-top:var(--s-5)">${['desk', 'core', 'docs', 'flow', 'insights', 'labs', 'journal'].map((k) => mono(k, 'lg')).join('')}${mono('desk')}${mono('desk', 'sm')}</div>`)}
${sec(S.states, `<div class="demo">${pill('functional', c)}${pill('prototype', c)}${pill('future', c)}</div><div class="demo dark pad" style="margin-top:var(--s-5)">${pill('functional', c)}${pill('prototype', c)}${pill('future', c)}</div>`)}
${sec(S.components, `<div class="spec">
  <div class="spec-row"><span>${esc(t.primary)}</span><div class="demo">${btn(t.primary, '#')}${btn(t.ghost, '#', { ghost: true })}${link(t.linkLabel, '#')}</div></div>
  <div class="spec-row"><span>${esc(t.primary)}</span><div class="demo dark pad">${btn(t.primary, '#')}${btn(t.ghost, '#', { ghost: true })}${link(t.linkLabel, '#')}</div></div>
  <div class="spec-row"><span>${esc(t.chipsLabel)}</span><div class="demo"><span class="chip on">${esc(c.journal.all)}</span><span class="chip">${esc(c.journal.categories.fintech)}</span><span class="chip off">${esc(c.journal.categories.ideas)}</span></div></div>
  <div class="spec-row"><span>${esc(t.fieldLabel)}</span><div class="search" style="max-width:20rem"><label class="sr" for="demo-search">${esc(t.fieldLabel)}</label>${searchIcon}<input id="demo-search" type="search" placeholder="${esc(c.journal.searchPlaceholder)}"></div></div>
  <div class="spec-row"><span>${esc(t.tableLabel)}</span><div class="table-scroll" tabindex="0" role="region" aria-label="${esc(t.tableLabel)}"><table class="table"><thead><tr>${t.table.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.table.rows.map(([a, b, st]) => `<tr><td><strong>${esc(a)}</strong></td><td>${esc(b)}</td><td>${pill(st, c)}</td></tr>`).join('')}</tbody></table></div></div>
</div>`)}`;
}
