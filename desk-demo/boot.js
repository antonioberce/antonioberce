// Apariencia (Ajustes › Aspecto): se aplica antes de que se pinte nada, para que no parpadee al abrir.
(function () {
  try {
    // Sin preferencia guardada, Desk arranca en claro (como la maqueta de berceon.es).
    var p = JSON.parse(localStorage.getItem('oficina-prefs') || '{}') || {};
    var root = document.documentElement;
    // Con el fondo de paisaje (el de serie), los colores son siempre los de noche.
    var look = p.look === 'liso' ? 'liso' : 'paisaje';
    root.setAttribute('data-look', look);
    var t = look === 'paisaje' ? 'oscuro' : p.theme || 'claro';
    if (t === 'claro') root.setAttribute('data-theme', 'light');
    else if (t === 'oscuro') root.setAttribute('data-theme', 'dark');
    var light = t === 'claro' || (t !== 'oscuro' && window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches);
    var bar = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
    // En claro, la barra de estado del iPhone con letras oscuras; en oscuro, transparente con letras blancas.
    if (bar) bar.setAttribute('content', light ? 'default' : 'black-translucent');
  } catch (e) { /* sin preferencias: se sigue al sistema */ }
})();

// Red de seguridad del arranque: si la app falla o no aparece en unos segundos, en vez de una pantalla
// en blanco se muestra un aviso con un botón para reparar (borra la copia guardada y recarga).
// El error se envía al servidor (solo el mensaje técnico) para poder ver qué pasó en los registros.
(function () {
  var sent = 0;
  function report(kind, msg, stack) {
    if (sent++ > 5) return;
    try {
      fetch('/api/client-error', {
        method: 'POST', credentials: 'same-origin', keepalive: true,
        headers: { 'x-oficina': '1', 'content-type': 'application/json' },
        body: JSON.stringify({ kind: kind, message: String(msg || '').slice(0, 500), stack: String(stack || '').slice(0, 1500), url: location.hash, ua: navigator.userAgent, booted: !!window.__oficinaBooted }),
      }).catch(function () {});
    } catch (e) { /* nada */ }
  }
  window.__oficinaReport = report;
  window.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t !== window && (t.src || t.href)) report('resource', 'No se pudo cargar ' + (t.src || t.href));
    else report('error', e.message, e.error && e.error.stack);
  }, true);
  window.addEventListener('unhandledrejection', function (e) {
    var r = e.reason || {};
    report('rejection', r.message || r, r.stack);
  });

  // Solo borra la copia guardada si llega al servidor (si la conexión está bloqueada, la copia es lo único que hay).
  function repair() {
    var small = document.querySelector('#boot-fail small');
    if (small) small.textContent = 'Comprobando la conexión…';
    var ctrl = window.AbortController ? new AbortController() : null;
    var t = setTimeout(function () { if (ctrl) ctrl.abort(); }, 6000);
    fetch('/api/auth/state', { cache: 'no-store', credentials: 'same-origin', signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) { clearTimeout(t); if (!r.ok) throw new Error('http'); clearAndReload(); })
      .catch(function () {
        clearTimeout(t);
        if (small) small.textContent = 'No llego al servidor desde esta conexión. Prueba con otra wifi o con la app 1.1.1.1 y vuelve a pulsar.';
      });
  }
  function clearAndReload() {
    var jobs = [];
    try { if (navigator.serviceWorker) jobs.push(navigator.serviceWorker.getRegistrations().then(function (rs) { return Promise.all(rs.map(function (r) { return r.unregister(); })); })); } catch (e) { /* nada */ }
    try { if (window.caches) jobs.push(caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); })); } catch (e) { /* nada */ }
    Promise.all(jobs).catch(function () {}).then(function () { location.replace('/?r=' + Date.now() + location.hash); });
  }
  window.__oficinaRepair = repair;

  window.__oficinaFail = function (why) {
    if (document.getElementById('boot-fail')) return;
    var box = document.createElement('div');
    box.id = 'boot-fail';
    box.setAttribute('style', 'position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:32px;background:#0A1028;color:#F3F6FF;font:16px -apple-system,system-ui,sans-serif;text-align:center');
    box.innerHTML = '<div style="font-size:40px">🛠️</div><b style="font-size:19px">Berceon Desk no ha podido abrirse</b>' +
      '<span style="opacity:.75;max-width:320px">Tus datos están a salvo. Pulsa «Reparar» para descargar la última versión.</span>' +
      '<span style="opacity:.6;max-width:320px;font-size:14px">Si no carga aunque tengas internet, puede que tu operador esté bloqueando la conexión (pasa en horario de fútbol): prueba con otra wifi o con la app 1.1.1.1.</span>' +
      '<button type="button" style="font:inherit;font-weight:600;padding:12px 26px;border:0;border-radius:12px;background:#2F69F5;color:#fff">Reparar y abrir</button>' +
      '<small style="opacity:.45;max-width:320px;word-break:break-word"></small>';
    box.querySelector('small').textContent = why || '';
    box.querySelector('button').addEventListener('click', repair);
    document.body.appendChild(box);
  };

  // Si en 12 s la app no ha arrancado, se ofrece reparar.
  setTimeout(function () {
    if (!window.__oficinaBooted) { report('timeout', 'La app no arrancó en 12 s'); window.__oficinaFail('No ha arrancado a tiempo.'); }
    else if (document.querySelector('.splash')) { report('splash', 'Se quedó en la pantalla de inicio 12 s'); window.__oficinaFail('Se ha quedado en la pantalla de inicio.'); }
  }, 12000);
})();
