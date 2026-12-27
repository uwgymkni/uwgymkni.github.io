/* Zeigt beim ersten Öffnen eines Moduls, wie weit es geladen ist, statt eines leeren Schirms. Gebraucht von der Startseite und von modul.js.
   omHol lädt nur, omLade lädt mit Anzeige und meldet, ob das Modul geöffnet werden kann. Der Service Worker (sw.js) hebt es auf */
(() => {
  'use strict';
  const MB = { '/zahlenwald/': 9.6, '/rechnen/': 1.2, '/unterstufe/2-lernen/': 5.5, '/unterstufe/2-ueben/': 7.1, '/unterstufe/3-lernen/': 1.3, '/unterstufe/3-ueben/': 1.8, '/unterstufe/4-lernen/': 1.6, '/unterstufe/4-ueben/': 1.8 }, lauf = {}; /* ungefähr, nur für den Balken */
  const da = p => window.caches ? caches.open('unterstufe-1').then(c => c.match(location.origin + p)).then(Boolean).catch(() => false) : Promise.resolve(false);
  function hol(p, an) {
    const L = lauf[p] = lauf[p] || { hoer: new Set(), q: 0 }; if (an) { L.hoer.add(an); an(L.q); }
    return L.p = L.p || (async () => { const r = await fetch(p); if (!r.ok) throw 0; if (r.body && r.body.getReader) { const R = r.body.getReader(); let n = 0; for (;;) { const { done, value } = await R.read(); if (done) break; n += value.length; L.q = Math.min(.99, n / ((MB[p] || 2) * 1e6)); L.hoer.forEach(f => f(L.q)); } } else await r.arrayBuffer(); })().finally(() => { delete lauf[p]; });
  }
  async function lade(url, name) {
    const p = new URL(url, location.href).pathname; if (!MB[p] || await da(p)) return true; const D = document; let e;
    const t = setTimeout(() => {
      e = D.createElement('div'); e.setAttribute('role', 'status'); e.style.cssText = 'position:fixed;z-index:99;left:50%;bottom:calc(9vh + env(safe-area-inset-bottom));transform:translateX(-50%);width:min(440px,calc(100% - 36px));padding:18px 22px 20px;border-radius:22px;background:#17222E;color:#fff;font:600 19px/1.3 Gabarito,system-ui,sans-serif;box-shadow:0 14px 40px rgba(8,12,40,.4)';
      e.innerHTML = '<span></span><div style="height:10px;margin-top:12px;border-radius:5px;background:rgba(255,255,255,.22);overflow:hidden"><i style="display:block;width:100%;height:100%;border-radius:5px;background:#FFD23F;transform-origin:0 0;transform:scaleX(.02)"></i></div>'; e.firstChild.textContent = `${name || 'Das Modul'} wird geladen. Beim nächsten Mal geht es schnell.`; D.body.append(e);
    }, 350);
    const an = q => { if (e) e.querySelector('i').style.transform = `scaleX(${Math.max(.02, q)})`; };
    try { await hol(p, an); return true; } catch (x) { clearTimeout(t); if (!e) { e = D.createElement('div'); e.setAttribute('role', 'status'); e.style.cssText = 'position:fixed;z-index:99;left:50%;bottom:9vh;transform:translateX(-50%);width:min(440px,calc(100% - 36px));padding:18px 22px;border-radius:22px;background:#17222E;color:#fff;font:600 19px/1.3 Gabarito,system-ui,sans-serif'; D.body.append(e); } e.textContent = 'Das ist noch nicht auf diesem Gerät, und gerade gibt es kein Internet. Was du schon offen hattest, geht trotzdem.'; const w = e; setTimeout(() => w.remove(), 6000); e = null; return false; } finally { clearTimeout(t); if (e) { const w = e; setTimeout(() => w.remove(), 15000); } }
  }
  Object.assign(window, { omHol: hol, omDa: da, omLade: lade });
})();
