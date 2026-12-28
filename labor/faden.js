/* Der Faden: Jede Zeile einer Rechnung zeigt ihre Lösungsmenge auf einer Zahlengeraden, gleiche Lösungen sind verbunden.
   FAD ist das Rechenwerk (Zeilen lesen, Lösungsmengen vergleichen), es wird auch von falle.js benutzt. */
'use strict';
const FAD = (() => {
  const TOL = .006, R = 40, HOCH = '⁰¹²³⁴⁵⁶⁷⁸⁹', F = { sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log, log: Math.log10, abs: Math.abs };
  const norm = s => s.toLowerCase().replace(/[−–]/g, '-').replace(/[·×⋅]/g, '*').replace(/:/g, '/').replace(/[⁰¹²³⁴-⁹]+/g, m => '^' + [...m].map(c => HOCH.indexOf(c)).join('')).replace(/ˣ/g, '^x').replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/≈/g, '=').replace(/√|wurzel/g, 'sqrt').replace(/\|([^|]+)\|/g, 'abs($1)').replace(/π/g, 'pi').replace(/(\d),(\d)/g, '$1.$2').replace(/x_?[12₁₂](?=\s*[=<>])/g, 'x');
  const schoen = s => s.trim().replace(/\s+/g, ' ').replace(/<=/g, '≤').replace(/>=/g, '≥').replace(/\s*(≤|≥|=|<|>|≈)\s*/g, ' $1 ').replace(/\^(\d+)/g, (m, z) => [...z].map(c => HOCH[c]).join('')).replace(/\^x/g, 'ˣ').replace(/\*/g, '·').replace(/sqrt|wurzel/gi, '√').replace(/(\S)\s*\+\s*/g, '$1 + ').replace(/([\dxX²³⁰-⁹ˣ)|])\s*[-–−]\s*/g, '$1 − ').replace(/-/g, '−').replace(/\s*·\s*/g, ' · ').trim();
  function term(q) {
    const t = q.replace(/\s+/g, ''); let i = 0; if (!t) throw 0;
    const E = () => { let a = T(); while (t[i] === '+' || t[i] === '-') { const o = t[i++], b = T(), p = a; a = o === '+' ? x => p(x) + b(x) : x => p(x) - b(x); } return a; };
    const T = () => { let a = U(); for (;;) { const c = t[i]; if (c === '*' || c === '/') { i++; const b = U(), p = a; a = c === '*' ? x => p(x) * b(x) : x => p(x) / b(x); } else if (c && /[0-9a-z(]/.test(c)) { const b = P(), p = a; a = x => p(x) * b(x); } else return a; } };
    const U = () => { if (t[i] === '-') { i++; const a = U(); return x => -a(x); } if (t[i] === '+') { i++; return U(); } return P(); };
    const P = () => { const a = A(); if (t[i] === '^') { i++; const b = U(); return x => Math.pow(a(x), b(x)); } return a; };
    const A = () => { const c = t[i], r = t.slice(i); let m; if (c === '(') { i++; const a = E(); if (t[i++] !== ')') throw 0; return a; } if (m = /^\d+(\.\d+)?/.exec(r)) { i += m[0].length; const v = +m[0]; return () => v; } if (m = /^(sqrt|sin|cos|tan|ln|log|abs)/.exec(r)) { i += m[0].length; const a = t[i] === '(' ? A() : P(), f = F[m[0]]; return x => f(a(x)); } if (r.startsWith('pi')) { i += 2; return () => Math.PI; } if (c === 'x') { i++; return x => x; } if (c === 'e') { i++; return () => Math.E; } throw 0; };
    const e = E(); if (i < t.length) throw 0; return e;
  }
  function lies(s) {
    const q = norm(s), m = /^l\s*=\s*\{(.*)\}$/.exec(q.trim()); let teile;
    if (m) teile = m[1].split(/[;,]/).filter(a => a.trim()).map(a => 'x=' + a); else teile = q.split(/\s*(?:oder|∨|;|,|\sv\s)\s*/).filter(a => a.trim());
    teile = teile.flatMap(a => a.includes('±') ? [a.replace('±', '+'), a.replace('±', '-')] : [a]); if (!teile.length && !m) throw 0;
    const G = teile.map(a => { const k = a.split(/(<=|>=|=|<|>)/); if (k.length !== 3) throw 0; return { f: term(k[0]), g: term(k[2]), r: k[1], fertig: k[0].trim() === 'x' && !/x/.test(k[2]) }; });
    const L = { p: [], v: [] }; G.map(loes).forEach(l => { l.p.forEach(p => { if (!L.p.some(o => Math.abs(o - p) < 1e-6)) L.p.push(p); }); L.v.push(...l.v); }); L.p.sort((a, b) => a - b); return { t: schoen(s), G, L, fertig: G.every(g => g.fertig) };
  }
  const gilt = (g, x) => { const a = g.f(x), b = g.g(x), e = 1e-7 * (1 + Math.abs(a)); return !isFinite(a) || !isFinite(b) ? false : g.r === '=' ? Math.abs(a - b) <= e : g.r === '<' ? a < b - e : g.r === '>' ? a > b + e : g.r === '<=' ? a <= b + e : a >= b - e; };
  function loes(g) {
    const d = x => g.f(x) - g.g(x), n = [], br = [], m0 = d(0), k1 = d(1) - m0; let alle = 0, fin = 0; const lin = [-R, -7.3, 3.1, 19, R].every(x => Math.abs(d(x) - m0 - k1 * x) < 1e-7 * (1 + Math.abs(k1 * x) + Math.abs(m0)));
    if (lin && Math.abs(k1) > 1e-9) { const x = -m0 / k1; if (isFinite(d(x + 0)) || g.r !== '=') n.push(x); }
    else if (!lin) {
      const H = .025, N = 2 * R / H, X = k => +(-R + k * H).toFixed(3), V = []; for (let k = 0; k <= N; k++) { const x = X(k), y = d(x); V.push(y); if (isFinite(y)) { fin++; if (Math.abs(y) < 1e-9 * (1 + Math.abs(g.f(x)))) alle++; } }
      if (alle < fin * .99 || !fin) for (let k = 0; k <= N; k++) {
        const y = V[k], w = V[k + 1]; if (Math.abs(y) < 1e-9) { n.push(X(k)); continue; } if (k === N) break;
        if (isFinite(y) !== isFinite(w)) { let a = X(k), b = X(k + 1); const l = isFinite(y); for (let j = 0; j < 50; j++) { const c = (a + b) / 2; isFinite(d(c)) === l ? a = c : b = c; } const e = l ? a : b; br.push(e); if (Math.abs(d(e)) < 1e-3 && Math.abs(e - Math.round(e * 40) / 40) > 1e-6) n.push(e); }
        else if (y * w < 0 && Math.abs(w) >= 1e-9) { let a = X(k), b = X(k + 1); for (let j = 0; j < 60; j++) { const c = (a + b) / 2; d(c) * y > 0 ? a = c : b = c; } (Math.abs(d(a)) < 1e-5 ? n : br).push((a + b) / 2); }
        else if (k && Math.abs(y) < .01 && Math.abs(y) < Math.abs(V[k - 1]) && Math.abs(y) <= Math.abs(w)) { let a = X(k - 1), b = X(k + 1); for (let j = 0; j < 80; j++) { const c = a + (b - a) / 3, e = b - (b - a) / 3; Math.abs(d(c)) < Math.abs(d(e)) ? b = e : a = c; } if (Math.abs(d((a + b) / 2)) < 1e-10) n.push((a + b) / 2); }
      } else if (g.r.includes('=')) { /* gilt überall, wo beide Seiten definiert sind: an einzelnen Lücken trennen */ const v = [[-1 / 0, 1 / 0, 0, 0]]; V.forEach((y, k) => { if (!isFinite(y)) { const l = v[v.length - 1]; if (l[0] === X(k)) l[0] = X(k); else { l[1] = X(k); v.push([X(k), 1 / 0, 0, 0]); } } }); return { p: [], v: v.filter(w => w[1] > w[0]) }; } else return { p: [], v: [] };
    } else return { p: [], v: gilt(g, 0) ? [[-1 / 0, 1 / 0, 0, 0]] : [] };
    if (g.r === '=') return { p: n, v: [] }; const B = [...n, ...br].sort((a, b) => a - b), K = [-1 / 0, ...B, 1 / 0], v = [], p = [], zu = g.r.length > 1;
    for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1], m = a === -1 / 0 ? (b === 1 / 0 ? 0 : b - 1) : b === 1 / 0 ? a + 1 : (a + b) / 2; if (gilt(g, m)) { const l = v[v.length - 1], ca = zu && n.includes(a), cb = zu && n.includes(b); if (l && l[1] === a && ca) { l[1] = b; l[3] = cb; } else v.push([a, b, ca, cb]); } }
    if (zu) n.forEach(q => { if (!v.some(w => q >= w[0] && q <= w[1])) p.push(q); }); return { p, v };
  }
  const nah = (a, b) => Math.abs(a - b) < Math.max(TOL, 1e-4 * Math.abs(a)), imBand = (L, x) => L.v.some(w => x > w[0] && x < w[1] || x === w[0] && w[2] || x === w[1] && w[3]), drin = (L, x) => L.p.some(p => nah(p, x)) || imBand(L, x);
  const zahl = n => { const r = Math.round(n * 100) / 100; return (Object.is(r, -0) ? '0' : String(r)).replace('.', ',').replace('-', '−'); };
  function stuecke(A, B, lo, hi) { const K = [lo, hi]; [A, B].forEach(L => L.v.forEach(w => [w[0], w[1]].forEach(e => { if (e > lo && e < hi) K.push(e); }))); K.sort((a, b) => a - b); const S = []; for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (b - a < TOL) continue; const m = (a + b) / 2, u = imBand(A, m), l = imBand(B, m), s = u && l ? 'h' : u ? 'w' : l ? 'd' : ''; if (!s) continue; const z = S[S.length - 1]; if (z && z.s === s && z.b === a) z.b = b; else S.push({ a, b, s }); } return S; }
  const wechsel = (A, B) => { const s = stuecke(A, B, -R, R); return { weg: A.p.filter(p => !drin(B, p)), dazu: B.p.filter(p => !drin(A, p)), bw: s.filter(q => q.s === 'w'), bd: s.filter(q => q.s === 'd') }; };
  const gleich = (A, B) => { const w = wechsel(A.L, B.L); return !(w.weg.length || w.dazu.length || w.bw.length || w.bd.length); };
  const echt = (Z, i, x) => { for (let j = 0; j <= i; j++) if (!drin(Z[j].L, x)) return false; return true; };
  const probe = (z, x) => { const g = z.G.find(q => gilt(q, x)) || (z.G.length === 1 ? z.G[0] : null); if (!g) return null; const a = g.f(x), b = g.g(x); return isFinite(a) && isFinite(b) ? zahl(a) + '\u00a0' + g.r.replace('<=', '≤').replace('>=', '≥') + '\u00a0' + zahl(b) : null; };
  const allesHeil = Z => { const i = Z.length - 1, L = Z[i].L; return Z[0].L.p.every(p => echt(Z, i, p)) && L.p.every(p => echt(Z, i, p)) && !stuecke(Z[0].L, L, -R, R).some(q => q.s !== 'h'); };
  /* [Überschrift, Satz, Art]: Art g = gut, r = Riss, x = Zusatzlösung, f = fertig */
  function satz(Z) {
    const i = Z.length - 1; if (i < 0) return ['Deine Gleichung', 'Schreib sie rechts hin, zum Beispiel 2x + 1 = 7.', 'g'];
    const band = Z[0].L.v.length > 0, L = Z[i].L; if (!i) return band ? ['Das Band', 'zeigt alle Lösungen. Schreib die nächste Zeile deiner Rechnung.', 'g'] : L.p.length ? [L.p.length > 1 ? L.p.length + ' Punkte' : 'Ein Punkt', (L.p.length > 1 ? 'Jeder ist eine Lösung. Wie sie heißen,' : 'Das ist die Lösung. Wie sie heißt,') + ' steht erst am Schluss da. Schreib die nächste Zeile deiner Rechnung.', 'g'] : ['Keine Lösung', 'Zwischen −40 und 40 gibt es keine.', 'g'];
    const w = wechsel(Z[i - 1].L, L); w.weg.sort((a, b) => Math.abs(a) - Math.abs(b)); w.dazu.sort((a, b) => Math.abs(a) - Math.abs(b)); const o = 'Zeile ' + i, u = 'Zeile ' + (i + 1);
    /* In der nächsten Zeile richtiggestellt: kein neuer Riss, aber der Fehler steht noch da */
    const vor = i > 1 && wechsel(Z[0].L, Z[i - 1].L); if (vor && (vor.weg.length || vor.bw.length) && gleich(Z[0], Z[i])) { let k = 1; while (gleich(Z[0], Z[k])) k++; return ['Wieder richtig', `${u} hat dieselben Lösungen wie die Angabe. Der Fehler steht noch in Zeile ${k + 1}.`, 'r']; }
    const mit = x => { const a = probe(Z[i - 1], x), b = probe(Z[i], x); return a && b ? `Probe${band ? ' mit ' + zahl(x) : ''}: ${o} ergibt ${a}, ${u} ergibt ${b}.` : ''; };
    if (!w.weg.length && !w.bw.length && w.dazu.length + w.bd.length && w.dazu.every(x => drin(Z[0].L, x)) && w.bd.every(q => drin(Z[0].L, (q.a + q.b) / 2))) return ['Wieder da', `Was oben verloren ging, ist zurück. Aus ${o} folgt ${u} aber nicht.`, 'r'];
    if (w.bw.length || w.bd.length) { const q = w.bw[0] || w.bd[0]; let x = q.a < 0 && q.b > 0 ? 0 : q.a >= 0 ? Math.ceil(q.a + .01) : Math.floor(q.b - .01); if (x <= q.a || x >= q.b) x = (q.a + q.b) / 2; return [w.bw.length && w.bd.length ? 'Das Band kippt' : w.bw.length ? 'Das Band reißt' : 'Das Band wird zu breit', mit(x), 'r']; }
    if (w.weg.length && w.dazu.length) return ['Der Faden reißt', 'Die Lösung springt. ' + mit(w.weg[0]), 'r'];
    if (w.weg.length) { if (w.weg.every(x => !echt(Z, i - 1, x))) return [Z[i].fertig && allesHeil(Z) ? 'Fertig' : 'Faden abgeschnitten', 'Der zusätzliche Faden ist weg, dafür ist die Probe da.', allesHeil(Z) && Z[i].fertig ? 'f' : 'g']; return [w.weg.length > 1 ? 'Fäden reißen' : 'Ein Faden reißt', `${u} verliert ${w.weg.length > 1 ? 'Lösungen' : 'eine Lösung'}. ` + mit(w.weg[0]), 'r']; }
    if (w.dazu.length) return ['Ein Faden kommt dazu', `${u} hat eine Lösung, die ${o} nicht hat. ` + mit(w.dazu[0]), 'x'];
    let k = 0; for (let j = 1; j <= i && !k; j++) if (!gleich(Z[j - 1], Z[j])) k = j;
    if (allesHeil(Z)) return Z[i].fertig ? ['Fertig', band ? 'Das Band ist heil unten angekommen.' : L.p.length > 1 ? 'Alle Fäden sind unten angekommen.' : L.p.length ? 'Der Faden ist unten angekommen.' : '', 'f'] : [band ? 'Das Band hält' : L.p.length > 1 ? 'Alle Fäden halten' : 'Der Faden hält', '', 'g'];
    return Z[0].L.p.every(p => echt(Z, i, p)) && L.p.length ? ['Der zusätzliche Faden läuft mit', Z[i].fertig ? 'Mach mit jeder Lösung die Probe in Zeile 1 und schreib nur auf, was stimmt.' : `${u} passt zu ${o}.`, 'x'] : ['Hier stimmt es', `${u} passt zu ${o}. Gerissen ist es weiter oben, in Zeile ${k + 1}.`, 'r'];
  }
  const zack = (x1, x2, y, h) => { const n = Math.max(1, Math.round((x2 - x1) / 12)), s = (x2 - x1) / n / 2; let d = ''; for (let j = 1; j <= 2 * n; j++) d += ' L' + (x1 + j * s).toFixed(1) + ' ' + (y + (j % 2 ? h : 0)).toFixed(1); return d; };
  function mal(box, Z, neu, min) {
    const W = box.clientWidth || 560; let S = box.querySelector('svg'); if (!S) { S = sv('svg', { role: 'img' }); box.replaceChildren(S); } const li = W < 480 ? 142 : 214, re = W - 12, RH = 56, n = Math.max(min || 4, Z.length), H = n * RH + 18, l = Z[Z.length - 1], zg = l && l.fertig;
    S.setAttribute('viewBox', `0 0 ${W} ${H}`); S.style.height = H + 'px'; S.textContent = ''; let lo = -5, hi = 8;
    Z.forEach(z => { if (z.L.p.length <= 6) z.L.p.forEach(p => { lo = Math.min(lo, p - 1.5); hi = Math.max(hi, p + 1.5); }); z.L.v.forEach(w => [w[0], w[1]].forEach(e => { if (isFinite(e)) { lo = Math.min(lo, e - 2); hi = Math.max(hi, e + 2); } })); });
    const X = x => li + (x - lo) / (hi - lo) * (re - li), Y = i => i * RH + 30, da = x => x >= lo && x <= hi, rot = 'var(--riss)', blau = 'var(--blau)', ec = (i, x) => echt(Z, i, x);
    for (let i = 1; i < Z.length; i++) {
      const g = sv('g', { class: neu && i === Z.length - 1 ? 'neu' : '' }, S), y0 = Y(i - 1), y1 = Y(i), A = Z[i - 1].L, B = Z[i].L;
      stuecke(A, B, lo, hi).forEach(q => { const a = X(q.a), b = X(q.b), ok = q.s === 'h' && ec(i, (q.a + q.b) / 2), d = q.s === 'h' ? `M${a} ${y0}H${b}V${y1}H${a}Z` : q.s === 'w' ? `M${b} ${y0}H${a}V${y0 + 22}${zack(a, b, y0 + 22, -7)}Z` : `M${b} ${y1}H${a}V${y1 - 22}${zack(a, b, y1 - 22, 7)}Z`; sv('path', { d, fill: ok ? blau : rot, 'fill-opacity': .2, class: 's' }, g); });
      A.p.filter(da).forEach(p => { const x = X(p); if (drin(B, p)) { const q = B.p.find(o => nah(o, p)); sv('path', { d: `M${x} ${y0}L${X(q == null ? p : q)} ${y1}`, stroke: ec(i, p) ? blau : rot, 'stroke-width': 3.5, fill: 'none', pathLength: 1, class: 'l' }, g); } else sv('path', { d: `M${x} ${y0}c0 12 -9 13 -6 20s13 3 8 -3`, stroke: rot, 'stroke-width': 3.5, 'stroke-linecap': 'round', fill: 'none', pathLength: 1, class: 'l' }, g); });
      B.p.filter(da).filter(p => !drin(A, p)).forEach(p => sv('path', { d: `M${X(p)} ${y1 - 27}V${y1}`, stroke: rot, 'stroke-width': 3.5, 'stroke-dasharray': '3 6', 'stroke-linecap': 'round', fill: 'none', class: 's' }, g));
    }
    Z.forEach((z, i) => {
      const y = Y(i), g = sv('g', { class: neu && i === Z.length - 1 ? 'neu' : '' }, S), t = sv('text', { x: 0, y: y + 7 }, g); z.t.split(/(x)/i).forEach(k => sv('tspan', /^x$/i.test(k) ? { 'font-style': 'italic' } : {}, t, k)); const tw = t.getComputedTextLength(); if (tw > li - 16) t.style.fontSize = Math.max(12, 22 * (li - 16) / tw) + 'px';
      sv('line', { x1: li - 4, x2: re + 4, y1: y, y2: y, stroke: 'var(--grau)', 'stroke-width': 1.5 }, g); if (da(0)) sv('line', { x1: X(0), x2: X(0), y1: y - 6, y2: y + 6, stroke: 'var(--grau)', 'stroke-width': 2 }, g);
      stuecke(z.L, z.L, lo, hi).forEach(q => { const K = [q.a, q.b]; Z.slice(0, i).forEach(o => o.L.v.forEach(w => [w[0], w[1]].forEach(e => { if (e > q.a && e < q.b) K.push(e); }))); K.sort((a, b) => a - b); for (let j = 0; j < K.length - 1; j++) sv('line', { x1: X(K[j]), x2: X(K[j + 1]), y1: y, y2: y, stroke: ec(i, (K[j] + K[j + 1]) / 2) ? blau : rot, 'stroke-width': 6, class: 's' }, g); });
      z.L.v.forEach(w => [0, 1].forEach(j => { const e = w[j]; if (isFinite(e) && da(e)) { const c = ec(i, e + (j ? -1 : 1) * .01) ? blau : rot; sv('circle', { cx: X(e), cy: y, r: 6.5, fill: w[j + 2] ? c : 'var(--bg)', stroke: c, 'stroke-width': 3, class: 's' }, g); if (zg) sv('text', { x: X(e) + (j ? -10 : 10), y: y - 10, class: 'z', 'text-anchor': j ? 'end' : 'start' }, g, zahl(e)); } }));
      z.L.p.filter(da).forEach(p => { sv('circle', { cx: X(p), cy: y, r: 7, fill: ec(i, p) ? blau : rot, class: 's' }, g); if (zg) sv('text', { x: X(p) + 11, y: y - 9, class: 'z' }, g, zahl(p)); }); if (!z.L.p.length && !z.L.v.length) sv('text', { x: (li + re) / 2, y: y - 9, class: 'z', 'text-anchor': 'middle' }, g, 'keine Lösung');
    });
    if (Z.length && da(0)) sv('text', { x: X(0), y: Y(Z.length - 1) + 22, class: 'z', 'text-anchor': 'middle' }, S, '0'); S.setAttribute('aria-label', 'Rechnung: ' + Z.map((z, i) => `Zeile ${i + 1}: ${z.t}`).join('; '));
  }
  return { lies, term, norm, schoen, gleich, satz, mal, zahl, drin };
})();

/* Tastatur für Rechenzeilen. ziel() liefert das Feld, in das geschrieben wird */
const TASTEN = ['7', '8', '9', '(', ')', 'x', '⌫', '4', '5', '6', '+', '−', 'x²', '√', '1', '2', '3', '·', '/', '^', '±', '0', ',', '=', '<', '>', 'oder', '↵'];
function tastatur(ziel, fertig, neu) {
  return el('div', { class: 'tb' }, ...TASTEN.map(t => el('button', { class: /^[x√^±]/.test(t) ? 'm' : null, style: t === 'oder' ? 'font-size:17px' : t === '↵' ? 'background:var(--tx);color:var(--bg)' : null, 'aria-label': { '⌫': 'Löschen', '−': 'Minus', '/': 'dividiert durch', '^': 'hoch', '↵': 'Zeile anhängen', '√': 'Wurzel' }[t] || null, onpointerdown: e => e.preventDefault(), onclick() {
    const f = ziel(); if (!f) return; if (t === '↵') return fertig && fertig(); let a = f.selectionStart ?? f.value.length, b = f.selectionEnd ?? a; const w = { 'x²': 'x²', '√': '√(', 'oder': ' oder ' }[t] || t;
    if (t === '⌫') { if (a === b && a) a -= f.value.slice(0, a).endsWith(' oder ') ? 6 : 1; f.value = f.value.slice(0, a) + f.value.slice(b); } else { f.value = f.value.slice(0, a) + w + f.value.slice(b); a += w.length; } f.focus({ preventScroll: true }); f.setSelectionRange(a, a); neu && neu(f);
  } }, t)));
}

const FADEN = [
  { id: 'l1', k: 5, q: '5x − 3 = 2x + 9', o: { '5x − 3 = 2x + 9': ['7x − 3 = 9', '3x − 3 = 9'], '3x − 3 = 9': ['3x = 12', '3x = 6'], '7x − 3 = 9': ['7x = 12'], '3x = 12': ['x = 9', 'x = 4'], '3x = 6': ['x = 2'], '7x = 12': ['x = 12/7'] }, m: 'Auf beiden Seiten dasselbe tun lässt den Punkt, wo er ist. Nur die Gleichung wird einfacher.' },
  { id: 'q1', k: 5, q: 'x² = 4x', o: { 'x² = 4x': ['x = 4', 'x² − 4x = 0'], 'x² − 4x = 0': ['x(x − 4) = 0', 'x − 4 = 0'], 'x(x − 4) = 0': ['x = 4', 'x = 0 oder x = 4'], 'x − 4 = 0': ['x = 4'] }, m: 'Durch x dividieren heißt annehmen, dass x nicht 0 ist. Herausheben verliert nichts.' },
  { id: 'u1', k: 5, q: '4 − 2x < 10', o: { '4 − 2x < 10': ['2x < 6', '−2x < 6'], '−2x < 6': ['x < −3', 'x > −3'], '2x < 6': ['x < 3'] }, m: 'Beim Dividieren durch eine negative Zahl tauschen links und rechts vom Nullpunkt die Plätze. Deshalb dreht sich das Zeichen um.' },
  { id: 'l2', k: 5, q: '2(x − 3) = 5x + 6', o: { '2(x − 3) = 5x + 6': ['2x − 3 = 5x + 6', '2x − 6 = 5x + 6'], '2x − 6 = 5x + 6': ['−12 = 3x', '0 = 3x'], '2x − 3 = 5x + 6': ['−9 = 3x'], '−12 = 3x': ['x = −4', 'x = 4'], '−9 = 3x': ['x = −3'], '0 = 3x': ['x = 0'] }, m: 'Der Faktor 2 gehört zu beiden Teilen der Klammer.' },
  { id: 'q2', k: 5, q: 'x² = 9', o: { 'x² = 9': ['x = 3', 'x = 3 oder x = −3'] }, m: 'Die Wurzel aus 9 ist 3. Die Gleichung x² = 9 fragt aber nach allen Zahlen, deren Quadrat 9 ist.' },
  { id: 'b1', k: 5, q: '(x² − 9)/(x − 3) = 0', o: { '(x² − 9)/(x − 3) = 0': ['x² − 9 = 0'], 'x² − 9 = 0': ['x² = 9'], 'x² = 9': ['x = 3', 'x = 3 oder x = −3'], 'x = 3 oder x = −3': ['x = −3', 'x = 3'] }, m: 'Beim Multiplizieren mit dem Nenner kommt genau die Stelle dazu, an der die Angabe gar nicht definiert war. Deshalb die Definitionsmenge.' },
  { id: 'e1', k: 6, q: '3 · 2ˣ = 48', o: { '3 · 2ˣ = 48': ['6ˣ = 48', '2ˣ = 16'], '2ˣ = 16': ['x = 8', 'x = 4'], '6ˣ = 48': ['x ≈ 2,16'] }, m: 'Die Hochzahl gehört nur zur 2, nicht zur 3. Zuerst durch 3 dividieren.' },
  { id: 'w1', k: 6, q: '√(x + 6) = x', o: { '√(x + 6) = x': ['x + 6 = x²', 'x + 6 = x'], 'x + 6 = x²': ['x² + x + 6 = 0', 'x² − x − 6 = 0'], 'x² − x − 6 = 0': ['x = 3 oder x = −2', 'x = 2 oder x = −3'], 'x = 3 oder x = −2': ['x = −2', 'x = 3'], 'x + 6 = x': ['6 = 0'] }, m: 'Quadrieren macht aus 2 und −2 dieselbe Zahl. Darum kann eine Lösung dazukommen, und darum gehört die Probe zur Rechnung.' },
  { id: 'k1', k: 7, q: 'x³ = 4x', o: { 'x³ = 4x': ['x² = 4', 'x³ − 4x = 0'], 'x³ − 4x = 0': ['x(x² − 4) = 0'], 'x(x² − 4) = 0': ['x = 0 oder x = 2 oder x = −2', 'x = 0 oder x = 2'], 'x² = 4': ['x = 2 oder x = −2', 'x = 2'] }, m: 'Drei Lösungen bei Grad 3. Beim Kürzen durch x geht eine davon verloren.' }];
function faden(id) {
  let von = null; const gm = /^g\/(\w*)\/(.+)$/.exec(id); if (gm) { try { FAD.lies(gm[2]); von = { id: 'g', k: /^6/.test(gm[1]) ? 6 : 5, q: FAD.schoen(gm[2]), o: {}, m: '', z: gm[1] === 'heute' ? '/heute/' : gm[1] === '6exp' ? '/mathematik_6Kl/mathematik6.html#exp/wege/3' : '/mathematik_5kl/#station/' + gm[1] }; } catch (_) { id = 'eigene'; } }
  const eig = id === 'eigene', A = eig ? null : von || FADEN.find(a => a.id === id) || (/^[5-8]$/.test(id) ? FADEN.find(a => a.k >= Math.min(7, +id) && !(LAB.faden || {})[a.id]) : 0) || FADEN.find(a => !(LAB.faden || {})[a.id]) || FADEN[1];
  const Z = A ? [FAD.lies(A.q)] : [], box = el('div', { class: 'fbd' }), sag = el('div', { class: 'sag', 'aria-live': 'polite' }), vo = el('div', { class: 'vo' }), f = el('input', { inputmode: 'none', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Deine nächste Zeile', placeholder: 'deine nächste Zeile', onkeydown: e => { if (e.key === 'Enter') { e.preventDefault(); an(); } }, oninput: () => { fe.textContent = ''; } }), fe = el('p', { class: 'st', style: 'color:' + ROT + ';font-size:16px', 'aria-live': 'polite' });
  let hilfe = false; const zurueck = knopf('Zeile zurück', () => { if (Z.length > (A ? 1 : 0)) { f.value = Z.pop().t; neu(); f.focus({ preventScroll: true }); } }, 'li'), vk = knopf('Vorschläge zeigen', () => { hilfe = !hilfe; vk.textContent = hilfe ? 'Vorschläge weg' : 'Vorschläge zeigen'; neu(); }, 'li');
  function an(t) { t = t || f.value; if (!t.trim()) { fe.textContent = 'Schreib zuerst eine Zeile.'; return; } let z; try { z = FAD.lies(t); } catch (_) { fe.textContent = 'Diese Zeile kann ich nicht lesen. Muster: 3x = 12, x² = 9, x = 0 oder x = 4'; return; } Z.push(z); f.value = ''; fe.textContent = ''; neu(true); }
  function neu(an2) {
    FAD.mal(box, Z, an2, 4); const [t, s, c] = FAD.satz(Z), fertig = c === 'f', farb = 'inherit', ab = Z.findIndex((_, i) => FAD.satz(Z.slice(0, i + 1))[2] === 'r'), n = Z.length - 1 - ab;
    /* Nach einem Riss weiterschreiben hilft nicht: auf „Zeile zurück“ hinweisen */
    const riss = ab < 0 || c === 'f' ? '' : n ? `Tipp ${['', '', 'zweimal', 'dreimal', 'viermal'][n + 1] || n + 1 + '-mal'} auf „Zeile zurück“ und bessere Zeile ${ab + 1} aus. Weiterschreiben hilft hier nicht.` : 'Mit „Zeile zurück“ kannst du sie ausbessern.'; sag.replaceChildren(el('div', { style: 'border-left:8px solid currentColor;padding-left:16px;display:grid;gap:6px;color:' + farb }, el('b', { style: 'font-size:26px;line-height:1.15' }, t), s ? el('p', { style: 'font-size:20px' }, s) : null, fertig && A && A.m ? el('p', { style: 'font-size:18px' }, A.m) : null, riss ? el('p', { style: 'font-size:18px' }, riss) : null));
    if (fertig && von) sag.append(el('div', { style: 'margin-top:14px' }, weg(von.z === '/heute/' ? 'Zurück zu „Heute“' : von.k === 5 ? 'Zurück zum Übungsblatt' : 'Zurück zur 6. Klasse', von.z, ''))); else if (fertig && A) { LAB.faden = LAB.faden || {}; LAB.faden[A.id] = 1; labSpei(); const n = FADEN[(FADEN.indexOf(A) + 1) % FADEN.length]; sag.append(el('div', { style: 'margin-top:14px' }, weg('Nächste Gleichung', '#faden/' + n.id, ''))); }
    const L = hilfe && A && Z.length ? A.o[Z[Z.length - 1].t] || [] : []; vo.replaceChildren(...L.map(o => el('button', { onclick: () => an(o) }, gl(o)))); vo.hidden = !hilfe; if (hilfe && !L.length) vo.append(el('p', { style: 'align-self:center;font-size:16px;color:var(--grau)' }, fertig ? 'Du bist am Ziel.' : 'Für diese Zeile habe ich keinen Vorschlag.')); vk.hidden = !A || !!von;
    f.placeholder = Z.length ? 'deine nächste Zeile' : 'deine Gleichung';
  }
  zeig(A ? A.k : 0, [kopfz('Der Faden', A ? A.k + '. Klasse' : 'eigene Gleichung'), el('h2', {}, A ? (() => { const s = gl(A.q); s.style.fontSize = '1.2em'; return s; })() : 'Deine Gleichung'), el('p', {}, 'Rechne so, wie du es im Heft tust. Jede Zeile zeigt ihre Lösungen. Bleibt der Faden heil, war der Schritt erlaubt.'), sag,
    el('div', { class: 'un' }, el('div', { class: 'w' }, ...FADEN.map((a, i) => el('a', { href: '#faden/' + a.id, class: 'gr li', style: 'min-height:44px;min-width:48px;padding:4px 10px;font-size:17px' + (a === A ? ';background:var(--t);color:var(--f)' : ''), 'aria-label': a.q + ((LAB.faden || {})[a.id] ? ', geschafft' : ''), title: a.q }, (LAB.faden || {})[a.id] ? '✓' : String(i + 1))), von ? weg('Zurück', von.z) : weg('Eigene', '#faden/eigene')))],
    [box, vo, el('div', { class: 'ein' }, f), fe, tastatur(() => f, () => an()), el('div', { class: 'zl' }, zurueck, vk)]);
  document.querySelectorAll('#l .w .gr.li:last-child').forEach(e => { e.style.minHeight = '44px'; e.style.padding = '4px 14px'; e.style.fontSize = '17px'; });
  const platz = () => { if ($('#w').classList.contains('eng')) { if (sag.parentNode !== r) box.after(sag); } else if (sag.parentNode !== l) l.insertBefore(sag, l.querySelector('.un')); }, ro = new ResizeObserver(() => { platz(); FAD.mal(box, Z, false, $('#w').classList.contains('eng') ? 2 : 4); }); ro.observe($('#r')); platz(); AUS.push(() => ro.disconnect()); neu(); if (matchMedia('(pointer:fine)').matches) f.focus({ preventScroll: true });
}
