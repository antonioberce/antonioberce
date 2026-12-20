import { esc, wordmark, mono, pill, arrow, chevron, btn, symbol, STATUS } from './components.mjs';

const ORIGIN = 'https://berceon.es';

export function layout({ c, page, body, assets, alternates = {}, jsonld = [], noindex = false, ogType = 'website' }) {
  const url = ORIGIN + page.path;
  const title = page.path === c.routes.home ? page.title : `${page.title} · Berceon`;
  const nav = c.nav;
  const cur = (key) => (page.section === key ? ' aria-current="page"' : '');
  const products = [
    ['desk', 'D', STATUS.desk],
    ['core', 'C', STATUS.core],
    ['docs', 'D', STATUS.docs],
  ];
  const altLinks = Object.entries(alternates)
    .map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${ORIGIN}${p}">`).join('');
  const xdef = alternates.es ? `<link rel="alternate" hreflang="x-default" href="${ORIGIN}${alternates.es}">` : '';
  const other = c.lang === 'es' ? 'en' : 'es';
  const otherHref = alternates[other];
  const ld = jsonld.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('');

  return `<!doctype html>
<html lang="${c.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.description)}">
${noindex ? '<meta name="robots" content="noindex, nofollow">' : ''}
<link rel="canonical" href="${url}">
${altLinks}${xdef}
<meta name="theme-color" content="#FBFAF7">
<meta property="og:site_name" content="Berceon">
<meta property="og:type" content="${ogType}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="${c.locale}">
<meta property="og:image" content="${ORIGIN}/assets/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon-berceon.ico" type="image/x-icon" sizes="16x16 32x32 48x48 64x64">
<link rel="icon" href="/favicon-berceon.svg" type="image/svg+xml" sizes="any">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=b-20261220">
<link rel="alternate" type="application/rss+xml" title="Berceon Journal" href="/journal/feed.xml">
<link rel="preload" href="/assets/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/${assets.css}">${page.path === c.routes.home ? '<link rel="stylesheet" href="/assets/crystal/fusion.css"><script defer src="/assets/crystal/glass.js"></script>' : ''}
<script>document.documentElement.classList.add('js')</script>
${ld}
${[c.routes.products,c.routes.core,c.routes.desk,c.routes.docs,c.routes.journal].includes(page.path) ? '<link rel="stylesheet" href="/assets/crystal/products.css">' : ''}</head>
<body>
<a class="skip" href="#contenido">${esc(c.skip)}</a>
<header class="site-header">
  <div class="wrap nav">
    ${wordmark({ href: c.routes.home, label: c.homeLabel, firma: true })}
    <nav aria-label="${esc(c.navLabel)}">
      <ul class="nav-links">
        <li>
          <button class="nav-link${page.section === 'products' ? ' current' : ''}" type="button" aria-expanded="false" aria-controls="mega" data-mega-trigger>${esc(nav.products)}${chevron}</button>
          <div class="mega" id="mega">
            <div class="mega-main">
              ${products.map(([k, l, st]) => `<a class="mega-item" href="${c.routes[k]}">${mono(k)}<span><strong>Berceon ${esc(c.products[k].name)} ${pill(st, c)}</strong><span class="d">${esc(c.products[k].short)}</span></span></a>`).join('')}
            </div>
            <div class="mega-side">
              <h3>${esc(c.futureTitle)}</h3>
              <ul>${['flow', 'insights', 'labs', 'agents'].map((k) => `<li><strong>${esc(c.products[k].name)}</strong><span>${esc(c.products[k].short)}</span></li>`).join('')}</ul>
              <a class="link" href="${c.routes.products}">${esc(c.allProducts)}${arrow}</a>
            </div>
          </div>
        </li>
        <li><a class="nav-link" href="${c.routes.journal}"${cur('journal')}>${esc(nav.journal)}</a></li>
        <li><a class="nav-link" href="${c.routes.cases}"${cur('cases')}>${esc(nav.cases)}</a></li>
        <li><a class="nav-link" href="${c.routes.about}"${cur('about')}>${esc(nav.about)}</a></li>
      </ul>
    </nav>
    <div class="nav-end">
      ${otherHref ? `<a class="lang" href="${otherHref}" hreflang="${other}" lang="${other}" aria-label="${esc(c.switchLabel)}">${other.toUpperCase()}</a>` : ''}
      ${btn(nav.contact, c.routes.contact)}
      <button class="burger" type="button" aria-expanded="false" aria-controls="drawer" aria-label="${esc(c.menuLabel)}"><span></span><span></span></button>
    </div>
  </div>
</header>
<div class="drawer" id="drawer">
  <nav aria-label="${esc(c.menuLabel)}">
    <h2>${esc(nav.products)}</h2>
    <div class="drawer-products">
      ${products.map(([k, l, st]) => `<a href="${c.routes[k]}">${mono(k)}<span><strong>Berceon ${esc(c.products[k].name)}</strong><span class="d">${esc(c.products[k].short)}</span></span>${pill(st, c)}</a>`).join('')}
    </div>
    <div class="drawer-links">
      <a href="${c.routes.products}">${esc(c.allProducts)}${arrow}</a>
      <a href="${c.routes.journal}">${esc(nav.journal)}${arrow}</a>
      <a href="${c.routes.cases}">${esc(nav.cases)}${arrow}</a>
      <a href="${c.routes.about}">${esc(nav.about)}${arrow}</a>
    </div>
    ${btn(nav.contact, c.routes.contact)}
  </nav>
</div>
<main id="contenido">
${body}
</main>
<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div class="footer-brand">
        <span class="wordmark">${symbol(true)}<span>Berceon</span></span>
        <p>${esc(c.footer.tagline)}</p>
      </div>
      <nav aria-label="${esc(c.footer.products)}">
        <h2>${esc(c.footer.products)}</h2>
        <ul>
          ${products.map(([k]) => `<li><a href="${c.routes[k]}">Berceon ${esc(c.products[k].name)}</a></li>`).join('')}
          ${['flow', 'insights', 'labs', 'agents'].map((k) => `<li class="soon">${esc(c.products[k].name)} <small>${esc(c.status[STATUS[k]])}</small></li>`).join('')}
        </ul>
      </nav>
      <nav aria-label="Berceon">
        <h2>Berceon</h2>
        <ul>
          <li><a href="${c.routes.about}">${esc(nav.about)}</a></li>
          <li><a href="${c.routes.journal}">${esc(nav.journal)}</a></li>
          <li><a href="${c.routes.cases}">${esc(nav.cases)}</a></li>
          <li><a href="${c.routes.contact}">${esc(nav.contact)}</a></li>
        </ul>
      </nav>
      <nav aria-label="${esc(c.footer.more)}">
        <h2>${esc(c.footer.more)}</h2>
        <ul>
          <li><a href="${c.routes.legal}">${esc(c.footer.legal)}</a></li>
          <li><a href="${c.routes.privacy}">${esc(c.footer.privacy)}</a></li>
          <li><a href="/journal/feed.xml">RSS</a></li>
          <li><a href="https://www.linkedin.com/in/antonio-rodriguez-berceruelo" rel="noopener me">LinkedIn</a></li>
          <li><a href="https://github.com/antonioberce" rel="noopener me">GitHub</a></li>
        </ul>
      </nav>
    </div>
    <div class="footer-base">
      <span>© ${new Date().getFullYear() < 2027 ? 2026 : new Date().getFullYear()} Berceon. ${esc(c.footer.note)}</span>
      <span class="langs">
        ${Object.entries(alternates).map(([l, p]) => `<a href="${p}" hreflang="${l}" lang="${l}"${l === c.lang ? ' aria-current="true"' : ''}>${c.langNames[l]}</a>`).join('')}
      </span>
    </div>
  </div>
</footer>
<script src="/assets/${assets.js}" defer></script>
</body>
</html>`;
}
