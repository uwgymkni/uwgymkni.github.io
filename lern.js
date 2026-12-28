/* Gemeinsames Werkzeug der Oberstufe (27.12.2026): Lernstand sichern und mitnehmen, Rechenblatt, ohne WLAN.
   Wird von portal.js, der Startseite und /heute/ geladen. Speichert nur am Gerät, nichts verlässt es von selbst. */
(function () {
  'use strict'; if (window.LERN) return; var D = document, N = navigator;
  function el(n, c, t, f) { var e = D.createElement(n); if (c) e.className = c; if (t != null) e.textContent = t; if (n === 'button') e.type = 'button'; if (f) e.onclick = f; return e; }

  /* ---------- Lernstand sichern: ein Code für alle Klassen und den Maturatrainer ----------
     packe() macht den Code, lies() versteht ihn und alle älteren (MATHE0/1, MT0/1 aus dem Maturatrainer, OM6, OM7),
     zusammen() führt zwei Stände zusammen: Nichts geht verloren, das Bessere bleibt. vergleich() sagt, was hier ist, was im Code und was zusammen. */
  /* Nur für dieses Gerät: Farben, Schrift, Rechenblatt, Tagesrunden und angefangene Probeschularbeiten */
  var OHNE = /^(om5-blatt|om-fz|om-theme|om-beamer|om7-beam|om6-schrift|mt\.hell|portal\.(start|kurve)|heute\.(tipp|runde|farbe)|gang\.(kal|front))$|[-.](theme|fz|z|slim|ps|genau|probe\w*|lauf|tag|entwurf)$/;
  /* Die Unterstufe hat ihre eigene Sicherung (unterstufe/sichern.js) */
  var UNTER = /^om-(1kl|unter|wabensaal|zahlenwald|koloss|nachtschicht|elster|licht|hotel|bergwerk)-/;
  var MEIN = /^(om[5-8]|om-|omlz-|(heute|labor|klasse|gang|portal|maturatrainer)\.)/;
  /* Einstellungen und „zuletzt geöffnet“: Was hier steht, bleibt */
  var HIER = /[-.](mode|last|stoff)([-.]|$)|^portal\.|^heute\.(id|tonne)$|^om6-heft-aus$/;
  /* Probeschularbeit der Hüttentour: Verlauf und laufende Arbeit liegen im selben Speicher, nur der Verlauf geht mit */
  var PS8 = /^om-probesa8-/;
  var MT = 'maturatrainer.v1', TAG = 864e5;
  function hol(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function js(v, d) { try { v = JSON.parse(v); return v == null ? d : v; } catch (e) { return d; } }
  function alles() { var o = {}; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i), v = hol(k); if (MEIN.test(k) && !OHNE.test(k) && !UNTER.test(k) && v != null && v.length < 3e5) o[k] = k === MT ? JSON.stringify(ohneLauf(js(v, {}))) : PS8.test(k) ? JSON.stringify(Object.assign(js(v, {}), { cur: null })) : v; } } catch (e) { } return o; }
  /* Maturatrainer: laufende Übungsrunde und nicht abgegebener Ernstfall bleiben auf dem Gerät */
  function ohneLauf(d) { var u = Object.assign({}, d), p = {}; if (u.ue) { u.ue = Object.assign({}, u.ue); delete u.ue.sess; delete u.ue.ans; } Object.keys(u.pm || {}).forEach(function (t) { var r = p[t] = Object.assign({}, u.pm[t]); if (r.start && !r.submitted) { delete r.ansE; delete r.start; } }); if (u.pm) u.pm = p; return u; }
  function b64(u) { var s = ''; for (var i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function un64(s) { s = s.replace(/=+$/, '').replace(/-/g, '+').replace(/_/g, '/'); if (s.length % 4 === 1) s = s.slice(0, -1); s = atob(s); var u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
  async function strom(u, S) { return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(S)).arrayBuffer()); }
  async function packe() {
    var u = new TextEncoder().encode(JSON.stringify({ v: 2, t: Date.now(), d: alles() }));
    return typeof CompressionStream === 'function' ? 'MATHE1.' + b64(await strom(u, new CompressionStream('gzip'))) : 'MATHE0.' + b64(u);
  }
  /* Ein Satz hinter dem Code stört nicht: Es wird von hinten gekürzt, bis der Code aufgeht. Zeilenumbrüche mitten im Code sind erlaubt. */
  async function auf(text, art) {
    var W = text.split(/\s+/), n, u, V = [], i; for (n = W.length; n > 0 && V.length < 80; n--) V.push(W.slice(0, n).join('').replace(/[^\w+/=-].*$/, ''));
    var kurz = V[0]; for (i = 1; i < 25 && kurz.length > 40; i++) V.push(kurz.slice(0, -i));
    for (i = 0; i < V.length; i++) { try { u = un64(V[i]); if (art) u = await strom(u, new DecompressionStream(art)); return JSON.parse(new TextDecoder().decode(u)); } catch (e) { } }
    return null;
  }
  async function lies(code) {
    var t = String(code), m = /(MATHE[01]\.|MT[01]\.|OM[67]:)([\s\S]*)/.exec(t), o; if (!m) throw new Error('Das ist kein Lernstand. Der Code beginnt mit MATHE.');
    var a = m[1], halb = new Error('Der Code ist unvollständig. Kopier ihn noch einmal ganz.');
    if (/^MATHE/.test(a)) { o = await auf(m[2], a === 'MATHE1.' && 'gzip'); if (o && o.d && typeof o.d === 'object') return { t: +o.t || 0, d: rein(o.d) }; }
    else if (/^MT/.test(a)) { o = await auf(m[2], a === 'MT1.' && 'deflate-raw'); if (o && o.v === 1 && Array.isArray(o.g)) { var d = {}; d[MT] = JSON.stringify(ausMT(o)); return { t: 0, d: d }; } }
    else { o = await auf(m[2], a === 'OM6:' && 'gzip'); if (o) o = o.k || o; if (o && typeof o === 'object' && !Array.isArray(o)) { o = rein(o); if (Object.keys(o).length) return { t: 0, d: o }; } }
    throw halb;
  }
  function rein(d) { var o = {}; Object.keys(d).forEach(function (k) { if (MEIN.test(k) && !OHNE.test(k) && typeof d[k] === 'string' && d[k].length < 1e6) o[k] = d[k]; }); return o; }
  /* Der alte Kurzcode des Maturatrainers, in die Form gebracht, die er selbst speichert */
  function ausMT(o) {
    var zt = function (n) { return n * TAG + TAG / 2; }, D = { gk: {}, gz: {}, wv: {}, pm: {}, sim: {}, ue: { res: {} }, v2: {}, plan: {} }, K = function (x) { return Object.keys(x || {}); };
    o.g.forEach(function (k) { if (/^([A-Z]{2} \d|T2)\.\d+$/.test(k)) D.gk[k] = true; }); K(o.s).forEach(function (k) { if (/^[a-z]+$/.test(k)) D.sim[k] = Math.min(9, +o.s[k] || 0); });
    K(o.z).forEach(function (k) { var x = o.z[k]; D.gz[k] = x.length > 1 ? { s: +x[0], d: zt(x[1]) } : { s: +x[0] }; });
    K(o.w).forEach(function (k) { var x = o.w[k]; D.wv[k] = { h: x[0], n: x[1], t: zt(x[2]), s: +x[3], d: zt(x[4]) }; });
    K(o.r).forEach(function (k) { var x = o.r[k]; D.ue.res[k] = Object.assign({ p: +x[0], t: zt(x[1]), h: +x[2] }, x.length > 3 ? { s: +x[3], d: zt(x[4]) } : {}); });
    K(o.p).forEach(function (k) { D.pm[k] = { points: +o.p[k][0], ts: zt(o.p[k][1]) }; }); if (/^[a-z]{1,2}\d-\d+$/.test(o.l)) D.v2.last = o.l; if (/^\d{4}-\d\d-\d\d$/.test(o.d)) D.plan.ziel = o.d; return D;
  }

  /* ---------- Zusammenführen ---------- */
  function ob(x) { return x && typeof x === 'object' && !Array.isArray(x); }
  function gleich(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  function jeder(a, b, f) { a = a || {}; b = b || {}; var o = {}; Object.keys(a).concat(Object.keys(b)).forEach(function (k) { if (!(k in o)) o[k] = !(k in b) ? a[k] : !(k in a) ? b[k] : f(a[k], b[k], k); }); return o; }
  function neuer(f) { return function (a, b) { return f(b) > f(a) ? b : a; }; }
  /* Allgemein: Mengen vereinen, Zählerstände und Zeiten nehmen das Größere, Ja schlägt Nein, bei Texten gilt, was hier steht */
  function mische(a, b) {
    if (a == null) return b; if (b == null || gleich(a, b)) return a;
    if (Array.isArray(a) && Array.isArray(b)) {
      var S = {}, o = a.concat(b).filter(function (x) { var k = JSON.stringify(x); return S[k] ? false : S[k] = true; }); if (o.every(function (x) { return typeof x === 'number'; })) o.sort(function (x, y) { return x - y; }); return o;
    }
    if (ob(a) && ob(b)) return jeder(a, b, mische);
    if (typeof a === 'number' && typeof b === 'number') return Math.max(a, b); if (typeof a === 'boolean' || typeof b === 'boolean') return a || b; return a;
  }
  /* Mitschriften ohne Zeitangabe: der gemeinsame Anfang einmal, dann beide Fortsetzungen. Zweimal einspielen ändert nichts */
  function strang(a, b) { a = a || []; b = b || []; var i = 0; while (i < a.length && i < b.length && gleich(a[i], b[i])) i++; var r = b.slice(i); if (!r.length) return a; var s = JSON.stringify(r).slice(1, -1); return JSON.stringify(a).indexOf(s) >= 0 ? a : a.concat(r); }

  function mehr(x, y) { return Math.max(x, y); }
  function reihe(a, b) { return a.map(function (x, i) { return Math.max(x, b[i] || 0); }); }
  /* Speicher mit eigener Bedeutung. Wiederholungen: Es gilt der Eintrag, der zuletzt geübt wurde */
  var EIGEN = [
    [/^heute\.v1$/, function (a, b) {
      var o = mische(a, b); o.k = a.k || b.k || 0; o.kap = jeder(b.kap, a.kap, function (x, y) { return y; }); o.zf = jeder(a.zf, b.zf, mehr); o.log = strang(a.log, b.log).slice(-1500);
      o.q = jeder(a.q, b.q, function (x, y) { var z = (y[3] || 0) > (x[3] || 0) ? y : (x[3] || 0) > (y[3] || 0) ? x : x[0] <= y[0] ? x : y; z = z.slice(); z[2] = Math.max(x[2] || 0, y[2] || 0); return z; });
      var T = {}; (a.tage || []).concat(b.tage || []).forEach(function (x) { if (!T[x[0]] || x[2] > T[x[0]][2]) T[x[0]] = x; }); o.tage = Object.keys(T).map(function (k) { return T[k]; }).sort(function (x, y) { return x[0] - y[0]; }).slice(-60); return o;
    }],
    [/^klasse\.v1$/, function (a, b) { return { t: Math.min(a.t || b.t, b.t || a.t), k: a.k || b.k, d: jeder(a.d, b.d, neuer(function (x) { return x[2] || 0; })) }; }],
    [/^om5-ik$/, function (a, b) { return { v: a.v || 1, st: jeder(a.st, b.st, function (x, y) { return Math.min(x, y); }), r: jeder(a.r, b.r, function (x, y) { return mische(x, y).sort(function (p, q) { return p[0] - q[0]; }).slice(-12); }) }; }],
    [/-bau$/, function (a, b) { return jeder(a, b, function (x, y) { return { due: Math.min(x.due, y.due), n: Math.max(x.n, y.n) }; }); }],
    /* Dunkelkammer: r und die Liste b gelten von der Seite, auf der die Aufgabe öfter dran war */
    [/^om7-via$/, function (a, b) {
      var o = mische(a, b), n = function (s, id) { var x = (s.t || {})[id] || {}; return (x.ok || 0) + (x.bad || 0); }, wer = function (id) { return n(b, id) > n(a, id) ? b : a; }; o.tag = a.tag || {}; o.r = {}; o.b = [];
      Object.keys(Object.assign({}, a.r, b.r)).forEach(function (id) { var s = wer(id); o.r[id] = (s.r || {})[id] || (a.r || {})[id] || (b.r || {})[id]; }); (a.b || []).concat(b.b || []).forEach(function (id) { if (o.b.indexOf(id) < 0 && (n(a, id) === n(b, id) || (wer(id).b || []).indexOf(id) >= 0)) o.b.push(id); }); return o;
    }],
    /* Liniennetz: log merkt den letzten Versuch, rep gehört dazu */
    [/^om-(liniennetz-6|huettentour-8|glocknerrunde-8|integral-t2)-v1$/, function (a, b) {
      var o = mische(a, b), z = function (s, k) { return ((s.log || {})[k] || {}).ts || 0; }; if (a.heute || b.heute) o.heute = a.heute || b.heute;
      if (o.log) o.log = jeder(a.log, b.log, function (x, y) { return Object.assign({}, x, y, (x.ts || 0) >= (y.ts || 0) ? x : y, { n: Math.max(x.n || 0, y.n || 0), ok: Math.max(x.ok || 0, y.ok || 0) }); }); if (o.rep) o.rep = jeder(a.rep, b.rep, function (x, y, k) { return z(b, k) > z(a, k) ? y : x; }); return o;
    }],
    [PS8, function (a, b) { return Object.assign({}, b, a, { cur: a.cur || null, hist: mische(a.hist || [], b.hist || []).sort(function (x, y) { return y.d - x.d; }) }); }],
    /* Zählerstände in einer Liste: je Platz das Größere */
    [/^om5sum-/, reihe],
    [/^labor\.v1$/, function (a, b) { var o = mische(a, b); if (a.muenz && b.muenz) o.muenz = reihe(a.muenz, b.muenz); return o; }],
    [/^maturatrainer\.v1$/, function (a, b) {
      var o = mische(a, b), t = neuer(function (x) { return x.t || 0; }); o.gk = jeder(a.gk, b.gk, function (x, y) { return x || y; });
      o.ca = jeder(a.ca, b.ca, function (x, y) { return (y.s == null ? -1 : y.s) > (x.s == null ? -1 : x.s) ? y : x; }); o.gz = jeder(a.gz, b.gz, neuer(function (x) { return (x.s || 0) + (x.d == null ? 10 : 0); })); o.wv = jeder(a.wv, b.wv, t); o.ci = jeder(a.ci, b.ci, t);
      Object.keys(o.wv).forEach(function (k) { var x = o.wv[k]; if (!x || !/^[a-z]{1,2}\d-\d+-\d+-a$/.test(x.h)) delete o.wv[k]; else x.n = String(x.n).replace(/[<>&]/g, ''); });
      var u = a.ue || {}, w = b.ue || {}; o.ue = Object.assign({}, w, u, { res: jeder(u.res, w.res, t) });
      o.pm = jeder(a.pm, b.pm, function (x, y) { var lauf = x.start && !x.submitted, r = !lauf && y.submitted && (!x.submitted || (y.ts || 0) > (x.ts || 0)) ? Object.assign({}, x, y) : Object.assign({}, y, x); if (typeof y.points === 'number' && (typeof x.points !== 'number' || (y.ts || 0) > (x.ts || 0))) { r.points = y.points; r.ts = y.ts; } r.ans = Object.assign({}, y.ans, x.ans); if (lauf) ['submitted', 'showRes', 'left'].forEach(function (z) { if (z in x) r[z] = x[z]; else delete r[z]; }); return r; });
      if (a.mix || b.mix) { o.mix = a.mix || b.mix; var M = (a.mix ? a : b).pm || {}; if (M.mix) o.pm.mix = M.mix; else delete o.pm.mix; }
      o.v2 = Object.assign({}, b.v2, a.v2); o.v3 = Object.assign({}, b.v3, a.v3); if ((b.v3 || {}).checkinFertig) o.v3.checkinFertig = 1; o.plan = Object.keys(a.plan || {}).length ? a.plan : b.plan || {}; return o;
    }]
  ];
  function zwei(k, a, b) {
    if (k === MT && a == null) a = '{}'; if (a == null) return b; if (b == null || a === b || UNTER.test(k) || HIER.test(k)) return a;
    if (k === 'om-i3-visited') return a.split(',').concat(b.split(',')).filter(function (x, i, L) { return x && L.indexOf(x) === i; }).join(',');
    var A = js(a), B = js(b); if (A === undefined || B === undefined || A === null || typeof A !== typeof B) return a; var r = null; EIGEN.forEach(function (e) { if (e[0].test(k)) r = e[1]; });
    try { return JSON.stringify((r || mische)(A, B)); } catch (e) { return a; }
  }
  /* Nur die Teile, in denen sich durch den Code etwas ändert */
  function zusammen(o) { var n = {}; Object.keys(o.d).forEach(function (k) { var h = hol(k), z = zwei(k, h, o.d[k]); if (z !== h) n[k] = z; }); summen(n, function (k) { return k in n ? n[k] : hol(k); }); return n; }
  /* Die 5. und 6. Klasse merken je Kapitel eine Summe: aus den vereinten Schritten neu rechnen */
  var BU = { zahlenmengen: 'z', terme: 'e', funktionen: 'f', mengen: 'm', gleichungen: 'g', quad: 'q', trig: 't', vek: 'v' }, BU6 = { fun: 'f', poly: 'p', log: 'l', exp: 'e', trig: 't', mod: 'g', vek: 'v', vek3: 'r', stat: 's' };
  function schritte(v) { var p = js(v, {}), s = 0; Object.keys(p).forEach(function (k) { s += ((p[k] || {}).d || []).length; }); return s; }
  function summen(n, get) { Object.keys(BU).forEach(function (k) { var p = 'om5' + BU[k] + '-prog-S', q = 'om5sum-' + k + '-S', x = js(get(q)); if (p in n && Array.isArray(x)) n[q] = JSON.stringify([Math.min(x[1], Math.max(x[0], schritte(get(p)))), x[1]]); });
    var h = 'om6-hub-prog-S', H = js(get(h)), neu = false; if (H) { Object.keys(BU6).forEach(function (k) { var p = 'om6' + BU6[k] + '-prog-S', x = H[k]; if (p in n && x) { var d = Math.min(x.n || 999, Math.max(x.d || 0, schritte(get(p)))); if (d !== x.d) { x.d = d; neu = true; } } }); if (neu) n[h] = JSON.stringify(H); } }
  function setze(o) { var n = zusammen(o), z = 0; Object.keys(n).forEach(function (k) { try { localStorage.setItem(k, n[k]); z++; } catch (e) { } }); return z; }

  /* Was geschafft ist, je Bereich: [Name, Mehrzahl, hier, im Code, zusammen] */
  function zaehle(get, keys) {
    var s = { 5: 0, 6: 0, 7: schritte(get('om7-prog')), 8: schritte(get('om8g-prog')), M: 0, U: 0, H: 0 }, m = js(get(MT), {}).gk || {};
    keys.forEach(function (k) { if (/^om5[a-z]-prog-S$/.test(k)) s[5] += schritte(get(k)); if (/^om6[a-z]*\d?-prog-S$/.test(k)) s[6] += schritte(get(k)); if (/^om-(hoehenmeter-5|liniennetz-6|huettentour-8|glocknerrunde-8|integral-t2)-v1$/.test(k)) s.U += Object.keys(js(get(k), {}).done || {}).length; });
    var v = js(get('om7-via'), {}).t || {}; s.U += Object.keys(v).filter(function (k) { return v[k].ok > 0; }).length; s.M = Object.keys(m).filter(function (k) { return m[k]; }).length; s.H = Object.keys(js(get('heute.v1'), {}).q || {}).length; return s;
  }
  function vergleich(o) {
    var n = zusammen(o), L = []; try { for (var i = 0; i < localStorage.length; i++) L.push(localStorage.key(i)); } catch (e) { } var K = Object.keys(o.d), H = zaehle(hol, L), C = zaehle(function (k) { return k in o.d ? o.d[k] : null; }, K), Z = zaehle(function (k) { return k in n ? n[k] : hol(k); }, L.concat(K.filter(function (k) { return L.indexOf(k) < 0; })));
    return [['5', '5. Klasse', 'Schritte'], ['6', '6. Klasse', 'Schritte'], ['7', '7. Klasse', 'Schritte'], ['8', '8. Klasse', 'Schritte'], ['M', 'Matura', 'Stationen'], ['U', 'Übungen', 'Aufgaben'], ['H', '„Heute“', 'Fragen']].map(function (x) { return { name: x[1], was: x[2], hier: H[x[0]], code: C[x[0]], neu: Z[x[0]] }; }).filter(function (x) { return x.hier || x.code; });
  }
  /* Für die Erinnerung im Maturatrainer: Hier wurde gerade gesichert */
  function gesichert() { var d = js(hol(MT)); if (!d) return; d.v3 = d.v3 || {}; d.v3.sich = { t: Date.now(), n: Object.keys(d.gk || {}).filter(function (k) { return d.gk[k]; }).length }; try { localStorage.setItem(MT, JSON.stringify(d)); } catch (e) { } }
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
  window.LERN = { packe: packe, lies: lies, setze: setze, vergleich: vergleich, gesichert: gesichert, blatt: blatt, schalte: schalte, offen: function () { return !!B && !B.el.hidden; } };
})();
