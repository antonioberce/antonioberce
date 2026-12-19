// Generador estático de berceon.es
//   node build.mjs                → escribe ../berceon (lo que publica Render). Excluye borradores.
//   node build.mjs --drafts --out .preview → vista previa interna con borradores (no se publica).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import yaml from 'js-yaml';
import { marked } from 'marked';
import { layout } from './src/layout.mjs';
import * as P from './src/pages.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const DRAFTS = args.includes('--drafts');
const OUT = path.resolve(ROOT, args.includes('--out') ? args[args.indexOf('--out') + 1] : '../berceon');
const ORIGIN = 'https://berceon.es';
const LANGS = ['es', 'en']; // 'pt' preparado: basta añadir src/i18n/pt.mjs y el código aquí.

const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const write = (rel, content) => {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
};
const routeFile = (route) => (route.endsWith('/') ? route + 'index.html' : route).replace(/^\//, '');
const hash = (s) => crypto.createHash('sha256').update(s).digest('hex').slice(0, 10);
const xml = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));

/* ---------- Limpieza de la salida ---------- */
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

/* ---------- Recursos ---------- */
const minCss = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};:,>])\s*/g, '$1').replace(/;}/g, '}').trim();
const css = minCss(read('src/styles.css'));
const js = read('src/site.js');
const assets = { css: `styles.${hash(css)}.css`, js: `site.${hash(js)}.js` };
write(`assets/${assets.css}`, css);
write(`assets/${assets.js}`, js);
fs.cpSync(path.join(ROOT, 'static'), OUT, { recursive: true });

/* ---------- Idiomas ---------- */
const dict = {};
for (const l of LANGS) {
  const f = path.join(ROOT, `src/i18n/${l}.mjs`);
  if (fs.existsSync(f)) dict[l] = (await import(pathToFileURL(f).href)).default;
}
const langs = Object.keys(dict);

/* ---------- Journal ---------- */
const fmtDate = (d, lang) => new Intl.DateTimeFormat(lang === 'es' ? 'es-ES' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
marked.use({ gfm: true });

function loadPosts(lang) {
  // Publicados: content/journal. Borradores (solo con --drafts): content-borradores/journal, fuera de git.
  const dirs = [path.join(ROOT, 'content/journal', lang), ...(DRAFTS ? [path.join(ROOT, 'content-borradores/journal', lang)] : [])].filter((d) => fs.existsSync(d));
  const c = dict[lang];
  return dirs.flatMap((d) => fs.readdirSync(d).filter((f) => f.endsWith('.md') && f !== 'README.md').map((f) => path.join(d, f))).map((file) => {
    const f = path.basename(file);
    const raw = fs.readFileSync(file, 'utf8');
    const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    if (!m) throw new Error(`Sin cabecera YAML: ${f}`);
    const fm = yaml.load(m[1]);
    for (const k of ['title', 'description', 'date', 'category']) if (!fm[k]) throw new Error(`Falta «${k}» en ${f}`);
    if (!c.journal.categories[fm.category]) throw new Error(`Categoría desconocida «${fm.category}» en ${f}`);
    const sources = (fm.sources || []).map((s) => ({ ...s, accessedText: s.accessed ? fmtDate(new Date(s.accessed), lang) : '' }));
    let body = m[2];
    // Las referencias [n] enlazan con la lista de fuentes
    body = body.replace(/\[(\d+)\](?!\()/g, (all, n) => (sources[n - 1] ? `<sup><a class="ref" href="#fuente-${n}">[${n}]</a></sup>` : all));
    let html = marked.parse(body);
    // Cada tabla, con una etiqueta única: «Tabla: <título de su sección>» (axe pide regiones distinguibles).
    {
      let seccion = '', n = 0;
      html = html.replace(/<h([23])[^>]*>([\s\S]*?)<\/h\1>|<table>/g, (m, _nivel, titulo) => {
        if (titulo !== undefined) { seccion = titulo.replace(/<[^>]+>/g, '').trim(); return m; }
        n += 1;
        const base = c.journal.tableLabel || 'Tabla';
        const etiqueta = (seccion ? `${base}: ${seccion}` : `${base} ${n}`).replace(/"/g, '&quot;');
        return `<div class="table-scroll" tabindex="0" role="region" aria-label="${etiqueta}"><table>`;
      }).replace(/<\/table>/g, '</table></div>');
    }
    html = html.replace(/<a href="http/g, '<a rel="noopener" href="http');
    const words = m[2].split(/\s+/).filter(Boolean).length;
    const slug = fm.slug || f.replace(/\.md$/, '');
    const date = new Date(fm.date);
    return {
      slug, url: `${c.routes.journal}${slug}/`, title: fm.title, description: fm.description, lead: fm.lead || '',
      category: fm.category, tags: fm.tags || [], author: fm.author || 'Antonio Rodríguez Berceruelo',
      draft: fm.draft !== false && fm.draft !== undefined ? Boolean(fm.draft) : false,
      date, dateISO: date.toISOString().slice(0, 10), dateText: fmtDate(date, lang),
      minutes: Math.max(1, Math.round(words / 220)), html, sources, words,
    };
  }).filter((p) => DRAFTS || !p.draft).sort((a, b) => a.date - b.date || a.slug.localeCompare(b.slug)).reverse();
}

/* ---------- Páginas ---------- */
const sitemap = [];
const person = {
  '@type': 'Person', '@id': `${ORIGIN}/#creador`, name: 'Antonio Rodríguez Berceruelo',
  url: `${ORIGIN}/sobre-berceon/`, sameAs: ['https://www.linkedin.com/in/antonio-rodriguez-berceruelo', 'https://github.com/antonioberce'],
};

for (const lang of langs) {
  const c = dict[lang];
  const posts = loadPosts(lang);
  const cats = new Set(posts.map((p) => p.category));
  const alt = (key) => Object.fromEntries(langs.filter((l) => dict[l].routes[key]).map((l) => [l, dict[l].routes[key]]));
  const crumbs = (items) => ({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: ORIGIN + p })),
  });

  const emit = ({ route, key, section, title, description, body, jsonld = [], noindex = false, alternates, ogType, lastmod }) => {
    const page = { path: route, section, title, description };
    const alternatesFinal = alternates ?? (key ? alt(key) : {});
    const indexable = !noindex && !(DRAFTS && false);
    write(routeFile(route), layout({ c, page, body, assets, alternates: alternatesFinal, jsonld, noindex, ogType }));
    if (indexable) sitemap.push({ loc: ORIGIN + route, alternates: alternatesFinal, lastmod });
  };

  emit({
    route: c.routes.home, key: 'home', section: 'home', title: c.home.title, description: c.home.description,
    body: P.home(c, { posts }),
    jsonld: [{
      '@context': 'https://schema.org', '@graph': [
        { '@type': 'WebSite', '@id': `${ORIGIN}/#web`, url: ORIGIN + '/', name: 'Berceon', description: c.home.description, inLanguage: langs, publisher: { '@id': `${ORIGIN}/#creador` } },
        person,
      ],
    }],
  });
  emit({ route: c.routes.products, key: 'products', section: 'products', title: c.productsPage.title, description: c.productsPage.description, body: P.products(c), jsonld: [crumbs([[c.nav.products, c.routes.products]])] });
  for (const k of ['desk', 'core', 'docs']) {
    const t = c.product[k];
    emit({ route: c.routes[k], key: k, section: 'products', title: t.title, description: t.description, body: P.product(c, k), jsonld: [crumbs([[c.nav.products, c.routes.products], [t.title, c.routes[k]]])] });
  }
  emit({ route: c.routes.cases, key: 'cases', section: 'cases', title: c.cases.title, description: c.cases.description, body: P.cases(c) });
  emit({ route: c.routes.about, key: 'about', section: 'about', title: c.about.title, description: c.about.description, body: P.about(c), jsonld: [{ '@context': 'https://schema.org', '@type': 'AboutPage', url: ORIGIN + c.routes.about, name: c.about.title, mainEntity: person }] });
  emit({ route: c.routes.contact, key: 'contact', section: 'contact', title: c.contact.title, description: c.contact.description, body: P.contact(c) });
  emit({ route: c.routes.legal, key: 'legal', section: 'legal', title: c.legalPage.title, description: c.legalPage.description, body: P.legal(c, 'legalPage') });
  emit({ route: c.routes.privacy, key: 'privacy', section: 'legal', title: c.privacyPage.title, description: c.privacyPage.description, body: P.legal(c, 'privacyPage') });
  emit({ route: c.routes.system, key: 'system', section: 'system', title: c.system.title, description: c.system.description, body: P.system(c), noindex: true });

  // Journal
  const j = c.journal;
  emit({ route: c.routes.journal, key: 'journal', section: 'journal', title: j.title, description: j.description, body: P.journalIndex(c, { posts, cats }), jsonld: [{ '@context': 'https://schema.org', '@type': 'Blog', url: ORIGIN + c.routes.journal, name: j.title, description: j.description, inLanguage: lang }] });
  for (const k of cats) {
    emit({
      route: `${j.categoryBase}${k}/`, section: 'journal', title: `${j.categories[k]} · Journal`, description: `${j.title}: ${j.categories[k]}.`, alternates: {},
      body: P.journalIndex(c, { posts, cats, filter: { cat: k, fn: (p) => p.category === k, kicker: `Journal · ${j.categoryTitle}`, title: j.categories[k] } }),
    });
  }
  for (const tg of new Set(posts.flatMap((p) => p.tags))) {
    emit({
      route: `${j.tagBase}${tg}/`, section: 'journal', title: `#${tg} · Journal`, description: `${j.title}: #${tg}.`, alternates: {}, noindex: true,
      body: P.journalIndex(c, { posts, cats, filter: { fn: (p) => p.tags.includes(tg), kicker: `Journal · ${j.tagTitle}`, title: `#${tg}` } }),
    });
  }
  for (const post of posts) {
    const related = posts.filter((p) => p !== post)
      .map((p) => [p, (p.category === post.category ? 2 : 0) + p.tags.filter((t) => post.tags.includes(t)).length])
      .sort((a, b) => b[1] - a[1] || b[0].date - a[0].date).slice(0, 3).map(([p]) => p);
    emit({
      route: post.url, section: 'journal', title: post.title, description: post.description, alternates: {}, noindex: post.draft, ogType: 'article', lastmod: post.dateISO,
      body: P.article(c, { post, related }),
      jsonld: [{
        '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.description, datePublished: post.dateISO,
        inLanguage: lang, mainEntityOfPage: ORIGIN + post.url, author: person, publisher: person, keywords: post.tags.join(', '), wordCount: post.words,
        citation: post.sources.map((s) => s.url),
      }, crumbs([['Journal', c.routes.journal], [j.categories[post.category], `${j.categoryBase}${post.category}/`], [post.title, post.url]])],
    });
  }
  write(`journal/search-${lang}.json`, JSON.stringify(posts.map((p) => ({
    u: p.url, t: p.title, d: p.dateText, c: j.categories[p.category],
    k: [p.title, p.description, p.lead, j.categories[p.category], ...p.tags].join(' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''),
  }))));

  if (lang === 'es') {
    // RSS (solo artículos publicados)
    const pub = posts.filter((p) => !p.draft);
    write('journal/feed.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>Berceon Journal</title>
<link>${ORIGIN}${c.routes.journal}</link>
<atom:link href="${ORIGIN}/journal/feed.xml" rel="self" type="application/rss+xml"/>
<description>${xml(j.description)}</description>
<language>es-ES</language>
${pub.map((p) => `<item><title>${xml(p.title)}</title><link>${ORIGIN}${p.url}</link><guid isPermaLink="true">${ORIGIN}${p.url}</guid><pubDate>${p.date.toUTCString()}</pubDate><category>${xml(j.categories[p.category])}</category><description>${xml(p.description)}</description></item>`).join('\n')}
</channel>
</rss>
`);
    // 404 (Render sirve /404.html)
    const page = { path: '/404.html', section: '', title: c.notFound.title, description: c.notFound.description };
    write('404.html', layout({ c, page, body: P.notFound(c), assets, alternates: {}, noindex: true }));
  }
}

/* ---------- Sitemap y robots ---------- */
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemap.map((u) => `<url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}${Object.entries(u.alternates).map(([l, p]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${ORIGIN}${p}"/>`).join('')}</url>`).join('\n')}
</urlset>
`);
write('robots.txt', DRAFTS ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${ORIGIN}/sitemap.xml\n`);

console.log(`Sitio generado en ${path.relative(process.cwd(), OUT) || '.'} · idiomas: ${langs.join(', ')} · páginas: ${sitemap.length}${DRAFTS ? ' · CON BORRADORES (no publicar)' : ''}`);
