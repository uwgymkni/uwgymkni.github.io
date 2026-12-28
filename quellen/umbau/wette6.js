/* ================= Wetten: zuerst stecken, dann laufen lassen (28.12.2026) =================
   Vor manchen Schritten liegt eine Wette. Jede Reihe (im Schülermodul: du) steckt ein Fähnchen auf die Achse, erst dann läuft das Bild los.
   Die bisherige Szene wartet dahinter und kommt mit „Genauer ansehen“. Eine Wette beschreibt sich selbst:
   WETTEN['station:schritt'] = { runden, q(R), sub(R), knopf, sag(v), wert(S), text(S), dauer(S), bild(S) zeichnet einmal, zeig(S, u) bei jedem Bild mit u von 0 bis 1 }. */
const WETTEN = {};
const wettBuehne = (() => {
  const E = (t, a, p, txt) => { const e = document.createElementNS('http://www.w3.org/2000/svg', t); for (const k in a) if (a[k] != null) e.setAttribute(k, a[k]); if (txt != null) e.textContent = txt; if (p) p.append(e); return e; };
  const D = (t, c, ...k) => { const e = document.createElement(t); if (c) e.className = c; e.append(...k.filter(x => x != null)); return e; };
  const RUHIG = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* Zahlen auf Österreichisch: Komma, echtes Minus, ab fünf Stellen gegliedert */
  const zahl = (v, n = 0) => { const s = Math.abs(v).toFixed(n).split('.'), g = s[0].length > 4 ? s[0].replace(/\B(?=(\d{3})+$)/g, '\u202F') : s[0], k = s[1] ? s[1].replace(/0+$/, '') : ''; return (v < 0 && (+s[0] || k) ? '−' : '') + g + (k ? ',' + k : ''); };
  const W3 = { wort: ['zu früh', 'zu spät'], naechste: 'Nächste Wette', dauer: () => 3600 };
  let lfd = 0;

  return function (pan, key) {
    const W = WETTEN[key] && Object.assign({}, W3, WETTEN[key]), alt = pan.querySelector('.scn'); if (!W || !alt) return;
    const klasse = !STU, NAMEN = klasse ? ['Reihe 1', 'Reihe 2', 'Reihe 3'] : ['Dein Tipp'], leer = () => NAMEN.map(() => ({ v: null }));
    let r = 0, K = leer(), an = 0, stand = 'wette', lauf = 0, S = null, zieh = null, mem = {}; const id = 'wt' + (++lfd);
    const hint = E('svg', { class: 'wt-h', 'aria-hidden': 'true' }), svg = E('svg', { class: 'wt-b', role: 'img' }), q = D('h2', 'scn-q'), sub = D('p', 'scn-s'), cap = D('p', 'scn-cap'), ui = D('div', 'scn-ui'), tafel = D('div', 'kw-tafel');
    const el = D('div', 'scn kw wette w-' + key.replace(':', '-') + (klasse ? '' : ' allein'), D('div', 'scn-art', hint, svg), D('div', 'scn-top', q, sub), tafel, D('div', 'scn-bot', cap, ui)), huelle = D('div', 'kwb', el);
    cap.setAttribute('aria-live', 'polite'); alt.before(huelle); alt.hidden = true; const R = () => W.runden[r];

    /* ---------- Bühne ---------- */
    function fussHoehe() { const b = D('div', 'scn-bot', D('p', 'scn-cap in'), D('div', 'scn-ui', ...endknoepfe())); b.firstChild.textContent = 'x'.repeat(W.lang || 190); b.firstChild.style.wordBreak = 'break-all'; b.style.visibility = 'hidden'; el.append(b); const h = b.getBoundingClientRect().height; b.remove(); return Math.max(58, h); }
    function zeichne() {
      const b = el.getBoundingClientRect(); if (b.width < 50) return;
      /* Hochkant und am Handy steht alles untereinander, sonst Bild links und Tafel samt Knöpfen rechts */
      const schmal = b.width < 700 || b.height > b.width * 1.02; el.classList.toggle('stapel', schmal);
      const VW = Math.max(480, Math.min(1100, b.width)), f = VW / b.width, VH = b.height * f, eng = VW < 760, u = stand === 'aus' ? 1 : 0, unten = e => (e.getBoundingClientRect().bottom - b.top) * f;
      let oben = unten(sub.textContent ? sub : q) + 14; tafel.style.top = schmal ? oben / f + 'px' : ''; const t = tafel.getBoundingClientRect(); if (schmal) oben = unten(tafel) + 12;
      const fuss = schmal ? fussHoehe() : 0; if (schmal) { const soll = Math.round(oben / f + Math.min(400, b.width * .66) + fuss + 80); if (b.height < soll - 3) { el.style.height = soll + 'px'; return; } }
      const B = schmal ? VW : (t.left - b.left) * f - 20, x0 = eng ? 56 : 72, x1 = B - (schmal ? 24 : 26), yA = VH - (schmal ? fuss * f + 84 : 62);
      S = { E, zahl, VW, VH, f, eng, schmal, oben, B, x0, x1, yA, hint, svg, id, mem, klasse, ruhig: RUHIG, R: R(), stand, ein: (e, ms = 600, sp = 0) => { if (!RUHIG && stand === 'aus' && !S.fertigGezeichnet) e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ms, delay: sp, fill: 'backwards' }); return e; } };
      [hint, svg].forEach(s => { s.replaceChildren(); s.setAttribute('viewBox', `0 0 ${VW} ${VH}`); });
      W.lage && W.lage(S); const { von, bis } = R(); S.X = v => S.x0 + (v - von) / (bis - von) * (S.x1 - S.x0); S.inv = x => { const s = R().fein || 1, v = von + (x - S.x0) / (S.x1 - S.x0) * (bis - von); return Math.max(R().ab == null ? von : R().ab, Math.min(bis, +(Math.round(v / s) * s).toFixed(4))); };
      W.bild(S); achse(); S.dyn = E('g', {}, svg); S.fg = E('g', {}, svg); S.eg = E('g', {}, svg); W.zeig(S, u); fahnen(); if (stand === 'aus') ergebnis(true);
      svg.setAttribute('aria-label', q.textContent + ' Fähnchen lassen sich mit den Pfeiltasten in der Liste verschieben.');
    }
    function achse() {
      const g = E('g', { class: 'wt-ax' }, hint), { von, bis, schritt, zahl: z } = R(), st = S.eng && R().zahlEng || z; E('path', { d: `M${S.x0 - 12} ${S.yA}H${S.x1 + 14}` }, g);
      for (let v = von; v <= bis + 1e-9; v += schritt) { const gr = Math.abs((v - von) / st - Math.round((v - von) / st)) < 1e-6; E('path', { d: `M${S.X(v)} ${S.yA}v${gr ? 10 : 6}` }, g); if (gr) E('text', { x: S.X(v), y: S.yA + 30, 'text-anchor': 'middle' }, g, (W.tick || (x => zahl(x, 2)))(v, S)); }
    }
    /* Fähnchen; stehen zwei dicht beieinander, bekommt das hintere eine längere Stange */
    function fahnen(zeig) {
      if (!S) return; S.fg.replaceChildren(); K.forEach((c, i) => {
        if (c.v == null) return; const x = S.X(c.v), hoch = K.slice(0, i).filter(o => o.v != null && Math.abs(S.X(o.v) - x) < 40).length, h = (S.eng ? 50 : 60) + hoch * 28, g = E('g', { class: 'wt-f' + (c.vorbei ? ' vorbei' : ''), style: `--k:var(--k${i + 1})`, transform: `translate(${x} ${S.yA})` }, S.fg);
        E('path', { class: 'st', d: `M0 0V${-h}` }, g); const li = x + 42 > S.B ? -1 : 1; E('path', { class: 'tu', d: `M0 ${-h}h${38 * li}l${-9 * li} 12l${9 * li} 12h${-38 * li}z` }, g); E('circle', { class: 'fu', r: 4.5 }, g); if (klasse) E('text', { x: 14 * li, y: -h + 17.5, 'text-anchor': 'middle' }, g, i + 1);
        if (i === zeig) { const t = W.sag(c.v, S), w = 20 + t.length * 9.4, xx = Math.max(8 - x + w / 2, Math.min(S.B - 2 - x - w / 2, 0)); E('rect', { class: 'ma', x: xx - w / 2, y: -h - 38, width: w, height: 30, rx: 8 }, g); E('text', { class: 'mt', x: xx, y: -h - 17, 'text-anchor': 'middle' }, g, t); }
      });
    }
    function ergebnis(still) {
      S.eg.replaceChildren(); const w = W.wert(S), x = S.X(Math.max(R().von, Math.min(R().bis, w))), t = W.sag(w, S), b = 26 + t.length * 10, xx = Math.max(b / 2 + 6, Math.min(S.B - b / 2 - 2, x)), g = E('g', { class: 'wt-e' }, S.eg);
      const y0 = S.yA + (S.eo || 0); E('path', { d: `M${x} ${y0 + 2}l-8 11h16z` }, g); E('rect', { x: xx - b / 2, y: y0 + 12, width: b, height: 34, rx: 9 }, g); E('text', { x: xx, y: y0 + 36, 'text-anchor': 'middle' }, g, t); if (!still && !RUHIG) g.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.3,.8,.3,1)' });
    }

    /* ---------- Bedienen ---------- */
    function setz(i, v, fest) { K[i].v = v; if (fest) { const n = K.findIndex(c => c.v == null); if (n >= 0) an = n; } fahnen(fest ? null : i); liste(); if (fest) hinweis(); }
    function liste() {
      const w = stand === 'aus' ? W.wert(S) : null, st = K.filter(c => c.v != null), nah = w == null || !st.length ? null : Math.min(...st.map(c => Math.abs(c.v - w))), fein = R().fein || 1;
      tafel.classList.toggle('fest', stand === 'aus'); tafel.replaceChildren(...K.map((c, i) => {
        const d = w == null || c.v == null ? 0 : c.v - w, best = nah != null && c.v != null && Math.abs(Math.abs(d) - nah) < 1e-6, b = D('button', 'kw-r' + (best ? ' nah' : '')); b.type = 'button'; b.style.setProperty('--k', `var(--k${i + 1})`);
        b.innerHTML = '<svg viewBox="0 0 26 32" aria-hidden="true"><path d="M4 31V2" stroke="var(--k)" stroke-width="3" stroke-linecap="round"/><path d="M4 2H25L20 8.500L25 15H4Z" fill="var(--k)"/>' + (klasse ? `<text x="11.500" y="12.500" text-anchor="middle">${i + 1}</text>` : '') + '</svg>';
        b.append(D('b', '', NAMEN[i]), D('span', 'm', c.v == null ? '' : W.sag(c.v, S)), D('small', '', c.v == null ? stand === 'wette' ? i === an ? W.tipp || 'auf die Linie tippen' : 'noch kein Fähnchen' : 'kein Fähnchen' : w == null ? 'gesteckt' : !d ? 'genau getroffen' : Math.abs(d) < fein / 2 ? 'fast genau' : `${(W.weg || W.sag)(Math.abs(d), S)} ${W.wort[d < 0 ? 0 : 1]}`));
        b.setAttribute('aria-pressed', String(stand === 'wette' && i === an)); b.onclick = () => { if (stand === 'wette') { an = i; liste(); } };
        b.onkeydown = e => { const s = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!s || stand !== 'wette') return; e.preventDefault(); e.stopPropagation(); an = i; const { von, bis } = R(); setz(i, S.inv(S.X((c.v == null ? (von + bis) / 2 : c.v) + s * fein * (e.shiftKey ? 10 : 1)))); tafel.children[i].focus(); };
        return b;
      }));
    }
    const ort = e => { const b = svg.getBoundingClientRect(); return [(e.clientX - b.left) * S.VW / b.width, (e.clientY - b.top) * S.VH / b.height]; };
    svg.onpointerdown = e => { if (stand !== 'wette' || !S) return; const [x, y] = ort(e); if (y < S.yA - 170 && !W.ueberall || y > S.yA + 60) return; const n = K.findIndex(c => c.v != null && x - S.X(c.v) > -14 && x - S.X(c.v) < 40); zieh = n >= 0 ? { i: n, dx: S.X(K[n].v) - x } : { i: an, dx: 0 }; an = zieh.i; try { svg.setPointerCapture(e.pointerId); } catch (_) { } setz(zieh.i, S.inv(x + zieh.dx)); e.preventDefault(); };
    svg.onpointermove = e => { if (zieh) setz(zieh.i, S.inv(ort(e)[0] + zieh.dx)); };
    svg.onpointerup = svg.onpointercancel = () => { if (!zieh) return; const i = zieh.i; zieh = null; setz(i, K[i].v, true); };
    const sag = h => { cap.innerHTML = h.replace(/(\d) (%|€|m|m\/s)(?![\wäöü])/g, '$1\u00a0$2').replace(/(\d) ([:·=]) (?=\d)/g, '$1\u00a0$2\u00a0'); cap.classList.remove('in'); void cap.offsetWidth; cap.classList.add('in'); };
    const hinweis = () => sag(K.every(c => c.v != null) ? (klasse ? 'Alle Fähnchen stecken. Wer sich noch umentscheidet, schiebt seines.' : 'Dein Fähnchen steckt. Du kannst es noch schieben.') : (klasse ? 'Jede Reihe einigt sich und steckt ein Fähnchen.' : 'Schätz zuerst und steck dein Fähnchen.'));
    const knopf = (t, fn, c) => { const b = D('button', c || 'scn-btn', t); b.type = 'button'; b.onclick = fn; return b; };
    const endknoepfe = () => { const a = []; if (W.runden.length > 1) { const g = D('div', 'wt-r', D('span', '', W.naechste)); W.runden.forEach((x, i) => { if (i === r) return; const b = knopf('', () => neu(i), 'wt-n'); b.innerHTML = x.name; g.append(b); }); a.push(g); } a.push(knopf('Genauer ansehen', zu)); return a; };
    function knoepfe() { ui.replaceChildren(...(stand === 'wette' ? [knopf(W.knopf, start), knopf('Ohne Wette weiter', zu, 'wt-leise')] : stand === 'aus' ? endknoepfe() : [])); }
    function texte() { q.innerHTML = typeof W.q === 'function' ? W.q(R()) : W.q; const s = typeof W.sub === 'function' ? W.sub(R()) : W.sub || ''; sub.innerHTML = s; sub.hidden = !s; }
    function neu(i) { cancelAnimationFrame(lauf); r = i; K = leer(); an = 0; stand = 'wette'; texte(); knoepfe(); liste(); hinweis(); zeichne(); liste(); }

    /* ---------- Lauf ---------- */
    function start() {
      if (!K.some(c => c.v != null)) return sag(klasse ? 'Zuerst braucht es mindestens ein Fähnchen.' : 'Steck zuerst dein Fähnchen.');
      stand = 'lauf'; S.stand = stand; knoepfe(); liste(); fahnen(); cap.textContent = ''; W.vor && W.vor(S); const T = RUHIG ? 1 : W.dauer(S); let t0 = null;
      const s = t => { if (!el.isConnected || stand !== 'lauf') return; if (t0 == null) t0 = t; const u = Math.min(1, (t - t0) / T); W.zeig(S, u); document.dispatchEvent(new Event('om-wake')); if (W.stelle) { const x = W.stelle(S, u); let n = 0; K.forEach(c => { const v = c.v != null && c.v < x - 1e-9 && Math.abs(c.v - W.wert(S)) > (R().fein || 1) / 2; if (v !== !!c.vorbei) { c.vorbei = v; n = 1; } }); n && fahnen(); } if (u < 1) lauf = requestAnimationFrame(s); else fertig(); };
      lauf = requestAnimationFrame(s);
    }
    function fertig() { stand = 'aus'; S.stand = stand; W.zeig(S, 1); fahnen(); ergebnis(); liste(); knoepfe(); sag(W.text(S)); S.fertigGezeichnet = true; }
    function zu() { cancelAnimationFrame(lauf); stand = 'zu'; huelle.remove(); alt.hidden = false; const top = alt.querySelector('.scn-top'); if (klasse && top && !top.querySelector('.wt-auf')) top.append(knopf('Zur Wette', auf, 'wt-auf')); passt(); }
    function auf() { alt.before(huelle); alt.hidden = true; passt(); neu(r); }
    const passt = () => { document.dispatchEvent(new Event('om-wake')); dispatchEvent(new Event('resize')); };
    let br = 0, ho = 0; new ResizeObserver(() => { const b = el.getBoundingClientRect(); if (stand === 'lauf' || stand === 'zu' || b.width < 50 || (Math.abs(b.width - br) < 2 && Math.abs(b.height - ho) < 2)) return; if (el.style.height && Math.abs(b.width - br) > 2) el.style.height = ''; br = b.width; ho = b.height; zeichne(); liste(); }).observe(el);
    texte(); knoepfe(); liste(); hinweis();
  };
})();
/* Hinweis in der Regie für die Stunde */
function wettRegie() { if (typeof REGIE_L === 'undefined') return; new Set(Object.keys(WETTEN).map(k => k.split(':')[0])).forEach(s => { REGIE_L[s] = ['Zuerst die Wette: Jede Reihe einigt sich auf ein Fähnchen und sagt kurz, warum. Erst dann starten.', ...(REGIE_L[s] || [])]; }); }
