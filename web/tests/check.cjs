// Pruebas del sitio generado: node tests/check.cjs [base]
// Comprueba por página y ancho: errores de consola, desbordamiento horizontal, axe, enlaces internos, un único h1, metadatos.
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const axeSrc = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const base = process.argv[2] || 'http://localhost:4173';
const dir = path.resolve(__dirname, process.argv[3] || '../../berceon');
const routes = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (f === 'index.html') routes.push('/' + path.relative(dir, d).replace(/\\/g, '/') + (d === dir ? '' : '/')); } })(dir);
routes.sort();
(async () => {
  const b = await chromium.launch(); let fail = 0; const out = [];
  const links = new Set();
  for (const w of [390, 768, 1440]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
    const p = await ctx.newPage(); const errs = [];
    p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    p.on('pageerror', (e) => errs.push(String(e)));
    p.on('requestfailed', (r) => errs.push('petición fallida ' + r.url()));
    p.on('response', (r) => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
    for (const r of routes) {
      errs.length = 0;
      await p.goto(base + r, { waitUntil: 'networkidle' });
      const info = await p.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        h1: document.querySelectorAll('h1').length,
        title: document.title, desc: document.querySelector('meta[name=description]')?.content || '',
        canonical: document.querySelector('link[rel=canonical]')?.href || '', lang: document.documentElement.lang,
        hrefs: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
        ext: [...document.querySelectorAll('script[src],link[rel=stylesheet],img')].map((e) => e.src || e.href).filter((u) => !u.startsWith(location.origin)),
      }));
      info.hrefs.filter((h) => h.startsWith('/')).forEach((h) => links.add(h.split('#')[0]));
      await p.addScriptTag({ content: axeSrc });
      const axe = await p.evaluate(async () => { const r = await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] }); return r.violations.map((v) => `${v.impact}:${v.id}(${v.nodes.length}) ${v.nodes[0].target}`); });
      const problems = [];
      if (errs.length) problems.push('consola: ' + errs.join(' | '));
      if (info.overflow > 0) problems.push(`desbordamiento horizontal ${info.overflow}px`);
      if (info.h1 !== 1) problems.push(`h1=${info.h1}`);
      if (!info.desc || info.desc.length > 170) problems.push(`descripción ${info.desc.length}`);
      if (!info.canonical) problems.push('sin canonical');
      if (info.ext.length) problems.push('recursos externos: ' + info.ext.join(','));
      // Las únicas demos enlazadas son las públicas con datos ficticios.
      const demos = info.hrefs.filter((h) => /^https?:\/\/[^/]*\.berceon\.es/.test(h));
      if (demos.some((h) => !['https://core.berceon.es/', 'https://flow.berceon.es/', 'https://desk-demo.berceon.es/'].includes(h))) problems.push('enlace a un subdominio no previsto: ' + demos.join(','));
      if (/\/(productos|products)\/core\/$/.test(r) && !demos.includes('https://core.berceon.es/')) problems.push('falta el enlace a la demo de Core');
      if (/^\/(?:en\/)?(?:(?:productos|products)\/(?:desk\/)?)?$/.test(r) && !demos.includes('https://desk-demo.berceon.es/')) problems.push('falta el enlace a la demo de Desk');
      if (axe.length) problems.push('axe: ' + axe.join(' ; '));
      if (problems.length) { fail++; out.push(`✗ ${w}px ${r}\n    ${problems.join('\n    ')}`); }
    }
    await ctx.close();
  }
  // Enlaces internos
  const broken = [...links].filter((h) => { const f = path.join(dir, decodeURIComponent(h)); return !(fs.existsSync(f) && (fs.statSync(f).isFile() || fs.existsSync(path.join(f, 'index.html')))); });
  if (broken.length) { fail++; out.push('✗ enlaces internos rotos: ' + broken.join(', ')); }
  // Interacciones
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await ctx.newPage();
  await p.goto(base + '/'); await p.keyboard.press('Tab');
  const skip = await p.evaluate(() => document.activeElement.className);
  if (skip !== 'skip') { fail++; out.push('✗ el primer foco no es «Saltar al contenido»'); }
  await p.click('[data-mega-trigger]'); const open = await p.getAttribute('[data-mega-trigger]', 'aria-expanded');
  await p.keyboard.press('Escape'); const closed = await p.getAttribute('[data-mega-trigger]', 'aria-expanded');
  if (open !== 'true' || closed !== 'false') { fail++; out.push('✗ menú de productos (teclado)'); }
  await ctx.close();
  const m = await b.newContext({ viewport: { width: 390, height: 844 } }); const q = await m.newPage();
  await q.goto(base + '/'); await q.click('.burger');
  const vis = await q.waitForSelector('#drawer a[href="/journal/"]', { state: 'visible', timeout: 3000 }).then(() => true, () => false);
  await q.click('#drawer a[href="/journal/"]'); await q.waitForURL('**/journal/');
  if (!vis) { fail++; out.push('✗ menú móvil'); }
  await m.close(); await b.close();
  console.log(out.join('\n') || 'Sin incidencias');
  console.log(`\n${routes.length} páginas × 3 anchos · ${links.size} enlaces internos · incidencias: ${fail}`);
  process.exit(fail ? 1 : 0);
})();
