// Genera favicon.ico (PNG 32), apple-touch-icon.png y og.png a partir de la identidad. node tests/assets.cjs
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const S = path.resolve(__dirname, '../static');
const bands = (top) => `<path fill="${top}" d="M3 73 L43 33 Q57 19 74 19 H111 Q113 19 112 22 Q104 43 84 44 H73 Q55 44 43 57 L32 68 Q25 75 14 75 H4 Q2 75 3 73Z"/><path fill="#157F83" d="M15 99 L58 58 Q70 47 86 47 H111 Q113 47 111 50 L82 84 Q68 100 48 100 H16 Q14 100 15 99Z"/><path fill="#BFE1DD" d="M42 75 L58 59 Q70 47 86 47 H111 Q106 56 94 58 H79 Q62 58 51 68Z"/>`;
const font = `@font-face{font-family:Inter;src:url(data:font/woff2;base64,${fs.readFileSync(S + '/assets/fonts/inter-latin-wght-normal.woff2').toString('base64')}) format('woff2');font-weight:100 900}`;
(async () => {
  const b = await chromium.launch();
  const shot = async (w, h, html, file, omit = false) => { const p = await b.newPage({ viewport: { width: w, height: h } }); await p.setContent(`<style>${font}*{margin:0;box-sizing:border-box}body{font-family:Inter}</style>${html}`); await p.evaluate(() => document.fonts.ready); fs.writeFileSync(path.join(S, file), await p.screenshot({ type: 'png', omitBackground: omit })); await p.close(); };
  const icon = (n, r) => `<div style="width:${n}px;height:${n}px;background:#0E343A;border-radius:${r}px;display:grid;place-items:center"><svg viewBox="0 0 116 119" width="${n * 0.62}">${bands('#F7F5F0')}</svg></div>`;
  await shot(32, 32, icon(32, 7), 'favicon.ico', true);
  await shot(180, 180, icon(180, 0), 'apple-touch-icon.png');
  await shot(1200, 630, `<div style="width:1200px;height:630px;background:#0E343A;color:#F7F5F0;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden">
    <svg viewBox="0 0 116 119" style="position:absolute;right:-90px;top:-60px;width:620px;opacity:.13">${bands('#F7F5F0')}</svg>
    <div style="display:flex;align-items:center;gap:16px;font-size:44px;font-weight:650;letter-spacing:-.045em"><svg viewBox="0 0 116 119" width="56">${bands('#F7F5F0')}</svg>Berceon</div>
    <div><div style="font-size:84px;font-weight:620;letter-spacing:-.042em;line-height:1.02;max-width:900px">La tecnología al servicio del negocio.</div>
    <div style="margin-top:28px;font-size:28px;color:#A9C9C6;max-width:820px;line-height:1.4">Inteligencia financiera, productividad, datos y automatización.</div></div>
    <div style="font-size:22px;color:#BFE1DD;letter-spacing:.08em;font-weight:600">BERCEON.ES</div></div>`, 'assets/og.png');
  await b.close();
})();
