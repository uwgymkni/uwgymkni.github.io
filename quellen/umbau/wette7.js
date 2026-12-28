/* ================= Wetten (28.12.2026): Zuerst stecken die Reihen ihre Fähnchen, dann läuft das Bild =================
   s.wette = wette(s, o) legt vor die Szene eine eigene Seite. Im Lehrermodul stecken drei Reihen, im Schülermodul du. Aus jeder Runde bleibt im Diagramm ein Punkt stehen.
   o.q Frage · o.sub Zusatz · o.von, o.bis, o.fein, o.nah Achse · o.start, o.nochmal, o.weiter Knöpfe · o.tipp Hinweis in der Zeile · o.sag(v) Stelle · o.wert(v) Ergebnis, kleiner ist besser · o.lies(v) Ergebnis als Text · o.tausch, o.bei: nach dem Lauf steht das Ergebnis groß und die Stelle klein
   o.mal(K, an) zeichnet die Fähnchen · o.lauf(K, fertig) lässt das Bild laufen · o.satz(K, b, klasse) Text danach · o.gut Satz für die beste Reihe · o.um(an) schaltet die Szene um · o.solo: Es kommt keine Szene dahinter */
const WFB = ['#5FE3A6', '#9DB0FF', '#FFB04D'];
function wette(s, o) {
  let klasse, K, huelle = null, an = 0, stand = 'setz', griff = -1, runde = 0, zu = null, offen = false;
  const pl = h('div', { class: 'pl' }), liste = h('div', { class: 'wtl' }), meld = h('div', { class: 'wtm', role: 'status' }), kn = h('div', { class: 'wtk' });
  const sag = t => { meld.innerHTML = t.replace(/(\d) (%|€|m|cm|cm³|s|km|km\/h)(?![\wäöü³])/g, '$1\u00a0$2'); };
  const start = () => { klasse = MODE !== 's'; K = (klasse ? ['Reihe 1', 'Reihe 2', 'Reihe 3'] : ['Dein Tipp']).map((n, i) => ({ v: null, e: null, c: WFB[i], n, z: klasse ? i + 1 : '' })); an = 0; stand = 'setz'; griff = -1; pl.textContent = klasse ? 'Wette der drei Reihen' : 'Dein Tipp zuerst'; hinweis(); zeig(); };
  const hinweis = () => sag(runde && K.every(k => k.v != null) ? (klasse ? 'Schiebt die Fähnchen und startet noch einmal.' : 'Schieb dein Fähnchen und starte noch einmal.') + (o.bleibt ? ' ' + o.bleibt : '') : K.every(k => k.v != null) ? (klasse ? 'Alle Fähnchen stecken. Wer sich noch umentscheidet, schiebt seines.' : 'Dein Fähnchen steckt. Du kannst es noch schieben.') : klasse ? 'Jede Reihe einigt sich und steckt ein Fähnchen.' : 'Schätz zuerst und steck dein Fähnchen.');
  const best = () => { const F = K.filter(k => k.e != null); return F.length ? Math.min(...F.map(k => k.e)) : null; };
  const BF = c => `<svg viewBox="0 0 26 32" aria-hidden="true"><path d="M4 31V2" stroke="${c.c}" stroke-width="3" stroke-linecap="round"/><path d="M4 2H25L20 8.500L25 15H4Z" fill="${c.c}"/>${c.z ? `<text x="11.500" y="12.700" text-anchor="middle">${c.z}</text>` : ''}</svg>`;
  function zeig() {
    huelle && huelle.classList.toggle('aus', stand === 'aus');    if (offen) o.mal(K, stand === 'setz' ? an : -1); const b = stand === 'aus' ? best() : null;
    liste.replaceChildren(...K.map((k, i) => {
      const g = b != null && k.e != null && Math.abs(k.e - b) < 1e-9, z = h('button', { class: 'wtr' + (g && klasse ? ' gut' : ''), type: 'button', 'aria-pressed': String(stand === 'setz' && i === an), html: BF(k) });
      const T = o.tausch && k.e != null; z.append(h('b', {}, k.n), h('span', { class: 'm' }, k.v == null ? '' : T ? o.lies(k.v) : o.sag(k.v)), h('small', {}, k.e != null ? (T ? o.bei + ' ' + o.sag(k.v) : o.lies(k.v)) + (g && klasse && K.filter(x => x.e != null).length > 1 ? ', ' + o.gut : '') : stand === 'lauf' && k.v != null ? 'läuft …' : k.v != null ? 'gesteckt' : i === an && stand === 'setz' ? o.tipp : 'noch kein Fähnchen'));
      z.onclick = () => { if (stand !== 'setz') return; an = i; zeig(); }; z.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); an = i; taste(d * (e.shiftKey ? 10 : 1)); liste.children[i].focus(); };
      return z;
    }));
    const w = o.solo ? null : btn(runde ? o.weiter : 'Ohne Wette weiter', () => zu && zu(), stand === 'aus' ? 'primary' : 'ghost');
    kn.replaceChildren(...(stand === 'aus' ? [btn(o.nochmal, () => { stand = 'setz'; K.forEach(k => k.e = null); hinweis(); zeig(); }, o.solo ? '' : ''), w] : [(() => { const b = btn(o.start, los, 'primary'); b.disabled = stand === 'lauf'; return b; })(), w]).filter(Boolean));
  }
  const auf = () => { if (stand === 'aus') { stand = 'setz'; K.forEach(k => k.e = null); } };
  const setz = (i, v) => { K[i].v = clamp(+(Math.round(v / o.fein) * o.fein).toFixed(4), o.von, o.bis); };
  function greif(v, neu) { if (stand === 'lauf') return; if (neu) { auf(); const j = K.reduce((b, k, i) => k.v != null && Math.abs(k.v - v) < (b < 0 ? o.nah : Math.abs(K[b].v - v)) ? i : b, -1); griff = j < 0 ? an : j; an = griff; } if (griff < 0) return; setz(griff, v); zeig(); }
  function loslassen() { if (griff < 0) return; griff = -1; const f = K.findIndex(k => k.v == null); if (f >= 0) an = f; hinweis(); zeig(); }
  function taste(d) { if (stand === 'lauf') return; auf(); setz(an, K[an].v == null ? (o.von + o.bis) / 2 : K[an].v + d * o.fein); hinweis(); zeig(); }
  function los() {
    const F = K.filter(k => k.v != null); if (!F.length) return sag(klasse ? 'Zuerst braucht es mindestens ein Fähnchen.' : 'Steck zuerst dein Fähnchen.');
    stand = 'lauf'; sag(o.laeuft || ''); zeig(); insBild(); o.lauf(F, () => { stand = 'aus'; runde++; F.forEach(k => k.e = o.wert(k.v)); zeig(); const b = F.reduce((x, k) => k.e < x.e ? k : x, F[0]); sag(o.satz(F, b, klasse)); o.fertig && o.fertig(b); });
  }
  /* Hochkant und am Handy steht der Knopf unter dem Bild: beim Start das Bild holen */
  const insBild = () => { const m = kn.closest('.scn') && kn.closest('.scn').querySelector('.scn-m'); if (!m) return; const r = m.getBoundingClientRect(), k = [...document.querySelectorAll('.topbar,#portal')].reduce((a, e) => Math.max(a, e.getBoundingClientRect().bottom), 0); if (r.top < k - 4) scrollBy({ top: r.top - k - 8, behavior: RM.matches ? 'auto' : 'smooth' }); };
  start(); s.hidden.push(() => { if (stand === 'lauf') { o.halt && o.halt(); stand = 'setz'; hinweis(); zeig(); } });
  return { greif, loslassen, taste, solo: !!o.solo, offen: () => offen, modus() { if ((MODE !== 's') !== klasse) { o.halt && o.halt(); start(); } },
    schalt(x) { offen = x; this.modus(); o.um && o.um(x); if (x) zeig(); }, seite(f) { zu = f; return huelle = h('div', { class: 'tippq wtt' }, pl, h('p', { class: 'q', html: o.q }), o.sub ? h('p', { class: 'wts', html: o.sub }) : null, liste, meld, kn); } };
}
/* Fähnchen im Bild; stehen zwei dicht beieinander, bekommt das hintere eine längere Stange */
function fahnen(G, K, an, X, y, rechts) {
  G.innerHTML = ''; K.forEach((k, i) => { if (k.v == null) return; const x = X(k.v), t = K.slice(0, i).filter(q => q.v != null && Math.abs(X(q.v) - x) < 34).length, H = 44 + t * 26, l = x + 40 > rechts ? -1 : 1, g = S('g', { transform: `translate(${x} ${y})` }, G); S('path', { d: `M0 0V${-H}`, stroke: k.c, 'stroke-width': i === an ? 4.5 : 3, 'stroke-linecap': 'round' }, g); S('path', { d: `M0 ${-H}h${34 * l}l${-8 * l} 11l${8 * l} 11h${-34 * l}z`, fill: k.c }, g); S('circle', { r: 5.5, fill: k.c, stroke: '#05070D', 'stroke-width': 1.5 }, g); if (k.z) S('text', { x: 13 * l, y: -H + 16.5, 'text-anchor': 'middle', class: 'wtz', text: k.z }, g); });
}
