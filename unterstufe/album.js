/* „Mein Fehleralbum“, Seite der Übungsmodule 2 bis 4 (modul.js lädt es). Wer „Zeig mir meine Antwort“ antippt, legt das Bild ins Album.
   Ab dem nächsten Tag fragt werkstatt/album.html: Was war hier los? Das Bild trägt seine Farben selbst, damit es ohne das Modul gleich aussieht.
   Speicher om-unter-album: { k: [{ s Station, g Aufgabentyp, q Angabe, b Bild, t Erklärung, r richtige Zahl oder null, z erlaubte Abweichung, e Einheit, d Tag }], gut: { k: Zahl } }. Nicht in sichern.js, weil dort kein Bild durchkommt.
   Prüfung: quellen/durchgang_test.py */
(() => {
  'use strict';
  const k = +(location.pathname.match(/([234])-ueben/) || [])[1], S = 'om-unter-album', JE = 10; if (!k) return;
  const ART = ['fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin', 'opacity', 'font-size', 'font-weight', 'text-anchor'], LEER = { 'fill-opacity': '1', 'stroke-dasharray': 'none', 'stroke-linecap': 'butt', 'stroke-linejoin': 'miter', opacity: '1', 'text-anchor': 'start' };
  /* Muster der 2. Klasse werden zu ihrer Grundfarbe */
  const muster = w => { const p = document.getElementById((w.match(/#([^")]+)/) || [])[1]), g = p && p.querySelector('rect,path'), f = g && getComputedStyle(g).fill; return f && !/^(url|none)/.test(f) ? f : '#E8EDF1'; };
  function bild(m) {
    const h = document.createElement('div'); h.className = 'antb us-ant'; h.style.cssText = 'position:fixed;left:-3000px;top:0;width:1000px;visibility:hidden'; h.innerHTML = `<svg viewBox="0 0 1000 500">${m}</svg>`; document.body.append(h);
    try {
      const v = h.firstChild, f = v.getBoundingClientRect().width / 1000 || 1;
      v.querySelectorAll('*').forEach(e => { if (e.localName === 'g') { e.removeAttribute('class'); return; } const c = getComputedStyle(e), W = ART.map(a => [a, c.getPropertyValue(a)]); e.removeAttribute('class'); e.removeAttribute('style'); for (const [a, w] of W) { if (!w || w === LEER[a] || a.startsWith('font') && e.localName !== 'text' && e.localName !== 'tspan' || a.startsWith('stroke-') && c.stroke === 'none') continue; e.setAttribute(a, /^url/.test(w) ? muster(w) : w.replace(/px/g, '')); } });
      return v.innerHTML;
    } finally { h.remove(); }
  }
  /* Von der Angabe bleiben Text, Brüche, Wurzeln, Hochzahlen und Fettdruck */
  const text = t => { const d = document.createElement('div'); d.innerHTML = t; d.querySelectorAll('svg,button,script').forEach(e => { if (!e.closest('.wu')) e.remove(); }); d.querySelectorAll('*').forEach(e => { if (e.closest('svg')) return; const c = /^(br|w|wu( ho)?)$/.test(e.className) ? e.className : ''; [...e.attributes].forEach(a => e.removeAttribute(a.name)); if (c) e.className = c; }); return d.innerHTML; };
  window.omAlbum = { bild, text, leg(a, m, t, setz) {
    const g = a._g || a.g_; if (!g || a.fig || a.lay) return; let D = {}; try { D = JSON.parse(localStorage.getItem(S)) || {}; } catch (e) { }
    const f = a.f && a.f.length === 1 ? a.f[0] : {}, r = f.auch ? null : f.b || (typeof f.v === 'number' ? f.v : null), d = new Date(), s = g.k + '.' + g.i, tag = Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5);
    D[k] = [{ s, g: g.id, q: text(setz(a.q)), b: bild(m), t: text(t), r, z: f.tol || 0, e: f.e ? text(setz(f.e)) : '', d: tag }, ...(D[k] || []).filter(x => x.s !== s || x.g !== g.id)].slice(0, JE);
    try { localStorage.setItem(S, JSON.stringify(D)); } catch (e) { }
  } };
  /* 2. Klasse: antZeig zeigt das Bild. In der 3. und 4. ruft ueben.js selbst */
  if (k === 2 && typeof antZeig === 'function') { const A0 = antZeig; window.antZeig = (g, a, i, v, W) => { const d = A0(g, a, i, v, W); try { const r = antBild(g, a, i, v, W); if (r) window.omAlbum.leg({ ...a, _g: g }, r.d(1), nb(r.t), nb); } catch (e) { window.__antF && window.__antF('Album ' + e.message); } return d; }; }
})();
