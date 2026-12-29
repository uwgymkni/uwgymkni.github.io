/* Verbindet die Module der Unterstufe mit der gemeinsamen Startseite /unterstufe/.
   Einbinden vor </body>: <script src="/unterstufe/modul.js" defer></script>
   Setzt „Alle Klassen“, den Wechsel zwischen Lernen und Üben und den Link zum Impressum. In der 1. Klasse merkt es sich außerdem die angesehenen Seiten.
   Nach einer Runde führt es zum selben Thema im anderen Modul. Am Computer hält es das Vollbild der Startseite, am iPad rät es zum Home-Bildschirm.
   Lädt dazu: dazu.js (von der Station in die Werkstatt), hand.js (Lernmodule 2 bis 4: selbst ziehen, „Noch eine!“), raten.js (Lernmodule 2 bis 4: zuerst raten, beim Vorführen abstimmen), ueben.js (Übungsmodule 3 und 4: Früheres einmischen, „Zeig mir meine Antwort“), vorlesen.js und woerter.js (2. bis 4. Klasse), zwei.js („Zu zweit“), laden.js (Anzeige beim ersten Öffnen eines anderen Moduls). */
(() => {
  const D = document, W = [['/rechnen/', '/zahlenwald/'], ...[2, 3, 4].map(k => [`/unterstufe/${k}-lernen/`, `/unterstufe/${k}-ueben/`])];
  const k = W.findIndex(p => p.some(x => location.pathname.startsWith(x))); if (k < 0) return;
  /* Wer direkt in ein Modul einsteigt, findet danach auf der Startseite dieselbe Klasse */
  try { localStorage.setItem('om-unter-klasse', k + 1); } catch (e) { }
  /* Im Rahmen der Startseite (Vollbild am Computer) gilt deren Vollbild auch hier */
  let R = null; if (window.top !== window) { try { if (window.top.omHeim) R = window.top; } catch (e) { } if (!R) return; }
  const u = location.pathname.startsWith(W[k][1]) ? 1 : 0, heim = `/unterstufe/#${k + 1}-${u ? 'nacht' : 'tag'}`, partner = W[k][1 - u], pName = u ? 'Zum Lernen' : 'Zum Üben';
  const E = D.documentElement, app = navigator.standalone || matchMedia('(display-mode:standalone)').matches, pad = /iPad/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  if (R) {
    const P = R.document, gibt = (o, n, f) => Object.defineProperty(o, n, { configurable: true, get: f });
    gibt(D, 'fullscreenEnabled', () => P.fullscreenEnabled); gibt(D, 'fullscreenElement', () => P.fullscreenElement && E);
    D.exitFullscreen = () => P.exitFullscreen(); E.requestFullscreen = o => P.fullscreenElement ? Promise.resolve() : P.documentElement.requestFullscreen(o);
    const f = () => D.dispatchEvent(new Event('fullscreenchange')); P.addEventListener('fullscreenchange', f); addEventListener('pagehide', () => P.removeEventListener('fullscreenchange', f));
    D.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href^="/unterstufe/#"]'); if (a) { e.preventDefault(); R.omHeim(a.hash); } });
  } else if (pad) {
    /* Safari beendet das Vollbild beim Wischen nach unten und legt einen eigenen Knopf darüber. Darum schaltet es hier kein Modul mehr von selbst ein. */
    const voll = E.requestFullscreen || E.webkitRequestFullscreen; E.requestFullscreen = E.webkitRequestFullscreen = undefined;
    if (k && !app) D.addEventListener('click', e => {
      if (!e.target.closest('[data-a="voll"]')) return; e.preventDefault(); e.stopImmediatePropagation(); if (D.fullscreenElement || D.webkitFullscreenElement) return void (D.exitFullscreen || D.webkitExitFullscreen).call(D);
      const d = neu(`<dialog class="us-d" aria-label="Vollbild am iPad"><b>Vollbild am iPad</b><p>Am besten geht es so: Öffne „Alle Klassen“. Tippe in Safari auf „Teilen“ und dann auf „Zum Home-Bildschirm“. Über das neue Symbol siehst du keine Leisten mehr.</p><p>Bleib danach beim Symbol: Safari vergisst deinen Stand, wenn du länger nicht da bist, das Symbol nicht. Deinen bisherigen Stand nimmst du über „Mein Lernstand“ auf der Startseite mit.</p><form method="dialog"><button>Alles klar</button>${voll ? '<button value="j">Trotzdem hier einschalten</button>' : ''}</form>${voll ? '<p class="us-k">Wischst du nach unten, schaltet Safari das Vollbild wieder aus.</p>' : ''}</dialog>`);
      D.body.append(d); d.addEventListener('close', () => { d.remove(); }); d.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { if (b.value) try { const p = voll.call(E); p && p.catch && p.catch(() => { }); } catch (x) { } })); d.showModal();
    }, true);
  }
  const svg = d => `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="flex:none">${d}</svg>`;
  const KL = svg('<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>');
  const PA = u ? /* offenes Buch: Die Sonne sah neben den Einstellungen wie ein Zahnrad aus */ svg('<path d="M12 6.5C9.800 5 6.500 4.500 3 5v13.500c3.500-.5 6.800 0 9 1.500 2.200-1.500 5.500-2 9-1.500V5c-3.500-.5-6.800 0-9 1.500zM12 6.500V20"/>') : svg('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>');
  const neu = html => { const t = D.createElement('template'); t.innerHTML = html; return t.content.firstElementChild; };
  const css = D.createElement('style');
  /* Tafeln zum Rollen: Der gezeichnete Schatten ragt sonst vier Pixel hinaus, und alles lässt sich ein Stück verschieben.
     Ziffern: Stehen sie in einer Zeile, dann von 1 bis 9 wie beim Üben. Griffe am Handy: anderthalbmal so groß */
  css.textContent = `@media(max-width:860px),(orientation:portrait){.tast [data-u=z1]{order:-10}.tast [data-u=z2]{order:-9}.tast [data-u=z3]{order:-8}.tast [data-u=z4]{order:-7}.tast [data-u=z5]{order:-6}.tast [data-u=z6]{order:-5}.tast [data-u=z7]{order:-4}.tast [data-u=z8]{order:-3}.tast [data-u=z9]{order:-2}.tast [data-u=z0]{order:-1}}.pz i.da{background:currentColor;opacity:.55}.us-alt{margin-top:10px;padding:6px 12px;border-left:5px solid currentColor;opacity:.8}.us-alt .ar{font-size:.8em}.buehne svg line.da{pointer-events:none}@media(max-width:1000px){.us-lg{display:none}}@media(max-width:560px){.bar .seg{flex-wrap:wrap;justify-content:center;max-width:100%}.us-gr{transform-box:fill-box;transform-origin:center;transform:scale(1.5)}}
:is(.auftr,.side,.seite,.pan,.pan2):is(.ink,.pa)::after{inset:0;transform:none}
.us-r{all:initial;position:absolute!important;z-index:40;left:max(16px,env(safe-area-inset-left));top:max(14px,env(safe-area-inset-top));display:flex;gap:8px;pointer-events:auto}
.us-r a,.us-i a,.us-rail a{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:0 15px 0 12px;border-radius:14px;background:#fff;color:#17222E;font:600 17px/1.2 system-ui,sans-serif;white-space:nowrap}
.us-r a:focus-visible,.us-i a:focus-visible,.us-rail a:focus-visible{outline:3px solid #17222E;outline-offset:3px}
.us-i{all:initial;position:absolute!important;z-index:40;right:max(8px,env(safe-area-inset-right));bottom:max(4px,env(safe-area-inset-bottom))}.us-i a{min-height:44px;padding:0 10px;border-radius:10px;font-size:14px;font-weight:500;text-decoration:underline;text-underline-offset:3px;background:rgba(255,255,255,.88)}
.us-rail{display:grid;gap:6px;margin:0 0 8px}.us-rail a{min-height:46px;background:none;color:inherit;border:1.5px solid currentColor;font-size:15px}
a.us-b{flex:none;color:#17222E;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}
a.us-w{color:inherit;text-decoration:none}[data-us-app] [data-a="voll"]{display:none}
.us-d{margin:auto;width:min(460px,calc(100% - 36px));border:0;padding:24px 26px 18px;border-radius:24px;background:#fff;color:#17222E;font:400 18px/1.4 system-ui,sans-serif;box-shadow:0 24px 60px rgba(8,12,40,.4)}.us-d::backdrop{background:rgba(8,12,40,.35)}.us-d b{font-size:24px}.us-d p{margin:10px 0 0}.us-d p.us-k{font-size:15px;margin:4px 0 0}
.us-d form{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}.us-d button{min-height:48px;padding:0 18px;border:0;border-radius:14px;background:#17222E;color:#fff;font:600 17px/1.2 system-ui,sans-serif}.us-d button[value]{background:#E8ECF0;color:#17222E}
.us-hoch{display:none}@media (max-width:980px){.us-hoch{display:flex;flex-wrap:wrap}.us-hoch a{background:#fff;color:#17222E}}
@media (max-width:620px){a.us-b.us-p,:has(>.sw)>a.us-b{display:none!important}#top .us-b~.home>span:not(.logo){display:none}.us-i{bottom:0}.us-i a{min-height:32px}}@media print{.us-r,.us-i,.us-rail,.us-b{display:none!important}}`;
  /* 3. und 4. Klasse: Vier Reiter lassen dem Titel wenig Platz. Am Handy bleibt der Zurück-Knopf breit genug */
  if (k > 1 && !u) css.textContent += '@media(min-width:901px) and (max-width:1250px){.stat .top h2,.mit .top h2,.ueb .top h2{font-size:18px}}@media(max-width:620px){.top>.btn.ic:first-child{flex:none;min-width:44px}.ueb .top .pz{gap:4px}.ueb .top .pz i{width:12px;height:12px}}';
  /* 4. Klasse: Allein steht das Bild am iPad neben dem Text, sonst rutscht das Antwortfeld unter den Rand. In der Grube am Handy braucht „Nächste Schicht“ eine eigene Zeile */
  if (k === 3) css.textContent += u ? '@media(max-width:620px){.karte .un>div{display:flex;flex-wrap:wrap}.karte .un .btn{flex:1 1 auto}.karte .un .v:first-child{flex:1 0 100%}}' : '@media(min-width:901px) and (orientation:landscape){.ueb .auftr:has(>svg.fig){display:grid;grid-template-columns:minmax(0,1fr) minmax(0,46%);align-content:start;gap:10px 14px}.ueb .auftr:has(>svg.fig)>:not(.q,svg.fig){grid-column:1/-1}.ueb .auftr:has(>svg.fig)>.q{font-size:19px;line-height:1.3}.ueb .auftr>svg.fig{min-height:0;width:100%;height:auto;max-height:230px}}';
  D.head.append(css); if (app) E.dataset.usApp = '';
  const reihe = kl => `<nav class="${kl}" aria-label="Klassen"><a href="${heim}">${KL}Alle Klassen</a><a href="${partner}">${PA}${pName}</a></nav>`, knoepfe = kl => [`<a class="${kl} us-b" href="${heim}" aria-label="Alle Klassen" title="Alle Klassen">${KL}</a>`, `<a class="${kl} us-b us-p" href="${partner}" aria-label="${pName}" title="${pName}">${PA}</a>`].map(neu);
  const fuss = `<p class="us-e" style="margin-top:14px;display:flex;flex-wrap:wrap;gap:4px 24px">${[[heim, 'Alle Klassen'], ['/impressum/', 'Impressum, Datenschutz']].map(([z, t]) => `<a href="${z}" ${R && z[1] === 'i' ? 'target="_top"' : ''} style="color:inherit;text-decoration:underline;text-underline-offset:3px;display:inline-flex;align-items:center;min-height:44px">${t}</a>`).join('')}</p>`;
  /* Die Module zeichnen ihre Ansichten neu, darum nach jeder Änderung nachsehen */
  function setz() {
    warte = 0;
    if (!k) {
      if (u) { const t = D.querySelector('#top .home'); if (t && !D.querySelector('.us-b')) t.before(...knoepfe('icb')); const e = [...D.querySelectorAll('.setrow')].pop(); if (e && !D.querySelector('.us-e')) e.after(neu(fuss)); 
        const n = D.querySelector('#view') && !D.querySelector('.us-w') && [...D.querySelectorAll('#view button')].find(x => x.textContent.trim() === 'Noch eine Runde'), z = window.__ZW, R = n && window.KL1 && z && z.REGS[location.hash.slice(1)], x = R && R.st.filter(q => D.querySelector('#view').textContent.includes(q.name)).sort((p, q) => q.name.length - p.name.length)[0], p = x && Object.keys(KL1).find(i => KL1[i] === x.id);
        if (p) { const l = neu(`<a class="btn hell us-w" href="/rechnen/#${p}">Zur Lernstation</a>`); n.before(l); if (window.omDazu) omDazu.knopf(l, 1, p); } }
      else { const r = D.querySelector('.rail .brand'); if (r && !D.querySelector('.us-rail')) r.after(neu(reihe('us-rail'))); const h = D.querySelector('#start .lead'); if (h && !D.querySelector('.us-hoch')) h.after(neu(reihe('us-rail us-hoch'))); }
      return;
    }
    const s = D.querySelector('.start'); if (s && !s.querySelector('.fin') && !s.querySelector('.us-r')) {
      const h = s.querySelector('h1'), q = neu(reihe('us-r')); s.append(q, neu(`<div class="us-i"><a href="/impressum/" ${R ? 'target="_top"' : ''}>Impressum, Datenschutz</a></div>`));
      if (h && h.getBoundingClientRect().top < q.getBoundingClientRect().bottom + 8) h.style.marginTop = '64px';
    }
    const t = D.querySelector('.karte [data-a="einst"]'); if (t && !t.parentNode.querySelector('.us-b')) t.parentNode.prepend(...knoepfe('btn ic'));
    /* Runde zu Ende: zum selben Thema ins andere Modul. Station 9 im Üben sind Textaufgaben ohne eigene Lernstation */
    const z = location.hash.match(/^#(?:station-(\d+-\d+)-a|ueben-(\d+-\d+)|ue(?:be)?-(\d+-[1-8])-\d)$/), n = z && D.querySelector('.reihe [data-a="nochmal"]');
    if (n && !D.querySelector('.us-w')) n.after(neu(`<a class="btn ${k === 2 ? 'b ' : ''}us-w" href="${partner}#${u ? 'station-' + z[3] : (k === 1 ? 'uebe-' : 'ue-') + (z[1] || z[2]) + '-1'}">${u ? 'Zur Lernstation' : 'Jetzt genau das üben'}</a>`));
    if (n && z && window.omDazu) omDazu.knopf(D.querySelector('a.us-w'), k + 1, (z[1] || z[2] || z[3]).replace('-', '.'));
    /* Zu Saal 7 der 3. Klasse gehört eine eigene Einheit */
    const w = k === 2 && location.hash === '#saal-7' && D.querySelector('.saal .reihe'); if (w && !w.querySelector('.us-wa')) w.append(neu(`<a class="btn b us-wa" style="color:inherit;text-decoration:none" href="/unterstufe/wabensaal/#${u ? 'ueben' : 'lernen'}">Extra: Warum gleich groß?</a>`));
    const e = D.querySelector('[data-a="weg"]'); if (e && !D.querySelector('.us-e')) (e.closest('.reihe,.wahl') || e).after(neu(fuss));
  }
  let warte = 0; new MutationObserver(() => { warte = warte || requestAnimationFrame(setz); }).observe(D.body, { childList: true, subtree: true }); setz();
  const lad = (n, f) => { const x = D.createElement('script'); x.src = '/unterstufe/' + n; x.onload = f || null; D.head.append(x); };
  let zwei = false; try { zwei = localStorage.getItem('om-unter-zwei') === '1' && localStorage.getItem('om-unter-ansicht') !== 'l'; } catch (e) { }
  if (k) lad('woerter.js', () => lad('vorlesen.js')); lad('dazu.js', () => { setz(); if (k && !u) lad('hand.js', () => k < 3 ? lad('ratefragen.js', () => lad('raten.js')) : lad('raten.js')); }); if (k && u) { lad('album.js'); if (k > 1) lad('ueben.js'); } if (zwei) lad('zwei.js');
  /* Ins andere Modul: erst laden, dann öffnen */
  lad('laden.js'); D.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href]'); if (!a || a.target || e.defaultPrevented || e.metaKey || e.ctrlKey || !window.omLade || a.pathname === location.pathname || !W.some(p => p.includes(a.pathname))) return; e.preventDefault(); const z = a.href; omLade(z, a.pathname === partner ? pName.replace('Zum ', 'Der Teil zum ') : '').then(ok => { if (ok) location.href = z; }); });
  if (!k) {
    /* Lernen: Schritte statt langer Seiten. Üben: #ue-h3 öffnet Station h3, bei einer verschlossenen Insel die Insel mit dem Feld fürs Zauberwort */
    lad('klasse1.js', () => { if (!u) return lad('rate.js', () => lad('schritte.js')); addEventListener('hashchange', ue); ue(); });
    const ue = () => {
      const z = window.__ZW, m = location.hash.match(/^#ue-([a-z]\d+)$/), st = m && z && z.findSt(m[1]); if (!st) return; const r = Object.values(z.REGS).find(R => R.st.includes(st));
      history.replaceState(null, '', '#' + r.id); dispatchEvent(new HashChangeEvent('hashchange')); const S = z.ST[r.id + 'Open']; if (!/^(geo|bru|dez|bahn|hafen|kristall|mosaik|klotz)$/.test(r.id) || S && z.topOf(r.id).some((t, i) => S.includes(i) && JSON.stringify(t).includes('"' + st.id + '"'))) z.startStation(r.id, st);
    };
  }
  if (!k && !u) {
    const merk = () => setTimeout(() => { try {
      if (localStorage.getItem('om-unter-ansicht') === 'l') return;
      const a = D.querySelector('.rail a.st[aria-current="page"]'), L = new Set(JSON.parse(localStorage.getItem('om-1kl-gesehen') || '[]')); if (!a) return;
      const id = a.getAttribute('href').slice(1); L.add(id); localStorage.setItem('om-1kl-gesehen', JSON.stringify([...L])); localStorage.setItem('om-1kl-zuletzt', JSON.stringify([id, a.lastElementChild.textContent.trim(), D.querySelectorAll('.rail a.st').length]));
    } catch (e) { } }, 0);
    addEventListener('hashchange', merk); merk();
  }
})();
