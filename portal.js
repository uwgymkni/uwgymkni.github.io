/* Gemeinsame Leiste der Oberstufe: in jedem Teil dieselben Felder an derselben Stelle.
   Einbinden mit <script src="/portal.js" defer></script>. Sie liegt über der eigenen Leiste des Moduls und
   drückt deren Knöpfe. Farbe und Schrift übernimmt sie vom Modul. Fehlt die Datei, erscheint wieder die eigene Leiste.
   Ein neues Modul braucht einen Eintrag in TEILE. */
(function () {
  'use strict';
  var pfad = location.pathname, LS = function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } };
  var START = '/kurve/', D = document, N = navigator;
  /* iPad: Safari bricht sein Vollbild beim Ziehen nach unten ab. Dort hilft nur das Symbol am Home-Bildschirm. */
  var IPAD = /iPad/.test(N.userAgent) || /Macintosh/.test(N.userAgent) && N.maxTouchPoints > 1, APP = N.standalone || matchMedia('(display-mode: standalone)').matches, HILFE = false;
  if (!D.querySelector('link[rel=manifest]')) { var mf = D.createElement('link'); mf.rel = 'manifest'; mf.href = '/oberstufe.webmanifest'; D.head.append(mf); }
  if (!D.querySelector('link[rel=apple-touch-icon]')) { var ai = D.createElement('link'); ai.rel = 'apple-touch-icon'; ai.href = '/symbol.png'; D.head.append(ai); }
  /* Lernstand sichern, Rechenblatt, ohne WLAN: siehe /lern.js */
  if (!window.LERN && !D.querySelector('script[src="/lern.js"]')) { var lj = D.createElement('script'); lj.src = '/lern.js'; D.head.append(lj); }
  function q(s, d) { return (d || D).querySelector(s); }
  function txt(e) { return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function da(e) { return !!e && !e.hidden && getComputedStyle(e).display !== 'none'; }
  function klick(e) { return e ? function () { e.click(); } : null; }
  function an(e) { return e.getAttribute('aria-pressed') === 'true'; }
  function rahmen(s) { try { var f = q(s), d = f.contentDocument; return d && d.body && d.body.childElementCount && d.URL !== 'about:blank' ? d : null; } catch (e) { return null; } }
  function hin(h) { return function () { location.hash = h; }; }

  /* Schrift, Farben, Regie und Beamer heißen in den Modulen der 5. bis 7. Klasse gleich */
  function modul(d) {
    var o = { fz: [q('[data-a=zm],.zb:not(.big)', d), q('[data-a=zp],.zb.big', d), txt(q('.zval', d))], extra: [] }, t = q('[data-a=theme]', d), m = q('.tbtn.menu', d), p = q('.prog', d), s = q('.tbstar,.tstars,.thm', d), r = q('[data-a=regie]', d), k = q('header.topbar', d);
    if (t) { var dk = d.documentElement.getAttribute('data-theme') === 'dark'; o.farbe = [['Hell', !dk, dk && klick(t)], ['Dunkel', dk, !dk && klick(t)]]; }
    o.bar = k; o.lauf = p && p.style.width;
    if (m) o.liste = klick(da(m) ? m : q('[data-a=full]', d));
    if (s) { var b = q('b', s), i = q('.tbs-r', s); o.stand = b && i ? txt(b) + ' · ' + txt(i) : txt(s); o.standF = s.href ? klick(s) : null; }
    [].forEach.call(d.querySelectorAll('.tsw'), function (e) { var n = txt(e); if (da(e)) o.extra.push([n === 'Beamer' ? 'Für den Beamer, groß und hell' : n === 'Zu zweit' ? 'Vorhersagen zu zweit' : n, an(e), klick(e)]); });
    if (da(r)) o.extra.push(['Regie für die Stunde', an(r), klick(r)]);
    return o;
  }
  function titel(d) { var t = q('.tb-t', d); return txt(q('b', t || d) && t ? q('b', t) : t); }
  function leer(e, a) { for (var k in a) e[k] = a[k]; return e; }

  var MA = [['Lernen', 'grundkompetenzen.html'], ['Üben', 'probematura.html#ueben'], ['Simulator', 'simulator.html'], ['Probematura', 'probematura.html'], ['Prüfungstipps', 'allgemeines.html']];
  var TEILE = {
    mathematik_5kl: {
      name: '5. Klasse', bild: '<path d="M2 19 8.500 8l3 4.500L15 6l7 13z"/>', heim: hin('start'),
      css: 'header.auf [data-wer],header.auf #voll{display:none}#start{min-height:calc(100dvh - var(--pl))!important;margin-top:var(--pl)}main.platz{height:calc(100dvh - var(--pl));margin-top:var(--pl)}@media(max-width:899px){main.platz{height:auto;min-height:calc(100dvh - var(--pl))}}@media(min-width:600px) and (max-width:899px) and (min-height:900px),(min-width:480px) and (max-width:899px) and (min-height:600px) and (max-height:899px){main.platz{height:calc(100dvh - var(--pl));min-height:0}}.kopf>:not(.mitte){display:none!important}.kopf{min-height:0!important;padding-top:.15rem!important;padding-bottom:.15rem!important;grid-template-columns:1fr!important}.kopf .mitte{grid-row:1!important;grid-column:1!important;justify-self:center;padding:0!important}@media(min-width:1060px){body:has(#platz:not([hidden])) #portal .ti{max-width:calc(50vw - 352px)}.platz>.kopf{position:fixed;z-index:2147480100;top:0;left:43%;right:31%;height:var(--pl);background:none!important;pointer-events:none}.platz{grid-template-rows:auto minmax(0,1fr) auto!important}}',
      lies: function () {
        var st = q('#start'), pl = q('#platz'), w = LS('om5-hub-mode', 'schueler') === 'lehrer' ? 'L' : 'S', stell = function (m) { var b = q('[data-wer=' + (m === 'L' ? 'lehrer' : 'schueler') + ']'); if (b) b.click(); };
        if (!st.hidden) return { zu: 1, bar: q('header.auf'), grund: st, modus: w, stell: stell };
        var ro = q('#reihenort'), ri = location.hash.slice(1).split('/')[1]; if (ro && !ro.hidden) return { bar: q('header.auf'), grund: st, ober: ri ? 'Eine Zahl ändert sich' : 'Höhenmeter', titel: ri ? REIHEN.titel(ri) : 'Eine Zahl ändert sich', liste: hin(ri ? 'reihe' : 'uebung/alle'), quer: ri && REIHEN.kap(ri) ? ['Erklären', hin(REIHEN.kap(ri) + '/' + (w === 'L' ? 'lehrer' : 'schueler'))] : null };
        if (!pl.hidden) return { bar: q('header.kopf'), grund: st, titel: txt(q('#titel')), quer: ['Erklären', klick(q('#erkl'))], neben: da(q('#mehr')) || q('#mehr') && !q('#mehr').hidden ? [['Mehr Aufgaben', klick(q('#mehr'))]] : [] };
        var d = rahmen('#frame'); if (!d) return { titel: '' };
        var o = modul(d), h = location.hash.slice(1).split('/'), K = window.IK5 && IK5.KAP.filter(function (k) { return k.id === h[0]; })[0];
        if (h[0] === 'uebung') { var ka = (/^kap-(.+)$/.exec(h[1]) || [])[1], ke = window.IK5 && IK5.KAP.filter(function (k) { return k.id === ka; })[0]; return leer(o, { ober: ke ? ke.t : '', quer: ke && ['Erklären', hin(ka + '/' + (w === 'L' ? 'lehrer' : 'schueler'))], titel: 'Höhenmeter', liste: klick(q('header.topbar .prim', d)) }); }
        return leer(o, { ober: K ? K.t : '', titel: titel(d), quer: ['Üben', klick(q('.topbar .hub5b:not(.home)', d))], modus: w, stell: function (m) { var b = q('[data-a=mode' + m + ']', d); if (b) b.click(); } });
      }, rahmen: ['#view', '#frame']
    },
    mathematik_6Kl: {
      name: '6. Klasse', bild: '<path d="M3 18h6l8-10h2"/><circle cx="20" cy="8" r="1.800"/><path d="M6 6v7"/><circle cx="6" cy="4.500" r="1.800"/>', heim: function () { window.OMHUB.home(); },
      css: '#home{top:var(--pl)!important;grid-template-rows:0 minmax(0,1fr) auto!important;grid-template-areas:"hb hb" "intro map" "intro cards"!important}#home>.hb{visibility:hidden;min-height:0!important;height:0!important;padding:0!important;overflow:hidden}@media(max-width:1023px),(max-aspect-ratio:1/1){#home{grid-template-rows:0 minmax(18rem,1fr) auto auto!important;grid-template-areas:"hb hb" "map map" "intro intro" "cards cards"!important}}#heft{top:var(--pl)!important}#heft>header,#heft .hfb{display:none!important}@media print{#heft{top:0!important}}',
      lies: function () {
        var ho = q('#home'), he = q('#heft'), M = window.OMHUB || {}, o;
        if (!ho.hidden) return { zu: 1, bar: q('.hb', ho), grund: D.body, modus: M.mode, stell: M.setMode, stand: da(q('#tix')) ? txt(q('#tix b')) + ' · ' + txt(q('#tix small')) : '', standF: klick(q('#tix')), neben: [['Suchen', klick(q('#suche'))], ['Formelheft', klick(q('#heftb'))]], extra: [['Heller Tagbetrieb für den Beamer', an(q('#beamer')), klick(q('#beamer'))]] };
        if (he && !he.hidden) return { bar: q('.hb', he) || he, grund: D.body, titel: 'Formelheft', neben: [['Drucken', klick(q('#hfp'))]] };
        var d = rahmen('#fr'), k = location.hash.slice(1).split('/')[0], l = q('.lg[data-go="' + k + '"] .t b'); if (!d) return { titel: txt(l) };
        o = modul(d); var x = q('.omhub-x', d), li = k === 'lin';
        leer(o, { ober: li ? '' : txt(l), titel: li ? 'Liniennetz' : k === 'ggb' ? 'GeoGebra' : titel(d).replace(/ · Schritt \d+ von \d+$/, ''), quer: x && [txt(x), klick(x)] });
        if (li) o.liste = klick(q('header.topbar .prim', d)); else if (k !== 'ggb') { o.modus = M.mode; o.stell = M.setMode; }
        return o;
      }, rahmen: ['#view', '#fr'], innen: '.omhub-float{display:none!important}'
    },
    mathematik_7Kl: {
      name: '7. Klasse', bild: '<path d="M2 21c7 0 7-9 13-11"/><circle cx="15.500" cy="9.500" r="2.600" fill="currentColor"/><path d="M15.500 2.500v1.200M21.300 9.500h1.200M19.800 5.200l.900-.900M11.200 5.200l-.900-.900M19.800 13.800l.900.900"/>', heim: hin('start'),
      css: 'header.topbar{visibility:hidden}body.nar .rail{top:var(--pl)!important}',
      lies: function () {
        var o = modul(D), h = decodeURIComponent(location.hash.slice(1)), p = h.split('/'), zu = !h || p[0] === 'start', b = q('[data-a=beam]'), t = titel(D), f, C, v;
        leer(o, { modus: q('.tmode [data-m=l][aria-pressed=true]') ? 'L' : 'S', stell: function (m) { q('.tmode [data-m=' + m.toLowerCase() + ']').click(); }, neben: [['Suchen', klick(q('[data-a=such]'))]] });
        if (da(b)) o.extra.push(['Für den Beamer, groß und hell', an(b), klick(b)]);
        if (zu) return leer(o, { zu: 1, liste: null });
        try { C = CHAPS; f = p[0].slice(0, 2) === 'k-' ? p[0].slice(2) : (ST.filter(function (s) { return s.id === p[0]; })[0] || {}).ch; } catch (e) { }
        if (f) { v = VIAE.filter(function (x) { return x.ch === f; })[0]; C = C.filter(function (c) { return c.id === f; })[0]; o.ober = C ? C.title : ''; if (p[0].slice(0, 2) === 'k-') t = 'Überblick'; if (v) o.quer = ['Üben', hin('via/tr/v-' + v.id)]; }
        else if (p[0] === 'via') { var u; try { if (/^(u|e)$/.test(p[1])) u = vukOf(p[2]).via; if (p[1] === 'tr') u = (vukOf(p[2]) || {}).via || p[2].slice(2); v = viaOf(u); } catch (e) { } t = 'Dunkelkammer'; if (v) o.quer = ['Erklären', hin('k-' + v.ch)]; }
        return leer(o, { titel: t });
      }
    },
    mathematik_8Kl: {
      name: '8. Klasse', bild: '<path d="M2 19c5 0 6-13 10-13s5 13 10 13z"/>', heim: function () { q('#heim').click(); },
      css: 'body>header.bar{visibility:hidden}',
      lies: function () {
        var x = window.OM8HOST, o = x ? x() : { zu: 1 }; o.bar = q('body>header.bar'); return o;
      }
    },
    maturatrainer: {
      name: 'Matura', bild: '<path d="M12 3c.900 0 1.500 1.200 1.500 2.500V9l7 4.500v2l-7-2.200v4.200l2.200 1.700V21L12 20l-3.700 1v-1.800l2.200-1.700v-4.200l-7 2.200v-2l7-4.500V5.500C10.500 4.200 11.100 3 12 3z"/>', heim: function () { location.href = 'index.html'; },
      css: 'header.top{visibility:hidden}.lbar3{padding-top:14px!important}.lbar3>.back,.lbar3>.ttl,.lbar3>.mod{visibility:hidden}.lbar3>.ci-n{position:relative;z-index:2147480100}',
      lies: function () {
        var s = pfad.split('/').pop() || 'index.html', h = location.hash.slice(1), L = q('.lbar3'), hh = q('header.top .hh b'), hb = q('[data-hell]'), bw = q('[data-beamer]'), R = D.documentElement, dk = !R.classList.contains('hell') && !R.classList.contains('beamer'), o = { bar: L || q('header.top'), grund: D.body, extra: [], zu: s === 'index.html' && !L };
        var akt = s === 'grundkompetenzen.html' ? 0 : s === 'simulator.html' ? 2 : s === 'allgemeines.html' ? 4 : /^ueben/.test(h) ? 1 : s === 'probematura.html' ? 3 : -1;
        if (hb) o.farbe = [['Hell', !dk, dk && klick(hb)], ['Dunkel', dk, !dk && klick(R.classList.contains('beamer') ? bw : hb)]];
        if (bw) o.extra.push(['Für den Beamer, groß und hell', an(bw), klick(bw)]);
        if (hh) { o.stand = txt(hh) + (/von/.test(txt(hh)) ? ' Kernstationen' : ' von 36 Punkten'); o.standF = function () { location.href = 'grundkompetenzen.html#plan'; }; }
        o.reiter = MA.map(function (m, i) { return [m[0], function () { location.href = m[1]; }, !o.zu && i === akt]; });
        if (L) { var b = q('.back', L), g = /^([a-z]+\d+)-(\d+)$/.exec(h); o.titel = txt(q('.ttl', L)); o.ober = g ? txt(b) : ''; o.liste = klick(b); if (g) o.quer = ['Üben', function () { location.href = 'probematura.html#ueben-' + h; }]; }
        else { var gt = h === 'ueben-run' && /(AG|FA|AN|WS) (\d)\.(\d+)/.exec(txt(q('#app')).slice(0, 900)), m = /^ueben-([a-z]+\d+-\d+)/.exec(gt ? 'ueben-' + gt[1].toLowerCase() + gt[2] + '-' + gt[3] : h); if (m && m[1].slice(0, 1) !== 't') o.quer = ['Erklären', function () { location.href = 'grundkompetenzen.html#' + m[1]; }]; }
        return o;
      }
    }
  };
  var id = Object.keys(TEILE).filter(function (n) { return pfad.indexOf('/' + n + '/') === 0; })[0], T = TEILE[id]; if (!T || q('#portal')) return;
  /* „Alle Klassen“ führt auf die Klasse, aus der man kommt, auch wenn man über einen Link eingestiegen ist (gelesen in stand.js, klasse) */
  try { localStorage.setItem('portal.klasse', (/_([5-8])/.exec(id) || [0, 'M'])[1]); } catch (e) { }

  /* ---------- Aussehen ---------- */
  var svg = function (p, g) { return '<svg viewBox="0 0 24 24" width="' + (g || 21) + '" height="' + (g || 21) + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  var IC = {
    alle: '<rect x="3.500" y="3.500" width="7" height="7" rx="1.500"/><rect x="13.500" y="3.500" width="7" height="7" rx="1.500"/><rect x="3.500" y="13.500" width="7" height="7" rx="1.500"/><rect x="13.500" y="13.500" width="7" height="7" rx="1.500"/>',
    liste: '<path d="M4 6h16M4 12h16M4 18h16"/>', blatt: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M10 3v18" stroke-width="1.200"/><path d="M9 17l7-8 2 2-7 7-3 1z" fill="currentColor"/>', 'Üben': '<path d="M4 20l1-5L16 4l4 4L9 19z"/>', 'Erklären': '<path d="M9 18h6M10 21h4M8.500 14.500a6 6 0 1 1 7 0c-.700.600-1 1.300-1 2h-5c0-.700-.300-1.400-1-2z"/>', mehr: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.600"/><circle cx="8" cy="17" r="2.600"/>', pfeil: '<path d="M9 6l6 6-6 6"/>'
  };
  var css = D.createElement('style'); css.id = 'portal-css';
  css.textContent = ':root{--pl:calc(56px + env(safe-area-inset-top,0px))}' +
    '#portal{position:fixed;z-index:2147480000;top:0;left:0;right:0;height:var(--pl);padding:env(safe-area-inset-top,0px) max(10px,env(safe-area-inset-right,0px)) 0 max(10px,env(safe-area-inset-left,0px));display:flex;align-items:center;gap:2px;box-sizing:border-box;background:var(--pb);color:var(--pi);font:600 16px/1.2 var(--pf);letter-spacing:0;-webkit-user-select:none;user-select:none;border-bottom:1px solid var(--p2)}' +
    '#portal *,#portal-mehr *{box-sizing:border-box;letter-spacing:inherit}' +
    '#portal,#portal-mehr{--p1:color-mix(in srgb,currentColor 9%,transparent);--p2:color-mix(in srgb,currentColor 20%,transparent)}' +
    '#portal a,#portal button,#portal-mehr a,#portal-mehr button{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;min-width:44px;padding:0 11px;border-radius:11px;white-space:nowrap;color:inherit;font:inherit;-webkit-tap-highlight-color:transparent}' +
    '#portal svg,#portal-mehr svg{flex:none;display:block}#portal a:hover,#portal button:hover,#portal-mehr a:hover,#portal-mehr button:hover{background:var(--p1)}#portal :focus-visible,#portal-mehr :focus-visible{outline:3px solid currentColor!important;outline-offset:-3px}' +
    '#portal [hidden],#portal-mehr[hidden]{display:none!important}#portal i{flex:none;opacity:.5;display:block}#portal .hier{font-weight:750;cursor:default}#portal .hier:hover{background:none}' +
    '#portal a,#portal button{flex:none}#portal .ti{flex:0 1 auto;min-width:44px;justify-content:flex-start;overflow:hidden}#portal .ti span{display:flex;min-width:0;font-weight:700}#portal .ti em,#portal .ti b{min-width:0;overflow:hidden;text-overflow:ellipsis;font-weight:inherit;white-space:pre}#portal .ti em{flex:0 1000 auto;font-style:normal;font-weight:500;opacity:.82}#portal .ti b{flex:0 1 auto}#portal .ti svg{order:-1}#portal .ti:disabled{cursor:default;background:none}' +
    '#portal .bl[aria-pressed=true]{background:var(--pi)!important;color:var(--pb)!important}#portal .fuell{flex:1 1 0}#portal .rt{font-weight:550}#portal .rt[aria-current]{background:var(--p1);font-weight:700}' +
    '#portal .st{font-weight:550;font-size:15px;font-variant-numeric:tabular-nums}#portal .st:not([data-f]){cursor:default;background:none}' +
    '#portal .qu{border:1.5px solid currentColor;padding:0 15px 0 11px;margin:0 4px}' +
    '.portal-seg{display:flex;border:1.5px solid var(--p2);border-radius:12px;padding:2px;margin:0 4px}#portal .portal-seg button,#portal-mehr .portal-seg button{min-height:40px;border-radius:9px;padding:0 13px;position:relative}.portal-seg button::after{content:"";position:absolute;inset:-4px 0}.portal-seg button[aria-pressed=true]{background:var(--pi)!important;color:var(--pb)!important}' +
    '#portal .lauf{position:absolute;left:0;bottom:-1px;height:3px;background:currentColor;transition:width .4s}' +
    '#portal-mehr .portal-text{font-weight:500;line-height:1.42;font-size:15px;padding:2px 0 14px;border-top:0;min-height:0}' +
    '#portal-zu{position:fixed;inset:0;z-index:2147480200}#portal-mehr{position:fixed;z-index:2147480201;top:calc(var(--pl) + 6px);right:max(10px,env(safe-area-inset-right,0px));width:min(390px,calc(100vw - 20px));max-height:calc(100dvh - var(--pl) - 16px);overflow:auto;padding:4px 16px;border-radius:18px;background:var(--pb);color:var(--pi);border:1px solid var(--p2);box-shadow:0 18px 50px -12px rgba(0,0,0,.55);font:600 16px/1.3 var(--pf)}' +
    '#portal-mehr>div{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:60px;border-top:1px solid var(--p2)}#portal-mehr>div:first-child{border-top:0}#portal-mehr .w{display:flex;align-items:center;gap:2px}#portal-mehr .portal-seg{margin:0}#portal-mehr output{min-width:54px;text-align:center;font-variant-numeric:tabular-nums}#portal-mehr button:disabled{opacity:.4;cursor:default}' +
    '#portal-mehr .an{border:1.5px solid var(--p2);min-width:72px}#portal-mehr .an[aria-pressed=true]{background:var(--pi);color:var(--pb)}#portal-mehr .zl{width:100%;justify-content:flex-start;min-height:58px;padding:0;margin:0}' +
    '@media(max-width:1099px){#portal .st{display:none}#portal .bl span{display:none}#portal .gross{display:none!important}}@media(min-width:1100px){#portal-mehr .klein,#portal .nurklein{display:none!important}}@media(max-width:899px){#portal .ti em{display:none}}' +
    '@media(max-width:699px){#portal{gap:0;padding-left:4px;padding-right:4px}#portal .al span,#portal .portal-seg{display:none}#portal .kl svg,#portal .me span{display:none}#portal a,#portal button{padding:0 9px}#portal .qu{padding:0 9px;margin:0 2px}#portal .qu svg{display:none}}@media(max-width:479px){#portal i{display:none}#portal .ti svg{display:none}#portal .kl:not(.hier) span{font-size:15px}}@media(max-width:359px){#portal .ti{display:none}}' +
    '@media print{#portal,#portal-mehr,#portal-zu{display:none!important}}@media(prefers-reduced-motion:reduce){#portal *{transition:none}}' + T.css;
  D.head.append(css);
  var P = D.createElement('nav'); P.id = 'portal'; P.setAttribute('aria-label', 'Leiste'); D.body.append(P);
  function el(n, c, h, f) { var e = D.createElement(n); if (c) e.className = c; if (h != null) e.innerHTML = h; if (n === 'button') e.type = 'button'; if (f) e.onclick = f; return e; }
  function rein(e, t) { var s = D.createElement('span'); s.textContent = t; e.append(s); return e; }
  function druck(f) { return function () { zu(); f(); setTimeout(neu, 30); setTimeout(neu, 260); }; }
  function seg(L, name) { var s = el('div', 'portal-seg'); s.setAttribute('role', 'group'); s.setAttribute('aria-label', name); L.forEach(function (x) { var b = el('button', '', null, function () { if (x[2]) { x[2](); setTimeout(neu, 30); setTimeout(neu, 260); } }); b.textContent = x[0]; b.setAttribute('aria-pressed', String(!!x[1])); s.append(b); }); return s; }
  function wer(o) { return o.modus && o.stell ? [['Ich lerne', o.modus === 'S', o.modus !== 'S' && function () { o.stell('S'); }], ['Ich unterrichte', o.modus === 'L', o.modus !== 'L' && function () { o.stell('L'); }]] : null; }

  /* Farbe und Schrift kommen vom Modul, auch bei Dunkel und Beamer */
  function deck(e) { if (!e) return ''; var c = e.ownerDocument.defaultView.getComputedStyle(e).backgroundColor, a = /^rgba\(.*,\s*([\d.]+)\)$/.exec(c) || /\/\s*([\d.]+)\)$/.exec(c); return c === 'transparent' || a && +a[1] < .95 ? '' : c; }
  function farben(o) {
    var b = o.bar, d = b ? b.ownerDocument : D, w = d.defaultView, g = deck(b) || deck(o.grund) || deck(d.body) || deck(d.documentElement) || '#fff', s = w.getComputedStyle(deck(b) ? b : d.body);
    return [g, s.color, w.getComputedStyle(b && q('button,a', b) || d.body).fontFamily];
  }

  var alt = '', O = null, F0 = '';
  function neu() {
    var o; try { o = T.lies() || {}; } catch (e) { o = {}; } O = o;
    var f = o.bar || !F0 ? farben(o) : null;
    if (f && f.join() !== F0) { F0 = f.join(); [P, M].forEach(function (e) { e.style.setProperty('--pb', f[0]); e.style.setProperty('--pi', f[1]); e.style.setProperty('--pf', f[2]); }); }
    if (T.rahmen) { var v = q(T.rahmen[0]), d = !v.hidden && rahmen(T.rahmen[1]); if (d) { var n = o.bar && o.bar.ownerDocument === d ? o.bar.offsetHeight : 0, c = q('#portal-css', d); if (!c && d.head) { c = d.createElement('style'); c.id = 'portal-css'; d.head.append(c); } if (c && c.dataset.n !== String(n)) { c.dataset.n = n; c.textContent = '@media screen{header.topbar{visibility:hidden!important}.rail{top:' + n + 'px!important;bottom:0!important;height:auto!important}' + (T.innen || '') + '}'; v.style.top = 'calc(var(--pl) - ' + n + 'px)'; } } }
    var sig = JSON.stringify([o.zu, o.ober, o.titel, !!o.liste, o.quer && o.quer[0], o.stand, !!o.standF, o.modus, (o.neben || []).map(String.bind ? function (x) { return x[0]; } : 0), (o.reiter || []).map(function (x) { return [x[0], x[2]]; })]);
    if (P.lastChild && P._l) P._l.style.width = o.lauf || '0'; if (sig === alt) return; alt = sig;
    var fo = D.activeElement && P.contains(D.activeElement) && D.activeElement.className; P.textContent = '';
    var a = el('a', 'al portal-alle', svg(IC.alle)); a.href = START; a.setAttribute('aria-label', 'Alle Klassen'); P.append(rein(a, 'Alle Klassen'), el('i', '', svg(IC.pfeil, 14)));
    var k = el('button', 'kl' + (o.zu ? ' hier' : ''), svg(T.bild, 23), o.zu ? null : druck(T.heim)); if (o.zu) k.setAttribute('aria-current', 'page'); else k.title = 'Zur Übersicht: ' + T.name; P.append(rein(k, T.name));
    (o.reiter || []).forEach(function (r) { var b = el('button', 'rt gross', null, druck(r[1])); b.textContent = r[0]; if (r[2]) b.setAttribute('aria-current', 'page'); if (!o.titel) P.append(b); });
    var kt = !o.titel && (o.reiter || []).filter(function (r) { return r[2]; })[0], ti = o.titel || kt && kt[0];
    if (ti) { P.append(el('i', kt ? 'nurklein' : '', svg(IC.pfeil, 14))); var t = el('button', 'ti', o.liste ? svg(IC.liste, 18) : '', o.liste ? druck(o.liste) : null), s = D.createElement('span'); if (o.ober && o.ober !== ti) { var em = D.createElement('em'); em.textContent = o.ober + ' · '; s.append(em); } var tb = D.createElement('b'); tb.textContent = ti; s.append(tb); t.append(s); t.title = (o.ober ? o.ober + ' · ' : '') + ti + (o.liste ? '. Liste öffnen' : ''); if (!o.liste) t.disabled = true; if (kt) t.classList.add('nurklein'); P.append(t); }
    P.append(el('span', 'fuell'));
    if (o.stand) { var x = el('button', 'st', null, o.standF ? druck(function () { O.standF(); }) : null); x.textContent = o.stand; x.title = 'Lernstand'; if (o.standF) x.dataset.f = 1; else x.tabIndex = -1; P.append(x); }
    (o.neben || []).forEach(function (r, i) { if (r[1]) { var b = el('button', 'rt gross', null, druck(function () { O.neben[i][1](); })); b.textContent = r[0]; P.append(b); } });
    if (o.quer && o.quer[1]) { var u = el('button', 'qu', svg(IC[o.quer[0]] || '', 19), druck(function () { O.quer[1](); })); P.append(rein(u, o.quer[0])); }
    if (o.zu && wer(o)) P.append(seg(wer(o), 'Ansicht'));
    if (!o.zu && !(id === 'mathematik_5kl' && !q('#platz').hidden)) { var bl = el('button', 'bl', svg(IC.blatt), function () { blatt(); }); bl.title = 'Rechenblatt'; bl.setAttribute('aria-pressed', String(!!window.LERN && LERN.offen())); bl.setAttribute('aria-label', 'Rechenblatt'); P.append(rein(bl, 'Blatt')); }
    var m = el('button', 'me', svg(IC.mehr), auf); m.setAttribute('aria-haspopup', 'dialog'); m.setAttribute('aria-label', 'Mehr: Ansicht, Schrift, Farben'); P.append(rein(m, 'Mehr'));
    P._l = el('b', 'lauf'); P._l.style.width = o.lauf || '0'; P.append(P._l);
    if (fo) { var z = P.querySelector('.' + fo.split(' ')[0]); if (z) z.focus(); }
  }

  /* ---------- Rechenblatt neben dem Modul: Das Modul rückt zur Seite ---------- */
  function blatt() {
    if (!window.LERN) return; var v = T.rahmen && q(T.rahmen[0]);
    LERN.schalte(function (px, wo) { if (!T.rahmen) { var g = q('#modul') || q('#app') || q('main'); if (g) { g.style.marginRight = wo === 'rechts' && px ? px + 'px' : ''; g.style.marginLeft = wo === 'links' ? px + 'px' : ''; if (g.id === 'modul') g.style.marginBottom = wo === 'unten' ? px + 'px' : ''; else g.style.paddingBottom = wo === 'unten' ? px + 'px' : ''; dispatchEvent(new Event('scroll')); } return; } if (!v || v.hidden) return; v.style.right = wo === 'rechts' && px ? px + 'px' : ''; v.style.left = wo === 'links' ? px + 'px' : ''; v.style.bottom = wo === 'unten' ? px + 'px' : ''; v.style.width = px && wo !== 'unten' ? 'auto' : ''; v.style.height = wo === 'unten' ? 'auto' : ''; });
    var b = q('.bl', P); if (b) b.setAttribute('aria-pressed', String(LERN.offen()));
  }
  /* ---------- Mehr ---------- */
  var M = el('div'); M.id = 'portal-mehr'; M.hidden = true; M.setAttribute('role', 'dialog'); M.setAttribute('aria-label', 'Mehr'); var Z = el('div'); Z.id = 'portal-zu'; Z.hidden = true; D.body.append(Z, M);
  function zu() { M.hidden = Z.hidden = true; }
  function zeile(t, e, c) { var z = el('div', c); z.append(t); if (e) z.append(e); M.append(z); }
  function fuell() {
    neu(); var o = O, w = wer(o), b, s; M.textContent = '';
    if (w) zeile('Ansicht', seg(w.map(function (x) { return [x[0], x[1], x[2] && function () { x[2](); setTimeout(fuell, 300); }]; }), 'Ansicht'));
    if (o.fz && o.fz[0]) { s = el('div', 'w'); [0, 2, 1].forEach(function (i) { if (i === 2) { b = D.createElement('output'); b.textContent = o.fz[2] || ''; } else { b = el('button', '', null, function () { o.fz[i].click(); setTimeout(fuell, 60); }); b.textContent = i ? 'A+' : 'A−'; b.setAttribute('aria-label', i ? 'Schrift größer' : 'Schrift kleiner'); b.disabled = o.fz[i].disabled; } s.append(b); }); zeile('Schrift', s); }
    if (o.farbe) zeile('Farben', seg(o.farbe.map(function (x) { return [x[0], x[1], x[2] && function () { x[2](); setTimeout(fuell, 60); }]; }), 'Farben'));
    (o.extra || []).forEach(function (x) { b = el('button', 'an', null, function () { x[2](); setTimeout(fuell, 60); }); b.textContent = x[1] ? 'An' : 'Aus'; b.setAttribute('aria-pressed', String(x[1])); b.setAttribute('aria-label', x[0]); zeile(x[0], b); });
    if (APP) { /* läuft schon ohne Adressleiste */ }
    else if (IPAD) { b = el('button', 'an', null, function () { HILFE = !HILFE; fuell(); }); b.textContent = HILFE ? 'Zuklappen' : 'So geht’s'; b.setAttribute('aria-expanded', String(HILFE)); zeile('Ohne Adressleiste', b); if (HILFE) zeile('In Safari auf Teilen tippen (das Kästchen mit dem Pfeil), dann „Zum Home-Bildschirm“. Von diesem Symbol aus geöffnet, füllt Mathe den ganzen Bildschirm. Der Lernstand beginnt dort leer: Nimm ihn mit „Lernstand mitnehmen“ mit.', null, 'portal-text'); }
    else if (D.fullscreenEnabled || D.webkitFullscreenEnabled) { var fs = D.fullscreenElement || D.webkitFullscreenElement; b = el('button', 'an', null, function () { var r = D.documentElement; try { if (fs) (D.exitFullscreen || D.webkitExitFullscreen).call(D); else { var p = (r.requestFullscreen || r.webkitRequestFullscreen).call(r); if (p && p.catch) p.catch(function () { }); } } catch (e) { } zu(); }); b.textContent = fs ? 'Beenden' : 'Einschalten'; b.setAttribute('aria-label', fs ? 'Vollbild beenden' : 'Vollbild einschalten'); zeile('Vollbild', b); }
    (o.reiter || []).concat(o.neben || []).forEach(function (r) { if (r[1]) { b = el('button', 'zl', null, druck(r[1])); b.textContent = r[0]; zeile(b, null, o.titel && o.reiter && o.reiter.indexOf(r) >= 0 ? '' : 'klein'); } });
    (o.weiter || []).forEach(function (r) { b = el('button', 'zl', null, r[2] ? function () { r[1](b); } : druck(r[1])); b.textContent = r[0]; zeile(b); });
    [['Heute: sechs Fragen aus allen Klassen', '/heute/'], ['Eine Tonne, vier Jahre: von der 5. bis zur 8.', '/heute/#tonne' + ((/_([5-8])[kK]l/.exec(id) || [])[1] ? '/' + /_([5-8])[kK]l/.exec(id)[1] : '')], ['Labor: ' + ({ mathematik_5kl: 'eigene Gleichungen, Graphen gehen', mathematik_6Kl: 'eigene Gleichungen, zwei Hände', mathematik_7Kl: 'Fallen stellen, Graphen gehen' }[id] || 'Fallen stellen, eigene Gleichungen'), '/labor/'], ['Lernstand mitnehmen', '/heute/#sichern']].forEach(function (r) { b = el('a', 'zl'); b.href = r[1]; b.textContent = r[0]; zeile(b); });
    b = el('a', 'zl'); b.href = 'https://uwgymkni.github.io/impressum/'; b.textContent = 'Impressum, Datenschutz'; zeile(b);
    if (o.stand) zeile('Lernstand', (function () { var s = el('span'); s.textContent = o.stand; s.style.marginLeft = 'auto'; return s; })(), 'klein');
  }
  function auf() { if (!M.hidden) return zu(); fuell(); M.hidden = Z.hidden = false; var b = q('button', M); if (b) b.focus({ preventScroll: true }); }
  Z.onclick = zu; addEventListener('keydown', function (e) { if (e.key === 'Escape' && !M.hidden) { zu(); var m = q('.me', P); if (m) m.focus(); } });

  neu(); addEventListener('hashchange', function () { setTimeout(neu, 20); setTimeout(neu, 200); }); addEventListener('click', function () { setTimeout(neu, 60); }, true);
  setInterval(function () { if (!D.hidden) neu(); }, 350);
})();
