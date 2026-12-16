// Capturas: node tests/shots.cjs <base> <outdir> <ruta[,ruta]> [anchos] [full|fold]
const { chromium } = require('playwright');
(async () => {
  const [base, out, routes, widths = '390,768,1440', mode = 'full'] = process.argv.slice(2);
  const b = await chromium.launch();
  for (const w of widths.split(',').map(Number)) {
    const ctx = await b.newContext({ viewport: { width: w, height: w < 500 ? 844 : 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    for (const r of routes.split(',')) {
      await p.goto(base + r, { waitUntil: 'networkidle' });
      await p.evaluate(() => document.fonts.ready);
      await p.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
        window.scrollTo(0, 0);
        await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
      });
      const name = (r.replace(/^\/|\/$/g, '').replace(/\//g, '_') || 'inicio') + `-${w}.png`;
      await p.screenshot({ path: `${out}/${name}`, fullPage: mode === 'full' });
    }
    await ctx.close();
  }
  await b.close();
})();
