/* ================= Wette der Reihen: Kegel aufstellen, dann Vollbremsung =================
   Faustformel der Fahrschule: Weg s = (v : 10)². Beim Kegel an der Stelle x fährt das Auto noch v · √(1 − x : s). */
function kegelWette(host, o) {
  const E = (t, a, p, txt) => { const e = document.createElementNS('http://www.w3.org/2000/svg', t); for (const k in a) if (a[k] != null) e.setAttribute(k, a[k]); if (txt != null) e.textContent = txt; if (p) p.append(e); return e; };
  const D = (t, c, ...k) => { const e = document.createElement(t); if (c) e.className = c; e.append(...k.filter(x => x != null)); return e; };
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const weg = v => (v / 10) ** 2, rest = (v, x) => v * Math.sqrt(1 - x / weg(v)), n0 = x => String(Math.round(x));
  const NAMEN = o.klasse ? ['Reihe 1', 'Reihe 2', 'Reihe 3'] : ['Dein Kegel'];
  const TEXT = {
    30: ['Und in der Dreißigerzone?', '<b>3 · 3 = 9 m.</b> Wer hier mit 50 bremst, ist an dieser Stelle noch mit 40 km/h unterwegs.'],
    70: ['Und mit 70 km/h?', '<b>7 · 7 = 49 m.</b> Nur 20 km/h mehr, und der Weg ist fast doppelt so lang wie bei 50.'],
    100: ['Doppelt so schnell: Wie lang ist der Bremsweg?', '<b>Viermal so weit: 100 m.</b> Nach 75 m ist das Auto erst auf 50 herunten, dann kommen noch einmal 25 m dazu.'],
    130: ['Und auf der Autobahn mit 130 km/h?', '<b>13 · 13 = 169 m.</b> Das ist fast siebenmal so weit wie bei 50.']
  };
  let v = 100, K = NAMEN.map(() => ({ m: null, tempo: null })), an = 0, stand = ruhig ? 'wette' : 'vor', lauf = 0, L = null, erst = true;

  const hint = E('svg', { class: 'kw-h', 'aria-hidden': 'true' }), svg = E('svg', { class: 'kw-b', role: 'img' }), q = D('h2', 'scn-q'), sub = D('p', 'scn-s'), cap = D('p', 'scn-cap'), ui = D('div', 'scn-ui'), tafel = D('div', 'kw-tafel');
  const el = D('div', 'scn kw' + (o.klasse ? '' : ' allein'), D('div', 'scn-art', hint, svg), D('div', 'scn-top', q, sub), tafel, D('div', 'scn-bot', cap, ui));
  cap.setAttribute('aria-live', 'polite'); host.append(D('div', 'kwb', el));

  /* ---------- Zeichnen ---------- */
  function auto(p, k, gelb) {
    const g = E('g', {}, p), s = E('g', { transform: `scale(${k})` }, g), out = { g, k };
    E('ellipse', { cx: -64, cy: 1, rx: 68, ry: 5, fill: '#02060A', opacity: .55 }, s);
    out.licht = E('path', { d: 'M-4 -24L210 -58V6L-4 -14Z', fill: 'url(#kw-strahl)' }, s);
    out.rot = E('circle', { cx: -125, cy: -25, r: 34, fill: 'url(#kw-rot)', opacity: 0 }, s);
    const b = out.k2 = E('g', {}, s);
    E('path', { d: 'M-2 -12C0 -14 1 -20 -1 -24C-3 -29.5 -8 -31.5 -15 -32.5L-41 -36C-50 -46 -59 -51.5 -71 -51.5L-93 -51C-106 -50.5 -114 -43 -119 -33.5C-124.5 -32 -126.5 -28 -126.5 -22V-14C-126.5 -10.5 -124.5 -9 -121 -9H-113A13.5 13.5 0 0 1 -86 -9H-39.5A13.5 13.5 0 0 1 -12.500 -9H-5C-3 -9 -2 -10 -2 -12Z', fill: gelb ? '#F2C14E' : '#8FA2B0' }, b);
    E('path', { d: 'M-1 -20C-20 -23 -100 -24 -126.500 -21V-14C-126.500 -10.500 -124.500 -9 -121 -9H-5C-3 -9 -2 -10 -2 -12C-.5 -14 -.2 -17 -1 -20Z', fill: gelb ? '#D79F2B' : '#6E8290' }, b);
    E('path', { d: 'M-46 -36.500C-53 -44 -60 -48 -70 -48H-77.500L-76.500 -35.500ZM-80.500 -48H-92C-102 -47.500 -108 -42 -112 -34.500L-79.500 -35.500Z', fill: '#101B26' }, b);
    E('path', { d: 'M-52 -38.500C-57 -43 -63 -46 -70 -46L-66 -37.500ZM-86 -46H-92L-99 -36.500H-90Z', fill: '#fff', opacity: .13 }, b);
    E('path', { d: 'M-78 -35V-13M-45 -34.500C-43 -28 -43 -20 -44 -14', stroke: '#101B26', 'stroke-width': .9, opacity: .45, fill: 'none' }, b);
    E('path', { d: 'M-71 -29.500H-64M-104 -29.500H-97', stroke: '#101B26', 'stroke-width': 1.6, opacity: .6, 'stroke-linecap': 'round' }, b);
    E('path', { d: 'M-1.500 -25C-5 -28.500 -10 -30 -16 -30.500L-13.500 -25.500Z', fill: '#FFF6D6' }, b);
    out.brems = E('path', { d: 'M-126 -29C-124 -31 -121 -31.500 -118.500 -31.500L-120 -23.500H-126.500Z', fill: '#A32B1C' }, b);
    if (gelb) { E('rect', { x: -89, y: -66, width: 17, height: 14.500, rx: 2, fill: '#1F5FBF' }, b); E('path', { d: 'M-83.300 -62.800V-55.200H-77.600', fill: 'none', stroke: '#fff', 'stroke-width': 2.300 }, b); }
    out.rad = [-99.500, -26].map(x => { const w = E('g', { transform: `translate(${x} -11.500)` }, s), r = E('g', {}, w); E('circle', { r: 11.500, fill: '#0A1016' }, r); E('circle', { r: 7, fill: '#AEBCC6' }, r); for (let i = 0; i < 5; i++) E('path', { d: 'M0 0V-6', stroke: '#4B5A66', 'stroke-width': 2.200, transform: `rotate(${i * 72})` }, r); E('circle', { r: 1.800, fill: '#33404A' }, r); return r; });
    return out;
  }
  const stell = (a, x, y) => a.g.setAttribute('transform', `translate(${x} ${y})`);
  function kegel(p, i, geist) {
    const g = E('g', { class: 'kw-k' + (geist ? ' geist' : ''), style: `--k:var(--k${i + 1})` }, p), t = E('g', {}, g);
    E('rect', { x: 0, y: -7, width: 36, height: 7, rx: 2.500, class: 'f' }, t); E('path', { d: 'M13.500 -47C13.500 -49 22.500 -49 22.500 -47L31 -7H5Z', class: 'f' }, t);
    if (!geist) { E('path', { d: 'M11.800 -39H24.200L25.300 -33.500H10.700Z', fill: '#fff', opacity: .92 }, t); if (o.klasse) E('text', { x: 18, y: -13, 'text-anchor': 'middle', class: 'nr' }, t, i + 1); }
    return { g, t };
  }
  function schild(p, x, y, r, zahl, fuss) {
    const g = E('g', {}, p); E('path', { d: `M${x} ${y}V${fuss}`, stroke: '#93A4B0', 'stroke-width': r > 18 ? 4 : 3 }, g);
    E('circle', { cx: x, cy: y, r, fill: '#fff' }, g); E('circle', { cx: x, cy: y, r: r * .84, fill: 'none', stroke: '#D0281E', 'stroke-width': r * .24 }, g);
    E('text', { x, y: y + r * .33, 'text-anchor': 'middle', class: 'vz', style: `font-size:${zahl > 99 ? r * .76 : r * .95}px` }, g, zahl); return g;
  }
  /* So hoch wird der Fuß höchstens: längster Text und die Schilder für die nächste Wette */
  function fussHoehe() { const b = D('div', 'scn-bot', D('p', 'scn-cap in'), D('div', 'scn-ui', schilderreihe())); b.firstChild.innerHTML = TEXT[100][1] + (o.klasse ? '' : ' Den Kegel gibt es im Baumarkt.'); b.style.visibility = 'hidden'; el.append(b); const h = b.getBoundingClientRect().height; b.remove(); return Math.max(58, h); }
  function zeichne() {
    const r = el.getBoundingClientRect(); if (r.width < 50) return;
    const VW = Math.max(480, Math.min(1100, r.width)), VH = r.height * VW / r.width, eng = VW < 760, x0 = eng ? 74 : 122, k = (VW - x0 - (eng ? 20 : 46)) / 180, X = m => x0 + m * k;
    const schmal = r.width < 700, unterkante = e => e.getBoundingClientRect().bottom - r.top; let oben = unterkante(sub) + 14; tafel.style.top = schmal ? oben + 'px' : '';
    const fuss = fussHoehe(), yS = VH - (fuss + (eng ? 24 : 34)) * VW / r.width - 40;
    const hr = Math.max(126, Math.min(162, VH * .3)), g0 = yS - hr, mitte = g0 + .42 * hr, th = hr > 140 ? 17 : 14, yR = mitte - th - 6, yF = yS - th - 9, kf = eng ? .8 : hr > 140 ? 1.150 : 1, kr = eng ? .56 : hr > 140 ? .76 : .64;
    /* Wird es eng, weicht der Untertitel dem Schild; sein Inhalt steht ohnehin im Bild */
    const f = r.width / VW, ys = g0 - (eng ? 32 : 42), knapp = !schmal && (ys - (eng ? 17 : 21)) * f < unterkante(sub), ohne = !schmal && (ys - (eng ? 15 : 19)) * f < unterkante(q); sub.style.visibility = knapp ? 'hidden' : ''; if (knapp) oben = unterkante(q) + 14;
    [hint, svg].forEach(s => { s.replaceChildren(); s.setAttribute('viewBox', `0 0 ${VW} ${VH}`); });
    const df = E('defs', {}, svg), dh = E('defs', {}, hint);
    const lg = (p, id, a, st) => { const g = E(a.r ? 'radialGradient' : 'linearGradient', Object.assign({ id }, a), p); st.forEach(([of, c, op]) => E('stop', { offset: of, 'stop-color': c, 'stop-opacity': op == null ? 1 : op }, g)); };
    lg(df, 'kw-strahl', { x1: 0, x2: 1, y1: 0, y2: 0 }, [[0, '#FFF0BF', .62], [.35, '#FFF0BF', .2], [1, '#FFF0BF', 0]]);
    lg(df, 'kw-rot', { r: .5 }, [[0, '#FF4A32', .85], [1, '#FF4A32', 0]]);
    lg(dh, 'kw-flut', { x1: 0, x2: 0, y1: 0, y2: 1 }, [[0, '#DCEBFF', .5], [.5, '#CFE4FF', .16], [1, '#CFE4FF', .05]]);
    lg(dh, 'kw-pfuetze', { r: .5 }, [[0, '#D8E8FF', .2], [1, '#D8E8FF', 0]]);
    lg(dh, 'kw-schein', { r: .5 }, [[0, '#F4F9FF', .55], [1, '#F4F9FF', 0]]);

    /* Hintergrund: Übungsplatz bei Nacht */
    const bg = E('g', {}, hint), P = [[0, 40], [.07, 58], [.15, 46], [.24, 84], [.31, 66], [.4, 98], [.47, 72], [.55, 88], [.64, 54], [.73, 76], [.82, 50], [.91, 66], [1, 44]], hh = Math.min(1, (g0 - 90) / 150);
    E('path', { class: 'h1', d: `M0 ${g0}` + P.map(([a, b]) => `L${(a * VW).toFixed(1)} ${(g0 - b * hh).toFixed(1)}`).join('') + `L${VW} ${g0}Z` }, bg);
    { const unter = Math.max(oben + 4, tafel.getBoundingClientRect().bottom - r.top + 16) * VW / r.width; if (g0 - 100 - unter > 90) { let q = 11; const zs = () => (q = q * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 46; i++) E('circle', { cx: zs() * VW, cy: unter + zs() * (g0 - 96 - unter), r: .7 + zs() * 1.1, class: 'stern', opacity: .25 + .6 * zs() }, bg); } }
    let z = 7; const zu = () => (z = z * 16807 % 2147483647) / 2147483647, h2 = x => 18 + 10 * Math.sin(x / 97) + 6 * Math.sin(x / 41 + 2);
    let w = `M0 ${g0}`; for (let x = 0; x <= VW + 8; x += 7) { const y = g0 - h2(x), h = 5 + zu() * 9; w += `L${x} ${y.toFixed(1)}L${(x + 2.600).toFixed(1)} ${(y - h).toFixed(1)}L${(x + 5.200).toFixed(1)} ${y.toFixed(1)}`; } E('path', { class: 'h2', d: w + `L${VW} ${g0}Z` }, bg);
    for (let i = 0; i < (eng ? 12 : 26); i++) { const x = VW * (.36 + .5 * zu()), y = g0 - 4 - zu() * (h2(x) - 6); E('rect', { x, y, width: 2.600, height: 2.600, class: 'fe', opacity: .35 + .55 * zu() }, bg); }

    /* Fahrbahn und Maß */
    const st = E('g', {}, hint); E('rect', { x: 0, y: g0, width: VW, height: hr, class: 'asph' }, st);
    const ma = eng ? [.2, .62] : [.34, .635], mh = Math.min(eng ? 84 : 116, g0 - (oben + (schmal ? tafel.getBoundingClientRect().height + 26 : 6)) * VW / r.width);
    ma.forEach(a => E('ellipse', { cx: a * VW, cy: (g0 + yS) / 2, rx: 210, ry: hr * .42, fill: 'url(#kw-pfuetze)' }, st));
    if (mh > 40) { const fl = E('g', { class: 'flut' }, hint); ma.forEach(a => { const x = a * VW, y = g0 - mh; E('path', { d: `M${x - 13} ${y + 3}H${x + 13}L${x + 128} ${yS}H${x - 128}Z`, fill: 'url(#kw-flut)' }, fl); }); ma.forEach(a => { const x = a * VW, y = g0 - mh; E('path', { d: `M${x} ${g0}V${y}`, class: 'mast' }, hint); E('circle', { cx: x, cy: y, r: 34, fill: 'url(#kw-schein)', class: 'flut2' }, hint); [-9, 0, 9].forEach(d => E('rect', { x: x + d - 3.600, y: y - 4, width: 7.200, height: 8, rx: 1.500, class: 'lampe' }, hint)); }); }
    E('path', { d: `M0 ${g0}H${VW}`, class: 'rand' }, st); E('path', { d: `M0 ${mitte}H${VW}`, class: 'leit' }, st); E('path', { d: `M0 ${yS - 2}H${VW}`, class: 'rand dick' }, st);
    E('path', { d: `M${X(0)} ${g0}V${yS}`, class: 'halt' }, st);
    for (let m = 0; m <= 180; m += 10) { const gr = m % (eng ? 40 : 20) === 0; E('path', { d: `M${X(m)} ${yS + 3}v${gr ? 10 : 6}`, class: 'tick' }, st); if (gr) E('text', { x: X(m), y: yS + 31, 'text-anchor': 'middle', class: 'zahl' }, st, m === 180 ? '180 m' : m); }
    if (!ohne) schild(hint, X(0) - (eng ? 24 : 34), ys, eng ? 13 : 17, 50, g0 + 2);

    const spurR = E('g', { class: 'spur' }, svg), r1 = E('path', {}, spurR), r2 = E('path', {}, spurR), bandR = E('g', {}, svg), ref = auto(svg, kr, false); ref.licht.setAttribute('opacity', .5);
    const spurF = E('g', { class: 'spur vorn' }, svg), s1 = E('path', {}, spurF), s2 = E('path', {}, spurF), segm = E('g', {}, svg), geister = E('g', {}, svg), kg = E('g', {}, svg), rauch = E('g', {}, svg), car = auto(svg, kf, true), tacho = E('g', { class: 'tacho', opacity: 0 }, svg);
    E('text', { x: 0, y: 0, 'text-anchor': 'middle' }, tacho);
    const vorn = E('g', {}, svg);
    L = { VW, VH, eng, X, k, x0, g0, mitte, th, yR, yF, yS, kf, kr, ref, r1, r2, bandR, car, s1, s2, segm, geister, kg, rauch, tacho, vorn, inv: x => Math.max(3, Math.min(178, Math.round((x - x0) / k))), warte: X(0) - (eng ? 36 : 62) };
    zahlVorn(); kegelZeigen(); vorbild(stand === 'vor' ? 0 : 1); stell(car, stand === 'aus' ? X(weg(v)) : L.warte, yF);
    if (stand === 'aus') { spur(weg(v)); ergebnisBild(false); }
    svg.setAttribute('aria-label', `Straße von 0 bis 180 Meter. Aus 50 km/h steht das Auto nach 25 Metern. Gewettet wird auf ${v} km/h.`);
  }
  /* Ein Stück Maßband von a bis b Meter */
  function band(p, a, b, y, zwei) { const g = E('g', { class: 'band' + (zwei ? ' zwei' : '') }, p), x = L.X(a), w = L.X(b) - x; E('rect', { x: x + 1, y, width: Math.max(0, w - 2), height: L.th, rx: 2 }, g); if (w > 34) E('text', { x: x + w / 2, y: y + L.th * .76, 'text-anchor': 'middle' }, g, Math.round(b - a) + ' m'); return g; }
  /* Das graue Auto zeigt die 25 Meter aus 50 km/h; u läuft von 0 bis 1 */
  function vorbild(u) {
    const an = .3, x = u < an ? -30 + (L.X(0) + 30) * u / an : L.X(25 * (1 - (1 - (u - an) / (1 - an)) ** 2)), b = Math.max(L.X(0), x - 4), y = L.yR;
    stell(L.ref, x, y); L.r1.setAttribute('d', `M${L.X(0)} ${y - 2}H${b}`); L.r2.setAttribute('d', `M${L.X(0)} ${y + 3}H${b}`);
    const st = u > an && u < 1; L.ref.brems.setAttribute('fill', st ? '#FF5A3C' : '#A32B1C'); L.ref.rot.setAttribute('opacity', st ? .8 : 0); if (u < 1) L.ref.rad.forEach(r => u < an && r.setAttribute('transform', `rotate(${x * 7})`));
    L.bandR.replaceChildren(); if (u > an) { const g = band(L.bandR, 0, u >= 1 ? 25 : (x - L.X(0)) / L.k, L.mitte - L.th - 3); if (u < 1) { const t = g.querySelector('text'); t && t.remove(); } }
  }
  function zahlVorn() { L.vorn.replaceChildren(); schild(L.vorn, L.X(0) - (L.eng ? 10 : 16), L.yS - (L.eng ? 70 : 92), L.eng ? 17 : 23, v, L.yS + 6); }
  const spur = m => { const a = L.X(0), b = Math.max(a, L.X(m) - 6); L.s1.setAttribute('d', `M${a} ${L.yF - 3}H${b}`); L.s2.setAttribute('d', `M${a} ${L.yF + 3}H${b}`); };
  function kegelZeigen() {
    if (!L) return; L.kg.replaceChildren(); L.geister.replaceChildren();
    K.forEach((c, i) => { c.el = null; if (c.m == null) return; const e = c.el = kegel(L.kg, i); e.g.setAttribute('transform', `translate(${L.X(c.m)} ${L.yF + 3}) scale(${L.eng ? .85 : 1})`); if (c.tempo != null) { liegt(c, i, 1); geist(c, i); } });
  }
  const geist = (c, i) => { const g = kegel(L.geister, i, true); g.g.setAttribute('transform', `translate(${L.X(c.m)} ${L.yF + 3}) scale(${L.eng ? .85 : 1})`); };
  /* Umgefahrene Kegel fliegen an den Straßenrand und bleiben dort liegen */
  function liegt(c, i, u) {
    const x0 = L.X(c.m), y0 = L.yF + 3, sc = L.eng ? .85 : 1, x1 = Math.min(L.VW - 60, x0 + 34 + c.tempo * 1.500), y1 = L.g0 - 2, h = 40 + c.tempo * 1.300;
    const x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u - 4 * h * u * (1 - u), s = sc * (1 - .22 * u), dreh = 90 + 360 * Math.round(c.tempo / 45);
    c.el.g.setAttribute('transform', `translate(${x} ${y}) scale(${s})`); c.el.t.setAttribute('transform', `rotate(${dreh * u} 18 -20) translate(0 ${-14 * u})`);
  }

  /* ---------- Bedienen ---------- */
  function setz(i, m, fest) { K[i].m = m; K[i].tempo = null; kegelZeigen(); if (fest) { const n = K.findIndex(c => c.m == null); if (n >= 0) an = n; } tafelZeigen(i, !fest); if (fest) hinweis(); }
  function tafelZeigen(zeig, zieht) {
    const steht = K.filter(c => c.m != null && c.tempo == null), nah = stand === 'aus' && steht.length ? Math.min(...steht.map(c => c.m)) : null;
    tafel.replaceChildren(...K.map((c, i) => {
      const b = D('button', 'kw-r' + (stand === 'aus' && c.m != null ? c.tempo != null ? ' weg' : c.m === nah ? ' nah' : '' : '')); b.type = 'button'; b.style.setProperty('--k', `var(--k${i + 1})`);
      b.innerHTML = '<svg viewBox="-2 -50 40 52" aria-hidden="true"><path d="M0 -7H36V0H0ZM13.500 -47H22.500L31 -7H5Z" fill="var(--k)"/><path d="M11.800 -39H24.200L25.300 -33.500H10.700Z" fill="#fff"/></svg>';
      const t = c.m == null ? i === an ? 'auf die Straße tippen' : 'noch kein Kegel' : stand === 'aus' ? c.tempo != null ? `mit ${n0(c.tempo)} km/h umgefahren` : c.m === weg(v) ? 'auf den Meter genau' : `steht, ${c.m - weg(v)} m Luft` : 'aufgestellt';
      b.append(D('b', '', NAMEN[i]), D('span', 'm', c.m == null ? '' : c.m + ' m'), D('small', '', t)); b.setAttribute('aria-pressed', String(stand === 'wette' && i === an));
      b.onclick = () => { if (stand !== 'wette') return; an = i; tafelZeigen(); };
      b.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!d || stand !== 'wette') return; e.preventDefault(); e.stopPropagation(); an = i; setz(i, Math.max(3, Math.min(178, (c.m == null ? 60 : c.m) + d * (e.shiftKey ? 10 : 1)))); tafel.children[i].focus(); };
      return b;
    }));
    if (L) { const t = L.kg.querySelector('.fahne'); t && t.remove(); if (zieht && K[zeig].m != null) { const x = L.X(K[zeig].m), g = E('g', { class: 'fahne' }, L.kg); E('path', { d: `M${x} ${L.yF - 52}V${L.yF - 78}`, stroke: `var(--k${zeig + 1})`, 'stroke-width': 2 }, g); E('text', { x: x + 2, y: L.yF - 86, 'text-anchor': 'middle' }, g, K[zeig].m + ' m'); } }
  }
  let zieh = null; const ort = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * L.VW / r.width, (e.clientY - r.top) * L.VH / r.height]; };
  svg.onpointerdown = e => { if (stand === 'vor' && L) vorbei(); if (stand !== 'wette' || !L) return; const [x, y] = ort(e); if (y < L.g0 - 40 || y > L.yS + 40) return; const n = K.findIndex(c => c.m != null && Math.abs(L.X(c.m) + 18 - x) < 26); zieh = n >= 0 ? { i: n, dx: L.X(K[n].m) - x } : { i: an, dx: 0 }; an = zieh.i; try { svg.setPointerCapture(e.pointerId); } catch (_) { } setz(zieh.i, L.inv(x + zieh.dx)); e.preventDefault(); };
  svg.onpointermove = e => { if (zieh) setz(zieh.i, L.inv(ort(e)[0] + zieh.dx)); };
  svg.onpointerup = svg.onpointercancel = () => { if (!zieh) return; const i = zieh.i; zieh = null; setz(i, K[i].m, true); };

  const sag = h => { cap.innerHTML = h; cap.classList.remove('in'); void cap.offsetWidth; cap.classList.add('in'); };
  const hinweis = () => sag(K.every(c => c.m != null) ? (o.klasse ? 'Alle Kegel stehen. Wer sich noch umentscheidet, schiebt ihn.' : 'Der Kegel steht. Du kannst ihn noch schieben.') : o.klasse ? 'Jede Reihe stellt ihren Kegel auf: so nah wie möglich, aber umfallen darf er nicht.' : 'Stell den Kegel so nah wie möglich auf. Umfallen darf er nicht.');
  const schilderreihe = () => { const g = D('div', 'kw-vz', D('span', '', 'Nächste Wette')); [30, 70, 100, 130].forEach(x => { const b = D('button', '', String(x)); b.type = 'button'; b.setAttribute('aria-label', `Wette mit ${x} km/h`); b.onclick = () => neu(x); g.append(b); }); return g; };
  function knoepfe() {
    ui.replaceChildren();
    if (stand === 'wette') { const b = D('button', 'scn-btn', 'Vollbremsung'); b.type = 'button'; b.onclick = fahr; ui.append(b); }
    if (stand === 'aus') { ui.append(schilderreihe()); }
  }
  function neu(x) { cancelAnimationFrame(lauf); v = x; L.tacho.classList.remove('ziel'); K = NAMEN.map(() => ({ m: null, tempo: null })); an = 0; stand = 'wette'; texte(); zeichne(); }
  function texte() { q.textContent = TEXT[v][0]; sub.textContent = 'Mit 50 km/h steht das Auto nach 25 m.'; knoepfe(); tafelZeigen(); hinweis(); }

  /* ---------- Fahrt ---------- */
  function fahr() {
    if (!K.some(c => c.m != null)) { sag(o.klasse ? 'Zuerst braucht es mindestens einen Kegel auf der Straße.' : 'Zuerst brauchst du einen Kegel auf der Straße.'); return; }
    stand = 'fahrt'; knoepfe(); tafelZeigen(); cap.textContent = '';
    const s = weg(v), d = s, mps = v / 3.600, F = 1.700, T = 2 * d / mps / F, start = -190, vpx = mps * F * L.k;
    if (ruhig) { K.forEach(c => { if (c.m != null && c.m < d) c.tempo = rest(v, c.m); }); return fertig(); }
    const tAn = .5, tP = .3, tH = (L.X(0) - start) / Math.max(vpx, 210); let t0 = null, letzt = 0; const wolken = [];
    L.tacho.setAttribute('opacity', 0);
    const schritt = t => {
      if (!el.isConnected) return; if (t0 == null) t0 = t; const s0 = (t - t0) / 1000, C = L.car; let x, tempo = v, bremst = false;
      if (s0 < tAn) { const u = s0 / tAn; x = L.warte + (start - L.warte) * u * u; C.rad.forEach(r => r.setAttribute('transform', `rotate(${(x - L.warte) * 5})`)); }
      else if (s0 < tAn + tP) x = start;
      else if (s0 < tAn + tP + tH) { x = start + (L.X(0) - start) * (s0 - tAn - tP) / tH; C.rad.forEach(r => r.setAttribute('transform', `rotate(${x * 5})`)); }
      else { const u = Math.min(1, (s0 - tAn - tP - tH) / T), m = d * (1 - (1 - u) ** 2); bremst = true; tempo = v * (1 - u); x = L.X(m); spur(m);
        K.forEach((c, i) => { if (c.m != null && c.tempo == null && m >= c.m && c.m < d) { c.tempo = rest(v, c.m); c.t = s0; geist(c, i); tafelTempo(i); } });
        C.k2.setAttribute('transform', `rotate(${u < 1 ? 1.500 : 0} -26 0)`);
        if (u < .82 && s0 - letzt > .055) { letzt = s0; wolken.push({ e: E('circle', { cx: x - 26 * L.kf, cy: L.yF - 3, r: 4, fill: '#C9D6DE' }, L.rauch), t: s0, x: x - 26 * L.kf }, { e: E('circle', { cx: x - 100 * L.kf, cy: L.yF - 3, r: 4, fill: '#C9D6DE' }, L.rauch), t: s0, x: x - 100 * L.kf }); }
        if (u >= 1 && K.every(c => c.t == null || s0 - c.t > .9) && !wolken.length) { K.forEach((c, i) => { if (c.tempo != null) { liegt(c, i, 1); c.t = null; } }); return fertig(); } }
      stell(C, x, L.yF); C.brems.setAttribute('fill', bremst && tempo > 0 ? '#FF5A3C' : '#A32B1C'); C.rot.setAttribute('opacity', bremst && tempo > 0 ? .9 : 0);
      K.forEach((c, i) => { if (c.t != null) liegt(c, i, Math.min(1, (s0 - c.t) / .85)); });
      for (let i = wolken.length - 1; i >= 0; i--) { const w = wolken[i], a = (s0 - w.t) / .7; if (a >= 1) { w.e.remove(); wolken.splice(i, 1); } else { w.e.setAttribute('r', 4 + 13 * a); w.e.setAttribute('cy', L.yF - 3 - 12 * a); w.e.setAttribute('opacity', .3 * (1 - a)); } }
      L.tacho.setAttribute('opacity', s0 > tAn + tP && x > 40 ? 1 : 0); L.tacho.setAttribute('transform', `translate(${Math.max(70, x - 64 * L.kf)} ${L.yF - 72 * L.kf})`); L.tacho.firstChild.textContent = n0(tempo) + ' km/h';
      lauf = requestAnimationFrame(schritt);
    };
    lauf = requestAnimationFrame(schritt);
  }
  const tafelTempo = i => { const b = tafel.children[i]; b.classList.add('weg'); b.querySelector('small').textContent = `mit ${n0(K[i].tempo)} km/h umgefahren`; };
  function ergebnisBild(lebt) {
    const d = weg(v), y = L.yS - L.th - 5; L.segm.replaceChildren(); L.tacho.setAttribute('opacity', 1); L.tacho.setAttribute('transform', `translate(${Math.max(76, L.X(d) - 64 * L.kf)} ${L.yF - 72 * L.kf})`); L.tacho.firstChild.textContent = `${d} m`; L.tacho.classList.add('ziel');
    /* Das Maßband des grauen Autos wird Stück für Stück darunter gelegt */
    for (let a = 0, i = 0; a < d - .01; a += 25, i++) { const g = band(L.segm, a, Math.min(d, a + 25), y, i % 2); if (lebt && !ruhig) g.animate([{ transform: `translate(${L.X(0) - L.X(a)}px,${L.mitte - L.th - 3 - y}px)`, opacity: 0 }, { opacity: 1, offset: .2 }, { transform: 'none', opacity: 1 }], { duration: 640, delay: 350 + i * 340, easing: 'cubic-bezier(.35,.75,.3,1)', fill: 'backwards' }); }
  }
  function fertig() {
    stand = 'aus'; kegelZeigen(); stell(L.car, L.X(weg(v)), L.yF); L.car.k2.removeAttribute('transform'); L.car.rot.setAttribute('opacity', 0); L.car.brems.setAttribute('fill', '#A32B1C'); spur(weg(v)); ergebnisBild(true); tafelZeigen(); knoepfe();
    const w = K.filter(c => c.m != null); sag(TEXT[v][1] + (w.every(c => c.tempo != null) ? (w.length > 1 ? ' Kein Kegel steht mehr, der Baumarkt freut sich.' : ' Den Kegel gibt es im Baumarkt.') : ''));
    if (erst) { erst = false; o.fertig && o.fertig(); }
  }
  /* Vorspann: zuerst bremst das graue Auto aus 50 km/h */
  function vorbei() { cancelAnimationFrame(lauf); stand = 'wette'; vorbild(1); tafelZeigen(); knoepfe(); hinweis(); }
  function vorspann() { let t0 = null; const s = t => { if (stand !== 'vor' || !el.isConnected) return; if (t0 == null) t0 = t; const u = Math.min(1, (t - t0) / 2900); vorbild(u); if (u < 1) lauf = requestAnimationFrame(s); else vorbei(); }; lauf = requestAnimationFrame(s); }
  if (stand === 'vor') { const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting) && L) { io.disconnect(); setTimeout(vorspann, 350); } }); io.observe(el); }
  texte(); if (stand === 'vor') sag('Zuerst bremst das graue Auto aus 50 km/h.'); let br = 0, ho = 0;
  new ResizeObserver(() => { const r = el.getBoundingClientRect(); if (stand === 'fahrt' || (Math.abs(r.width - br) < 2 && Math.abs(r.height - ho) < 2)) return; br = r.width; ho = r.height; zeichne(); }).observe(el);
  return el;
}
