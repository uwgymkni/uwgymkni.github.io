/* QR-Code als SVG-Pfad, Fehlerkorrektur M, Versionen 1 bis 6 (bis 106 Zeichen). Reicht für Aufträge, darum keine fremde Bibliothek.
   shortcut: nur Byte-Modus, bis Version 6; für längere Adressen Versionen ab 7 samt Versionsfeld ergänzen */
window.qr = text => {
  const B = [...new TextEncoder().encode(text)], V = [[16, 10, 1], [28, 16, 1], [44, 26, 1], [64, 18, 2], [86, 24, 2], [108, 16, 4]], v = V.findIndex(x => x[0] >= B.length + 2) + 1; if (!v) throw Error('zu lang');
  const [nd, ne, nb] = V[v - 1], N = 17 + 4 * v, E = [], L = []; for (let i = 0, x = 1; i < 255; i++) { E[i] = x; L[x] = i; x *= 2; if (x > 255) x ^= 285; } const mul = (a, b) => a && b ? E[(L[a] + L[b]) % 255] : 0;
  let bits = '0100' + B.length.toString(2).padStart(8, '0') + B.map(b => b.toString(2).padStart(8, '0')).join('') + '0000'; bits = bits.slice(0, nd * 8); bits += '0'.repeat(-bits.length & 7);
  const D = bits.match(/.{8}/g).map(b => parseInt(b, 2)); for (let p = 236; D.length < nd; p ^= 236 ^ 17) D.push(p);
  let g = [1]; for (let i = 0; i < ne; i++) { const h = [...g, 0]; g.forEach((c, j) => { h[j + 1] ^= mul(c, E[i]); }); g = h; }
  const bl = Array.from({ length: nb }, (_, i) => D.slice(i * nd / nb, (i + 1) * nd / nb)), ec = bl.map(b => { const r = [...b, ...Array(ne).fill(0)]; b.forEach((_, i) => { const f = r[i]; g.forEach((c, j) => { r[i + j] ^= mul(c, f); }); }); return r.slice(b.length); });
  const W = []; for (let i = 0; i < nd / nb; i++) bl.forEach(b => W.push(b[i])); for (let i = 0; i < ne; i++) ec.forEach(b => W.push(b[i]));
  const M = Array.from({ length: N }, () => Array(N).fill(null)), set = (r, c, x) => { if (r >= 0 && c >= 0 && r < N && c < N) M[r][c] = x; };
  for (const [r, c] of [[0, 0], [0, N - 7], [N - 7, 0]]) for (let i = -1; i < 8; i++) for (let j = -1; j < 8; j++) set(r + i, c + j, +(i >= 0 && i < 7 && j >= 0 && j < 7 && (i % 6 === 0 || j % 6 === 0 || i > 1 && i < 5 && j > 1 && j < 5)));
  for (let i = 8; i < N - 8; i++) M[6][i] = M[i][6] = +(i % 2 === 0); if (v > 1) for (let i = -2; i < 3; i++) for (let j = -2; j < 3; j++) set(N - 7 + i, N - 7 + j, +(Math.max(Math.abs(i), Math.abs(j)) !== 1));
  const F = []; for (let i = 0; i < 15; i++) F.push([[i < 6 ? i : i < 8 ? i + 1 : N - 15 + i, 8], [8, i < 8 ? N - 1 - i : i < 9 ? 7 : 14 - i]]); F.flat().forEach(([r, c]) => { M[r][c] = 0; }); M[N - 8][8] = 1;
  const frei = M.map(z => z.map(x => x === null)), S = W.map(b => b.toString(2).padStart(8, '0')).join(''); let k = 0;
  for (let c = N - 1, auf = 1; c > 0; c -= 2, auf ^= 1) { if (c === 6) c--; for (let i = 0; i < N; i++) for (const d of [c, c - 1]) { const r = auf ? N - 1 - i : i; if (frei[r][d]) M[r][d] = +(S[k++] || 0); } }
  const R = [(r, c) => (r + c) % 2, r => r % 2, (r, c) => c % 3, (r, c) => (r + c) % 3, (r, c) => ((r >> 1) + (c / 3 | 0)) % 2, (r, c) => r * c % 2 + r * c % 3, (r, c) => (r * c % 2 + r * c % 3) % 2, (r, c) => ((r + c) % 2 + r * c % 3) % 2];
  const mal = m => { const Q = M.map((z, r) => z.map((x, c) => frei[r][c] ? x ^ +!R[m](r, c) : x)); let f = m << 10; for (let i = 14; i > 9; i--) if (f >> i & 1) f ^= 1335 << i - 10; f = (m << 10 | f) ^ 21522; F.forEach(p => p.forEach(([r, c]) => { Q[r][c] = f >> F.indexOf(p) & 1; })); return Q; };
  const straf = Q => { let s = 0; const T = Q[0].map((_, c) => Q.map(z => z[c])); for (const A of [Q, T]) for (const z of A) { const t = z.join(''); (t.match(/0{5,}|1{5,}/g) || []).forEach(x => { s += x.length - 2; }); s += 40 * (t.match(/(?=10111010000|00001011101)/g) || []).length; } for (let r = 1; r < N; r++) for (let c = 1; c < N; c++) if (Q[r][c] === Q[r - 1][c] && Q[r][c] === Q[r][c - 1] && Q[r][c] === Q[r - 1][c - 1]) s += 3; return s + 10 * (Math.abs(Q.flat().reduce((a, b) => a + b, 0) / N / N * 20 - 10) | 0); };
  const Q = R.map((_, m) => mal(m)).sort((a, b) => straf(a) - straf(b))[0]; let d = ''; Q.forEach((z, r) => z.forEach((x, c) => { if (x) d += `M${c} ${r}h1v1h-1z`; }));
  return `<svg viewBox="-4 -4 ${N + 8} ${N + 8}" shape-rendering="crispEdges" role="img" aria-label="QR-Code zum Auftrag"><path fill="#fff" d="M-4-4h${N + 8}v${N + 8}h-${N + 8}z"/><path d="${d}"/></svg>`;
};
