/* Gemeinsames Werkzeug der Oberstufe (27.12.2026): Lernstand sichern und mitnehmen, Rechenblatt, ohne WLAN.
   Wird von portal.js, der Startseite und /heute/ geladen. Speichert nur am Gerät, nichts verlässt es von selbst. */
(function () {
  'use strict'; if (window.LERN) return; var D = document, N = navigator;
  function el(n, c, t, f) { var e = D.createElement(n); if (c) e.className = c; if (t != null) e.textContent = t; if (n === 'button') e.type = 'button'; if (f) e.onclick = f; return e; }

  /* ---------- Lernstand sichern ---------- */
  var OHNE = /^(om5-blatt|om-fz|portal\.start)$/;
  function alles() { var o = {}; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i), v = localStorage.getItem(k); if (!OHNE.test(k) && v.length < 3e5) o[k] = v; } return o; }
  function b64(u) { var s = ''; for (var i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function un64(s) { s = atob(s.replace(/-/g, '+').replace(/_/g, '/')); var u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
  async function strom(u, S) { return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(S)).arrayBuffer()); }
  async function packe() {
    var u = new TextEncoder().encode(JSON.stringify({ v: 1, t: Date.now(), d: alles() }));
    return typeof CompressionStream === 'function' ? 'MATHE1.' + b64(await strom(u, new CompressionStream('gzip'))) : 'MATHE0.' + b64(u);
  }
  async function lies(code) {
    var m = /MATHE([01])\.([\w-]+)/.exec(String(code).replace(/\s+/g, '')); if (!m) throw new Error('Das ist kein Lernstand. Der Code beginnt mit MATHE.');
    var u = un64(m[2]); if (m[1] === '1') u = await strom(u, new DecompressionStream('gzip')); var o = JSON.parse(new TextDecoder().decode(u)); if (!o || !o.d) throw new Error('Der Code ist unvollständig. Kopier ihn noch einmal ganz.'); return o;
  }
  function setze(o) { var n = 0; Object.keys(o.d).forEach(function (k) { try { localStorage.setItem(k, o.d[k]); n++; } catch (e) { } }); return n; }
  try { if (N.storage && N.storage.persist) N.storage.persisted().then(function (j) { if (!j) N.storage.persist(); }).catch(function () { }); } catch (e) { }

  /* ---------- Ohne WLAN: was einmal offen war, bleibt ---------- */
  if ('serviceWorker' in N && location.protocol === 'https:') addEventListener('load', function () { N.serviceWorker.register('/sw.js').catch(function () { }); });

  /* ---------- Rechenblatt ---------- */
  var B = null, STIFT = false;
  function css() {
    if (D.getElementById('lern-css')) return; var s = el('style'); s.id = 'lern-css';
    s.textContent = '.lern-blatt{position:fixed;z-index:2147479000;display:flex;flex-direction:column;background:#fff;color:#14275A;font:600 16px/1.2 system-ui,sans-serif;box-shadow:0 0 34px rgba(0,0,0,.34);-webkit-user-select:none;user-select:none}.lern-blatt[hidden]{display:none}' +
      '.lern-blatt .lb-w{flex:none;display:flex;align-items:center;gap:2px;padding:4px 6px;border-bottom:1.5px solid #B9D3E4;background:#EEF6FB}.lern-blatt button{all:unset;box-sizing:border-box;cursor:pointer;min-height:44px;min-width:44px;padding:0 11px;border-radius:10px;display:inline-flex;align-items:center;justify-content:center;font:600 15px/1 inherit;white-space:nowrap}.lern-blatt button:hover{background:#D7E9F4}.lern-blatt button[aria-pressed=true]{background:#14275A;color:#fff}.lern-blatt button:focus-visible{outline:3px solid #14275A;outline-offset:-3px}.lern-blatt .lb-f{flex:1}' +
      '.lern-blatt .lb-t{flex:1;position:relative;min-height:0;touch-action:none;cursor:crosshair;background-image:linear-gradient(#D3E6F2 1px,transparent 1px),linear-gradient(90deg,#D3E6F2 1px,transparent 1px);background-size:22px 22px}.lern-blatt canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}.lern-blatt p{position:absolute;left:16px;top:12px;margin:0;color:#5A6B8E;font-weight:500;pointer-events:none}@media print{.lern-blatt{display:none}}';
    D.head.append(s);
  }
  /* host: Element, in dem das Blatt liegt (dann ohne eigenen Rahmen), sonst schwebt es rechts oder unten */
  function blatt(host, o) {
    css(); o = o || {}; var W = el('div', 'lern-blatt'), T = el('div', 'lb-t'), c = el('canvas'), hin = el('p', '', 'Platz zum Rechnen. Stift oder Finger.'), L = el('div', 'lb-w'), S = [], rad = false, z = null, K = null;
    W.setAttribute('aria-label', 'Rechenblatt');
    var br = el('button', '', 'Radieren', function () { rad = !rad; br.setAttribute('aria-pressed', String(rad)); }); br.setAttribute('aria-pressed', 'false');
    L.append(br, el('button', '', 'Zurück', function () { S.pop(); mal(); }), el('button', '', 'Leeren', function () { S = []; mal(); }), el('span', 'lb-f'));
    if (o.seite) L.append(el('button', '', 'Seite wechseln', o.seite)); if (o.zu) { var x = el('button', '', '✕', o.zu); x.setAttribute('aria-label', 'Rechenblatt schließen'); L.append(x); }
    T.append(hin, c); W.append(L, T); if (host) { W.style.position = 'static'; W.style.height = '100%'; W.style.boxShadow = 'none'; }
    (host || D.body).append(W);
    function zug(a) { K.strokeStyle = '#14275A'; K.lineCap = K.lineJoin = 'round'; for (var i = 1; i < a.length; i++) { K.lineWidth = a[i][2]; K.beginPath(); K.moveTo(a[i - 1][0], a[i - 1][1]); K.lineTo(a[i][0], a[i][1]); K.stroke(); } }
    function mal() { var r = c.getBoundingClientRect(), q = Math.min(2, devicePixelRatio || 1); if (!r.width) return; c.width = r.width * q; c.height = r.height * q; K = c.getContext('2d'); K.scale(q, q); S.forEach(zug); hin.hidden = S.length > 0; }
    function ort(e) { var r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top, e.pointerType === 'pen' ? 1.1 + (e.pressure || .4) * 3 : 2.6]; }
    function weg(p) { var n = S.length; S = S.filter(function (a) { return !a.some(function (q) { return Math.hypot(q[0] - p[0], q[1] - p[1]) < 13; }); }); if (S.length !== n) mal(); }
    c.addEventListener('pointerdown', function (e) { if (e.pointerType === 'pen') STIFT = true; if (e.pointerType === 'touch' && STIFT) return; e.preventDefault(); try { c.setPointerCapture(e.pointerId); } catch (_) { } var p = ort(e); if (rad) { z = 'rad'; return weg(p); } z = [p, [p[0] + .2, p[1], p[2]]]; S.push(z); if (!K) mal(); zug(z); hin.hidden = true; });
    c.addEventListener('pointermove', function (e) { if (!z) return; if (z === 'rad') return weg(ort(e)); (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e]).forEach(function (k) { z.push(ort(k)); zug(z.slice(-2)); }); });
    ['pointerup', 'pointercancel'].forEach(function (n) { c.addEventListener(n, function () { z = null; }); }); c.addEventListener('touchstart', function (e) { e.preventDefault(); }, { passive: false });
    if (window.ResizeObserver) new ResizeObserver(mal).observe(T); setTimeout(mal, 0);
    return { el: W, leer: function () { S = []; mal(); }, hat: function () { return S.length > 0; }, mal: mal };
  }
  /* Schwebendes Blatt neben dem Modul. platz(px, seite) macht dem Blatt Platz, wenn das Modul in einem Rahmen liegt. */
  var SEITE = 'rechts';
  function lege(platz) {
    if (!B || B.el.hidden) { platz && platz(0, 'rechts'); return; } var s = B.el.style, hoch = innerWidth < 900 || innerWidth < innerHeight, w = Math.round(innerWidth * .42), h = Math.round((innerHeight - 56) * .42);
    if (hoch) { s.left = s.right = '0'; s.bottom = '0'; s.top = 'auto'; s.width = 'auto'; s.height = h + 'px'; platz && platz(h, 'unten'); }
    else { s.top = 'var(--pl,56px)'; s.bottom = '0'; s.height = 'auto'; s.width = w + 'px'; s.left = SEITE === 'links' ? '0' : 'auto'; s.right = SEITE === 'links' ? 'auto' : '0'; platz && platz(w, SEITE); }
  }
  function schalte(platz) {
    if (!B) { B = blatt(null, { zu: function () { schalte(platz); }, seite: function () { SEITE = SEITE === 'rechts' ? 'links' : 'rechts'; lege(platz); } }); B.el.hidden = true; addEventListener('resize', function () { lege(platz); }); }
    B.el.hidden = !B.el.hidden; lege(platz); return !B.el.hidden;
  }
  window.LERN = { packe: packe, lies: lies, setze: setze, blatt: blatt, schalte: schalte, offen: function () { return !!B && !B.el.hidden; } };
})();
