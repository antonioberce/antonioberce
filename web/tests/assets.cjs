// Genera favicon.ico (PNG 32), apple-touch-icon.png y og.png con la identidad «zafiro». node tests/assets.cjs
// El símbolo sale de src/marca.mjs (generado desde la geometría de la marca); favicon.svg se copia de la marca.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const S = path.resolve(__dirname, '../static');
const F = (file, fam, w) => `@font-face{font-family:${fam};src:url(data:font/woff2;base64,${fs.readFileSync(S + '/assets/fonts/' + file).toString('base64')}) format('woff2');font-weight:${w}}`;
const fonts = F('inter-latin-wght-normal.woff2', 'Inter', '100 900') + F('plus-jakarta-sans-latin-wght-normal.woff2', 'Jakarta', '200 800');
(async () => {
  const { mark } = await import('../src/marca.mjs');
  const b = await chromium.launch();
  const shot = async (w, h, html, file, omit = false) => { const p = await b.newPage({ viewport: { width: w, height: h } }); await p.setContent(`<style>${fonts}*{margin:0;box-sizing:border-box}body{font-family:Inter}svg{display:block}</style>${html}`); await p.evaluate(() => document.fonts.ready); fs.writeFileSync(path.join(S, file), await p.screenshot({ type: 'png', omitBackground: omit })); await p.close(); };
  // Icono: símbolo sobre placa perla (la versión de aplicación de la marca).
  const icon = (n, r, variant) => `<div style="width:${n}px;height:${n}px;background:linear-gradient(#FFFFFF,#EEF1F8);border-radius:${r}px;display:grid;place-items:center"><div style="width:${n * 0.62}px">${mark('berceon', { variant })}</div></div>`;
  await shot(32, 32, `<div style="width:32px;height:32px;display:grid;place-items:center"><div style="width:30px">${mark('berceon', { variant: 'flat' })}</div></div>`, 'favicon.ico', true);
  await shot(180, 180, icon(180, 0, 'full'), 'apple-touch-icon.png');
  await shot(1200, 630, `<div style="width:1200px;height:630px;background:#0A1030;color:#EEF1FA;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden">
    <div style="position:absolute;left:-80px;right:-80px;top:520px;height:2px;background:linear-gradient(90deg,rgba(169,203,255,0),#A9CBFF 55%,#fff);opacity:.5;transform:rotate(-3deg)"></div>
    <div style="display:flex;align-items:center;gap:18px;font-family:Jakarta;font-size:46px;font-weight:640;letter-spacing:-.038em"><div style="width:58px">${mark('berceon', { variant: 'full', dark: true })}</div>Berceon</div>
    <div><div style="font-family:Jakarta;font-size:82px;font-weight:620;letter-spacing:-.03em;word-spacing:.05em;line-height:1.04;max-width:900px">La tecnología al servicio del negocio.</div>
    <div style="margin-top:28px;font-size:28px;color:#A9AFC8;max-width:820px;line-height:1.4">Inteligencia financiera, productividad, datos y automatización.</div></div>
    <div style="font-size:22px;color:#A9CBFF;letter-spacing:.08em;font-weight:600">BERCEON.ES</div></div>`, 'assets/og.png');
  await b.close();
})();
