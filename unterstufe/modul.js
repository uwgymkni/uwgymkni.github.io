/* Verbindet die Module der Unterstufe mit der gemeinsamen Startseite /unterstufe/.
   Einbinden vor </body>: <script src="/unterstufe/modul.js" defer></script>
   Setzt „Alle Klassen“, den Wechsel zwischen Lernen und Üben und den Link zum Impressum. In der 1. Klasse merkt es sich außerdem die angesehenen Seiten. */
(() => {
  const D = document, W = [['/rechnen/', '/zahlenwald/'], ...[2, 3, 4].map(k => [`/unterstufe/${k}-lernen/`, `/unterstufe/${k}-ueben/`])];
  const k = W.findIndex(p => p.some(x => location.pathname.startsWith(x))); if (k < 0 || window.top !== window) return;
  const u = location.pathname.startsWith(W[k][1]) ? 1 : 0, heim = `/unterstufe/#${k + 1}-${u ? 'nacht' : 'tag'}`, partner = W[k][1 - u], pName = u ? 'Zum Lernen' : 'Zum Üben';
  const svg = d => `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="flex:none">${d}</svg>`;
  const KL = svg('<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>');
  const PA = u ? svg('<circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400"/>') : svg('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>');
  const neu = html => { const t = D.createElement('template'); t.innerHTML = html; return t.content.firstElementChild; };
  const css = D.createElement('style');
  css.textContent = `.us-r{all:initial;position:absolute!important;z-index:40;left:max(16px,env(safe-area-inset-left));top:max(14px,env(safe-area-inset-top));display:flex;gap:8px;pointer-events:auto}
.us-r a,.us-i a,.us-rail a{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:0 15px 0 12px;border-radius:14px;background:#fff;color:#17222E;font:600 17px/1.2 system-ui,sans-serif;white-space:nowrap}
.us-r a:focus-visible,.us-i a:focus-visible,.us-rail a:focus-visible{outline:3px solid #17222E;outline-offset:3px}
.us-i{all:initial;position:absolute!important;z-index:40;right:max(8px,env(safe-area-inset-right));bottom:max(4px,env(safe-area-inset-bottom))}.us-i a{min-height:44px;padding:0 10px;border-radius:10px;font-size:14px;font-weight:500;text-decoration:underline;text-underline-offset:3px;background:rgba(255,255,255,.88)}
.us-rail{display:grid;gap:6px;margin:0 0 8px}.us-rail a{min-height:46px;background:none;color:inherit;border:1.5px solid currentColor;font-size:15px}
a.us-b{flex:none;color:#17222E;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}
.us-hoch{display:none}@media (max-width:980px){.us-hoch{display:flex;flex-wrap:wrap}.us-hoch a{background:#fff;color:#17222E}}
@media (max-width:620px){a.us-b.us-p,:has(>.sw)>a.us-b{display:none!important}#top .us-b~.home>span:not(.logo){display:none}.us-i{bottom:0}.us-i a{min-height:32px}}@media print{.us-r,.us-i,.us-rail,.us-b{display:none!important}}`;
  D.head.append(css);
  const reihe = kl => `<nav class="${kl}" aria-label="Klassen"><a href="${heim}">${KL}Alle Klassen</a><a href="${partner}">${PA}${pName}</a></nav>`, knoepfe = kl => [`<a class="${kl} us-b" href="${heim}" aria-label="Alle Klassen" title="Alle Klassen">${KL}</a>`, `<a class="${kl} us-b us-p" href="${partner}" aria-label="${pName}" title="${pName}">${PA}</a>`].map(neu);
  const fuss = `<p class="us-e" style="margin-top:14px;display:flex;flex-wrap:wrap;gap:4px 24px">${[[heim, 'Alle Klassen'], ['/impressum/', 'Impressum, Datenschutz']].map(([z, t]) => `<a href="${z}" style="color:inherit;text-decoration:underline;text-underline-offset:3px;display:inline-flex;align-items:center;min-height:44px">${t}</a>`).join('')}</p>`;
  /* Die Module zeichnen ihre Ansichten neu, darum nach jeder Änderung nachsehen */
  function setz() {
    warte = 0;
    if (!k) {
      if (u) { const t = D.querySelector('#top .home'); if (t && !D.querySelector('.us-b')) t.before(...knoepfe('icb')); const e = [...D.querySelectorAll('.setrow')].pop(); if (e && !D.querySelector('.us-e')) e.after(neu(fuss)); }
      else { const r = D.querySelector('.rail .brand'); if (r && !D.querySelector('.us-rail')) r.after(neu(reihe('us-rail'))); const h = D.querySelector('#start .lead'); if (h && !D.querySelector('.us-hoch')) h.after(neu(reihe('us-rail us-hoch'))); }
      return;
    }
    const s = D.querySelector('.start'); if (s && !s.querySelector('.fin') && !s.querySelector('.us-r')) {
      const h = s.querySelector('h1'), q = neu(reihe('us-r')); s.append(q, neu(`<div class="us-i"><a href="/impressum/">Impressum, Datenschutz</a></div>`));
      if (h && h.getBoundingClientRect().top < q.getBoundingClientRect().bottom + 8) h.style.marginTop = '64px';
    }
    const t = D.querySelector('.karte [data-a="einst"]'); if (t && !t.parentNode.querySelector('.us-b')) t.parentNode.prepend(...knoepfe('btn ic'));
    const e = D.querySelector('[data-a="weg"]'); if (e && !D.querySelector('.us-e')) (e.closest('.reihe,.wahl') || e).after(neu(fuss));
  }
  let warte = 0; new MutationObserver(() => { warte = warte || requestAnimationFrame(setz); }).observe(D.body, { childList: true, subtree: true }); setz();
  if (!k && !u) {
    const merk = () => setTimeout(() => { try {
      if (localStorage.getItem('om-unter-ansicht') === 'l') return;
      const a = D.querySelector('.rail a.st[aria-current="page"]'), L = new Set(JSON.parse(localStorage.getItem('om-1kl-gesehen') || '[]')); if (!a) return;
      L.add(a.getAttribute('href').slice(1)); localStorage.setItem('om-1kl-gesehen', JSON.stringify([...L]));
    } catch (e) { } }, 0);
    addEventListener('hashchange', merk); merk();
  }
})();
