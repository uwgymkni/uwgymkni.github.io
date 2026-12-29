/* Stadtplakat (29.12.2026): steht in jedem Lernkapitel vor der Szenenschicht. Der Plan liegt unter dem Gitter, die Gitterlinien sind Gassen. */
(function () {
  if (typeof Plot === 'undefined') return;
  const ax0 = Plot.prototype.axes;
  Plot.prototype.axes = function (o) {
    ax0.call(this, o); const g = this.g.grid, L = this.pl, T = this.pt, B = this.H - this.pb, R = this.W - this.pr;
    const r = S('rect', { x: L, y: T, width: R - L, height: B - T, class: 'plan' }); g.prepend(r); this.plan = r;
    const P = a => { let d = 1e9; for (let i = 1; i < a.length; i++) d = Math.min(d, Math.abs(a[i] - a[i - 1]) || 1e9); return d; }, V = [], H = [];
    g.querySelectorAll('.gr').forEach(l => { const x1 = +l.getAttribute('x1'), x2 = +l.getAttribute('x2'); (x1 === x2 ? V : H).push(l); });
    [[V, 'x1'], [H, 'y1']].forEach(([a, k]) => { const w = Math.max(1.6, Math.min(5, P(a.map(l => +l.getAttribute(k))) * .075)); a.forEach(l => { l.style.strokeWidth = w.toFixed(1); }); });
    return this;
  };

  /* Kurven kräftiger: Sie sind die Linien auf dem Plan */
  const path0 = Plot.prototype.path;
  Plot.prototype.path = function (layer, a) { const p = path0.call(this, layer, a); if (!p.getAttribute('stroke-dasharray') && layer !== 'grid' && p.getAttribute('stroke')) p.setAttribute('stroke-width', (Math.min(7, (+p.getAttribute('stroke-width') || 3) * 1.6)).toFixed(1)); return p; };

  /* ---------- Bausteine für die Stadtbilder ---------- */
  const NACHT = '#14213D', ROT = '#D9291C', BLAU = '#1264D1', GRUEN = '#0B6B43';
  const zufall = s => () => (s = s * 16807 % 2147483647) / 2147483647;
  const box = (g, x, y, w, h, f, rx, o) => S('rect', Object.assign({ x: x.toFixed(1), y: y.toFixed(1), width: Math.max(0, w).toFixed(1), height: Math.max(0, h).toFixed(1), fill: f, rx: rx || 0 }, o || {}), g);
  /* Häuserblöcke, Parks und Bäume zwischen den Gassen; die Straße (Funktion f) und die Achsen bleiben frei */
  function stadt(pl, f, a, b, halb, frei2, schlicht) {
    const g = S('g', { class: 'stadt', 'clip-path': pl.cid }, pl.g.grid), r = zufall(11), xt = pl.ao.xt || 1, yt = pl.ao.yt || 1, cw = pl.X(xt) - pl.X(0), ch = pl.Y(0) - pl.Y(yt), gr = [...pl.g.grid.children].indexOf(g), K = [];
    for (let i = 0; i <= 200; i++) { const x = a + (b - a) * i / 200; K.push([pl.X(x), pl.Y(f(x))]); }
    const ax = pl.X(0), ay = pl.Y(0), L = pl.pl, R = pl.W - pl.pr, T = pl.pt, B = pl.H - pl.pb;
    const frei = (x, y, w, h, d) => K.every(([p, q]) => Math.hypot(Math.max(x - p, 0, p - x - w), Math.max(y - q, 0, q - y - h)) > d) && !(pl.y0 < 0 && y < ay + 30 && y + h > ay - 6) && !(pl.x0 < -1 && x < ax + 6 && x + w > ax - 36) && x >= L && x + w <= R && y >= T && y + h <= B && !(frei2 || []).some(([p, q, v, z]) => x < p + v && x + w > p && y < q + z && y + h > q);
    const S1 = S('g', { class: 'sch' }, g), H = S('g', {}, g), dach = schlicht ? ['#fff'] : ['#fff', '#fff', '#fff', '#fff', ROT, NACHT, 'tief', 'tief'], luft = schlicht ? 9 : 8;
    for (let i = Math.floor(pl.x0 / xt); i < pl.x1 / xt; i++) for (let j = Math.floor(pl.y0 / yt); j < pl.y1 / yt; j++) {
      const x0 = pl.X(i * xt) + luft, y0 = pl.Y((j + 1) * yt) + luft, w = cw - 2 * luft, h = ch - 2 * luft, q = r();
      if (r() < .13 && frei(x0, y0, w, h, halb + 5)) { box(H, x0, y0, w, h, schlicht ? '#A9D8B4' : '#5DA865', 3); if (schlicht) continue; for (let k = 0; k < 6; k++) S('circle', { cx: (x0 + 9 + r() * (w - 18)).toFixed(1), cy: (y0 + 8 + r() * (h - 16)).toFixed(1), r: (5 + r() * 4).toFixed(1), fill: '#2F7D45' }, H); continue; }
      (schlicht || q < .25 ? [[0, 0, 1, 1]] : q < .62 ? [[0, 0, .46, 1], [.56, 0, .44, .44], [.56, .56, .44, .44]] : [[0, 0, .6, .44], [0, .58, .28, .42], [.4, .58, .6, .42], [.7, 0, .3, .44]]).forEach(([p, s, c, d]) => {
        const x = x0 + p * w, y = y0 + s * h, bw = c * w, bh = d * h, col = dach[Math.floor(r() * dach.length)], art = r(); if (!frei(x, y, bw, bh, halb + 5)) return;
        S('path', { d: `M${(x + bw).toFixed(1)} ${y.toFixed(1)}l6 6v${bh.toFixed(1)}h${(-bw).toFixed(1)}l-6 -6Z`, class: 'hs' }, S1); const e = box(H, x, y, bw, bh, col === 'tief' ? '#fff' : col); if (col === 'tief') e.setAttribute('class', 'ht');
        if (schlicht) return; const f2 = col === '#fff' ? 'rgba(20,33,61,.11)' : col === NACHT ? '#2A3B63' : 'rgba(20,33,61,.17)';
        if (art < .45) bw > bh ? box(H, x, y + bh / 2, bw, bh / 2, f2) : box(H, x + bw / 2, y, bw / 2, bh, f2); else if (art < .75 && bw > 26 && bh > 20) box(H, x + 5, y + 5, bw - 10, bh - 10, f2);
      });
    }
    /* Achsen und Zahlen liegen über den Häusern */
    [...pl.g.grid.querySelectorAll('text,.ax')].forEach(e => pl.g.grid.append(e));
    return g;
  }
  const wagen = p => { const g = S('g', { class: 'car' }, p); box(g, -21, -11, 42, 22, '#fff', 6); box(g, -7, -9, 9, 18, ROT); box(g, 3, -8.5, 9, 17, NACHT, 2); box(g, -16, -8, 6, 16, NACHT, 2); return g; };
  if (typeof carG === 'function') carG = wagen;
  /* Ein Mensch als Zeichen: Kopf und Schultern */
  window.MENSCH = (c, x, y, r) => { c.beginPath(); c.arc(x, y - r * .75, r * .62, 0, 7); c.fill(); c.beginPath(); c.moveTo(x - r, y + r * 1.15); c.arc(x, y + r * .95, r, Math.PI, 0); c.lineTo(x + r, y + r * 1.15); c.closePath(); c.fill(); };
  const mensch = window.MENSCHSVG = (g, x, y, r, f) => S('path', { d: `M${x} ${(y - r * 1.4).toFixed(1)}a${(r * .62).toFixed(1)} ${(r * .62).toFixed(1)} 0 1 1 -.01 0ZM${x - r} ${(y + r * 1.15).toFixed(1)}v${(-r * .2).toFixed(1)}a${r} ${r} 0 0 1 ${2 * r} 0v${(r * .2).toFixed(1)}Z`, fill: f }, g);

  /* ---------- Straße von oben: Die Kurve ist eine Straße im Stadtplan ---------- */
  if (typeof drive === 'function') drive = function (pl, f, a, b) {
    const halb = 21, PB = 96, PH = 104, orte = [[pl.W - pl.pr - PB - 10, pl.pt + 10], [pl.pl + (pl.x0 < -1 ? 10 : 14), pl.pt + 10], [pl.W - pl.pr - PB - 10, pl.H - pl.pb - PH - 10], [pl.pl + 10, pl.H - pl.pb - PH - 10]];
    const luft = ([x, y]) => { let d = 1e9; for (let i = 0; i <= 120; i++) { const u = a + (b - a) * i / 120, p = pl.X(u), q = pl.Y(f(u)); d = Math.min(d, Math.hypot(Math.max(x - p, 0, p - x - PB), Math.max(y - q, 0, q - y - PH))); } return d; };
    const ort = orte.find(o => luft(o) > halb + 4) || orte.slice().sort((p, q) => luft(q) - luft(p))[0];
    stadt(pl, f, a, b, halb, [[ort[0] - 8, ort[1] - 8, PB + 16, PH + 16]]);
    const xs = a - (b - a) * .06, xe = b + (b - a) * .06;
    S('path', { d: pl.d(f, xs, xe, 160), fill: 'none', stroke: NACHT, 'stroke-width': 2 * halb }, pl.g.under); S('path', { d: pl.d(f, xs, xe, 160), fill: 'none', stroke: '#fff', 'stroke-width': 2.4, 'stroke-dasharray': '12 12', opacity: .8 }, pl.g.under);
    const gT = S('g', {}, pl.g.curve), fl = S('g', { class: 'fahne' }, pl.g.top), car = wagen(pl.g.top), w = S('g', { class: 'lenk' }, pl.g.top), cx = ort[0] + PB / 2, cy = ort[1] + 42;
    box(w, ort[0], ort[1], PB, PH, '#fff', 6);
    const rad = S('g', {}, w), kr = S('g', { fill: 'none', 'stroke-width': 7.5 }, rad); S('circle', { r: 28 }, kr); S('path', { d: 'M-28 0H28M0 0V28' }, kr); const nabe = S('circle', { r: 6.5 }, rad), wl = S('text', { x: cx, y: ort[1] + PH - 11, 'text-anchor': 'middle', class: 'lenkt' }, w);
    let D2f = x => D2(f, x);
    return {
      svg: pl.svg, fahne(x) { fl.innerHTML = ''; if (x == null) return; const p = pl.X(x), q = pl.Y(f(x)); box(fl, p - 2.5, q - 62, 5, 62, NACHT); S('path', { d: `M${p} ${q - 62}h52l-11 12l11 12h-52Z`, fill: ROT }, fl); S('text', { x: p + 7, y: q - 44, class: 'fahnt', text: fmt(x, 1) }, fl); S('circle', { cx: p, cy: q, r: 6.5, fill: ROT, stroke: '#fff', 'stroke-width': 3 }, fl); },
      at(x) {
        gT.innerHTML = ''; let d = '', sg = 0; const pt = u => pl.X(u).toFixed(1) + ' ' + pl.Y(f(u)).toFixed(1);
        const flush = () => { if (d) S('path', { d, fill: 'none', stroke: sg > 0 ? '#35A7FF' : '#FF7A1A', 'stroke-width': 12, 'stroke-linejoin': 'round' }, gT); d = ''; };
        for (let i = 0; i <= 160; i++) { const u = a + (x - a) * i / 160, s2 = Math.sign(D2f(u)) || sg; if (s2 !== sg) { if (d) d += 'L' + pt(u); flush(); sg = s2; d = 'M' + pt(u); } else d += (d ? 'L' : 'M') + pt(u); }
        flush();
        const ang = Math.atan2(pl.Y(f(x + .01)) - pl.Y(f(x - .01)), pl.X(x + .01) - pl.X(x - .01)) * 180 / Math.PI, k = D2f(x), c = Math.abs(k) < .02 ? NACHT : k > 0 ? BLAU : '#C94A00';
        car.setAttribute('transform', `translate(${pt(x)}) rotate(${ang.toFixed(1)})`);
        rad.setAttribute('transform', `translate(${cx} ${cy}) rotate(${clamp(-k * 75, -75, 75).toFixed(1)})`); kr.setAttribute('stroke', c); nabe.setAttribute('fill', c); wl.textContent = Math.abs(k) < .02 ? 'gerade' : k > 0 ? 'nach links' : 'nach rechts'; wl.style.fill = c;
        return k;
      }
    };
  };
  const schritt = (id, i) => { const d = typeof ST !== 'undefined' && ST.find(q => q.id === id); return d && d.steps[i]; };
  const KU = typeof drive === 'function' && schritt('kurve', 0);
  if (KU) {
    KU.task = 'Setz dein Fähnchen dorthin, wo das Lenkrad kurz gerade steht. Fahr dann die ganze Strecke ab.';
    KU.build = function (el, s) {
      const f = x => .04 * (x - 5) ** 3 - .9 * (x - 5) + 3; let x = 0, tip = null, gefahren = false, tw = 0;
      const pl = eplot({ x0: -.3, x1: 10.3, y0: 0, y1: 6.3, H: 470, ax: { xt: 1, yt: 1, xf: v => fmt(v, 0), yf: v => fmt(v, 0) } }), D = drive(pl, f, 0, 10), say = h('div', { class: 'say' });
      const urteil = () => { const d = Math.abs(tip - 5); return tip == null ? 'Bei x = 5 stand das Lenkrad kurz gerade.' : d < .35 ? '<b>Genau getroffen:</b> Bei x = 5 stand das Lenkrad kurz gerade.' : `Dein Fähnchen steckt bei x = ${fmt(tip, 1)}. Gerade stand das Lenkrad bei <b>x = 5</b>.`; };
      const upd = () => {
        const k = D.at(x);
        say.innerHTML = x >= 9.9 ? urteil() + '<small>Blau: linksgekrümmt. Orange: rechtsgekrümmt.</small>' : x < .05 && !gefahren ? (tip == null ? 'Wo steht das Lenkrad kurz gerade? Tipp dort auf die Straße.' : 'Dein Fähnchen steckt. Jetzt fahr los.') : Math.abs(k) < .02 ? 'Lenkrad gerade.' : k > 0 ? 'Linkskurve: Der Graph ist hier <b>linksgekrümmt</b>.' : 'Rechtskurve: Der Graph ist hier <b>rechtsgekrümmt</b>.';
        if (x >= 9.9 && !gefahren) { gefahren = true; s.done('<b>Ganze Strecke gefahren.</b> Blau linksgekrümmt, orange rechtsgekrümmt.'); }
      };
      const sl = slider('Fahrt', 0, 10, .05, x, v => { x = v; tw++; upd(); }, v => fmt(v, 1));
      const play = btn(ICON.play + 'Losfahren', () => { const n = ++tw; tween(6, u => { if (n !== tw) return; x = 10 * u; sl.set(x); upd(); }); }, 'primary');
      const setz = e => { if (gefahren) return; const m = pl.svg.getScreenCTM().inverse(), px = e.clientX * m.a + m.e, py = e.clientY * m.d + m.f; let bx = null, bd = 60; for (let u = 0; u <= 10; u += .05) { const d = Math.hypot(pl.X(u) - px, pl.Y(f(u)) - py); if (d < bd) { bd = d; bx = u; } } if (bx == null) return; tip = Math.round(bx * 10) / 10; D.fahne(tip); upd(); };
      let zieht = false; pl.svg.style.cursor = 'pointer'; pl.svg.style.touchAction = 'none';
      pl.svg.addEventListener('pointerdown', e => { zieht = true; setz(e); }); pl.svg.addEventListener('pointermove', e => { if (zieht) setz(e); }); ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => pl.svg.addEventListener(n, () => { zieht = false; }));
      upd(); el.append(stage(pl.svg, toolbar(play, sl)), h('div', { class: 'block' }, say));
    };
  }

  /* ---------- Skalarprodukt: Rad in Richtung a, Wind in Richtung b ---------- */
  window.WIND = function (pl) {
    const g = S('g', { class: 'wind' }), rg = S('g', {}); pl.g.under.prepend(g); const r = zufall(5), P = Array.from({ length: 34 }, () => [pl.pl + r() * (pl.W - pl.pl - pl.pr), pl.pt + r() * (pl.H - pl.pt - pl.pb), .6 + r() * .6]);
    S('path', { d: 'M-34 0H-12M13 0H35', stroke: NACHT, 'stroke-width': 5.4, 'stroke-linecap': 'round' }, rg); S('path', { d: 'M-14 0H15M15 -15V15', stroke: NACHT, 'stroke-width': 3.6, 'stroke-linecap': 'round' }, rg); S('path', { d: 'M15 -13L-3 -10M15 13L-3 10', stroke: '#E9A57C', 'stroke-width': 5, 'stroke-linecap': 'round' }, rg);
    S('ellipse', { cx: -6, cy: 0, rx: 10, ry: 13, fill: ROT }, rg); S('ellipse', { cx: 2, cy: 0, rx: 8.5, ry: 7, fill: '#fff' }, rg); S('path', { d: 'M-5 -2.4h13M-5 2.4h13', stroke: NACHT, 'stroke-width': 1.6 }, rg);
    return (a, b, d) => {
      pl.svg.style.setProperty('--plan', d > 0 ? '#A5DFC6' : d < 0 ? '#FFB8A8' : '#FFE391'); const m = Math.hypot(...b), w = Math.atan2(-b[1], b[0]); g.innerHTML = '';
      P.forEach(([x, y, k]) => { const l = (10 + m * 13) * k; S('line', { x1: x.toFixed(1), y1: y.toFixed(1), x2: (x + Math.cos(w) * l).toFixed(1), y2: (y + Math.sin(w) * l).toFixed(1), stroke: '#fff', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: .62 }, g); });
      pl.g.over.append(rg); rg.setAttribute('transform', `translate(${pl.X(0)} ${pl.Y(0)}) scale(1.15) rotate(${(Math.atan2(-a[1], a[0]) * 180 / Math.PI).toFixed(1)})`);
    };
  };

  /* ---------- Bus als Zeichen ---------- */
  window.BUS = (p, c) => { const g = S('g', {}, p); S('path', { d: 'M-16 -3v-24a5 5 0 0 1 5 -5h22a5 5 0 0 1 5 5v24Z', fill: c }, g); box(g, -12.5, -27, 25, 12, '#fff'); box(g, -1, -27, 2, 12, c); box(g, -12.5, -11, 6, 4, '#FFC72C'); box(g, 6.5, -11, 6, 4, '#FFC72C'); box(g, -13.5, -4, 7, 4, c); box(g, 6.5, -4, 7, 4, c); return g; };

  /* ---------- Raumbilder größer: der leere Rand der Zeichenfläche fällt weg ---------- */
  if (typeof View3 === 'function') { const v0 = View3; View3 = function (o) { const V = v0(o), W = V.o.W, H = V.o.H; if (W === 960 && H >= 480) V.sv.setAttribute('viewBox', `${W * .15} ${H * .07} ${W * .7} ${H * .86}`); return V; }; }

  /* Häuserblöcke auch ohne Straße (Luftlinie) */
  window.STADT = (pl, frei) => stadt(pl, () => 1e5, pl.x0, pl.x1, 0, frei, true);

  /* ---------- Achsenzahlen ausdünnen, bevor sie sich berühren: jede zweite, jede fünfte ... ---------- */
  window.DUENN = () => document.querySelectorAll('.page.on .sp.on svg.plot').forEach(sv => {
    const g = [...sv.children].find(e => e.tagName === 'g' && e.querySelector(':scope > .plan')); if (!g || !sv.getClientRects().length) return;
    const T = [...g.children].filter(e => e.tagName === 'text' && !e.classList.contains('lb') && e.textContent.trim());
    [['middle', 'x', 'width', 7], ['end', 'y', 'height', -3]].forEach(([an, k, mass, luft]) => {
      const L = T.filter(t => t.getAttribute('text-anchor') === an).map(e => ({ e, p: +e.getAttribute(k), v: parseFloat(e.textContent.replace(/[\s\u202f.]/g, '').replace('−', '-').replace(',', '.')) })).sort((a, b) => a.p - b.p); if (L.length < 3) return;
      L.forEach(o => { o.e.style.display = ''; }); let d = 1e9, w = 0; L.forEach((o, i) => { if (i) d = Math.min(d, Math.abs(o.p - L[i - 1].p)); w = Math.max(w, o.e.getBBox()[mass]); });
      const n = [1, 2, 5, 10, 20].find(m => m * d >= w + luft) || 20; if (n === 1) return;
      const dv = Math.abs(L[1].v - L[0].v), zahl = dv > 0 && L.every(o => isFinite(o.v));
      L.forEach((o, i) => { const q = zahl ? Math.round(o.v / dv) : i; if (q % n) o.e.style.display = 'none'; });
    });
  });
})();
