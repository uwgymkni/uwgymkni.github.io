/* ---------- Deine Antwort im Bild: Eine falsche Zahl wird gezeichnet, statt nur abgelehnt zu werden. Das Bild zeigt, was sie bewirkt. Die Lösung steht nicht dabei. ----------
   Jede Aufgabe mit bild(V) liefert { b: Bild, s: Satz }. V sind die eingegebenen Zahlen, bei Ankreuzaufgaben die gewählten Nummern. */
const VB = (() => {
  const nah = (a, b, e = .006) => Math.abs(a - b) <= e + Math.abs(b) * .002, D = s => `<b class="dein">${s}</b>`, hoch = (a, b) => a > b ? 'über' : 'unter';
  const span = (f, a, b) => { let lo = Infinity, hi = -Infinity; for (let i = 0; i <= 80; i++) { const y = f(a + (b - a) * i / 80); if (isFinite(y)) { lo = Math.min(lo, y); hi = Math.max(hi, y); } } return [lo, hi]; };
  const rand = (lo, hi, min = 2) => { const m = (lo + hi) / 2, r = Math.max(min, hi - lo) * .62; return [m - r, m + r]; };
  const abl = (f, x) => (f(x + 1e-4) - f(x - 1e-4)) / 2e-4;
  /* Ausschnitt ohne Zahlen an den Achsen: Ablesen soll man hier nichts */
  const feld = (x0, x1, y0, y1, H = 300) => { const p = new Plot({ raw: true, W: 560, H, x0, x1, y0, y1, pl: 0, pr: 0, pt: 0, pb: 0 }); if (y0 < 0 && y1 > 0) p.line('grid', { class: 'ax' }).to(x0, 0, x1, 0); if (x0 < 0 && x1 > 0) p.line('grid', { class: 'ax' }).to(0, y0, 0, y1); return p; };
  const kurve = (p, f, a, b, c = 'var(--dx)') => p.path('curve', { stroke: c, 'stroke-width': 4 }).f(f, a, b), dein = (p, w = 4) => p.line('over', { stroke: 'var(--dy)', 'stroke-width': w });
  /* eigene Gerade neben der Kurve. o.d: eigenes d, sonst geht sie durch den Punkt */
  function tang(f, x0, k, ke, o = {}) {
    const y0 = f(x0), w = o.w || 1.6, frei = o.d != null, ye = frei ? ke * x0 + o.d : y0, xa = Math.max(x0 - w, o.ab ?? -Infinity), [lo, hi] = span(f, xa, x0 + w), sp = Math.max(1.5, hi - lo), weit = Math.abs(ye - y0) > 1.8 * sp, [a, b] = rand(weit ? lo : Math.min(lo, ye), weit ? hi : Math.max(hi, ye), 1.5), p = feld(x0 - w, x0 + w, a, b);
    kurve(p, f, xa); if (!weit) dein(p).to(x0 - w, ye - ke * w, x0 + w, ye + ke * w); p.dot('top', { r: 9, fill: 'var(--gold)' }).at(x0, y0);
    const auf = nah(ye, y0), kg = nah(ke, k, .012), G = D('Deine Gerade'), wo = hoch(ye, y0);
    const neig = ke * k < 0 ? (ke > 0 ? 'steigt, die Kurve fällt hier aber' : 'fällt, die Kurve steigt hier aber') : k && nah(ke, 0) ? 'liegt waagrecht, die Kurve ' + (k > 0 ? 'steigt' : 'fällt') + ' hier aber' : k ? 'schneidet die Kurve, statt sie zu berühren. Sie ist zu ' + (Math.abs(ke) < Math.abs(k) ? 'flach' : 'steil') : 'schneidet die Kurve, statt sie zu berühren';
    const s = auf && kg ? `Jetzt berührt ${D('deine Gerade')} die Kurve.` : weit ? `${G} läuft so weit ${wo} dem Punkt vorbei, dass sie nicht aufs Bild passt.` : auf ? (frei ? `${G} geht durch den Punkt. Sie ${neig}.` : `${G} ${neig}.`) : kg ? `Die Neigung stimmt. ${G} läuft aber ${wo} dem Punkt vorbei, also liegt es am d.` : `${G} läuft ${wo} dem Punkt vorbei${nah(o.d, y0 - k * x0) ? '. Das d stimmt, die Neigung aber nicht.' : ', und auch die Neigung passt nicht zur Kurve.'}`;
    return { b: p.svg, s: (o.vor ? o.vor + ' ' : '') + s };
  }
  function sek(f, a, b, ke) {
    const fa = f(a), fb = f(b), ye = fa + ke * (b - a), [lo, hi] = span(f, a - .5, b + .5), sp = Math.max(2, hi - lo), weit = Math.abs(ye - fb) > 1.8 * sp, [u, o] = rand(weit ? lo : Math.min(lo, ye), weit ? hi : Math.max(hi, ye)), p = feld(a - .8, b + .8, u, o), k = (fb - fa) / (b - a);
    kurve(p, f, a - .6, b + .6); dein(p).to(a, fa, b + .5, fa + ke * (b + .5 - a)); const L = { class: 'lb', style: 'fill:var(--gold)', 'text-anchor': 'middle' }; [[a, fa, 'A'], [b, fb, 'B']].forEach(([x, y, n]) => { p.dot('top', { r: 9, fill: 'var(--gold)' }).at(x, y); p.text('top', L).at(x, y, n, 0, y > (u + o) / 2 ? 34 : -20); });
    return { b: p.svg, s: nah(ke, k, .012) ? `Jetzt trifft ${D('deine Gerade')} genau B.` : b - a > 1 && nah(ke, fb - fa) ? `Das ist erst der Höhenunterschied von A nach B. ${D('Deine Gerade')} wird damit viel zu steil: Die Breite des Intervalls fehlt noch.` : `${D('Deine Gerade')} startet in A und läuft ${hoch(ye, fb)} B vorbei.` };
  }
  /* Taschenlampe: Von der Kurve sieht man nur ein Stück rund um die eigenen Stellen */
  function licht(f, xs, o = {}) {
    const w = o.w || .85, a = Math.min(...xs) - Math.max(1.5, w * 1.7), b = Math.max(...xs) + Math.max(1.5, w * 1.7); let lo = Infinity, hi = -Infinity; xs.forEach(x => { const [u, v] = span(f, x - w, x + w); lo = Math.min(lo, u); hi = Math.max(hi, v); }); (o.y || []).forEach(y => { lo = Math.min(lo, y); hi = Math.max(hi, y); }); if (o.achse) { lo = Math.min(lo, 0); hi = Math.max(hi, 0); }
    const [u, v] = rand(lo, hi, o.min || 1.5), p = feld(a, b, u, v);
    xs.forEach(x => { [[150, .035], [105, .05], [64, .08]].forEach(([r, q]) => S('circle', { cx: p.X(x), cy: p.Y(f(x)), r, fill: 'var(--gold)', opacity: q }, p.g.under)); [[1, .22], [.66, .4], [.36, 1]].forEach(([q, d]) => S('path', { d: p.d(f, x - w * q, x + w * q, 80), fill: 'none', stroke: 'var(--dx)', 'stroke-width': 4.5, 'stroke-linecap': 'round', opacity: d }, p.g.curve)); if (o.tan) dein(p, 3.5).to(x - w * .75, f(x) - abl(f, x) * w * .75, x + w * .75, f(x) + abl(f, x) * w * .75); if (o.achse) S('line', { x1: p.X(x), x2: p.X(x), y1: p.Y(0), y2: p.Y(f(x)), stroke: 'var(--dy)', 'stroke-width': 4 }, p.g.over); p.dot('top', { r: 8, fill: 'var(--gold)' }).at(x, f(x)); });
    return p;
  }
  /* Extremstellen: x-Werte prüfen, danach den Funktionswert */
  function gipfel(f, V, R, namen) {
    const F = [0, 1].filter(i => i < R.length && !nah(V[i], R[i]));
    if (R.length === 2 && nah(V[0], R[1]) && nah(V[1], R[0])) return { b: licht(f, V, { tan: true, w: 1 }).svg, s: `Beide Stellen stimmen, nur vertauscht: Bei x = ${vf(V[0])} liegt ein ${namen[1]}, bei x = ${vf(V[1])} ein ${namen[0]}.` };
    if (!F.length) return { b: licht(f, V.slice(0, R.length), { tan: true, w: 1 }).svg, s: 'Waagrecht. Hier geht es weder hinauf noch hinunter.' };
    const x = F.map(i => V[i]), geht = v => { const k = abl(f, v); return Math.abs(k) < .02 ? 'liegt die Kurve waagrecht' : k > 0 ? 'geht es noch bergauf' : 'geht es noch bergab'; };
    return { b: licht(f, x, { tan: true, w: 1 }).svg, s: `Im Dunkeln siehst du nur ein Stück rund um ${x.length > 1 ? 'deine Stellen' : 'deine Stelle'}. ${x.map(v => `Bei ${D('x = ' + vf(v))} ${geht(v)}`).join('. ')}. ${x.every(v => Math.abs(abl(f, v)) < .02) ? '' : 'An einer Extremstelle wäre das rosa Stück waagrecht.'}` };
  }
  function scheitel(f, V, xe, c) {
    if (!nah(V[0], xe)) return gipfel(f, [V[0]], [xe], ['']);
    if (nah(V[1], c)) return { b: licht(f, [xe], { tan: true }).svg, s: 'Waagrecht, und der Wert passt auch.' };
    const p = licht(f, [xe], { y: [clamp(V[1], c - 9, c + 9)] }), weit = Math.abs(V[1] - c) > 9; if (!weit) { p.dot('top', { r: 9, fill: 'var(--dy)' }).at(xe, V[1]); S('line', { x1: p.X(xe), x2: p.X(xe), y1: p.Y(c), y2: p.Y(V[1]), stroke: 'var(--dy)', 'stroke-width': 2.5, 'stroke-dasharray': '5 6' }, p.g.over); }
    return { b: p.svg, s: nah(V[1], 0) ? `Die Stelle stimmt. 0 ist aber f ′(${vf(xe)}). ${D('Dein Punkt')} liegt neben der Kurve: Setz ${vf(xe)} in f ein, nicht in f ′.` : `Die Stelle stimmt. ${D('Dein Punkt')} liegt aber ${hoch(V[1], c)} der Kurve${weit ? ', weit außerhalb des Bildes' : ''}. Setz ${vf(xe)} noch einmal in f ein.` };
  }
  function wende(f, V, xw, k) {
    if (nah(V[0], xw)) return nah(V[1], k, .012) ? { b: tang(f, xw, k, k, { w: 1.4 }).b, s: 'Hier wechselt die Kurve die Seite ihrer Tangente. Genau das ist ein Wendepunkt.' } : tang(f, xw, k, V[1], { vor: 'Die Wendestelle stimmt.', w: 1.4 });
    const x = V[0], p = licht(f, [x], { tan: true, w: 1 }), l = (abl(f, x + .01) - abl(f, x - .01)) > 0;
    return { b: p.svg, s: `Bei ${D('x = ' + vf(x))} ist die Kurve noch deutlich ${l ? 'links' : 'rechts'}gekrümmt: Sie bleibt ganz ${l ? 'über' : 'unter'} dem rosa Tangentenstück. An der Wendestelle wechselt sie die Seite.` };
  }
  /* Nullstellen: Wie weit ist der Graph an der eigenen Stelle von der Achse entfernt? */
  function achse(f, V, R) {
    const F = V.filter(v => !R.some(r => nah(v, r))); if (!F.length) return nah(V[0], R[0]) ? { b: licht(f, V, { achse: true }).svg, s: 'Hier geht der Graph durch die Achse.' } : null;
    const N = F.filter(v => nah(f(v), 0)), O = F.filter(v => !nah(f(v), 0)); return { b: licht(f, F, { achse: true, min: 4 }).svg, s: O.map(v => `${D('Setz ' + vf(v) + ' ein:')} f(${vf(v)}) = ${vf(f(v))}. `).join('') + (O.length ? 'Bei einer Nullstelle müsste 0 herauskommen, der Graph also auf der Achse liegen.' : '') + N.map(v => ` ${D(vf(v))} ist zwar eine Nullstelle, sie steht aber schon in der Angabe.`).join('') };
  }
  /* Extremwertaufgaben: der eigene Wert und seine beiden Nachbarn */
  function nachbarn(A, x, o) {
    const s = o.s || 1, e = o.e || '', E = o.E || ''; if (x <= 0 || x >= o.max) return { b: null, s: `Mit x = ${vf(x)}${e} ${o.leer}` }; const st = Math.min(s, x * .5, (o.max - x) * .5), P = [x - st, x, x + st], y = P.map(A), p = feld(x - 2.4 * st, x + 2.4 * st, ...rand(Math.min(...y), Math.max(...y), Math.max(...y) * .012), 260);
    S('path', { d: p.d(A, x - 1.45 * st, x + 1.45 * st, 80), fill: 'none', stroke: 'var(--dx)', 'stroke-width': 4, opacity: .4 }, p.g.curve); P.forEach((v, i) => { p.dot('top', { r: i === 1 ? 11 : 8, fill: i === 1 ? 'var(--dy)' : 'var(--gold)' }).at(v, y[i]); const q = (A(v + st * .2) - A(v - st * .2)) / Math.max(1e-9, Math.max(...y) - Math.min(...y)), a = q > .12 ? 'end' : q < -.12 ? 'start' : 'middle'; p.text('top', { class: 'lb', style: `fill:var(--${i === 1 ? 'dy' : 'gold'})`, 'text-anchor': a }).at(v, y[i], 'x = ' + vf(v), { end: -15, start: 15, middle: 0 }[a], a === 'middle' ? (p.Y(y[i]) < 60 ? 40 : -22) : -8); });
    const g = y[0] > y[1] ? 0 : y[2] > y[1] ? 2 : 1;
    return { b: p.svg, s: g === 1 ? `Links und rechts davon wird es kleiner. ${D('x = ' + vf(x))} ist der Gipfel.` : `Mit ${D('x = ' + vf(x) + e)} sind es ${vf(y[1])}${E}. Mit x = ${vf(P[g])}${e} wären es schon ${vf(y[g])}${E}. Da geht es noch bergauf.` };
  }
  function loch(g, a, L, v) {
    const weit = Math.abs(v - L) > 9, [u, o] = rand(Math.min(g(a - 2.2), g(a + 2.2), weit ? L : v), Math.max(g(a - 2.2), g(a + 2.2), weit ? L : v)), p = feld(a - 2.6, a + 2.6, u, o); kurve(p, g); p.dot('top', { r: 10, fill: 'var(--halo)', stroke: 'var(--dx)', 'stroke-width': 4 }).at(a, L);
    if (!weit) { S('line', { x1: p.X(a), x2: p.X(a), y1: p.Y(L), y2: p.Y(v), stroke: 'var(--dy)', 'stroke-width': 2.5, 'stroke-dasharray': '5 6' }, p.g.over); p.dot('top', { r: 9, fill: 'var(--dy)' }).at(a, v); }
    return { b: p.svg, s: nah(v, L) ? `${D('Dein Punkt')} schließt das Loch genau.` : `${D('Dein Punkt')} liegt ${weit ? 'weit ' : ''}${hoch(v, L)} dem Loch${weit ? ', außerhalb des Bildes' : ''}. Gesucht ist die Höhe, auf die der Graph von beiden Seiten zuläuft.` };
  }
  function naht(l, r, a, d) {
    const u = l(a), v = r(a), weit = Math.abs(u - v) > 12, [m, o] = rand(Math.min(...span(l, a - 2, a), weit ? u : Math.min(v, r(a + 2))), Math.max(...span(l, a - 2, a), weit ? u : Math.max(v, r(a + 2)))), p = feld(a - 2.4, a + 2.4, m, o), zu = nah(u, v);
    kurve(p, l, a - 2.4, a); if (!weit) kurve(p, r, a, a + 2.4, 'var(--dy)'); p.dot('top', { r: 9, fill: zu ? 'var(--gold)' : 'var(--halo)', stroke: 'var(--dx)', 'stroke-width': 4 }).at(a, u); if (!zu && !weit) { S('line', { x1: p.X(a), x2: p.X(a), y1: p.Y(u), y2: p.Y(v), stroke: 'var(--gold)', 'stroke-width': 2.5, 'stroke-dasharray': '5 6' }, p.g.over); p.dot('top', { r: 9, fill: 'var(--dy)' }).at(a, v); }
    return { b: p.svg, s: zu ? 'Jetzt treffen sich die beiden Teile, der Stift muss nicht springen.' : `Mit d = ${vf(d)} setzt ${D('der rechte Teil')} ${weit ? 'viel ' : ''}zu ${v > u ? 'hoch' : 'tief'} an${weit ? ', er ist nicht einmal im Bild' : ''}. An der Nahtstelle müsste der Stift springen.` };
  }
  function steck(g, x0, y0) {
    const y = g(x0), k = abl(g, x0), du = nah(y, y0, .02), wa = Math.abs(k) < .02, [lo, hi] = span(g, -.6, x0 + .8), [u, o] = rand(Math.max(lo, Math.min(y0, y) - 14), Math.min(hi, Math.max(y0, y) + 14)), lim = rand(Math.min(u, y0), Math.max(o, y0)), p = feld(-1, x0 + 1.2, ...lim);
    p.line('under', { stroke: 'var(--gold)', 'stroke-width': 4 }).to(x0 - .5, y0, x0 + .5, y0); p.dot('top', { r: 9, fill: 'var(--gold)' }).at(x0, y0); p.path('over', { stroke: 'var(--dy)', 'stroke-width': 4 }).f(g);
    return { b: p.svg, s: du && wa ? `${D('Dein Graph')} geht waagrecht durch den Punkt.` : du ? `${D('Dein Graph')} geht durch den Punkt, ist dort aber nicht waagrecht. Die Bedingung mit f ′ ist noch nicht erfüllt.` : wa ? `${D('Dein Graph')} ist an der Stelle ${x0} waagrecht, liegt dort aber ${hoch(y, y0)} dem Punkt.` : `${D('Dein Graph')} trifft den goldenen Punkt nicht, und waagrecht ist er an der Stelle ${x0} auch nicht.` };
  }
  function zeiger(z, V) {
    const r = Math.hypot(...z), ph = ((Math.atan2(z[1], z[0]) * 180 / Math.PI) + 360) % 360, re = V[0], pe = V[1], R = Math.max(r, Math.min(Math.abs(re), 2.4 * r)) * 1.25, p = feld(-R * 560 / 300, R * 560 / 300, -R, R), w = pe * Math.PI / 180, rs = clamp(re, 0, 2.4 * r), wok = nah(((pe % 360) + 360) % 360, ph, .6), rok = nah(re, r, .011);
    dein(p, 5).to(0, 0, rs * Math.cos(w), rs * Math.sin(w)); p.dot('top', { r: 9, fill: 'var(--dy)' }).at(rs * Math.cos(w), rs * Math.sin(w)); p.dot('top', { r: 10, fill: 'none', stroke: 'var(--gold)', 'stroke-width': 4 }).at(...z); p.text('top', { class: 'lb', style: 'fill:var(--gold)', 'text-anchor': 'middle' }).at(z[0], z[1], 'z', z[0] < 0 ? -26 : 26, 6);
    const q = R * .22; let bo = ''; for (let i = 0; i <= 40; i++) { const t = w * i / 40; bo += (i ? 'L' : 'M') + p.X(q * Math.cos(t)).toFixed(1) + ' ' + p.Y(q * Math.sin(t)).toFixed(1); } S('path', { d: bo, fill: 'none', stroke: 'var(--dy)', 'stroke-width': 2.5, opacity: .7 }, p.g.over);
    const Z = D('Dein Zeiger'), sum = z[0] && z[1] && nah(re, Math.abs(z[0]) + Math.abs(z[1]), .011);
    return { b: p.svg, s: wok && rok ? `${Z} endet genau in z.` : wok ? `Die Richtung stimmt. ${sum ? `${Z} ist zu lang. Das wäre der Weg außen herum, zuerst waagrecht und dann senkrecht. Gesucht ist der direkte Weg zu z, denk an Pythagoras.` : `${Z} ist zu ${re < r ? 'kurz' : 'lang'}.`}` : rok ? `Die Länge stimmt. ${Z} zeigt aber in eine andere Richtung als z.` : `${Z} endet neben z, Länge und Richtung passen beide nicht.` };
  }
  /* Erwartungswert als Drehpunkt einer Wippe */
  function wippe(xs, ps, E, v) {
    const a = Math.min(xs[0], v) - 1.2, b = Math.max(xs[xs.length - 1], v) + 1.2, p = feld(a, b, 0, 1, 300), by = 192, G = S('g', { class: 'brett' }, p.g.top), u = 34, hoehe = 130 / Math.max(...ps), ok = nah(v, E, .012), aus = v < xs[0] - .8 || v > xs[xs.length - 1] + .8, w = ok ? 0 : clamp((E - v) * 6, -10, 10);
    p.g.grid.innerHTML = ''; xs.forEach((x, i) => S('rect', { x: p.X(x) - u / 2, y: by - ps[i] * hoehe, width: u, height: ps[i] * hoehe, rx: 3, fill: 'var(--dx)', opacity: .85 }, G)); S('rect', { x: p.X(xs[0] - .7), y: by, width: p.X(xs[xs.length - 1] + .7) - p.X(xs[0] - .7), height: 9, rx: 4, fill: 'var(--ink-2)' }, G); xs.forEach(x => S('text', { x: p.X(x), y: by + 32, 'text-anchor': 'middle', class: 'lb', text: vf(x) }, G));
    S('path', { d: `M${p.X(v)} ${by + 9}l22 62h-44z`, fill: 'var(--dy)' }, p.g.over); G.style.cssText = `transform-box:view-box;transform-origin:${p.X(v)}px ${by + 9}px;transition:transform 1.1s cubic-bezier(.3,1.4,.5,1)`; if (w && !aus) setTimeout(() => G.style.transform = `rotate(${w}deg)`, 500);
    return { b: p.svg, s: ok ? `${D('Dein Drehpunkt')} hält die Wippe im Gleichgewicht.` : aus ? `${D('Dein Drehpunkt')} steht gar nicht unter dem Brett. Der Erwartungswert liegt immer zwischen dem kleinsten und dem größten Wert.` : `Die Säulen stehen auf einem Brett, ${D('dein Wert')} ist der Drehpunkt. Die Wippe kippt nach ${E > v ? 'rechts' : 'links'}, dort liegt mehr Gewicht.` };
  }
  /* zwei Streifen untereinander: oben f, unten der gewählte Graph */
  function streifen(F, w, p, q, satz) {
    const P = [F, w].map((f, i) => { const s = feld(-4.5, 4.5, -6, 6, 190); [p, q].forEach(x => s.line('under', { stroke: 'var(--gold)', 'stroke-width': 2.5, 'stroke-dasharray': '6 6' }).to(x, -6, x, 6)); s.path('curve', { stroke: i ? 'var(--dy)' : 'var(--dx)', 'stroke-width': 4 }).f(f); s.text('top', { class: 'lb', style: `fill:var(--${i ? 'dy' : 'dx'})` }).at(-4.5, 6, i ? 'deine Wahl' : 'f', 14, 26); return s.svg; });
    return { b: h('div', { class: 'vprz' }, P), s: satz };
  }
  /* eigene Markierung im Bild der Aufgabe: eine Ebene, die mit der nächsten Markierung wieder verschwindet */
  const ebene = pl => { pl._eb = pl._eb || S('g', {}, pl.g.over); pl._eb.innerHTML = ''; return pl._eb; };
  function anStelle(f, m, k, pl) { const G = ebene(pl), s = abl(f, m), y = f(m), d = 1.5 / Math.hypot(1, s * .6); S('line', { x1: pl.X(m - d), x2: pl.X(m + d), y1: pl.Y(y - s * d), y2: pl.Y(y + s * d), stroke: 'var(--dy)', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, G); return { b: null, s: nah(s, k) ? `Hier hat die Tangente genau die Steigung ${vf(k)}.` : `An ${D('deiner Stelle ' + vf(m))} hat die Tangente die Steigung ${vf(s)}. Gesucht ist ${vf(k)}.` }; }
  function wechsel(fp, M, R, pl) {
    const G = ebene(pl), F = M.filter(m => !R.some(r => nah(m, r))), z = v => Math.abs(v) < 1e-9 ? '0' : v > 0 ? '+' : '−'; M.forEach(m => [-1, 1].forEach(q => S('text', { x: pl.X(m) + q * 20, y: pl.Y(0) - 16, 'text-anchor': 'middle', style: 'font-size:22px;font-weight:800;fill:var(--dy)', text: z(fp(m + q * .3)) }, G)));
    return { b: null, s: F.length ? F.slice(0, 2).map(m => Math.abs(fp(m)) < 1e-9 ? `Bei ${D(vf(m))} berührt f ′ die Achse nur. Links und rechts davon steht dasselbe Vorzeichen, f ${fp(m + .3) > 0 ? 'steigt' : 'fällt'} also einfach weiter.` : `Bei ${D(vf(m))} ist f ′ nicht null. f ${fp(m) > 0 ? 'steigt' : 'fällt'} dort.`).join(' ') : M.length < R.length ? 'Das passt: Hier wechselt f ′ das Vorzeichen. Es gibt aber noch eine zweite solche Stelle.' : 'Hier wechselt f ′ das Vorzeichen.' };
  }
  const el = r => r && (r.b || r.s) && h('figure', { class: 'vpr' + (r.b ? '' : ' nur') }, r.b ? h('div', { class: 'vprb dark' }, r.b) : null, h('figcaption', { html: r.s }));
  return { nah, D, tang, sek, licht, gipfel, scheitel, wende, achse, nachbarn, loch, naht, steck, zeiger, wippe, streifen, anStelle, wechsel, el };
})();
