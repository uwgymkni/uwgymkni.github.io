/* Schneiden und Legen: gerade Schnitte durch konvexe Vielecke, Teile verschieben und in Vierteldrehungen drehen. Einheit ist ein Kästchen.
   shortcut: nur konvexe Teile, für eingeschnittene Formen bräuchte teile() mehrere Schnittstrecken je Teil */
window.MESSER = (() => {
  'use strict';
  const E = 1e-6, dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), kreuz = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const flaeche = P => Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
  const mitte = P => { let a = 0, x = 0, y = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length], k = p[0] * q[1] - q[0] * p[1]; a += k; x += (p[0] + q[0]) * k; y += (p[1] + q[1]) * k; }); return [x / 3 / a, y / 3 / a]; };
  /* Wo die Gerade durch a und b den Rand trifft. t: Lage auf der Strecke a–b */
  function treffer(P, a, b) { const L = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], u = kreuz(a, b, p), v = kreuz(a, b, q); if (Math.abs(u) < E) L.push({ p, i, t: 0 }); else if (u * v < -E * E && Math.abs(v) > E) { const f = u / (u - v); L.push({ p: [p[0] + f * (q[0] - p[0]), p[1] + f * (q[1] - p[1])], i, t: 0 }); } }); const d2 = dist(a, b) ** 2; L.forEach(h => { h.t = ((h.p[0] - a[0]) * (b[0] - a[0]) + (h.p[1] - a[1]) * (b[1] - a[1])) / d2; }); return L.sort((x, y) => x.t - y.t); }
  /* Punkte am Rand, an denen ein Schnitt gern sitzt: Ecken, Kantenmitten, Kästchen und halbe Kästchen */
  function fang(p, T, r = .34) { let b = null, d = r; const nimm = (q, z = 0) => { const e = dist(p, q) + z; if (e < d) { d = e; b = q; } }; for (const { P } of T) P.forEach((u, i) => { const v = P[(i + 1) % P.length]; nimm(u, -.12); nimm([(u[0] + v[0]) / 2, (u[1] + v[1]) / 2], -.06); for (const j of [0, 1]) if (Math.abs(u[j] - v[j]) < E) { const w = [0, 0]; w[j] = u[j]; w[1 - j] = Math.round(p[1 - j] * 2) / 2; if (w[1 - j] >= Math.min(u[1 - j], v[1 - j]) - E && w[1 - j] <= Math.max(u[1 - j], v[1 - j]) + E) nimm(w); } }); return b || p; }
  /* Schneidet alle Teile, die der Strich ganz durchquert */
  function schneide(T, a, b) {
    if (dist(a, b) < .5) return null; const durch = (P, a, b, r) => { const H = treffer(P, a, b); if (H.length < 2) return null; const x = H[0], y = H[H.length - 1], l = dist(a, b); return dist(x.p, y.p) > .15 && x.t > -r / l && y.t < 1 + r / l ? [x, y] : null; };
    const W = T.map(t => durch(t.P, a, b, .45)).filter(Boolean); if (!W.length) return null; const alle = W.flat().sort((x, y) => x.t - y.t); a = fang(alle[0].p, T); b = fang(alle[alle.length - 1].p, T); if (dist(a, b) < .15) return null; let n = 0;
    const R = T.flatMap(t => { const h = durch(t.P, a, b, .05); if (!h) return [t]; const l = [], r = []; t.P.forEach((p, i) => { const q = t.P[(i + 1) % t.P.length], u = kreuz(a, b, p), v = kreuz(a, b, q); if (u >= -E) l.push(p); if (u <= E) r.push(p); if (u * v < 0 && Math.abs(u) > E && Math.abs(v) > E) { const f = u / (u - v), s = [p[0] + f * (q[0] - p[0]), p[1] + f * (q[1] - p[1])]; l.push(s); r.push(s); } }); if (l.length < 3 || r.length < 3 || flaeche(l) < .02 || flaeche(r) < .02) return [t]; n++; return [{ ...t, P: l }, { ...t, P: r }]; });
    return n ? { T: R, a, b } : null;
  }
  const schieb = (t, x, y) => ({ ...t, P: t.P.map(p => [p[0] + x, p[1] + y]) }), dreh = t => { const m = mitte(t.P); return { ...t, P: t.P.map(p => [m[0] - (p[1] - m[1]), m[1] + (p[0] - m[0])]) }; };
  /* Rastet an Ecken anderer Teile ein, sonst am Raster */
  function raste(t, andere, r = .5) { let d = r, z = [0, 0]; const nimm = (p, q, mal) => { const e = dist(p, q) * mal; if (e < d) { d = e; z = [q[0] - p[0], q[1] - p[1]]; } }; for (const p of t.P) { for (const o of andere) for (const q of o.P) nimm(p, q, .6); nimm(p, p.map(Math.round), 1); } return schieb(t, ...z); }
  /* Gemeinsame Fläche zweier konvexer Teile */
  const gemeinsam = (A, B) => { let Q = A; const s = Math.sign(B.reduce((a, p, i) => a + p[0] * B[(i + 1) % B.length][1] - B[(i + 1) % B.length][0] * p[1], 0)); for (let i = 0; i < B.length && Q.length; i++) { const a = B[i], b = B[(i + 1) % B.length], R = []; Q.forEach((p, j) => { const q = Q[(j + 1) % Q.length], u = kreuz(a, b, p) * s, v = kreuz(a, b, q) * s; if (u >= 0) R.push(p); if (u * v < 0) { const f = u / (u - v); R.push([p[0] + f * (q[0] - p[0]), p[1] + f * (q[1] - p[1])]); } }); Q = R; } return Q.length > 2 ? flaeche(Q) : 0; };
  /* Liegen alle Teile lückenlos als Rechteck? Liefert [Länge, Breite] */
  function rechteck(T) {
    const L = T.flatMap(t => t.P).sort((a, b) => a[0] - b[0] || a[1] - b[1]), halb = L => { const H = []; for (const p of L) { while (H.length > 1 && kreuz(H[H.length - 2], H[H.length - 1], p) <= E) H.pop(); H.push(p); } H.pop(); return H; }, h = [...halb(L), ...halb([...L].reverse())]; let H = []; h.forEach(p => { if (!H.length || dist(p, H[H.length - 1]) > .06) H.push(p); }); if (H.length > 1 && dist(H[0], H[H.length - 1]) < .06) H.pop();
    H = H.filter((p, i) => { const a = H[(i + H.length - 1) % H.length], b = H[(i + 1) % H.length]; return Math.abs(kreuz(a, p, b)) / dist(a, b) > .06; }); if (H.length !== 4) return null;
    for (let i = 0; i < 4; i++) { const a = H[i], b = H[(i + 1) % 4], c = H[(i + 2) % 4]; if (Math.abs((a[0] - b[0]) * (c[0] - b[0]) + (a[1] - b[1]) * (c[1] - b[1])) / dist(a, b) / dist(b, c) > .02) return null; }
    const S = T.reduce((s, t) => s + flaeche(t.P), 0); if (Math.abs(flaeche(H) - S) > .012 * S) return null; for (let i = 0; i < T.length; i++) for (let j = 0; j < i; j++) if (gemeinsam(T[i].P, T[j].P) > .03) return null; return [dist(H[0], H[1]), dist(H[1], H[2])].sort((a, b) => b - a);
  }
  /* Aufgaben. art k: b Bleche (6 mal 4 Kästchen) für n Kinder. art r: Rechteck, q: Quadrat */
  const AUF = [
    { k: 1, art: 'k', b: 1, n: 4, min: 2, t: 'Ein Blech Kuchen für vier Kinder', w: 'Teilt gerecht. Müssen alle Stücke gleich aussehen?', tip: 'Schneide zuerst in die Hälfte. Jede Hälfte dann noch einmal.' },
    { k: 1, art: 'k', b: 3, n: 4, min: 2, t: 'Drei Bleche für vier Kinder', w: 'Jedes Kind soll gleich viel bekommen.', tip: 'Zwei Bleche halbieren. Dann hat jedes Kind schon die Hälfte. Und das dritte?' },
    { k: 1, art: 'k', b: 2, n: 3, min: 2, t: 'Zwei Bleche für drei Kinder', w: 'Wie viel vom Blech bekommt jedes?', tip: 'Ein Kind bekommt weniger als ein ganzes Blech. Schneide von jedem Blech gleich viel weg.' },
    { k: 2, art: 'r', P: [[2, 7], [9, 7], [12, 2], [5, 2]], t: 'Parallelogramm', w: 'Mach ein Rechteck daraus. Kein Stück darf übrig bleiben.', tip: 'Schneide von einer oberen Ecke gerade hinunter und schieb das Dreieck auf die andere Seite.' },
    { k: 2, art: 'r', P: [[2, 8], [12, 8], [6, 2]], t: 'Dreieck', w: 'Mach ein Rechteck daraus. Kein Stück darf übrig bleiben.', tip: 'Schneide auf halber Höhe quer durch. Das kleine Dreieck oben noch einmal teilen.' },
    { k: 2, art: 'r', P: [[2, 7], [12, 7], [9, 3], [4, 3]], t: 'Trapez', w: 'Mach ein Rechteck daraus. Kein Stück darf übrig bleiben.', tip: 'Schneide links und rechts von der Mitte der schrägen Seite gerade hinunter. Dreh die kleinen Dreiecke nach oben.' },
    { k: 2, art: 'r', P: [[2, 5], [5, 2], [11, 5], [5, 8]], t: 'Deltoid', w: 'Mach ein Rechteck daraus. Kein Stück darf übrig bleiben.', tip: 'Schneide entlang der langen Diagonale. Dann hast du zwei Dreiecke.' },
    { k: 2, art: 'k', b: 5, n: 6, min: 3, t: 'Fünf Bleche für sechs Kinder', w: 'Mit wie wenigen Schnitten geht es?', tip: 'Schneide von jedem Blech ein Sechstel ab. Wer bekommt die fünf Sechstel?' },
    { k: 3, art: 'r', P: [[2, 5], [7, 2], [12, 5], [7, 8]], t: 'Raute', w: 'Mach ein Rechteck daraus. Es gibt mehrere Wege.', tip: 'Schneide entlang beider Diagonalen. Vier gleiche Dreiecke.' },
    { k: 3, art: 'r', P: [[2, 8], [8, 8], [8, 5], [5, 2], [2, 5]], t: 'Haus mit Giebel', w: 'Mach ein Rechteck daraus. Kein Stück darf übrig bleiben.', tip: 'Schneide zuerst das Dach ab. Aus dem Dach wird ein flaches Rechteck, so breit wie das Haus.' },
    { k: 3, art: 'r', P: [[2, 7], [13, 7], [8, 3], [5, 3]], t: 'Schiefes Trapez', w: 'Mach ein Rechteck daraus. Kein Stück darf übrig bleiben.', tip: 'Nimm bei beiden schrägen Seiten die Mitte und schneide gerade hinunter.' },
    { k: 4, art: 'q', Q: [4, 3], t: 'Aus zwei Quadraten wird eines', w: 'Schneide so, dass alle Teile zusammen ein einziges Quadrat ergeben.', tip: 'Geh unten von links 3 Kästchen nach rechts. Schneide von dort zur linken oberen Ecke und zur rechten oberen Ecke. Dann nur noch schieben, nicht drehen.' },
    { k: 4, art: 'q', Q: [3, 3], t: 'Zwei gleiche Quadrate', w: 'Mach aus beiden ein einziges Quadrat. Wie lang ist seine Seite?', tip: 'Schneide jedes Quadrat entlang einer Diagonale.' },
    { k: 4, art: 'q', Q: [4, 2], t: 'Großes und kleines Quadrat', w: 'Geht es auch hier? Suche denselben Schnitt.', tip: 'Geh unten von links so weit, wie das kleine Quadrat breit ist. Von dort zu den zwei oberen Ecken außen.' }
  ];
  return { flaeche, mitte, schneide, schieb, dreh, raste, rechteck, gemeinsam, AUF };
})();
