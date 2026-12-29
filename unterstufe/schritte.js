/* 1. Klasse, Lernen: zeigt jede Seite in Schritten, die auf einen Schirm passen. Lädt modul.js, das Lernmodul selbst bleibt unverändert.
   Dazu: „Rate zuerst“ am Anfang eines Themas und dieselbe Frage am Ende (rate.js), Tafelfragen zum Selberprüfen, eigene Zifferntasten, was geschafft ist (om-1kl-geschafft).
   „Ganze Seite“ zeigt alles wie bisher, das ist bei „Ich unterrichte“ voreingestellt. */
(() => {
  'use strict';
  const RATE = window.RATE || {};
  const D = document, W = window, body = D.body, $ = (s, e = D) => e.querySelector(s), $$ = (s, e = D) => [...e.querySelectorAll(s)];
  const LS = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } };
  const neu = (t, k, x) => { const e = D.createElement(t); if (k) e.className = k; if (x != null) e.textContent = x; return e; };
  const knopf = (x, k, f) => { const b = neu('button', k, x); b.type = 'button'; b.onclick = f; return b; };
  let lehr = false; try { lehr = localStorage.getItem('om-unter-ansicht') === 'l'; } catch (e) { }
  let form = LS('om-1kl-form') || (lehr ? 'g' : 's'), seite = null, S = [], n = 0, stand = LS('om-1kl-schritte') || {};
  D.head.append(Object.assign(neu('style'), { textContent: `
.us-weg{display:none!important}
#us-leiste{display:none;position:fixed;left:0;right:0;bottom:0;z-index:50;align-items:center;gap:10px;padding:8px max(14px,env(safe-area-inset-right)) calc(8px + env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left));background:var(--panel);border-top:1px solid var(--line);color:var(--ink)}
body.us-s #us-leiste{display:flex}
#us-leiste>:first-child{margin-right:auto!important}#us-leiste .btn,.us-form{min-height:50px;justify-content:center;margin:0}#us-leiste .prim{min-width:130px}#us-leiste a.btn{text-decoration:none}
#us-punkte{flex:1;display:flex;justify-content:center;gap:2px;min-width:0}#us-punkte button{border:0;background:none;padding:0;min-width:24px;flex:0 1 40px;height:44px;display:grid;place-items:center;cursor:pointer}
#us-punkte i{width:14px;height:14px;border-radius:7px;background:none;border:2.5px solid var(--ink-2);transition:width .2s}#us-punkte .w i{background:var(--ink-2)}#us-punkte .ok i{background:#1F8A5B;border-color:#1F8A5B}#us-punkte [aria-current=step] i{width:26px;border-color:var(--ink)}
body.us-s main{padding-bottom:80px!important}body.us-s .page>.pager,body.us-s .us-e,body.us-s #recht-link,body.us-s .sheet.lehrer,body.us-s #fsOff,body.us-s #fsOn{display:none!important}
body.us-s .page.on{padding-top:0}body.us-s .page.on>*{margin-top:0}body.us-s .page.on>*+*{margin-top:12px}body.us-s .page.on>h1{margin-bottom:4px}
:is(.us-rate,.us-nach){max-width:820px}:is(.us-rate,.us-nach) .btn{display:flex;width:100%;min-height:60px;margin:10px 0 0;justify-content:flex-start;text-align:left;font-size:21px;white-space:normal}:is(.us-rate,.us-nach) p{margin:0 0 6px}:is(.us-rate,.us-nach) .us-f{font-size:26px;line-height:1.3;font-weight:600;margin-bottom:16px}:is(.us-rate,.us-nach) .r{opacity:1!important;background:#1F8A5B!important;color:#fff!important;border-color:#1F8A5B!important}:is(.us-rate,.us-nach) .f{opacity:.55}:is(.us-rate,.us-nach) .btn:disabled{cursor:default}.us-auf{margin-top:16px!important;font-size:20px}
.us-rate [aria-pressed=true]{background:var(--ink)!important;color:var(--panel)!important}
body:not(.us-s) :is(.us-rate,.us-nach){display:none}
.us-quer .stage:has(>.sheetwrap){overflow:visible;display:grid!important;grid-template-columns:minmax(0,1fr) 330px;align-content:start;margin:0}.us-quer .stage>.sheetwrap{grid-column:1;grid-row:1/span 20;width:100%!important;max-width:none;align-self:start;justify-self:center;position:sticky;top:64px}.us-quer .stage:has(>.sheetwrap)>:not(.sheetwrap){grid-column:2;border-left:2px solid var(--line-2)}.us-quer .stage:has(>.sheetwrap)>.toolbar .sp{display:none}.us-quer .stage:has(>.sheetwrap) .seg{flex-wrap:wrap}.us-quer .stage:has(>.sheetwrap) .seg button{padding-inline:10px}.us-seite .stage:has(>svg){display:grid!important;grid-template-columns:minmax(0,1fr) 420px;align-content:start;margin:0}.us-seite .stage>svg{grid-column:1;grid-row:1/span 8;width:100%!important;align-self:start;margin-inline:0!important}.us-seite .stage:has(>svg)>:not(svg){grid-column:2;border-left:2px solid var(--line-2)}.us-seite .stage:has(>svg)>.say{grid-column:1;grid-row:9;border-left:0}.us-seite .stage>.toolbar .sp{display:none}.us-seite .stage>.toolbar input[type=range]{flex:1 1 230px}.us-seite .block>p,.us-seite .prose{max-width:none!important}.us-quer>.lead,.us-seite>.lead{max-width:none!important}.us-eng>.lead{font-size:15px!important;line-height:1.3!important}body.us-s .us-eng>*+*{margin-top:4px!important}.us-eng .block>.tag{display:none!important}.us-eng .block>h3{margin:0 0 6px!important;font-size:19px!important}.us-eng .stage:has(>.sheetwrap)>:not(.sheetwrap){zoom:.8}.us-eng .stage:has(>.sheetwrap){grid-template-columns:minmax(0,1fr) 350px!important}
body.us-s .tafel .ctl>span:not(.us-j),body.us-s .tafel .ctl .go,body.us-s .tafel .ctl .cbtn:last-of-type:not(.us-c,.us-loes),body.us-s .tafel .up{display:none!important}body.us-s .tafel .tt{font-size:0}body.us-s .tafel .tt::before{content:"Überleg zuerst, dann schau nach";font-size:16px}
body.us-s .tafel:not([data-fest]) .us-loes,body.us-s .tafel[data-fest] .us-v{display:none!important}.tafel .us-j{display:none}body.us-s .tafel .us-j{display:inline-flex;flex-wrap:wrap;gap:8px;align-items:center;color:var(--chalk);font:600 17px var(--ff)}.tafel .cbtn.us-c[aria-pressed=true]{background:var(--chalk-y);color:#243}
#us-mehr{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:calc(76px + env(safe-area-inset-bottom));z-index:49;padding:8px 18px;border-radius:20px;background:var(--ink);color:var(--panel);font:600 16px var(--ff);pointer-events:none}#us-mehr[hidden],body:not(.us-s) #us-mehr,body.us-t #us-mehr{display:none}
#us-tasten{display:none;position:fixed;left:0;right:0;bottom:0;z-index:70;gap:6px;justify-content:center;flex-wrap:wrap;padding:8px 10px calc(8px + env(safe-area-inset-bottom));background:var(--panel);border-top:1px solid var(--line);touch-action:manipulation}body.us-t #us-tasten{display:flex}
#us-tasten button{flex:0 1 66px;min-width:44px;height:52px;border:2px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink);font:600 23px var(--ff);-webkit-user-select:none;user-select:none}#us-tasten .fertig{flex-basis:110px;background:#1F8A5B;border-color:#1F8A5B;color:#fff;font-size:19px}
@media (max-width:620px){#us-leiste.us-voll{flex-wrap:wrap}#us-leiste.us-voll #us-punkte{display:none}#us-leiste.us-voll .btn{flex:1 1 auto;white-space:nowrap}#us-tasten button{flex-basis:46px}#us-leiste .btn{padding:0 12px}#us-leiste .prim{min-width:0}#us-punkte button{min-width:14px}.us-form{font-size:15px}.fsbar .us-form{display:none!important}}
@media print{#us-leiste,#us-tasten{display:none!important}}` }));

  /* ---------- Schritte ---------- */
  const leiste = neu('nav'), punkte = neu('div'), zur = knopf('Zurück', 'btn', () => geh(n - 1)), wei = knopf('Weiter', 'btn prim', () => n < S.length - 1 ? geh(n + 1) : (location.hash = '#' + next().id)), ueb = neu('a', 'btn', 'Jetzt genau das üben'), wst = knopf('', 'btn', () => W.omDazu.auf(1, seite.id)), erl = knopf('Erledigt', 'btn', () => { (stand[seite.id] = stand[seite.id] || {}).h = 1; merk('u', n); male(); });
  leiste.id = 'us-leiste'; leiste.setAttribute('aria-label', 'Schritte'); punkte.id = 'us-punkte'; leiste.append(zur, punkte, wst, ueb, erl, wei); body.append(leiste);
  const mehr = neu('div', '', 'Unten geht es weiter ↓'); mehr.id = 'us-mehr'; mehr.hidden = true; body.append(mehr); addEventListener('scroll', () => { if (scrollY > 30) mehr.hidden = true; }, { passive: true }); /* Wer schon arbeitet, braucht den Hinweis nicht mehr. Er lag sonst auf der Rückmeldung */ body.addEventListener('pointerdown', e => { if (!e.target.closest('#us-leiste')) mehr.hidden = true; }, true);
  const next = () => W.OM.pages[W.OM.pages.findIndex(d => d.id === seite.id) + 1], hoehe = () => innerHeight - $('.fsbar').offsetHeight - leiste.offsetHeight - 24;
  const sicht = e => !e.classList.contains('us-weg') && getComputedStyle(e).display !== 'none';
  const alles = p => { p.classList.remove('us-quer', 'us-eng', 'us-seite'); p.style.zoom = p.style.maxWidth = p.style.marginTop = ''; $$('[data-us-b]', p).forEach(e => { e.style.maxWidth = e.style.marginInline = e.style.width = ''; delete e.dataset.usB; }); $$('.us-weg', p).forEach(e => e.classList.remove('us-weg')); };
  /* Bilder zum Anfassen: Safari rechnet den Finger in verkleinerten Seiten falsch um, und 1:1 stimmt dann nicht. Hier wird nur das Bild schmäler, nie die Seite */
  const KLEIN = .9, greif = p => $$('svg', p).filter(e => e.getClientRects().length && (e._gr = e._gr || e.matches('.sheet') || [e, ...$$('*', e)].some(x => { const c = getComputedStyle(x); return c.touchAction === 'none' || /grab|move|resize|crosshair/.test(c.cursor); })));
  const hoch = p => { const a = $$(':scope>*', p).filter(sicht); return a.length ? a.at(-1).getBoundingClientRect().bottom - a[0].getBoundingClientRect().top : 0; };
  /* Zusammengehöriges bleibt beisammen: Überschriften und kurze Sätze kleben am Nächsten, Aufgabenreihen an ihren Knöpfen */
  function teile(p) {
    alles(p); p.style.maxWidth = '940px'; const H = hoehe(), max = H / KLEIN, G = []; let kopf = [], reihe = null;
    for (const e of p.children) {
      if (e.matches('.kicker,.pager,h1,.lead,.us-rate,.us-nach,.sheet.lehrer,script')) continue;
      if (e.matches('.rk-nav')) { reihe = [...kopf, e]; kopf = []; G.push(reihe); continue; }
      if (reihe && (e.matches('.panel,.rk-weiter') || !e.className)) { reihe.push(e); if (e.matches('.rk-weiter')) reihe = null; continue; }
      if (!sicht(e)) { (G.at(-1) || kopf).push(e); continue; }
      if (e.matches('.seg')) { kopf.push(e); continue; } /* Umschalter bleiben bei dem, was sie umschalten */
      const h = e.offsetHeight; if (h < 70 && !e.matches('.sheet') && !e.querySelector('button,input')) { kopf.push(e); continue; }
      if (h < 80 && G.length && e.matches('.sheet')) { G.at(-1).push(e); continue; }
      const l = G.at(-1); if (l && !kopf.length && l.every(x => x.matches('.merk')) && e.matches('.merk') && l.reduce((a, x) => a + x.offsetHeight + 12, h) < H) { l.push(e); continue; }
      if (l && !kopf.length && l.every(x => x.matches('.tafel')) && e.matches('.tafel') && l.reduce((a, x) => a + x.offsetHeight + 12, h) < H) { l.push(e); continue; }
      if ((e.matches('.block') || !e.className) && h > max) { const T = zerleg(e, max); if (T) { T.forEach((t, i) => G.push(Object.assign([...(i ? [] : kopf), e], { nur: t, wo: T.wo }))); kopf = []; continue; } }
      G.push([...kopf, e]); kopf = [];
    }
    if (kopf.length) (G.at(-1) || (G.push([]), G[0])).push(...kopf);
    const titel = [$(':scope>h1', p), $(':scope>.lead', p)].filter(Boolean), r = $(':scope>.us-rate', p);
    if (r) { G.unshift([...titel.slice(0, 1), r]); if (titel[1]) G[1] && G[1].unshift(titel[1]); } else if (G[0]) G[0].unshift(...titel);
    const e = $(':scope>.us-nach', p); if (e) G.push([e]); return G;
  }
  /* Ein Block, der auch verkleinert nicht passt, wird zwischen seinen großen Teilen getrennt. Überschrift und Anleitung bleiben stehen */
  function zerleg(b, max) {
    let wo = b, h0 = 0, K; for (;;) { K = [...wo.children].filter(sicht); const g = K.filter(e => e.offsetHeight > 110); if (g.length !== 1 || g[0].className && !g[0].matches('.wsp') || g[0].tagName !== 'DIV') break; h0 += wo.offsetHeight - g[0].offsetHeight; wo = g[0]; }
    let i = K.findIndex(e => e.offsetHeight > 110 || e.querySelector('button,input')); if (i < 0) return null;
    const k = K.slice(0, i); h0 += k.reduce((a, e) => a + e.offsetHeight + 12, 0); const T = [[]]; let h = h0;
    if (!K.slice(i).every(e => e.matches('.panel,.stage,.rf,.tafel,.merk,.tips,.block,.rk-nav,.rk-weiter,.fb,p') || e.offsetHeight < 110 || e.closest('.wsp') || e.querySelector('.tafel,.rf,.fb'))) return null;
    for (const e of K.slice(i)) { const x = e.offsetHeight + 12, f = /^H\d$/.test(e.tagName) && e.nextElementSibling; if (T.at(-1).length && !T.at(-1).every(t => t.matches('.seg')) && (f ? h + x + f.offsetHeight > max : h + x > max && x > 110 && !/^H\d$/.test((T.at(-1).at(-1) || {}).tagName))) { T.push([]); h = h0; } T.at(-1).push(e); h += x; }
    return T.length > 1 ? Object.assign(T.map(t => new Set([...k, ...t])), { wo }) : null;
  }
  /* Reicht das nicht, werden am breiten Schirm zuerst Überschrift und Abstände enger, dann rücken die Knöpfe neben das Bild */
  function passt() {
    const p = seite, H = hoehe(); let u = passt1(); if (u <= 8 || innerWidth < 900 || innerWidth < innerHeight || p.classList.contains('us-quer')) return u;
    p.classList.add('us-eng'); u = hoch(p) - H; if (u <= 8 || !$$('.stage', p).some(e => sicht(e) && e.querySelector(':scope>svg') && e.children.length > 3)) return u;
    const B = $$('[data-us-b]', p).map(e => [e, e.style.maxWidth]), b = p.style.maxWidth, z = p.style.zoom; B.forEach(([e]) => { e.style.maxWidth = ''; }); p.style.zoom = ''; p.classList.add('us-seite'); p.style.maxWidth = '1180px'; const v = hoch(p) - H; if (v < u) return v;
    p.classList.remove('us-seite'); p.style.maxWidth = b; p.style.zoom = z; B.forEach(([e, w]) => { e.style.maxWidth = w; }); return u;
  }
  function passt1() {
    const p = seite, H = hoehe(); let best = [1e9, 1100]; p.classList.remove('us-quer', 'us-eng', 'us-seite'); p.style.zoom = p.style.marginTop = ''; $$('[data-us-b]', p).forEach(e => { e.style.maxWidth = e.style.width = ''; });
    const M = [1100, 940, 800, 680].filter(m => m < innerWidth + 100); for (const m of M.length ? M : [innerWidth]) { p.style.maxWidth = m + 'px'; const h = hoch(p); if (h < best[0] - 8) best = [h, m]; if (h <= H) break; }
    p.style.maxWidth = best[1] + 'px'; if (best[0] <= H) { p.style.marginTop = Math.min(48, (H - best[0]) / 3) + 'px'; return 0; }
    const G = greif(p); if (!G.length) { p.style.zoom = Math.max(KLEIN, H / best[0] - .005); return best[0] * KLEIN - H; }
    /* Zeichenblatt groß links, Anweisung und Knöpfe daneben. Nicht im 1:1-Modus, dort hat das Blatt seine wahre Größe */
    if (innerWidth > 900 && innerWidth > innerHeight && G.some(e => e.closest('.stage>.sheetwrap')) && !G.some(e => e.closest('.real'))) { p.classList.add('us-quer'); p.style.maxWidth = '1180px'; const blatt = () => { const oben = $$(':scope>*', p).filter(sicht)[0].getBoundingClientRect().top;
      /* Das Blatt füllt die Höhe und bleibt beim Weiterschieben stehen */
      G.map(e => e.closest('.stage>.sheetwrap')).filter(Boolean).forEach(e => { const k = e.getBoundingClientRect(); e.dataset.usB = ''; e.style.maxWidth = Math.max(420, Math.min(k.width, (H - (k.top - oben) - 6) * k.width / k.height)) + 'px'; }); return hoch(p) - H; };
      /* Liegen Knöpfe unter dem Rand, wird alles neben dem Blatt enger. Das Blatt selbst bleibt unverkleinert, sonst stimmt der Finger nicht */
      if (blatt() > 8) { p.classList.add('us-eng'); $$('[data-us-b]', p).forEach(e => { e.style.maxWidth = ''; }); blatt(); }
      return hoch(p) - H; }
    const B = [...new Set(G.map(e => e.closest('.sheetwrap') || e))].filter(e => !e.matches('.real')).map(e => [e, e.offsetWidth || e.getBoundingClientRect().width]);
    for (const q of innerWidth < innerHeight ? [.92, .85, .78, .7] : [.92, .85, .78, .7, .62, .55]) { B.forEach(([e, w]) => { e.dataset.usB = ''; e.style.maxWidth = Math.max(300, w * q) + 'px'; e.style.marginInline = 'auto'; if (e.matches('.sheetwrap')) e.style.width = '100%'; }); if (hoch(p) <= H) break; }
    return hoch(p) - H;
  }
  function geh(i, still) {
    n = Math.max(0, Math.min(S.length - 1, i)); const p = seite, an = new Set(S[n]), alle = new Set(S.flat());
    alles(p); for (const e of p.children) if (!an.has(e) && (alle.has(e) || e.matches('h1,.lead,.kicker,.pager,.us-rate,.us-nach'))) e.classList.add('us-weg');
    if (S[n].nur) for (const e of S[n].wo.children) if (!S[n].nur.has(e) && S.some(s => s.nur && s.nur.has(e))) e.classList.add('us-weg');
    /* Der Titel steht auch in der Leiste oben. Wird es eng, macht er Platz */
    if (passt() > 0 && $(':scope>h1:not(.us-weg)', p)) { $(':scope>h1', p).classList.add('us-weg'); passt(); }
    if (S[n][0].matches('.us-nach')) nachher(p);
    W.scrollTo(0, 0); mehr.hidden = hoch(p) <= hoehe() + 30; merk('u', n); male(); dispatchEvent(new Event('resize')); if (!still) tasten(null);
    const h = $(':scope>h1:not(.us-weg),:scope>.block:not(.us-weg) h3', p); if (!still && h) { h.tabIndex = -1; h.style.outline = 'none'; h.focus({ preventScroll: true }); }
  }
  /* Inseln im Zahlenwald öffnet die Lehrkraft mit einem Zauberwort. Ohne Wort stünde das Kind vor einem Schloss, darum führt der Knopf dann ins Training dieser Seite */
  const INSEL = { g: 'geo', p: 'bru', z: 'dez', m: 'bahn', s: 'hafen', x: 'kristall', f: 'mosaik', q: 'klotz' }, zu = st => { const i = INSEL[st[0]]; return !!i && !((LS('om-zahlenwald-1-v1') || {})[i + 'Open'] || []).length; };
  const training = () => S.findIndex(s => s.some(e => !e.matches('.us-rate,.us-nach') && $$('h3', e).some(x => /Training/.test(x.textContent))));
  function male() {
    const T = aufgaben(seite), z = stand[seite.id] || {};
    punkte.replaceChildren(...S.map((s, i) => { const t = T.filter(e => s.some(x => x.contains(e)) && (!s.nur || [...s.nur].some(x => x.contains(e)))), b = knopf('', (t.length && t.every(e => geloest.has(e)) ? 'ok ' : '') + ((z.u || []).includes(i) ? 'w' : ''), () => geh(i)); b.append(neu('i')); b.setAttribute('aria-label', `Schritt ${i + 1} von ${S.length}`); if (i === n) b.setAttribute('aria-current', 'step'); return b; }));
    zur.style.visibility = n ? '' : 'hidden'; const letzt = n === S.length - 1, d = next(); wei.textContent = letzt ? 'Nächste Seite' : 'Weiter'; wei.style.display = letzt && !d ? 'none' : '';
    const st = W.KL1[seite.id]; ueb.style.display = letzt && st ? '' : 'none'; if (st) {
      const t = zu(st) ? training() : -1, i = t < 0 ? 0 : t; ueb.textContent = !zu(st) ? 'Jetzt genau das üben' : t < 0 ? 'Üben (mit Zauberwort)' : 'Noch eine Runde Training'; if (t >= 0 && i !== n) { ueb.href = '#' + seite.id; ueb.onclick = e => { e.preventDefault(); geh(i); }; } else { ueb.href = '/zahlenwald/#ue-' + st; ueb.onclick = null; if (t >= 0) ueb.textContent = 'Üben (mit Zauberwort)'; }
    } wst.textContent = letzt && W.omDazu ? W.omDazu.text(1, seite.id) : ''; wst.style.display = wst.textContent ? '' : 'none'; leiste.classList.toggle('us-voll', !!wst.textContent);
    erl.style.display = letzt && !st && !T.length ? '' : 'none'; erl.disabled = !!z.h; erl.textContent = z.h ? 'Erledigt ✓' : 'Erledigt';
    punkte.style.display = ''; if (punkte.scrollWidth > punkte.clientWidth + 2) punkte.style.display = 'none'; /* sonst lägen die Punkte auf „Zurück“ */
  }

  /* ---------- Was ist geschafft? Alle Schritte gesehen und mindestens die Hälfte der Aufgaben gelöst. Kräftig wird die Seite auf der Startseite erst, wenn auch die Station im Zahlenwald einen Stern hat.
     Seiten ohne Station: Selbst Abgehaktes zählt nur, wenn es nichts anderes gibt. Heftseiten bestätigt das Kind mit „Erledigt“ (z.h) ---------- */
  const geloest = new WeakSet(), aufgaben = p => $$('.fb,.tafel', p).filter(e => !e.closest('.us-rate,.us-nach') && !(e.matches('.fb') && e.closest('.tafel')));
  function merk(art, i) {
    const id = seite.id, z = stand[id] = stand[id] || {}, L = z[art] = z[art] || []; if (!L.includes(i)) L.push(i); z.s = form === 's' ? S.length : 0; if (form === 's') z.n = n; LS('om-1kl-schritte', stand);
    const A = aufgaben(seite), T = A.some(e => e.matches('.fb')) ? A.filter(e => e.matches('.fb')) : A, gesehen = form !== 's' || S.every((_, j) => (z.u || []).includes(j)); if (!gesehen || (z.f || []).filter(j => T.includes(A[j])).length < T.length / 2 || !A.length && !W.KL1[id] && !z.h) return;
    const g = new Set(LS('om-1kl-geschafft') || []); if (!g.has(id)) { g.add(id); LS('om-1kl-geschafft', [...g]); }
  }
  function pruef() { if (!seite) return; const T = aufgaben(seite), z = stand[seite.id] || {}; let neuL = false; T.forEach((e, i) => { if ((e.matches('.fb.ok') && !(e._no > 1) || e._ja || (z.f || []).includes(i)) && !geloest.has(e)) { geloest.add(e); neuL = true; if (!(z.f || []).includes(i)) merk('f', i); } }); if (neuL && form === 's' && S.length) male(); }
  /* Tafelfragen gehören in den Unterricht. Allein beantwortet das Kind sie für sich und sagt danach ehrlich, ob es gestimmt hat */
  function tafeln(p) {
    $$('.tafel', p).forEach(t => {
      if (t._us) return; t._us = 1; const a = $('.a', t), b = $$('.cbtn', t).find(x => x.textContent === 'Auflösen'); if (!a || !b) return;
      /* Zuerst festlegen, dann auflösen: Wer sicher war und daneben lag, merkt es sich am besten */
      const v0 = neu('span', 'us-j', 'Hast du deine Antwort?'), fest = (x, si) => knopf(x, 'cbtn us-c', () => { t._si = si; t.dataset.fest = ''; b.focus({ preventScroll: true }); if (form === 's') passt(); }); v0.classList.add('us-v'); v0.append(fest('Ja, ich bin sicher', 1), fest('Ich rate', 0)); b.classList.add('us-loes');
      const j = neu('span', 'us-j', 'Hattest du es?'), ju = neu('span', '', ''), ja = knopf('Ja', 'cbtn us-c', () => ant(1)), no = knopf('Noch nicht', 'cbtn us-c', () => ant(0)); j.append(ja, no, ju); j.style.display = 'none';
      const ant = v => { t._ja = v; ja.setAttribute('aria-pressed', String(!!v)); no.setAttribute('aria-pressed', String(!v)); ju.textContent = v ? '' : t._si ? 'Sicher und doch daneben: Das merkt man sich besonders gut.' : 'Lies die Lösung noch einmal langsam.'; pruef(); };
      $('.ctl', t).append(v0, j); b.addEventListener('click', () => { j.style.display = a.classList.contains('on') ? '' : 'none'; if (form === 's') passt(); });
    });
  }
  /* Am Anfang legt sich das Kind fest, aufgelöst wird erst am Ende. So sieht es, was dazugekommen ist. z.r: Antwort am Anfang */
  function rate(p) {
    const q = RATE[p.id]; if (!q || $('.us-rate', p)) return; const e = neu('div', 'panel us-rate'), z = () => (stand[p.id] || {}).r, sag = neu('p', 'us-auf');
    const mal = () => { B.forEach((b, i) => b.setAttribute('aria-pressed', String(i === z()))); sag.textContent = z() == null ? '' : 'Gemerkt. Am Ende der Seite kommt die Frage noch einmal.'; };
    const B = q[1].map((x, i) => knopf(x, 'btn', () => { (stand[p.id] = stand[p.id] || {}).r = i; LS('om-1kl-schritte', stand); mal(); passt(); }));
    sag.setAttribute('aria-live', 'polite'); e.append(neu('p', '', 'Rate zuerst'), neu('p', 'us-f', q[0]), ...B, sag); mal(); $(':scope>h1', p).after(e); const f = neu('div', 'panel us-nach'); p.append(f);
  }
  function nachher(p) {
    const q = RATE[p.id], r = (stand[p.id] || {}).r, e = $('.us-nach', p), auf = neu('p', 'us-auf'), B = q[1].map((x, i) => knopf(x, 'btn', () => {
      const ok = i === q[2]; B.forEach((b, j) => { b.disabled = true; b.classList.add(j === q[2] ? 'r' : 'f'); });
      auf.innerHTML = `<b>${!ok ? 'Noch nicht.' : r == null ? 'Stimmt.' : r === i ? 'Das hast du von Anfang an gewusst.' : 'Dazugelernt! Am Anfang hast du das noch anders gesehen.'}</b> `; auf.append(q[3] + (ok ? '' : ' Blättere noch einmal zurück und such die Stelle.')); passt();
    }));
    auf.setAttribute('aria-live', 'polite'); e.replaceChildren(neu('p', '', r == null ? 'Und was sagst du jetzt?' : `Am Anfang hast du gesagt: „${q[1][r]}“. Und jetzt?`), neu('p', 'us-f', q[0]), ...B, auf);
  }
  /* Wer bei einer Aufgabe zweimal danebenliegt und dann trifft, hat vielleicht nur durchprobiert. Dann zählt erst die nächste */
  const sieh = new MutationObserver(L => { for (const m of L) if (m.type === 'attributes' && m.target.matches('.fb')) m.target._no = m.target.matches('.no') ? (m.target._no || 0) + 1 : m.target.matches('.ok') ? m.target._no : 0; pruef(); });
  function auf() {
    const p = $('.page.on'), s = form === 's' && !!p; if (seite && seite !== p) alles(seite); body.classList.toggle('us-s', s); if (s) body.classList.add('fs'); else if (form === 's') body.classList.remove('fs');
    seite = p; tasten(null); schalter(); sieh.disconnect(); if (!p) { S = []; return; }
    tafeln(p); rate(p); felder(p); sieh.observe(p, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
    const d = next(), st = W.KL1[p.id], z = stand[p.id] || {}; LS('om-1kl-weiter', { id: p.id, st, next: d && [d.id, (d.short || '').replace(/<[^>]+>/g, '')] });
    if (!s) { alles(p); merk('u', 0); pruef(); return; }
    S = teile(p); const fertig = (LS('om-1kl-geschafft') || []).includes(p.id); geh(fertig || z.s !== S.length ? 0 : z.n || 0, true); pruef();
  }

  /* ---------- Umschalten ---------- */
  function schalter() {
    const bar = $('.fsbar'); if (!$('#us-form')) {
      const b = knopf('', 'btn us-form', () => { form = form === 's' ? 'g' : 's'; LS('om-1kl-form', form); if (form === 'g') body.classList.remove('fs'); auf(); }); b.id = 'us-form'; const c = knopf('', 'btn us-form', b.onclick); c.id = 'us-form2'; c.style.cssText = 'width:100%;margin:0 0 10px'; const r = $('.rail .brand'); r.after(c);
      const v = knopf('⛶', 'btn', () => D.fullscreenElement ? D.exitFullscreen() : D.documentElement.requestFullscreen().catch(() => { })); v.setAttribute('aria-label', 'Vollbild'); if (!D.fullscreenEnabled || !D.documentElement.requestFullscreen || matchMedia('(max-width:620px)').matches) v.style.display = 'none'; bar.append(b, v); const i = neu('a', '', 'Impressum, Datenschutz'); i.href = '/impressum/'; if (W.top !== W) i.target = '_top'; i.style.cssText = 'display:flex;align-items:center;min-height:44px;font-size:14px;color:inherit;margin-top:8px'; $('.rail').append(i);
    }
    $('#us-form').textContent = 'Ganze Seite'; $('#us-form2').textContent = form === 's' ? 'Ganze Seite zeigen' : 'Schritt für Schritt zeigen'; $('#us-form').style.display = form === 's' ? '' : 'none';
  }

  /* ---------- Zifferntasten statt der iPad-Tastatur ---------- */
  const T = neu('div'); let feld = null; T.id = 'us-tasten'; T.setAttribute('role', 'group'); T.setAttribute('aria-label', 'Zifferntasten'); body.append(T);
  const art = e => e.matches('input.in:not([type=search])') && !/^Name|Einheiten/.test(e.getAttribute('aria-label') || '') ? (e._im || e.getAttribute('inputmode') ? 'z' : /Rechnung/.test(e.getAttribute('aria-label') || '') || /\d/.test(e.value) ? 'r' : '') : '';
  const grob = matchMedia('(pointer:coarse)').matches;
  function felder(p) { if (grob) $$('input.in', p).forEach(e => { if (e._im || !art(e)) return; const a = art(e); e._im = a; e.inputMode = 'none'; }); }
  function tasten(e) {
    feld = e; body.classList.toggle('us-t', !!e); if (!e) return;
    const r = e._im === 'r', K = [...'1234567890', ',', '−', ...(r ? ['+', '·', ':', '(', ')'] : []), '⌫', 'Fertig'];
    T.replaceChildren(...K.map(k => { const b = neu('button', k === 'Fertig' ? 'fertig' : '', k); b.type = 'button'; if (k === '⌫') b.setAttribute('aria-label', 'Löschen'); b.addEventListener('pointerdown', x => { x.preventDefault(); druck(k); }); b.addEventListener('mousedown', x => x.preventDefault()); return b; }));
    requestAnimationFrame(() => { if (e._im === 'z') e.select(); const u = e.getBoundingClientRect(), t = T.getBoundingClientRect(); if (u.bottom > t.top - 8 || u.top < 70) e.scrollIntoView({ block: 'center' }); });
  }
  function druck(k) {
    const e = feld; if (!e) return; if (D.activeElement !== e) e.focus();
    if (k === 'Fertig') { const ev = t => new KeyboardEvent(t, { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true }); e.dispatchEvent(ev('keydown')); e.dispatchEvent(ev('keyup')); e.dispatchEvent(new Event('change', { bubbles: true })); if (feld === e) e.blur(); return; }
    let a = e.selectionStart ?? e.value.length, b = e.selectionEnd ?? a; if (k === '⌫') { if (a === b) a = Math.max(0, a - 1); k = ''; } if (e.maxLength > 0 && e.value.length - (b - a) + k.length > e.maxLength) return;
    e.setRangeText(k, a, b, 'end'); e.dispatchEvent(new InputEvent('input', { bubbles: true, data: k || null, inputType: k ? 'insertText' : 'deleteContentBackward' }));
  }
  /* Umschalten zwischen „Am Bildschirm“ und „1:1“ ändert die Größe des Blatts. Blendet ein Umschalter ganze Teile der Seite ein (nz-s4), werden die Schritte neu eingeteilt */
  let teil = ''; const teilt = () => seite ? [...seite.children].map(e => +e.classList.contains('hide')).join('') : ''; D.addEventListener('click', e => { if (e.target.closest('.page .seg')) teil = teilt(); }, true);
  D.addEventListener('click', e => { if (form === 's' && seite && e.target.closest('.page .seg')) setTimeout(() => { const g = e.target.closest('.seg'); if (teil !== teilt()) { S = teile(seite); return geh(Math.max(0, S.findIndex(s => s.some(x => x.contains(g)))), true); } passt(); mehr.hidden = hoch(seite) <= hoehe() + 30; }, 60); });
  D.addEventListener('focusin', e => { if (!grob || !e.target.matches) return; if (e.target.matches('input.in')) felder(e.target.parentNode); tasten(e.target._im ? e.target : null); });
  D.addEventListener('focusout', () => setTimeout(() => { if (feld && D.activeElement !== feld) tasten(null); }, 0));

  D.addEventListener('keydown', e => { if (form !== 's' || !seite || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return; e.preventDefault(); e.stopImmediatePropagation(); if (e.key === 'ArrowRight') wei.click(); else if (n) geh(n - 1); }, true);
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(x => D.addEventListener(x, () => setTimeout(() => { if (form === 's' && seite) { body.classList.add('fs'); geh(n, true); } }, 60)));
  let rt = 0, bw = innerWidth, bh = innerHeight; addEventListener('resize', e => { if (!e.isTrusted) return; clearTimeout(rt); rt = setTimeout(() => { if (form !== 's' || !seite || bw === innerWidth && Math.abs(bh - innerHeight) < 4 || feld) return; bw = innerWidth; bh = innerHeight; const alt = S[n]; S = teile(seite); geh(Math.max(0, S.findIndex(s => alt && s.includes(alt.at(-1)))), true); }, 200); });
  addEventListener('hashchange', auf); auf();
})();
