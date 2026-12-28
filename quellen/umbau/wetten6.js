/*@exp*/
/* 200 Würfel: je Wurf ein Turm aus Würfeln. Rot sind die Sechser, die gleich wegfallen. Es wird wirklich gewürfelt */
WETTEN['halbwert:0'] = {
  runden: [[100, 'Hälfte', 'die Hälfte weg'], [50, 'Viertel', 'nur noch ein Viertel da'], [25, 'Achtel', 'nur noch ein Achtel da']].map(([ziel, name, wort]) => ({ ziel, name, wort, von: 0, bis: 16, ab: 1, schritt: 1, zahl: 1, zahlEng: 4 })),
  q: R => `Jeder Sechser fliegt raus. Wann ist ${R.wort}?`, sub: R => R.ziel === 100 ? '200 Würfel. Alle werfen, Sechser weg, die übrigen wieder werfen.' : 'Weiter geht es mit den Würfeln, die noch da sind.', knopf: 'Würfeln', sag: v => v === 1 ? '1 Wurf' : v + ' Würfe',
  spiel(m) { m.n = [200]; m.raus = []; while (m.n.length < 17) { const n = m.n[m.n.length - 1], x = []; for (let i = 0; i < n; i++) if (Math.random() < 1 / 6) x.push(i); m.raus.push(x); m.n.push(n - x.length); } },
  treffer: (m, z) => { const i = m.n.findIndex(n => n <= z); return i < 0 ? 16 : i; },
  von(S) { return S.R.ziel === 100 ? 0 : Math.min(S.mem.bis || 0, this.treffer(S.mem, S.R.ziel * 2)); }, vor(S) { if (S.R.ziel === 100) { this.spiel(S.mem); S.mem.bis = 0; } }, wert(S) { return this.treffer(S.mem, S.R.ziel); }, stelle(S, u) { return S.mem.t || 0; },
  dauer(S) { return Math.max(1, this.treffer(S.mem, S.R.ziel) - this.von(S)) * 1000; },
  bild(S) { if (!S.mem.n) this.spiel(S.mem); S.s = Math.min((S.X(1) - S.X(0)) * .87 / 5, (S.yA - S.oben - 26) / 40); const y = S.yA - S.R.ziel / 5 * S.s; S.E('path', { d: `M${S.x0 - 8} ${y}H${S.x1 + 8}`, class: 'w-str' }, S.hint); S.E('text', { x: S.x1 + 8, y: y - 9, 'text-anchor': 'end', class: 'w-gold' }, S.hint, S.R.ziel + ' Würfel'); },
  zeig(S, u) {
    const { E, X, yA, mem: m, s } = S, a = S.stand === 'lauf' || !S.a ? S.a = this.von(S) : S.a, b = this.treffer(m, S.R.ziel), t = a + (b - a) * u, k = Math.min(b, Math.floor(t + 1e-9)), f = k < b ? t - k : 0; m.t = t; S.dyn.replaceChildren();
    const feld = (i, von, bis, nur) => { let d = ''; for (let j = von; j < bis; j++) if (!nur || nur.has(j)) d += `M${(X(i) - 2.5 * s + (j % 5) * s + .5).toFixed(1)} ${(yA - (Math.floor(j / 5) + 1) * s - 1).toFixed(1)}h${(s - 1).toFixed(1)}v${(s - 1).toFixed(1)}h${(1 - s).toFixed(1)}z`; return d; };
    for (let i = 0; i <= k; i++) { const g = E('g', {}, S.dyn), rot = i < k || f > .18; if (i === k && f > 0 && f < .18) g.setAttribute('transform', `translate(${(Math.random() - .5) * 4} ${(Math.random() - .5) * 3})`); E('path', { d: feld(i, 0, m.n[i]), class: 'w-wu' }, g); if (rot) E('path', { d: feld(i, 0, m.n[i], new Set(m.raus[i])), class: 'w-rot' }, g); E('text', { x: X(i), y: yA - Math.ceil(m.n[i] / 5) * s - 9, 'text-anchor': 'middle', class: i === k ? 'w-gr w-kon' : 'w-kon' }, g, m.n[i]); }
    if (f > .42) E('path', { d: feld(k + 1, 0, Math.round(m.n[k + 1] * Math.min(1, (f - .42) / .5))), class: 'w-wu' }, S.dyn);
  },
  text(S) { const m = S.mem, b = this.wert(S); m.bis = Math.max(m.bis || 0, b); return S.R.ziel === 100 ? `<b>Nach ${b} Würfen sind noch ${m.n[b]} Würfel da.</b> Fielen jedes Mal gleich viele weg, wären es 3. Es werden aber immer weniger, darum dauert es im Schnitt knapp 4.` : `<b>Nach ${b} Würfen sind noch ${m.n[b]} da.</b> Auch die nächste Hälfte braucht rund 4 Würfe. Diese Zeit bleibt immer gleich, das ist die Halbwertszeit.`; }
};
/* Sparbuch: Münztürme, grau das Startkapital, gelb die Zinsen darauf, rosa die Zinsen auf Zinsen */
WETTEN['prozent:2'] = {
  runden: [5, 10, 3].map(p => ({ p, name: p + ' %', von: 0, bis: 30, ab: 1, schritt: 1, zahl: 5, zahlEng: 10 })), lang: 170,
  q: 'Oma legt 1000 € aufs Sparbuch. Wann ist es doppelt so viel?', sub: R => `Jedes Jahr kommen ${R.p} % Zinsen dazu, und sie bleiben liegen.`, knopf: 'Warten', sag: v => v === 1 ? '1 Jahr' : v + ' Jahre',
  wert: S => Math.ceil(Math.log(2) / Math.log(1 + S.R.p / 100)), dauer: S => 700 + WETTEN['prozent:2'].wert(S) * 230, stelle(S, u) { return Math.floor(this.wert(S) * u); },
  bild(S) {
    const { E } = S; S.k = Math.max(.02, (S.yA - S.oben - 40) / 2120); const d = E('defs', {}, S.svg), h = 50 * S.k, b = S.b = (S.X(1) - S.X(0)) * .78; [['a', 'var(--st-ink-3)'], ['b', 'var(--st-gold)'], ['c', 'var(--st-pink)']].forEach(([n, c]) => { const p = E('pattern', { id: S.id + n, width: 40, height: h, y: S.yA, patternUnits: 'userSpaceOnUse' }, d); E('rect', { width: 40, height: h, fill: c }, p); E('rect', { width: 40, height: Math.max(1, h * .2), fill: '#0C1620', opacity: .34 }, p); });
    const y = S.yA - 2000 * S.k; E('path', { d: `M${S.x0 - 8} ${y}H${S.x1 + 8}`, class: 'w-str' }, S.hint); E('text', { x: S.x0 - 6, y: y - 9, class: 'w-gold' }, S.hint, '2000 €');
  },
  zeig(S, u) {
    const { E, X, yA, k, b, zahl } = S, p = S.R.p / 100, n = this.wert(S) * u, N = Math.floor(n + 1e-9); S.dyn.replaceChildren(); const teil = (i, v, w, c, f = 1) => E('rect', { x: X(i) - b / 2, y: yA - (v + (w - v) * f) * k, width: b, height: Math.max(0, (w - v) * f * k), rx: 2, fill: `url(#${S.id + c})` }, S.dyn);
    for (let i = 0; i <= N; i++) { const K = 1000 * (1 + p) ** i, e = 1000 + 1000 * p * i, f = i === N && i && u < 1 ? Math.min(1, (n - N) * 2.2) : 1; teil(i, 0, 1000, 'a', f); teil(i, 1000, e, 'b', f); teil(i, e, K, 'c', f); }
    const K = 1000 * (1 + p) ** N, x = X(N); E('text', { x: Math.max(S.x0 + 34, x), y: yA - K * k - 12, 'text-anchor': 'middle', class: 'w-gr w-kon' }, S.dyn, zahl(K, 0) + ' €');
    if (u >= 1) { const e = 1000 + 1000 * p * N; [['Startkapital', 780, 'w-t2'], ['Zinsen', (1000 + e) / 2, 'w-gold'], ['Zinsen auf Zinsen', (e + K) / 2, 'w-rosa']].forEach(([t, v, c]) => S.ein(E('text', { x: x + b / 2 + 12, y: yA - v * k + 6, class: c + ' w-kon' }, S.dyn, t), 500, 250)); }
  },
  text: S => ({ 5: '<b>Nach 15 Jahren.</b> 5 % von 1000 € sind 50 € im Jahr, das wären 20 Jahre. Die Zinsen bringen aber selbst wieder Zinsen, und das spart fünf Jahre.', 10: '<b>Nach 8 Jahren.</b> Doppelt so viele Prozent, ungefähr halb so viele Jahre.', 3: '<b>Nach 24 Jahren.</b> Faustregel der Banken: 72 durch den Prozentsatz. 72 : 3 = 24.' })[S.R.p]
};
/*@log*/
/* Zwei Firmen wachsen: Der Ausschnitt zieht mit auf, so wie es bei Exponentialfunktionen eben ist */
WETTEN['gleichung:1'] = {
  naechste: 'Nächste Wette: Der Konzern hat', runden: [{ name: '1000', G: 1000 }, { name: '2000', G: 2000 }, { name: '5000', G: 5000 }].map(r => ({ ...r, von: 0, bis: 24, ab: 4, schritt: 1, zahl: 2, zahlEng: 4 })),
  q: 'Wann überholt das Start-up den Konzern?', sub: R => `Start-up: 200 Kunden, jedes Jahr + 25 %. Konzern: ${R.G} Kunden, jedes Jahr + 5 %.`, knopf: 'Weiterlaufen lassen', sag: (v, S) => { const j = S.zahl(v, 1); return j + ' Jahre'; }, tipp: 'auf die Zeitachse tippen',
  wert: S => Math.log(S.R.G / 200) / Math.log(1.25 / 1.05), dauer: S => 2200 + WETTEN['gleichung:1'].wert(S) * 170, stelle(S, u) { return 3 + (this.wert(S) - 2) * u; },
  bild(S) { S.gh = S.E('g', {}, S.hint); },
  zeig(S, u) {
    const { E, X, yA, zahl } = S, w = this.wert(S), t = 3 + (w + 1 - 3) * u, A = x => 200 * 1.25 ** x, B = x => S.R.G * 1.05 ** x, m = Math.max(A(t), B(t)) * 1.12, H = yA - S.oben - 34, Y = v => yA - v / m * H; S.dyn.replaceChildren(); S.gh.replaceChildren();
    const st = [200, 500, 1000, 2000, 5000, 10000].find(q => m / q < 6); for (let v = st; v < m; v += st) { E('path', { d: `M${S.x0} ${Y(v)}H${S.x1}`, stroke: 'var(--st-hair)', 'stroke-width': 1.5 }, S.gh); E('text', S.eng ? { x: S.x0 + 4, y: Y(v) - 6, class: 'w-t2', style: 'font-size:15px' } : { x: S.x0 - 9, y: Y(v) + 5, 'text-anchor': 'end', class: 'w-t2', style: 'font-size:15px' }, S.gh, zahl(v)); }
    const zug = f => { let d = ''; for (let i = 0; i <= 60; i++) { const x = t * i / 60; d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1); } return d; };
    [[B, 'var(--st-cyan)', 'Konzern', 'w-cy'], [A, 'var(--st-pink)', 'Start-up', 'w-rosa']].forEach(([f, c, n, k]) => { const d = zug(f); E('path', { d: d + `L${X(t)} ${yA}L${X(0)} ${yA}Z`, fill: c, opacity: .16 }, S.dyn); E('path', { d, stroke: c, 'stroke-width': 4.5, fill: 'none', 'stroke-linecap': 'round' }, S.dyn); });
    const eng = Math.abs(Y(A(t)) - Y(B(t))) < 30, oA = A(t) > B(t); [[B, 'Konzern', 'w-cy', oA ? 1 : -1], [A, 'Start-up', 'w-rosa', oA ? -1 : 1]].forEach(([f, n, k, s]) => { const y = Y(f(t)), re = X(t) + 165 > S.B; E('circle', { cx: X(t), cy: y, r: 7, class: k }, S.dyn); E('text', { x: X(t) + (re ? -12 : 14), y: y + (eng ? s * 17 : 0) + 6 - (re ? 14 : 0), 'text-anchor': re ? 'end' : 'start', class: k + ' w-kon' }, S.dyn, `${n} ${zahl(f(t))}`); });
    if (u >= 1) { const v = A(w); E('path', { d: `M${X(w)} ${yA}V${Y(v)}`, class: 'w-str' }, S.dyn); E('circle', { cx: X(w), cy: Y(v), r: 9, fill: 'none', stroke: 'var(--st-gold)', 'stroke-width': 3.5 }, S.dyn); }
  },
  text: S => ({ 1000: '<b>Nach rund 9,2 Jahren.</b> Der Konzern ist am Anfang fünfmal so groß. Gesucht ist also, wann das Start-up fünfmal mehr gewachsen ist: 1,25 : 1,05 hoch t = 5.', 2000: '<b>Nach rund 13,2 Jahren.</b> Der Konzern ist doppelt so groß, trotzdem dauert es nur 4 Jahre länger. In dieser Zeit holt das Start-up jedes Mal den Faktor 2 auf.', 5000: '<b>Nach rund 18,5 Jahren.</b> Fünfmal so groß heißt noch einmal 9,2 Jahre dazu. Aus mal wird plus, so rechnet der Logarithmus.' })[S.R.G]
};
/* 2 hoch 1000 läuft als Kassazettel aus dem Drucker, das Band darunter zählt die Ziffern */
WETTEN['basen:1'] = {
  lang: 190, runden: [{ b: 2, name: '2<sup>1000</sup>' }, { b: 4, name: '4<sup>1000</sup>' }, { b: 10, name: '10<sup>1000</sup>' }].map(r => ({ ...r, von: 0, bis: 1100, ab: 10, fein: 10, schritt: 50, zahl: 100, zahlEng: 200 })),
  q: R => `Wie viele Ziffern hat ${R.b} hoch 1000?`, sub: R => R.b === 2 ? '2 hoch 10 ist 1024, das sind vier Ziffern.' : R.b === 4 ? '4 ist das Doppelte von 2. Hat die Zahl jetzt auch doppelt so viele Ziffern?' : 'Hier braucht man nichts zu rechnen.', knopf: 'Ausdrucken', sag: v => v + ' Ziffern', wort: ['zu wenig', 'zu viel'], weg: v => v,
  wert: S => (BigInt(S.R.b) ** 1000n).toString().length, dauer: S => 4200, stelle(S, u) { return S.mem.l || 0; },
  bild(S) {
    S.E('path', { d: `M${S.x0 - 12} ${S.yA - 7}H${S.x1 + 14}`, stroke: 'var(--st-fill-2)', 'stroke-width': 12 }, S.hint);
    /* Schrift so groß, dass die fertige Zahl gerade noch über den Fähnchen Platz hat */
    const L = this.wert(S), H = S.yA - S.oben - 72 - 62, br = S.x1 - S.x0 - 16; S.fs = 8; for (let q = 20; q > 8; q--) if (Math.ceil(L / Math.floor(br / (q * .602))) * q * 1.32 <= H) { S.fs = q; break; }
  },
  zeig(S, u) {
    const { E, X, yA } = S, n = Math.max(10, Math.round(1000 * u)), z = (BigInt(S.R.b) ** BigInt(n)).toString(), l = S.mem.l = z.length, br = S.x1 - S.x0 + 14, fs = S.fs, zb = fs * .602, pro = Math.floor((br - 30) / zb), zh = fs * 1.32, rows = Math.ceil(l / pro), h = 52 + rows * zh, x = S.x0 - 6, y = S.oben + 2; S.dyn.replaceChildren();
    let d = `M${x} ${y}h${br}v${h}`; const zn = Math.floor(br / 12); for (let i = 0; i < zn; i++) d += `l${-br / zn / 2} ${i % 2 ? 5 : 5}l${-br / zn / 2} -5`; E('path', { d: d + 'z', fill: '#F6F3EA' }, S.dyn); const t = E('text', { x: x + 15, y: y + 31, style: 'fill:#16222D;font-size:21px;font-weight:750' }, S.dyn); t.append(S.R.b + ''); E('tspan', { dy: -8, 'font-size': 15 }, t, n); E('tspan', { dy: 8 }, t, ' ='); E('text', { x: x + br - 15, y: y + 31, 'text-anchor': 'end', style: 'fill:#16222D;font-size:17px;font-weight:650' }, S.dyn, l + ' Ziffern');
    for (let i = 0; i < rows; i++) E('text', { x: x + 15, y: y + 50 + (i + .72) * zh, style: `fill:#33424F;font:500 ${fs}px ui-monospace,Menlo,Consolas,monospace`, textLength: i < rows - 1 ? (pro * zb).toFixed(0) : null }, S.dyn, z.slice(i * pro, (i + 1) * pro)); E('path', { d: `M${X(0)} ${yA - 7}H${X(l)}`, stroke: 'var(--st-cyan)', 'stroke-width': 12 }, S.dyn);
  },
  text: S => ({ 2: '<b>302 Ziffern.</b> Jede Verdopplung bringt im Schnitt 0,301 Ziffern dazu, denn lg 2 = 0,301. Tausend Verdopplungen bringen 301, und mit einer hat es angefangen.', 4: '<b>603 Ziffern.</b> 4 ist 2 · 2, also ist 4 hoch 1000 dasselbe wie 2 hoch 2000. Doppelte Hochzahl, doppelt so viele Ziffern.', 10: '<b>1001 Ziffern:</b> eine Eins und tausend Nullen. lg 10 = 1, jeder Faktor 10 bringt genau eine Ziffer.' })[S.R.b]
};
/*@mod*/
/* Waffelstand: Bei jedem Preis steht ein Turm aus Münzen, unter null ist es Verlust */
WETTEN['gewinn:1'] = {
  lang: 190, runden: [{ name: 'wie am Anfang', f: 60, k: 1 }, { name: 'Gebühr 120 €', f: 120, k: 1 }, { name: 'Zutaten 2 €', f: 60, k: 2 }].map(r => ({ ...r, von: 1, bis: 6, fein: .25, schritt: .25, zahl: 1 })),
  q: R => R.f > 60 ? 'Die Standgebühr ist doppelt so hoch. Welcher Preis ist jetzt der beste?' : R.k > 1 ? 'Die Zutaten kosten doppelt so viel. Welcher Preis ist jetzt der beste?' : 'Welcher Preis bringt am meisten?', sub: R => `Gratis gingen 120 weg, jeder Euro kostet 20 Verkäufe. Zutaten ${R.k} €, Standgebühr ${R.f} €.`, knopf: 'Alle Preise durchspielen', sag: (v, S) => S.zahl(v, 2).replace(/,(\d)$/, ',$10') + ' €', tick: v => v + ' €', wort: ['zu billig', 'zu teuer'],
  G: (R, p) => (p - R.k) * (120 - 20 * p) - R.f, wert: S => (S.R.k + 6) / 2, dauer: () => 4200, stelle(S, u) { return 1 + 5 * u; },
  bild(S) { const { E, R } = S, G = p => this.G(R, p); S.P = []; for (let p = R.k; p <= 6.001; p += .25) S.P.push(p); const hi = Math.max(...S.P.map(G)), lo = Math.min(...S.P.map(G)); S.k = (S.yA - S.oben - 62) / (Math.max(hi, 24) - lo); S.y0 = S.yA - 22 + lo * S.k; E('path', { d: `M${S.x0 - 12} ${S.y0}H${S.x1 + 14}`, stroke: 'var(--st-ink-3)', 'stroke-width': 1.8, 'stroke-dasharray': '3 7' }, S.hint); E('text', { x: S.x0 - 18, y: S.y0 + 6, 'text-anchor': 'end', class: 'w-t2' }, S.hint, '0 €'); },
  zeig(S, u) {
    const { E, X, R, y0, k, zahl } = S, t = 1 + 5 * u, b = (X(1.25) - X(1)) * .74, best = this.wert(S); S.dyn.replaceChildren(); if (!u) return; let l = null;
    S.P.forEach(p => { if (p > t + 1e-9) return; const g = this.G(R, p), f = u < 1 ? Math.min(1, (t - p) / .25 + .15) : 1, h = Math.abs(g) * k * f, an = u >= 1 && Math.abs(p - best) < 1e-9; l = p; let d = ''; const m = 5; for (let y = m; y < h; y += m) d += `M${X(p) - b / 2} ${g > 0 ? y0 - y : y0 + y}h${b}`; E('rect', { x: X(p) - b / 2, y: g > 0 ? y0 - h : y0, width: b, height: h, rx: 2, class: g > 0 ? an ? 'w-cy' : 'w-gold' : 'w-rot', opacity: u >= 1 && !an ? .62 : 1 }, S.dyn); E('path', { d, stroke: '#0C1620', 'stroke-opacity': .3, 'stroke-width': 1 }, S.dyn); });
    const p = u >= 1 ? best : l; if (p != null) { const g = this.G(R, p), n = 120 - 20 * p, x = Math.max(S.x0 + 50, Math.min(S.B - 60, X(p))); E('text', { x, y: Math.min(y0, y0 - g * k) - 34, 'text-anchor': 'middle', class: 'w-gr w-kon' }, S.dyn, (g < 0 ? '−' : '') + Math.abs(Math.round(g)) + ' €'); E('text', { x, y: Math.min(y0, y0 - g * k) - 12, 'text-anchor': 'middle', class: 'w-t2 w-kon' }, S.dyn, zahl(n) + ' Waffeln'); }
  },
  text: S => S.R.f > 60 ? '<b>Wieder 3,50 €.</b> Die Standgebühr drückt alle Türme gleich weit hinunter. Der höchste bleibt der höchste, es bleiben halt nur 5 €.' : S.R.k > 1 ? '<b>4 €, nicht 4,50 €.</b> Kostet jede Waffel 1 € mehr, gibt man am besten nur die Hälfte davon weiter.' : '<b>3,50 € bringen 65 €.</b> Die Türme bilden eine Parabel. Der Scheitel liegt genau in der Mitte zwischen 1 €, wo nichts übrig bleibt, und 6 €, wo niemand mehr kauft.'
};
/*@stat*/
/* Geburtstage: Eine Person nach der anderen kommt dazu, der Balken zeigt die Wahrscheinlichkeit für ein gemeinsames Datum */
WETTEN['mind:1'] = {
  lang: 190, runden: [{ name: '50 %', z: .5, bis: 200, zahl: 50 }, { name: '99 %', z: .99, bis: 200, zahl: 50 }, { name: 'ganz sicher', z: 1, bis: 400, zahl: 100 }].map(r => ({ ...r, von: 0, ab: 2, schritt: r.bis / 20 })),
  q: R => R.z === .5 ? 'Ab wie vielen Leuten haben wahrscheinlich zwei am selben Tag Geburtstag?' : R.z < 1 ? 'Und ab wie vielen Leuten zu 99 %?' : 'Und ab wann ist es ganz sicher?', sub: R => R.z === .5 ? 'Wahrscheinlich heißt: mit mehr als 50 %.' : 'Gleiche Frage, andere Wahrscheinlichkeit.', knopf: 'Leute hereinlassen', sag: v => v + ' Leute', wort: ['zu wenig', 'zu viel'],
  P: n => { if (n > 365) return 1; let q = 1; for (let i = 0; i < n; i++) q *= 1 - i / 365; return 1 - q; }, wert: S => S.R.z === 1 ? 366 : S.R.z === .99 ? 57 : 23, dauer: S => S.R.z === 1 ? 5200 : 4600, bisN: S => S.R.z === 1 ? 366 : 80, stelle(S, u) { return this.zaehl(S, u); },
  /* Am Anfang langsam, damit man die 23 sieht */
  zaehl(S, u) { const m = this.bisN(S); return Math.min(m, S.R.z === 1 ? Math.round(m * u ** 1.6) : Math.round(m * u ** 1.5)); },
  bild(S) { const { E, R } = S; S.H = S.yA - S.oben - 30; [[0, '0 %'], [.5, '50 %'], [1, '100 %']].forEach(([p, t]) => { const y = S.yA - p * S.H, z = p === R.z || p === 1 && R.z === .99; if (p) E('path', { d: `M${S.x0} ${y}H${S.x1 + 8}`, class: z ? 'w-str' : '', stroke: z ? null : 'var(--st-hair)', 'stroke-width': z ? null : 1.5 }, S.hint); if (p) E('text', { x: S.x0 - 10, y: y + 6, 'text-anchor': 'end', class: z ? 'w-gold' : 'w-t2' }, S.hint, t); }); },
  zeig(S, u) {
    const { E, X, yA, H, zahl } = S, n = u >= 1 ? this.bisN(S) : this.zaehl(S, u), w = this.wert(S), br = X(1) - X(0), b = Math.max(1.2, br * .74); S.dyn.replaceChildren(); if (!n) return; let q = 1, a = '', c = '';
    for (let i = 1; i <= n; i++) { q *= 1 - (i - 1) / 365; const p = i > 365 ? 1 : 1 - q, d = `M${(X(i) - b / 2).toFixed(1)} ${yA}v${(-Math.max(1, p * H)).toFixed(1)}h${b.toFixed(1)}V${yA}z`; if (i < w) a += d; else c += d; } E('path', { d: a, fill: 'var(--st-ink-3)' }, S.dyn); E('path', { d: c, class: 'w-cy' }, S.dyn);
    const m = u >= 1 ? w : n, p = m > 365 ? 1 : this.P(m), y = yA - p * H, x = X(m); E('circle', { cx: x, cy: y, r: 6, class: 'w-cy' }, S.dyn); const re = x + 200 > S.x1; E('text', { x: x + (re ? -12 : 14), y: y + (p > .9 ? 28 : -4), 'text-anchor': re ? 'end' : 'start', class: 'w-gr w-kon' }, S.dyn, p === 1 ? '100 %' : zahl(p * 100, u >= 1 || p > .985 ? 1 : 0) + ' %'); if (u < 1) E('text', { x: x + (re ? -12 : 14), y: y + (p > .9 ? 50 : 18), 'text-anchor': re ? 'end' : 'start', class: 'w-t2 w-kon' }, S.dyn, n + ' Leute');
  },
  text: S => S.R.z === .5 ? '<b>Ab 23 Leuten, das reicht für 50,7 %.</b> Es geht ja nicht um einen bestimmten Tag. Unter 23 Leuten gibt es 253 Paare, und jedes davon könnte passen.' : S.R.z < 1 ? '<b>Ab 57 Leuten.</b> In einem vollen Autobus ist das also fast immer so.' : '<b>Erst ab 366 Leuten.</b> Bei 365 könnte noch jeder Tag genau einmal vorkommen (ohne 29. Februar). Von fast sicher bis ganz sicher ist es ein weiter Weg.'
};
/*@vek*/
/* Boot: Blick von oben. Die Fähnchen stecken am Ufer gegenüber */
WETTEN['rechnen:1'] = {
  ueberall: true, naechste: 'Nächste Wette: Die Strömung hat', runden: [3, 1, 6].map(c => ({ c, name: `${c} m/s`, von: -20, bis: 80, schritt: 5, zahl: 10, zahlEng: 20, fein: 1 })),
  q: 'Das Boot zielt genau auf den Steg gegenüber. Wo kommt es an?', sub: R => `Der Fluss ist 40 m breit. Der Motor schafft 4 m/s, die Strömung zieht mit ${R.c} m/s nach rechts.`, knopf: 'Losfahren', tipp: 'ans andere Ufer tippen', sag: v => v < 0 ? `−${-v} m` : v + ' m', wort: ['zu weit links', 'zu weit rechts'], weg: v => v + ' m',
  wert: S => S.R.c * 10, dauer: () => 4600, stelle: (S, u) => S.R.c * 10 * u,
  lage(S) { S.unten = S.yA + 52; S.yA = S.oben + (S.eng ? 92 : 104); S.eo = 34; },
  bild(S) {
    const { E, X, hint: h } = S, m = S.m = Math.min((S.x1 - S.x0) / 100, (S.unten - 34 - S.yA) / 40), x0 = S.x0, bank = S.yA, u = S.yU = bank + 40 * m; if (m < (S.x1 - S.x0) / 100) S.x1 = x0 + 100 * m;
    E('rect', { x: 0, y: bank - 64, width: S.B, height: 64, class: 'w-wie' }, h); E('rect', { x: 0, y: u, width: S.B, height: S.VH - u, class: 'w-wie' }, h); E('rect', { x: 0, y: bank, width: S.B, height: u - bank, class: 'w-was' }, h); [bank - 3, u - 2].forEach(y => E('rect', { x: 0, y, width: S.B, height: 5, class: 'w-san' }, h));
    let q = 5; const z = () => (q = q * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 26; i++) { const y = bank - 14 - z() * 42; E('circle', { cx: z() * S.B, cy: y, r: 5 + z() * 8, class: 'w-bau' }, h); } S.wel = Array.from({ length: 30 }, () => [z(), z(), .6 + z() * .8]);
    [[X(0), bank], [X(0), u]].forEach(([x, y], i) => E('rect', { x: x - 11, y: i ? y - 16 : y - 6, width: 22, height: 22, rx: 2, class: 'w-ste' }, h));
    E('path', { d: `M${X(0)} ${u - 18}V${bank + 18}`, stroke: 'var(--st-ink)', 'stroke-opacity': .35, 'stroke-width': 2, 'stroke-dasharray': '4 8' }, h);
  },
  zeig(S, u) {
    const { E, X, m, yA, yU, R } = S, t = 10 * u, x = X(R.c * t), y = yU - 4 * t * m, p = (a, b, dx, dy, c, n, ox, oy, an) => { const l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l; E('path', { d: `M${a} ${b}L${a + dx - ux * 8} ${b + dy - uy * 8}`, stroke: c, 'stroke-width': 4.5, 'stroke-linecap': 'round' }, S.dyn); E('path', { d: `M${a + dx} ${b + dy}l${-ux * 15 - uy * 7} ${-uy * 15 + ux * 7}l${uy * 14} ${-ux * 14}z`, fill: c }, S.dyn); if (n) E('text', { x: a + dx + ox, y: b + dy + oy, 'text-anchor': an || 'start', class: 'w-kon' }, S.dyn, n); };
    S.dyn.replaceChildren(); let w = ''; S.wel.forEach(([a, b, l]) => { const xx = (a * S.B + t * R.c * m * 1.6) % (S.B - 34) + 4, yy = yA + 14 + b * (yU - yA - 28); w += `M${xx.toFixed(1)} ${yy.toFixed(1)}h${(26 * l).toFixed(1)}`; }); E('path', { d: w, stroke: '#fff', 'stroke-opacity': .22, 'stroke-width': 2.2, 'stroke-linecap': 'round' }, S.dyn);
    if (u) E('path', { d: `M${X(0)} ${yU - 8}L${x} ${y + 12}`, stroke: '#fff', 'stroke-opacity': .7, 'stroke-width': 3, 'stroke-dasharray': '2 8', 'stroke-linecap': 'round' }, S.dyn);
    if (u < 1) { const g = 6.5 * m; p(x, y - 14, 0, -4 * g * .8, 'var(--st-cyan)', 'Motor 4', 12, 14); p(x + 13, y, Math.max(24, R.c * g * .8), 0, 'var(--st-pink)', 'Strömung ' + R.c, 10, 6); }
    E('path', { d: 'M0 -20C10 -10 11 7 9 19H-9C-11 7 -10 -10 0 -20Z', fill: '#F4F7F8', stroke: '#0A1521', 'stroke-width': 2, transform: `translate(${x} ${u >= 1 ? y + 15 : y})` }, S.dyn); E('rect', { x: x - 5, y: (u >= 1 ? y + 15 : y) + 2, width: 10, height: 10, rx: 2, class: 'w-rosa' }, S.dyn);
    if (u > 0 && u < 1) E('text', { x: x - 20, y: y + 6, 'text-anchor': 'end', class: 'w-kon' }, S.dyn, Math.floor(t) + ' s');
  },
  text: S => S.R.c === 3 ? '<b>30 m flussabwärts.</b> Bis das Boot drüben ist, vergehen 40 : 4 = 10 Sekunden. In dieser Zeit nimmt die Strömung es 10 · 3 = 30 m mit.' : S.R.c === 1 ? '<b>10 m.</b> Wieder dauert es 10 Sekunden. Wie stark der Fluss zieht, ändert an der Überfahrt nichts.' : '<b>60 m.</b> Doppelte Strömung, doppelt so weit abgetrieben. Und wieder genau 10 Sekunden.'
};
/*@vek3*/
/* Maibaum von der Seite, Höhe und Boden im selben Maßstab. Die Sonnenstände sind die der drei Uhrzeiten im Raumbild */
WETTEN['spur:0'] = {
  lang: 170, runden: [['10 Uhr', Math.sqrt(45) / 6, '1,90 m'], ['13 Uhr', 4 / 6, '1,13 m'], ['17 Uhr', Math.sqrt(80) / 6, '2,53 m']].map(([name, k, l]) => ({ name, k, l, von: 0, bis: 60, ab: 2, schritt: 5, zahl: 10 })),
  q: R => `Der Maibaum ist 30 m hoch. Wie lang ist sein Schatten um ${R.name}?`, sub: R => `Lena ist 1,70 m groß. Ihr Schatten misst gerade ${R.l}.`, knopf: 'Sonne an', sag: (v, S) => S.zahl(v, 1) + ' m', wort: ['zu kurz', 'zu lang'],
  wert: S => 30 * S.R.k, dauer: () => 3200, stelle(S, u) { return this.wert(S) * u; },
  lage(S) { S.m = Math.min((S.x1 - S.x0) / 68, (S.yA - S.oben - 8) / 33); S.x0 += 8 * S.m; S.x1 = S.x0 + 60 * S.m; },
  bild(S) {
    const { E, X, yA, m, hint: h, R } = S; E('rect', { x: 0, y: yA, width: S.B, height: S.VH - yA, class: 'w-wie', opacity: .8 }, h);
    { let q = 9; const z = () => (q = q * 16807 % 2147483647) / 2147483647; let d = `M0 ${yA}`; for (let x = 0; x <= S.B; x += 46) d += `L${x} ${(yA - 26 - z() * 34).toFixed(0)}`; E('path', { d: d + `L${S.B} ${yA}Z`, fill: 'var(--st-fill)' }, h); }
    /* Kirche und Häuser hinten */
    const H = (x, b, hh, d) => { E('path', { d: `M${X(x)} ${yA}v${-hh * m}h${b * m}v${hh * m}z`, class: 'w-hau' }, h); E('path', { d: `M${X(x) - 3} ${yA - hh * m}l${b * m / 2 + 3} ${-d * m}l${b * m / 2 + 3} ${d * m}z`, class: 'w-dac' }, h); }; H(44, 7, 5, 3); H(52.500, 6, 4.500, 2.600); H(36, 5, 13, 6);
  },
  zeig(S, u) {
    const { E, X, yA, m, R } = S, w = this.wert(S), y1 = yA - 30 * m, o = 30 * u, sx = X(w * u), dx = R.k; S.dyn.replaceChildren(); const g = S.dyn; if (u) E('rect', { x: 0, y: 0, width: S.B, height: yA, fill: '#4C86AE', opacity: .3 * Math.min(1, u * 6) }, g);
    if (u) { E('path', { d: `M${X(0)} ${yA}L${X(0)} ${yA - o * m}L${sx} ${yA}Z`, fill: 'var(--st-gold)', opacity: .1 }, g); E('path', { d: `M${X(0)} ${yA + 3}H${sx}`, stroke: '#05090D', 'stroke-width': 9, 'stroke-linecap': 'round', opacity: .85 }, g); const a = Math.hypot(dx, 1), ux = dx / a, uy = 1 / a, yy = yA - o * m, L = Math.min(150, (yy - S.oben + 6) / uy, (X(0) - 6) / ux); E('path', { d: `M${X(0) - ux * L} ${yy - uy * L}L${sx} ${yA}`, stroke: 'var(--st-gold)', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, g); }
    /* Maibaum mit Kranz und Wipfel */
    E('path', { d: `M${X(0) - 3.500} ${yA}L${X(0) - 1.800} ${y1 + 4 * m}h3.600L${X(0) + 3.500} ${yA}z`, class: 'w-hol' }, g); for (let i = 0; i < 12; i++) E('path', { d: `M${X(0) - 3} ${yA - (3 + i * 1.7) * m}l6 -5`, stroke: i % 2 ? '#fff' : '#C9252D', 'stroke-width': 2.4 }, g); E('ellipse', { cx: X(0), cy: y1 + 7 * m, rx: 2.3 * m, ry: .7 * m, fill: 'none', stroke: '#3FA35B', 'stroke-width': 4 }, g); E('path', { d: `M${X(0)} ${y1}l${1.4 * m} ${3 * m}h${-.7 * m}l${.9 * m} ${2 * m}h${-3.2 * m}l${.9 * m} ${-2 * m}h${-.7 * m}z`, fill: '#3FA35B' }, g);
    /* Lena mit ihrem Schatten, links vom Baum */
    const lx = X(-6.2), lh = 1.7 * m; E('path', { d: `M${lx} ${yA + 3}h${lh * R.k}`, stroke: '#05090D', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: .8 }, g); E('path', { d: `M${lx - 4} ${yA}C${lx - 4} ${yA - lh * .8} ${lx + 4} ${yA - lh * .8} ${lx + 4} ${yA}z`, class: 'w-rosa' }, g); E('circle', { cx: lx, cy: yA - lh * .82, r: Math.max(3.2, lh * .19), fill: '#F6D2B5' }, g); E('text', { x: lx, y: yA - lh - 10, 'text-anchor': 'middle', class: 'w-kon', style: 'font-size:15px' }, g, 'Lena');
    E('text', { x: X(0) + 12, y: y1 + 14, class: 'w-t2 w-kon' }, g, '30 m');
  },
  text: S => S.R.name === '10 Uhr' ? '<b>Rund 33,5 m.</b> Lenas Schatten ist rund 1,12-mal so lang wie sie selbst. Beim Maibaum ist es genauso.' : S.R.name === '13 Uhr' ? '<b>20 m.</b> Die Sonne steht höher, der Schatten ist nur noch zwei Drittel so lang wie der Baum.' : '<b>Rund 44,7 m.</b> Am späten Nachmittag wird der Schatten um die Hälfte länger als der Baum.'
};
