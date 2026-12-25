/* Link zu Impressum und Datenschutz für Module ohne gemeinsame Leiste (portal.js hat ihn unter „Mehr“).
   Einbinden vor </body>: <script src="/recht.js" defer></script>
   data-ort="ende" (Voreinstellung): unter dem Inhalt, in main, sonst im body. data-in="Selektor": nur in diesem Element (fehlt es gerade, fehlt der Link). "lu", "ru", "mu": fest unten links, rechts, in der Mitte, für Seiten ohne Scrollen.
   data-nur="Selektor": nur zeigen, solange dieses Element sichtbar ist. */
(function () {
  var s = document.currentScript, D = document; if (window.top !== window || D.getElementById('recht-link')) return;
  var ort = (s && s.dataset.ort) || 'ende', nur = s && s.dataset.nur, p = D.createElement('div'), st = D.createElement('style');
  p.id = 'recht-link'; p.innerHTML = '<a href="/impressum/">Impressum, Datenschutz</a>';
  st.textContent = '#recht-link{all:initial;display:block;box-sizing:border-box;color:inherit;font:500 14px/1.3 system-ui,sans-serif}#recht-link a{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;min-height:44px;padding:0 10px;color:inherit;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}#recht-link a:focus-visible{outline:3px solid currentColor;outline-offset:-3px}' +
    (ort === 'ende' ? '#recht-link{position:relative;clear:both;grid-column:1/-1;flex:none;width:100%;text-align:center;padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px))}'
      : '#recht-link{position:fixed;z-index:2147480000;bottom:calc(6px + env(safe-area-inset-bottom,0px));' + (ort === 'ru' ? 'right:8px' : ort === 'mu' ? 'left:50%;transform:translateX(-50%)' : 'left:8px') + '}#recht-link a{background:rgba(255,255,255,.9);color:#17222E;border-radius:10px;font-size:13px}') +
    '#recht-link[hidden]{display:none!important}@media print{#recht-link{display:none!important}}';
  D.head.appendChild(st);
  /* Viele Module zeichnen main bei jedem Wechsel neu, darum immer wieder ans Ende setzen */
  function ans() { var wo = s && s.dataset.in, h = ort === 'ende' && D.querySelector(wo || 'main') || (wo ? null : D.body); if (!h) { p.remove(); return; } if (p.parentNode !== h || p !== h.lastElementChild) h.appendChild(p); }
  ans(); if (ort === 'ende') setInterval(ans, 600);
  if (nur) { var f = function () { var e = D.querySelector(nur); p.hidden = !(e && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden' && +getComputedStyle(e).opacity > .05); }; f(); setInterval(f, 500); }
})();
