/* Lernmodule 2 bis 4: selbst tun statt zusehen, und „Noch eine!“ bei Aufträgen mit mehreren Lösungen. Lädt modul.js.
   Ergänzt die Stationen (SC) erst im Browser. So bleiben die Moduldateien, wie sie aus den Werkstätten kommen, und der Knopf bleibt als zweiter Weg.
   Baut ein Modul eine dieser Stationen um, hier nachsehen. Prüfung: quellen/hand_test.py */
(() => {
  'use strict';
  if (typeof SC === 'undefined' || typeof buehne !== 'function') return;
  const M = +location.pathname.match(/([234])-lernen/)[1], P = Math.PI, zw = (x, a, b) => Math.min(b, Math.max(a, x)), abst = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const st = id => SC.find(s => s.k + '.' + s.i === id), lehrer = () => typeof D === 'object' && D.m === 'l';
  /* Animationen melden sich am Ende nicht beim Auftrag. Ohne das bleibt „Leg es um“ nach dem Knopf offen */
  const melde = a => { if (!a || a._hand) return a; const go = a.go; a._hand = 1; a.go = (z, ms, f) => go(z, ms, f || a.commit); return a; }, B0 = buehne;
  /* Von der Station in die Werkstatt: dasselbe, aber selbst gebaut */
  const WERK = { 2: { '7.2': ['Selbst verknoten', 'knoten.html#2'], '9.2': ['Mit dem Messer', 'messer.html#2-1'], '9.3': ['Mit dem Messer', 'messer.html#2-2'], '9.4': ['Mit dem Messer', 'messer.html#2-3'] }, 3: { '5.1': ['Selbst verknoten', 'knoten.html#3'], '7.1': ['Mit dem Messer', 'messer.html#3-1'], '7.2': ['Mit dem Messer', 'messer.html#3-2'] }, 4: { '5.1': ['Selbst verknoten', 'knoten.html#4'], '2.1': ['Mit dem Messer', 'messer.html#4-1'] } }[M];
  const werk = sc => { const w = sc && WERK[sc.k + '.' + sc.i], n = document.querySelector('[data-a="ov:heft"]'); if (!w || !n || n.parentNode.querySelector('.us-werk')) return; const b = document.createElement('button'); b.type = 'button'; b.className = n.className + ' us-werk'; b.textContent = w[0]; b.onclick = () => { location.href = '/unterstufe/werkstatt/' + w[1]; }; n.after(b); };
  window.buehne = function (h, sc, o) { setTimeout(werk, 0, sc); return melde(B0(h, sc, o)); };
  /* Beim Erklären in Schritten nur dort, wo das Kind auch den Knopf drücken dürfte */
  const zeigen = a => !a || !(a.stumm || a.deck || a.nur && !a.nur.some(n => String(n).length > 3));
  /* f(x, y, s, arg, api), einerlei in welcher Reihenfolge das Modul übergibt */
  const zug = (sc, n, f) => { (sc.drag = sc.drag || {})[n] = (x, y, s, p, q) => M === 2 ? f(x, y, s, q, p) : f(x, y, s, p, q); };
  const los = (sc, n, f) => { const alt = sc.los; sc.los = (m, s, a) => m === n ? f(s, a) : alt && alt(m, s, a); };
  const mal = (sc, f) => { const alt = sc.draw; sc.draw = (s, a) => f(s, a, alt); };
  /* Beim Auftragswechsel verschwindet, was von Hand verschoben war. Jeder Regler räumt es auch weg */
  const leer = (sc, k) => { sc.miss.forEach(m => { if (m[2]) m[2] = { ...m[2], [k]: null }; if (m[4]) m[4] = { ...m[4], [k]: null }; }); (sc.vor || []).forEach(v => { v[1] = { ...v[1], [k]: null }; }); const n = sc.neu; sc.neu = (s, ...r) => { s[k] = null; n && n(s, ...r); }; };
  const tipp = (sc, j, t) => { if (sc && sc.miss[j]) { if (!j) sc._t0 = sc.miss[0][3]; sc.miss[j][3] = t; } };
  /* Wo der Finger aufgesetzt hat. Die Bühne meldet erst die Bewegung, und die kann schon ein Stück weiter sein */
  let auf0 = [0, 0]; document.addEventListener('pointerdown', e => { const v = bu && bu.svg; if (!v || !v.contains(e.target)) return; const m = v.getScreenCTM().inverse(); auf0 = [e.clientX * m.a + m.e, e.clientY * m.d + m.f]; }, true);
  const spur = Q => `<polyline points="${Q.map(q => q.map(v => v.toFixed(1)).join()).join(' ')}" style="fill:none;stroke:currentColor;stroke-width:4;stroke-linecap:round;stroke-dasharray:2 11;opacity:.42;pointer-events:none"/>`;
  const gr = (n, s, zusatz = '') => `<g data-h="${n}" style="cursor:grab" ${zusatz}>${s}</g>`, flaeche = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff0"/>`;

  /* Griff auf einer Bahn: Der Finger führt die Bewegung, die sonst der Knopf ablaufen lässt. pos(s, z, arg) ist der Ort beim Fortschritt z */
  function bahn(id, key, pos, { wenn = () => 1, arten = () => [0], halt } = {}) {
    const sc = st(id); if (!sc) return; const nah = (x, y, s, a) => { let b = 0, d = 1e9; for (let z = 0; z <= 1.0001; z += .02) { const e = abst([x, y], pos(s, z, a)); if (e < d) { d = e; b = z; } } return zw(+b.toFixed(2), 0, 1); };
    mal(sc, (s, a, alt) => { let o = alt(s, a); if (!zeigen(a) || !wenn(s)) return o; for (const i of arten(s)) o += (s[key] < .02 ? spur(Array.from({ length: 25 }, (_, j) => pos(s, j / 24, i))) : '') + X.h(...pos(s, s[key], i), 'hb:' + i); return o; });
    zug(sc, 'hb', (x, y, s, a) => { const z = nah(x, y, s, isNaN(a) ? a : +a); s[key] = halt && halt(s) ? Math.min(z, .12) : z; });
    los(sc, 'hb', (s, a) => { if (halt && s[key] && halt(s)) { halt(s, a); return a.go({ [key]: 0 }, 200); } a.go({ [key]: s[key] >= .5 ? 1 : 0 }, 260); });
    return sc;
  }
  /* Drehen um den Mittelpunkt einer Seite. m(s): Mittelpunkt, p(s): Ecke, r: 1 mit der Uhr */
  const dreh = (id, key, m, p, { r = 1, wenn } = {}) => bahn(id, key, (s, z) => { const c = m(s), q = p(s), d = abst(c, q), f = Math.min(1, 165 / d), w = r * P * z, x = (q[0] - c[0]) * f, y = (q[1] - c[1]) * f; return [c[0] + x * Math.cos(w) - y * Math.sin(w), c[1] + x * Math.sin(w) + y * Math.cos(w)]; }, { wenn });

  /* Echte Einzelteile: Das Stück selbst wird gezogen, bleibt liegen, wo man es hinlegt, und rastet am richtigen Platz ein */
  function stueck(id, key, muster, ziel, wenn = () => 1) {
    const sc = st(id); if (!sc) return; leer(sc, '_o');
    mal(sc, (s, a, alt) => {
      if (s[key] > 0 && s[key] < 1) s._o = null; const o = alt(s, a); if (!zeigen(a) || !wenn(s) || s[key] > 0 && s[key] < 1) return o; let da = 0;
      return o.replace(muster, t => da++ ? t : gr('stk:0', t, s._o ? `transform="translate(${s._o})"` : ''));
    });
    zug(sc, 'stk', (x, y, s) => { if (!s._o) { const z = s[key] === 1 ? ziel(s) : [0, 0]; s[key] = 0; s._o = z; s._g = null; } if (!s._g || s._g.n !== auf0) { s._g = [auf0[0] - s._o[0], auf0[1] - s._o[1]]; s._g.n = auf0; } s._o = [x - s._g[0], y - s._g[1]]; });
    los(sc, 'stk', s => { if (!s._o) return; const e = abst(s._o, ziel(s)); if (e < 42) { s._o = null; s[key] = 1; klang.tap(); } else if (abst(s._o, [0, 0]) < 24) s._o = null; });
    return sc;
  }
  /* Umfüllen: Gefäß über das andere ziehen und loslassen */
  function giess(id, von, nach, wenn) {
    const sc = st(id); if (!sc) return; leer(sc, '_g');
    mal(sc, (s, a, alt) => { let o = alt(s, a); if (!zeigen(a) || !wenn(s) || s.n > 2.9 || s.n % 1) return o; const p = s._g || von(s); if (!s._g) o += spur([von(s), [(von(s)[0] + nach(s)[0]) / 2, Math.min(von(s)[1], nach(s)[1]) - 60], nach(s)]); else o += X.p([[p[0] - 34, p[1] - 70], [p[0] + 34, p[1] - 70], [p[0], p[1] - 14]], 'fb2 si w4'); return o + X.h(...p, 'gi:0'); });
    zug(sc, 'gi', (x, y, s) => { s._g = [x, y]; });
    los(sc, 'gi', (s, a) => { const p = s._g; s._g = null; if (p && Math.abs(p[0] - nach(s)[0]) < 130) a.go({ n: Math.round(s.n) + 1 }, 900); });
    return sc;
  }

  if (M === 2) {
    let sc = bahn('1.2', 'z', (s, z, i) => [i ? 675 - 205 * z : 225 + 205 * z, 60], { arten: () => [0, 1] }); tipp(sc, 0, 'Zieh einen Stapel in die Mitte. Volle Reihen bleiben voll.');
    bahn('5.1', 'l', (s, z) => { const y = 392 - 300 * s.a / s.b + 14; return [135 + 540 * z, y + (200 - y) * z - 70 * Math.sin(P * z)]; }, { wenn: s => s.N > 1, halt: (s, a) => { const n = s.N % s.b || s.N % s.d; if (n && a) { a.say('Die Teile passen noch nicht auf die Skala. Such einen Nenner, der für beide aufgeht.', 'denkt'); klang.no(); } return n; } });

    /* 6.1: Jede Ecke wird für sich abgerissen und an die Linie gelegt */
    sc = st('6.1'); if (sc) {
      leer(sc, '_w'); const Z0 = [450, 480], ec = s => { const { A, B, C } = s, t = dreieck(A, B, C); let w = 0; return [[A, B, C, 'fko'], [B, C, A, 'fpe'], [C, A, B, 'fgo']].map(([p, q, r, f], i) => { const a1 = -Math.atan2(q[1] - p[1], q[0] - p[0]), a2 = -Math.atan2(r[1] - p[1], r[0] - p[0]); let d = a2 - a1; while (d > P) d -= 2 * P; while (d < -P) d += 2 * P; const lo = d > 0 ? a1 : a1 + d, W = Math.abs(d); let z = w - lo; while (z > P) z -= 2 * P; while (z < -P) z += 2 * P; w += W; return { p, f, lo, W, z, g: t.r[i] }; }); };
      mal(sc, (s, a, alt) => {
        if (s.e > 0) s._w = null; if (!zeigen(a) || s.e > 0) return alt(s, a); const E = ec(s), w = s._w || [];
        let o = alt(s, a), ob = ''; E.forEach((e, i) => {
          const fass = r => `<path d="${X.bog(...e.p, r, e.lo, e.lo + e.W)}L${X.bog(...e.p, 27, e.lo + e.W, e.lo).slice(1)}Z" fill="#fff0"/>`;
          if (!w[i]) { o += X.d(X.bog(...e.p, 104, e.lo, e.lo + e.W), 'k no da') + gr('ecke:' + i, fass(108)); return; }
          const q = w[i] === 1 ? 1 : 1 - Math.min(1, abst(w[i], Z0) / 330), c = w[i] === 1 ? Z0 : w[i], g = e.lo + e.z * q; o += X.sek(...e.p, 105, e.lo, e.lo + e.W, 'fwe') + X.d(X.bog(...e.p, 105, e.lo, e.lo + e.W), 'k no da'); const r = 104 + 4 * q;
          ob += gr('ecke:' + i, X.sek(...c, r, g, g + e.W, 'k4 ' + e.f) + X.t(c[0] + r * .66 * Math.cos(g + e.W / 2), c[1] - r * .66 * Math.sin(g + e.W / 2) + 8, e.g + '°', 19));
        });
        return o + (w.some(Boolean) ? X.l(200, 480, 700, 480, 'k4 kg') : '') + ob;
      });
      zug(sc, 'ecke', (x, y, s, i, a) => { s._w = s._w || []; s._w[i] = [zw(x, 40, 860), zw(y, 60, 500)]; });
      los(sc, 'ecke', s => { const w = s._w; if (!w) return; for (let i = 0; i < 3; i++) if (w[i] && w[i] !== 1) { if (abst(w[i], Z0) < 115) { w[i] = 1; klang.tap(); } else if (abst(w[i], [s.A, s.B, s.C][i]) < 45) w[i] = null; } if ([0, 1, 2].every(i => w[i] === 1)) { s._w = null; s.e = 1; } });
      for (const k of 'ABC') { const f = sc.drag[k]; sc.drag[k] = (x, y, s, ...r) => { s._w = null; f(x, y, s, ...r); }; }
      tipp(sc, 0, 'Zieh eine Ecke bei der Gradzahl weg und leg sie unten an die Linie.'); tipp(sc, 3, 'Leg alle drei Ecken an die Linie. Wird sie wieder gerade?');
    }

    /* 6.2: Die Stäbe werden an den Enden geklappt, bis sie einander treffen */
    sc = st('6.2'); if (sc) {
      const u = 40, y0 = 440, fuss = s => [450 - s.c * u / 2, 450 + s.c * u / 2], ende = (s, i, f) => { const L = (i ? s.a : s.b) * u; return [fuss(s)[i] + (i ? -1 : 1) * L * Math.cos(f), y0 - L * Math.sin(f)]; };
      const auf = (s, i) => { const L = (i ? s.a : s.b) * u, x = fuss(s)[i], r = i ? 880 - x : x - 20; return Math.min(2.4, Math.acos(zw(-r / L, -1, 1))); }, zu = s => { const { a, b, c } = s; if (a + b > c && a + c > b && b + c > a) return [Math.acos((b * b + c * c - a * a) / (2 * b * c)), Math.acos((a * a + c * c - b * b) / (2 * a * c))]; return [a >= b + c ? P : 0, b >= a + c ? P : 0]; };
      const neben = (x, p) => { const dx = p[0] - x, dy = p[1] - y0, l = Math.hypot(dx, dy) || 1, r = dx < 0 ? 1 : -1; return [(x + p[0]) / 2 - r * dy / l * 44, (y0 + p[1]) / 2 + r * dx / l * 30 + 8]; }, stab = (x, y, p, k) => `<line x1="${x}" y1="${y}" x2="${p[0]}" y2="${p[1]}" stroke="#1d2145" stroke-width="19" stroke-linecap="round"/><line x1="${x}" y1="${y}" x2="${p[0]}" y2="${p[1]}" stroke="${k}" stroke-width="13" stroke-linecap="round"/>`;
      leer(sc, '_f'); sc.neu = s => { if (s.l === 1 || !s._f) { s.l = 1; s._f = null; } else s._f = s._f.map((f, i) => Math.min(f, auf(s, i))); };
      mal(sc, (s, a, alt) => {
        if (s.l > 0) s._f = null; if (s.l > 0 && s.l < 1) return alt(s, a); if (s.l === 1) { const f = zu(s), o = alt(s, a); return zeigen(a) ? o + X.h(...ende(s, 0, f[0]), 'stab:0', 'fpe') + (s.ok ? '' : X.h(...ende(s, 1, f[1]), 'stab:1', 'fko')) : o; }
        alt(s, a); const f = s._f = s._f || [auf(s, 0), auf(s, 1)], [x0, x1] = fuss(s), Q = ende(s, 0, f[0]), q = ende(s, 1, f[1]);
        return X.d(X.bog(x0, y0, s.b * u, -.02, P * .95), 'k no kp da') + X.d(X.bog(x1, y0, s.a * u, .05 * P, P + .02), 'k no kr da') + stab(x0, y0, [x1, y0], '#f0bd55') + stab(x0, y0, Q, '#4fb0b4') + stab(x1, y0, q, '#ef8370') + X.c(x0, y0, 7, 'fti') + X.c(x1, y0, 7, 'fti')
          + X.t(x0 - 26, y0 + 12, 'A', 26) + X.t(x1 + 26, y0 + 12, 'B', 26) + X.t(450, y0 + 36, 'c = ' + s.c, 22) + X.t(...neben(x0, Q), 'b = ' + s.b, 22, 'tp2') + X.t(...neben(x1, q), 'a = ' + s.a, 22, 'tr') + X.h(...Q, 'stab:0', 'fpe') + X.h(...q, 'stab:1', 'fko');
      });
      zug(sc, 'stab', (x, y, s, i) => { i = +i; if (s.l === 1) { s._f = zu(s); s.l = 0; } const m = fuss(s)[i]; let f = Math.atan2(y0 - y, i ? m - x : x - m); if (f < -P / 2) f = P; s._f[i] = zw(f, 0, 2.9); });
      los(sc, 'stab', s => { if (!s._f) return; const p = ende(s, 0, s._f[0]), q = ende(s, 1, s._f[1]), geht = s.a + s.b > s.c && s.a + s.c > s.b && s.b + s.c > s.a; if (geht ? abst(p, q) < 30 : p[1] > 425 && q[1] > 425) { s.l = 1; klang.tap(); } });
      sc.miss[0][2].l = 0; tipp(sc, 0, 'Erst die Längen einstellen, dann die Enden zueinander ziehen.'); if (bu && bu.sc === sc && !lehrer()) bu.s.l = 0;
    }

    sc = stueck('9.2', 't', /<polygon points="[^"]*" class="k4 fko"\/>/, s => [Math.sign(s.v) * s.g * 42, 0], s => s.v); if (sc) { const f = sc.drag.v; sc.drag.v = (x, y, s, ...r) => { s._o = null; f(x, y, s, ...r); }; }
    tipp(sc, 1, 'Zieh das rote Dreieck auf die andere Seite.');
    sc = dreh('9.3', 't', s => [220 + (s.c + s.p) * 21, 478 - s.h * 21], () => [220, 478], { wenn: s => !s.m }); tipp(sc, 0, 'Zieh den Griff links im Bogen nach oben.');
    sc = dreh('9.4', 't', s => s.m ? (l => [l + s.p * 20, 280 + s.f * 10])(450 - s.e * 20) : [50 + (s.a + s.c + 1) * 20, 440 - s.h * 20], s => s.m ? [450 - s.e * 20, 280 + s.f * 20] : [50, 440]); tipp(sc, 0, 'Zieh den Griff im Bogen herum.'); tipp(sc, 2, 'Zieh den Griff unten links nach innen.');

    /* 11.1: Beim Ausgleichen wandert Block für Block von einem Turm zum anderen */
    sc = st('11.1'); if (sc) {
      leer(sc, '_u'); const u = 29, xi = i => 80 + i * 110, hand = s => !s.m && !s._h && s.t < .02, ui0 = sc.ui; sc.st._h = 1; sc.miss.forEach((m, j) => { if (m[2]) m[2]._h = j === 1 ? 1 : 0; }); if (bu && bu.sc === sc) bu.s._h = lehrer() ? 1 : 0;
      sc.ui = s => { const U = ui0(s); return s.m ? U : [U[0], ['seg', '_h', [[0, 'Blöcke umlegen'], [1, 'Höhe ändern']]], ...U.slice(1)]; };
      mal(sc, (s, a, alt) => {
        if (s.t > 0) s._u = s._z = null; if (!zeigen(a) || !hand(s)) return alt(s, a); const { mw } = a.k(), v = s._u || s.d; let o = ''; for (let i = 0; i <= 12; i += 2) o += X.l(60, 462 - i * u, 850, 462 - i * u, 'gr') + X.t(50, 468 - i * u, i, 17, '', 'end');
        v.forEach((n, i) => { const w = n - (s._z && s._z.i === i ? 1 : 0); let t = ''; for (let k = 0; k < w; k++) t += X.r(xi(i), 462 - (k + 1) * u, 74, u, `k ${k >= mw - .001 ? 'fgo' : 'fgr'}`, 4); o += gr('bl:' + i, flaeche(xi(i) - 16, 462 - Math.max(w, 1) * u - 22, 106, Math.max(w, 1) * u + 22) + t) + X.t(xi(i) + 37, 492, w, 22); });
        o += X.l(60, 462 - mw * u, 860, 462 - mw * u, 'k4 kr da') + X.t(866, 462 - mw * u - 9, 'Mittelwert', 17, 'tr', 'end') + X.l(60, 462, 860, 462, 'k4'); return o + (s._z ? X.r(s._z.x - 37, s._z.y - u / 2, 74, u, 'k4 fgo', 4) : '');
      });
      zug(sc, 'bl', (x, y, s, i) => { s._u = s._u || [...s.d]; if (s._u[i]) s._z = { i: +i, x, y }; });
      los(sc, 'bl', (s, a) => { const z = s._z, v = s._u; s._z = null; if (!z) return; const j = zw(Math.round((z.x - 117) / 110), 0, 6); v[z.i]--; v[j]++; klang.tap(); const h = Math.max(...v), t = Math.min(...v); if (h === t) { s._u = null; s.t = 1; } else if (h - t === 1 && a.k().mw % 1) { a.say('Näher geht es mit ganzen Blöcken nicht. Der Rest wird geteilt.', 'zeigt'); s._u = null; a.go({ t: 1 }, 900); } });
      tipp(sc, 0, 'Zieh einen Block von oben auf einen niedrigen Turm.'); const D0 = sc.drag.d; sc.drag.d = (x, y, s, ...r) => { s._u = null; D0(x, y, s, ...r); };
    }
  }

  if (M === 3) {
    /* 3.3 und die anderen KlaPuStri-Stationen: Das Zeichen „hoch“ lag genau auf der Hochzahl. Jetzt ist die Hochzahl selbst der gelbe Knopf */
    if (typeof KE === 'object') { const z0 = KE.zeile; KE.zeile = (L, y, x, akt) => { let nach = ''; return z0(L, y, x, akt).replace(/<g data-t="z:(\d+)"><circle cx="([\d.]+)" cy="([\d.]+)"[^>]*\/><text[^>]*>hoch<\/text><\/g>/g, (t, i, a, b) => { nach += X.tp('z', i, `<circle cx="${+a + 10}" cy="${+b + 6}" r="25" fill="#fff0"/>`); return X.c(+a + 10, +b + 6, 18, 'fy'); }) + nach; }; }

    /* 3.2: Kacheln anlegen, Paare wegstreichen, Reihen zusammenschieben */
    let sc = st('3.2'); if (sc) {
      leer(sc, '_o'); leer(sc, '_k'); const K = (x, y, c, op = 1) => `<g opacity="${op}">${X.r(x, y, 60, 60, c, 4)}${X.t(x + 30, y + 42, 'a', 37, 'tw')}</g>`, links = s => 440 - (s.m + s.n) * 33;
      mal(sc, (s, a, alt) => {
        if (s.z > 0) s._o = s._k = null; if (!zeigen(a) || s.z > 0) return alt(s, a); const { m, n } = s; let o = '';
        if (s.r === 'm') { const x = links(s), p = s._o || [m * 66 + 120, 0]; for (let i = 0; i < m; i++) o += K(x + i * 66, 190, 'fb'); o += X.t(x + m * 33, 160, `a^${m}`, 37, 'tb'); if (!s._o) o += X.t(x + m * 66 + 58, 232, '·', 54); let g = flaeche(-12, 178, n * 66 + 24, 84); for (let i = 0; i < n; i++) g += K(i * 66, 190, 'fv'); return o + gr('kk:0', g + X.t(n * 33, 160, `a^${n}`, 37, 'tv'), `transform="translate(${x + p[0]} ${p[1]})"`) + X.t(500, 350, 'Schieb die violetten Kacheln an die blauen.', 23, 'ts'); }
        o = alt(s, a); if (s.r !== 'd') return o; const x0 = 500 - m * 33, k = s._k || [];
        for (let i = 0; i < n; i++) o += `<g data-h="str:${i}" style="cursor:pointer">${flaeche(x0 + i * 66 - 3, 116, 66, 176)}${k[i] ? X.l(x0 + i * 66 + 6, 176, x0 + i * 66 + 54, 126, 'sr w6') + X.l(x0 + i * 66 + 6, 282, x0 + i * 66 + 54, 232, 'sr w6') : ''}</g>`; return o.replace(/(<text[^>]*>)oben \d+, unten \d+/, `$1${k.some(Boolean) ? `${k.filter(Boolean).length} von ${n} ${n === 1 ? 'Paar' : 'Paaren'} gekürzt` : 'Wisch über jedes Paar aus oben und unten.'}`);
      });
      zug(sc, 'kk', (x, y, s) => { const l = links(s); if (!s._o) { s._o = [s.m * 66 + 120, 0]; s._a = null; } if (!s._a || s._a.n !== auf0) { s._a = [auf0[0] - s._o[0], auf0[1] - s._o[1]]; s._a.n = auf0; } s._o = [x - s._a[0], zw(y - s._a[1], -150, 200)]; });
      los(sc, 'kk', s => { if (s._o && abst(s._o, [s.m * 66, 0]) < 60) { s._o = null; s.z = 1; klang.tap(); } });
      const strich = (x, s) => { const i = Math.floor((x - 500 + s.m * 33) / 66); if (i >= 0 && i < s.n) { s._k = s._k || []; if (!s._k[i]) { s._k[i] = 1; klang.tap(); } } }; zug(sc, 'str', (x, y, s) => strich(x, s)); los(sc, 'str', s => { if (s._k && s._k.filter(Boolean).length === s.n) { s._k = null; s.z = 1; } });
      tipp(sc, 0, 'Zusammen müssen es 7 Kacheln sein. Dann schieb die zweite Gruppe an die erste.'); tipp(sc, 1, 'Oben immer zwei mehr als unten. Wisch dann über jedes Paar.');
    }
    bahn('3.2', 'z', (s, z) => s.r === 'p' ? [500 + s.m * 33 + 36, 205 + s.n * (66 + (1 - z) * 18) / 2 - 20 - 40 * z] : (x => [x + (500 - s.n * 33 + (s.n - 1) * 66 - x) * z + 60, 188 - 60 * z])(500 - s.n * 66 - (1 - z) * s.n * 6 + (s.n - 1) * (132 + (1 - z) * 12)), { wenn: s => s.r === 'p' || s.r === 'q' });
    bahn('4.3', 'a', (s, z) => [560, Math.max(22, 130 - 140 * z)]);
    sc = bahn('6.1', 'z', (s, z) => { const u = 33, A = s.a * u, b = s.b * u, C = A - b; if (s.f === 1) return [90 + A + 28 * z + b, 50 + A + 28 * z + b]; if (s.f === 2) return [90 + A + 70 * z, 80]; const q = zw(z * 2 - 1, 0, 1), t = zw(z * 2, 0, 1), cx = 90 + C / 2, cy = 50 + C + b / 2; return [cx + (90 + A + b / 2 - cx) * q, cy + (50 + C / 2 - cy) * q - Math.sin(q * P) * 30 + t * (1 - q) * 24]; });
    tipp(sc, 0, 'Stell a = 5 und b = 2 ein. Dann zieh das gelbe Eck weg.');

    /* 6.2: Streifen für Streifen hinunterlegen, bis rechts und unten gleich viele sind */
    sc = st('6.2'); if (sc) {
      leer(sc, '_u'); const u = 22, x = 170, X0 = 90, Y0 = 60;
      mal(sc, (s, a, alt) => {
        if (s.z > 0) { s._u = s._z = null; } const o = alt(s, a); if (!zeigen(a) || s.z > 0) return o; const n = s._u || 0, z = s._z, re = s.k - n - (z && !z.un ? 1 : 0), un = n - (z && z.un ? 1 : 0); let q = X.r(X0, Y0, x, x, 'fb2', 4) + X.t(X0 + x / 2, Y0 + x / 2 + 16, 'x^2', 54), g = flaeche(X0 + x, Y0 - 12, Math.max(1, re) * 24 + 30, x + 24);
        for (let i = 0; i < re; i++) g += X.r(X0 + x + 4 + i * 24, Y0, u, x, 'fg2', 0, 3); q += gr('strf:0', g); g = flaeche(X0 - 12, Y0 + x, x + 24, Math.max(1, un) * 24 + 26); for (let i = 0; i < un; i++) g += X.r(X0, Y0 + x + 4 + i * 24, x, u, 'fo2', 0, 3); if (un) { q += gr('strf:1', g); if (re) q += X.r(X0 + x + 4, Y0 + x + 4, re * 24 - 2, un * 24 - 2, 'f0 ss w2 da'); }
        if (z) q += X.r(z.y > Y0 + x - 10 && z.x < X0 + x + 60 ? z.x - x / 2 : z.x - u / 2, z.y > Y0 + x - 10 && z.x < X0 + x + 60 ? z.y - u / 2 : z.y - x / 2, z.y > Y0 + x - 10 && z.x < X0 + x + 60 ? x : u, z.y > Y0 + x - 10 && z.x < X0 + x + 60 ? u : x, 'fy si w2', 0, 3);
        return q + o.slice(o.search(/<rect x="560"/)).replace('Teil die Streifen auf zwei Seiten auf.', n ? `${s.k - n} rechts, ${n} unten` : 'Leg Streifen nach unten.');
      });
      zug(sc, 'strf', (px, py, s, i) => { if (!s._z) s._z = { un: +i }; s._z.x = px; s._z.y = py; });
      los(sc, 'strf', s => { const z = s._z; s._z = null; if (!z || z.x === undefined) return; const unten = z.y > Y0 + x - 10 && z.x < X0 + x + 60; s._u = zw((s._u || 0) + (unten && !z.un ? 1 : !unten && z.un ? -1 : 0), 0, s.k); klang.tap(); if (s._u === s.k / 2) { s._u = null; s.z = 1; } });
      tipp(sc, 0, 'Zieh Streifen nach unten, bis rechts und unten gleich viele liegen. Dann füll das Eck.');
    }

    sc = stueck('7.1', 'z', /<polygon points="[^"]*" class="[^"]*fy si w2"\/>/, s => [s.a * 34, 0], s => s.f === 'p');
    const u = 34, Pk = (x, y) => [80 + x * u, 330 - y * u]; dreh('7.1', 'z', s => s.f === 'd' ? Pk((s.a + s.v) / 2, s.h / 2) : s.f === 't' ? Pk((s.a + 1 + s.c) / 2, s.h / 2) : Pk((s.a * .35 + s.a) / 2, s.h * .75), s => s.f === 'x' ? Pk(s.a * .35, s.h / 2) : Pk(0, 0), { r: -1, wenn: s => s.f !== 'p' });
    tipp(sc, 0, 'a · h muss 48 sein. Dann zieh den gelben Griff im Bogen herum.');
    sc = giess('13.4', s => [170, 250], s => [450, 220], s => s.v === 'u'); tipp(sc, 0, 'Zieh die Pyramide zum Prisma und lass los. So oft, bis nichts mehr hineinpasst.');
    bahn('13.4', 'z', (s, z) => [330 + 150 * z, 330 + 50 * z], { wenn: s => s.v === 'w' });
  }

  if (M === 4) {
    /* 2.1: der Beweis mit den eigenen Fingern. Ein Dreieck liegt schon richtig, drei wandern */
    let sc = st('2.1'); if (sc) {
      leer(sc, '_p'); const m = s => 500 / (s.a + s.b), Z = s => [[0, 0], [0, s.b], [-s.b, -s.a], [s.a, 0]].map(z => z.map(v => v * m(s)));
      mal(sc, (s, a, alt) => {
        if (s.u > 0) s._p = null; if (!zeigen(a) || s.u > 0 && s.u < 1) return alt(s, a); const p = s._p, los = p && p.some(Boolean), z = Z(s), nr = s.u ? [0, 0, 0, 0] : null; let i = 0; const o = los ? alt({ ...s, u: .021 }, a) : alt(s, a), W = .042; if (nr) return o;
        const Q = []; const rest = o.replace(/<polygon points="[^"]*" class="[^"]*fa si w2"\/>/g, t => { const n = i++; if (!n) return t; const v = p && p[n], b = los ? z[n].map((w, j) => (n === 3 ? 0 : -w * W)) : [0, 0], q = v === 1 ? z[n] : v || [0, 0]; Q.push([v && v !== 1 ? 1 : 0, gr('dr:' + n, t, `transform="translate(${q[0] + b[0]} ${q[1] + b[1]})"`), s._d === n ? t.replace(/class="[^"]*"/, `class="f0 si w4 da" transform="translate(${z[n][0] + b[0]} ${z[n][1] + b[1]})" style="pointer-events:none"`) : '']); return ''; });
        return rest.replace('Die freie Fläche bleibt gleich groß.', 'Es bleibt gleich viel frei.') + Q.sort((x, y) => x[0] - y[0]).map(q => q[2] + q[1]).join('');
      });
      const sag = sc.sag; if (sag) sc.sag = s => s._p && s._p.some(Boolean) ? 'Du schiebst nur. Darum bleibt die freie Fläche gleich groß.' : sag(s);
      zug(sc, 'dr', (x, y, s, n) => { n = +n; s._p = s._p || []; if (s._d !== n) { const v = s._p[n], q = v === 1 ? Z(s)[n] : v || [0, 0]; s._d = n; s._a = [auf0[0] - q[0], auf0[1] - q[1]]; } s._p[n] = [x - s._a[0], y - s._a[1]]; });
      los(sc, 'dr', s => { const n = s._d, v = s._p && s._p[n]; s._d = null; if (!v) return; if (abst(v, Z(s)[n]) < 46) { s._p[n] = 1; klang.tap(); } else if (abst(v, [0, 0]) < 26) s._p[n] = null; if ([1, 2, 3].every(i => s._p[i] === 1)) { s._p = null; s.u = 1; } });
      tipp(sc, 0, 'Zieh drei Dreiecke mit dem Finger dorthin, wo der Rand gestrichelt ist.');
    }
    bahn('3.1', 't', (s, z) => [130 + P * s.d * 90 * z, 470 - s.d * 45]); tipp(st('3.1'), 0, 'Schieb den Kreis nach rechts, bis der rote Faden ganz abgewickelt ist.');
    bahn('3.2', 'u', (s, z) => { const r = s.r * 170 / 3 * Math.min(1, 3.4 / s.r); return [280 + 220 * z, 340 + (500 - r / 2 - 340) * z]; }); tipp(st('3.2'), 0, 'Erst 32 wählen. Dann zieh die Stücke nach rechts auseinander.');
    bahn('10.1', 'u', (s, z) => { const m = 36 + (Math.min(36, 560 / (2 * P * s.r), 330 / (s.h + s.r)) - 36) * z, x = 480 - 310 * z + s.r * m; return [x + (340 + 2 * P * s.r * m * z - x) * Math.min(1, z * 1.6), 520 - s.h * m / 2]; }); tipp(st('10.1'), 0, 'Zieh den Mantel nach rechts, bis er flach liegt.');
    let g = giess('10.2', s => [560, 590 - s.h * 28 * .7], s => [215, 590 - s.h * 28 * .8], () => 1); tipp(g, 0, 'Zieh den Kegel zum Zylinder und lass los. So oft wie nötig.');
    bahn('10.3', 'f', (s, z) => { const S = s.s * 23.4, w = -P / 2 + s.a * P / 180 * (1 - z * .94) / 2; return [325 + S * Math.cos(w), 330 - S * Math.sin(w)]; }); tipp(st('10.3'), 1, 'Stell 180° ein. Dann zieh eine Kante zur anderen.');
  }

  /* ===== Noch eine! Bei diesen Aufträgen gibt es mehrere Lösungen. Geschafft ist geschafft, die zweite ist freiwillig.
     Wer in einer Station zweimal gleich weitergeht, wird dort nicht mehr gefragt ===== */
  const OFFEN = { 2: '1.2.2 1.2.3 1.3.2 1.3.3 1.5.3 2.1.3 2.2.3 2.3.4 4.2.2 5.1.1 5.2.3 6.1.2 6.1.3 6.2.3 6.4.4 7.1.4 9.1.1 9.1.2 9.1.3 9.1.4 9.2.1 9.3.2 9.3.3 9.4.2 9.4.4 10.1.1 10.1.2 11.1.2 11.4.2 11.4.3', 3: '1.3.2 1.3.3 2.1.2 3.2.1 3.2.2 3.2.3 7.1.1 7.1.2 7.1.3 7.2.1 7.2.2 7.2.3 8.1.3 10.2.3 11.1.2 11.1.3 11.2.1 11.2.2 11.2.3 12.1.1 12.1.2 12.1.3 12.2.3', 4: '2.4.2 8.6.1 8.6.2 9.2.2 9.2.3 9.4.3 10.2.2 11.1.1 11.1.2 11.1.3 11.3.2 11.3.3 11.4.2' }[M].split(' ');
  const css = document.createElement('style'); css.textContent = `.us-noch{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:8px;font-weight:600;line-height:1.3}.us-noch>span{flex:1 1 170px}.us-noch .btn{flex:none;font-size:17px}[data-us-zu]{display:none!important}`; document.head.append(css);
  let auf = null; /* { s, gefunden, sig, weiter } gilt für den Auftrag, der gerade offen ist */
  const faul = {}, sig = (sc, s) => JSON.stringify(Object.keys(sc.st).filter(k => k[0] !== '_' && !(sc.tw || []).includes(k) && typeof s[k] !== 'function').map(k => s[k]));
  const wort = (sc, s, a) => { try { const u = (typeof sc.ui === 'function' ? sc.ui(s, a) : sc.ui || []).filter(e => e[0] === 'step' && e[1] in s).map(e => `${e[2]} ${String(s[e[1]]).replace('.', ',').replace('-', '−')}`).join(', '); return u.length < 70 ? u.replace(/<[^>]*>/g, '').replace(/[_^{}]/g, '') : ''; } catch (e) { return ''; } };
  const satz = n => n === 1 ? ['Stimmt!', 'Findest du eine zweite, die sonst niemand hat?'] : n === 2 ? ['Noch eine!', 'Was haben die beiden gemeinsam?'] : [`Schon ${n} verschiedene!`, 'Kannst du erklären, wie du immer neue findest?'];
  function zeig(sc) {
    const h = document.querySelector(M === 2 ? '.auf .on>span' : M === 3 ? '.fuss .auf .bla' : '.akte .auf'); if (!h || !auf) return; document.querySelectorAll('.us-noch').forEach(e => e.remove()); const q = h.querySelector('[data-q]'); if (q) (M === 4 ? q.parentNode : q).dataset.usZu = '';
    const e = document.createElement('span'), [t, f] = satz(auf.L.length); e.className = 'us-noch'; e.setAttribute('role', 'status'); const p = document.createElement('span'), l = auf.L.map(x => x[1]).filter(Boolean); p.innerHTML = `<b>${t}</b> `; p.append(l.length > 1 ? l.join(' · ') + '. ' + f : f); e.append(p);
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ' + (M === 2 ? 'c' : 'v'); b.innerHTML = '<span>Weiter</span>'; b.onclick = x => { x.stopPropagation(); if (!auf) return; const id = sc.k + '.' + sc.i; if (auf.L.length < 2) faul[id] = (faul[id] || 0) + 1; auf.weiter = 1; e.remove(); bu.commit(); }; e.append(b); if (M === 4) { const v = h.querySelector('.pkt'); h.insertBefore(e, v); } else h.append(e); e.scrollIntoView({ block: 'nearest' });
  }
  OFFEN.forEach(x => {
    const [k, i, j] = x.split('.'), sc = st(k + '.' + i), m = sc && sc.miss[j - 1]; if (!m) return; const f = m[1], id = k + '.' + i;
    m[1] = (s, a) => {
      if (auf && auf.m === m && auf.s === s && auf.weiter) { auf = null; return true; }
      if (!f(s, a)) return false; if (lehrer() || (faul[id] || 0) > 1 || !a || a !== bu) return true;
      if (!auf || auf.m !== m || auf.s !== s) auf = { m, s, L: [] }; const g = sig(sc, s); if (auf.L.some(y => y[0] === g)) return false;
      auf.L.push([g, wort(sc, s, a)]); klang.ok(); setTimeout(() => zeig(sc), 0); return false;
    };
  });
  if (bu) { melde(bu); bu.redraw(); werk(bu.sc); const q = document.querySelector('.sprech'); if (q && q.textContent.replace(/\u00a0/g, ' ') === bu.sc._t0) q.textContent = bu.sc.miss[0][3]; }
})();
