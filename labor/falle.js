/* Eine Falle stellen: eigene Rechnung, ein versteckter Fehler, die Sitznachbarin sucht ihn.
   Geprüft wird mit FAD: Genau eine Zeile darf nicht aus der vorigen folgen, danach wird mit dem Fehler weitergerechnet. */
'use strict';
/* t: gl Gleichung (Lösungsmenge), te Term (gleicher Wert), ab: Die zweite Zeile wird mit der richtigen verglichen */
const FALLEN = [
  { k: 5, n: 'Gleichung', t: 'gl', z: ['5x − 3 = 2x + 9', '3x − 3 = 9', '3x = 12', 'x = 4'] }, { k: 5, n: 'Klammern', t: 'gl', z: ['2(x − 3) = 5x + 6', '2x − 6 = 5x + 6', '−12 = 3x', 'x = −4'] },
  { k: 5, n: 'x auf beiden Seiten', t: 'gl', z: ['x² = 4x', 'x² − 4x = 0', 'x(x − 4) = 0', 'x = 0 oder x = 4'] }, { k: 5, n: 'Ungleichung', t: 'gl', z: ['4 − 2x < 10', '−2x < 6', 'x > −3'] },
  { k: 5, n: 'Binome', t: 'te', z: ['(x + 3)² − (x − 3)²', 'x² + 6x + 9 − (x² − 6x + 9)', 'x² + 6x + 9 − x² + 6x − 9', '12x'] }, { k: 5, n: 'Ausmultiplizieren', t: 'te', z: ['(2x − 5)(x + 3)', '2x² + 6x − 5x − 15', '2x² + x − 15'] },
  { k: 6, n: 'Potenzen', t: 'te', z: ['(2x³)² / x', '4x⁶ / x', '4x⁵'] }, { k: 6, n: 'Exponentialgleichung', t: 'gl', z: ['3 · 2ˣ = 48', '2ˣ = 16', 'x = 4'] },
  { k: 7, n: 'Ableiten', t: 'te', ab: 1, v: ['f(x)', 'f ′(x)', ''], z: ['3x³ − 6x² + 5', '9x² − 12x', '3x(3x − 4)'] }, { k: 7, n: 'Kettenregel', t: 'te', ab: 1, v: ['f(x)', 'f ′(x)', ''], z: ['(2x + 1)⁴', '4 · (2x + 1)³ · 2', '8 · (2x + 1)³'] },
  { k: 8, n: 'Stammfunktion', t: 'te', ab: 1, v: ['f(x)', 'F(x)', ''], z: ['6x² − 4x + 1', '6 · x³/3 − 4 · x²/2 + x', '2x³ − 2x² + x'] },
  { k: 0, n: 'Eigene Gleichung', t: 'gl', z: ['', '', ''] }];
const FALLE = (() => {
  const P = [-3.7, -2.3, -1.1, -.4, .6, 1.3, 2.7, 4.1], liesZ = (t, s) => { if (t === 'gl') return FAD.lies(s); s = s.replace(/^.*=/, ''); return { t: FAD.schoen(s), f: FAD.term(FAD.norm(s.replace(/\bc\b/gi, '7,3'))) }; };
  /* kon: Bei einer Stammfunktion darf eine Konstante dazukommen */
  const gleich = (t, a, b, kon) => { if (t === 'gl') return FAD.gleich(a, b); let n = 0, k = kon ? null : 0; for (const x of P) { const u = a.f(x), v = b.f(x); if (!isFinite(u) || !isFinite(v)) continue; n++; if (k === null) k = u - v; if (Math.abs(u - v - k) > 1e-6 * (1 + Math.abs(u))) return false; } return n > 2; };
  /* Nummern der Zeilen, die nicht aus der vorigen folgen */
  const risse = (F, z) => { const L = z.map(s => liesZ(F.t, s)), R = []; for (let i = 1; i < L.length; i++) { const vor = F.ab && i === 1 ? liesZ(F.t, F.z[1]) : L[i - 1]; if (!gleich(F.t, vor, L[i], F.k === 8 && i === 1)) R.push(i); } return R; };
  const passt = (F, z, i, s) => gleich(F.t, F.ab && i === 1 ? liesZ(F.t, F.z[1]) : liesZ(F.t, z[i - 1]), liesZ(F.t, s), F.k === 8 && i === 1);
  const text = (F, i, s) => { const v = F.v ? F.v[i] : ''; return (v ? v + ' = ' : F.t === 'te' && i ? '= ' : '') + s; }; return { liesZ, risse, passt, text };
})();
function falle(x) {
  if (/^f\//.test(x)) { let o = null; try { o = les64(x.slice(2)); if (!FALLEN[o.q] || !Array.isArray(o.z) || o.z.length > 8 || FALLE.risse(FALLEN[o.q], o.z.map(String)).length !== 1) o = null; } catch (_) { o = null; } if (o) return suchen(FALLEN[o.q], o.z.map(String), String(o.e || '').slice(0, 200)); return zeig(0, [el('h1', {}, 'Falle')], [el('h2', {}, 'Dieser Code ist unvollständig.'), weg('Selbst eine Falle stellen', '#falle', '')]); }
  const n = +x, F = x !== '' && FALLEN[n]; if (F) return stellen(F);
  zeig(0, [el('h1', {}, 'Eine Falle stellen'), el('h2', {}, 'Bau in eine Rechnung genau einen Fehler ein. Einen, auf den du selbst hereinfallen würdest.'), el('p', {}, 'Rechne danach mit deinem Fehler richtig weiter und gib sie deiner Sitznachbarin oder deinem Sitznachbarn. Wer eine gute Falle bauen kann, kennt die Stelle, an der es schiefgeht.'), LAB.falle ? el('p', { class: 'un st' }, `Bisher gestellt: ${LAB.falle}`) : null],
    [el('ul', { class: 'li2' }, ...FALLEN.map((a, i) => el('li', {}, el('a', { href: '#falle/' + i }, el('b', {}, a.n), el('em', {}, a.k ? a.k + '. Klasse' : 'mindestens drei Zeilen'))))), el('p', { style: 'font-size:16px;color:var(--grau)' }, 'Fertige Fehlerrechnungen gibt es bei ', el('a', { href: '/heute/#fehler' }, 'Fehler finden'), '.')]);
}
function stellen(F) {
  const z = F.z.slice(), eig = !F.k; let akt = null; const liste = el('div', { style: 'display:grid;gap:8px' }), unten = el('div', { style: 'display:grid;gap:14px', 'aria-live': 'polite' }), wort = el('input', { class: 'fal', maxlength: 160, placeholder: 'zum Beispiel: Minus vor der Klammer vergessen', 'aria-label': 'Worauf soll man hereinfallen?' });
  const zeichne = () => { liste.replaceChildren(...z.map((t, i) => { if (!i && !eig) return el('div', { class: 'zei' }, el('span', {}, '1'), el('div', { class: 'fix' }, gl(FALLE.text(F, 0, t)))); const f = el('input', { inputmode: 'none', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', value: t, 'aria-label': 'Zeile ' + (i + 1), oninput: () => { z[i] = f.value; unten.replaceChildren(pr); }, onfocus: () => { akt = f; }, onkeydown: e => { if (e.key === 'Enter') { e.preventDefault(); pruefe(); } } }); return el('div', { class: 'zei' }, el('span', {}, String(i + 1)), F.v || F.t === 'te' ? el('div', { style: 'display:flex;align-items:center;gap:10px' }, gl(FALLE.text(F, i, '').trim()), f) : f); })); akt = liste.querySelector('input'); };
  const pr = el('div', { class: 'zl' }, knopf('Falle prüfen', () => pruefe()), eig ? knopf('Zeile dazu', () => { if (z.length < 7) { z.push(''); zeichne(); } }, 'li') : knopf('Von vorn', () => stellen(F), 'li'));
  function pruefe() {
    let i = 0; try { for (; i < z.length; i++) FALLE.liesZ(F.t, z[i]); } catch (_) { return unten.replaceChildren(hinweis(GELB, `Zeile ${i + 1} kann ich nicht lesen.`, F.t === 'gl' ? 'Muster: 3x = 12, x² = 9, x = 0 oder x = 4' : 'Muster: 2x² + 6x − 15'), pr); }
    const R = FALLE.risse(F, z); if (!R.length) return unten.replaceChildren(hinweis(GELB, 'Da ist noch keine Falle.', 'Jede Zeile folgt richtig aus der vorigen. Ändere eine Zeile so, dass man den Fehler leicht übersieht.'), pr);
    if (R.length > 1) return unten.replaceChildren(hinweis(GELB, 'Der Fehler muss weiterlaufen.', `Deine Falle sitzt in Zeile ${R[0] + 1}. Zeile ${R[1] + 1} passt aber nicht dazu: Rechne ab dort mit deiner falschen Zeile richtig weiter.`), pr);
    unten.replaceChildren(hinweis(GRUEN, 'Die Falle steht.', `Der Fehler sitzt in Zeile ${R[0] + 1}, danach ist alles folgerichtig.`), el('label', { style: 'display:grid;gap:8px;font-weight:650' }, 'Worauf soll man hereinfallen? Das liest man erst am Schluss.', wort), el('div', { class: 'zl' }, knopf('Gerät weitergeben', () => { zaehl(); suchen(F, z.map(t => FAD.schoen(t)), wort.value.trim(), true); }), knopf('Als QR-Code', () => { zaehl(); qr(); }, 'li'))); runter(unten);
  }
  const zaehl = () => { LAB.falle = (LAB.falle || 0) + 1; labSpei(); };
  function qr() { const u = teil('falle/f/' + code64({ q: FALLEN.indexOf(F), z: z.map(t => FAD.schoen(t)), e: wort.value.trim() })); zeig(F.k, [el('h1', {}, 'Deine Falle'), el('h2', {}, 'Halt sie jemandem hin, der sie noch nicht kennt.'), el('p', {}, 'Die Kamera-App öffnet die Rechnung. Der Fehler steht nicht dabei.')], [qrbild(u), el('div', { class: 'zl' }, weg('Noch eine Falle', '#falle', ''), knopf('Zurück zur Rechnung', () => { zeichneAlles(); }, 'li'))]); }
  const tb = tastatur(() => akt, () => pruefe(), f => f.oninput());
  function zeichneAlles() { zeig(F.k, [kopfz('Eine Falle stellen', F.k ? F.k + '. Klasse' : 'eigene Rechnung'), el('h2', {}, F.k ? 'So stimmt es. Bau genau einen Fehler ein und rechne damit weiter.' : 'Schreib deine Rechnung hin, mit genau einem Fehler.'), el('p', {}, 'Gute Fallen sind klein: ein Vorzeichen, eine Hochzahl, eine vergessene Lösung.')], [liste, tb, unten]); }
  zeichne(); unten.append(pr); zeichneAlles();
}
function suchen(F, z, e, hier) {
  if (hier) { hier = false; return zeig(F.k, [el('h1', {}, 'Weitergeben'), el('h2', {}, 'Reich das Gerät hinüber. Und nichts verraten.')], [knopf('Ich habe das Gerät', () => suchen(F, z, e))]); }
  const R = FALLE.risse(F, z)[0]; let v = 0; const unten = el('div', { style: 'display:grid;gap:14px', 'aria-live': 'polite' });
  const Lz = el('div', { class: 'op' }, ...z.map((t, i) => el('button', { disabled: !i || null, style: i ? null : 'opacity:.75', onclick() { tipp(this, i); } }, gl(FALLE.text(F, i, t)))));
  function tipp(b, i) {
    v++; if (i !== R) { b.disabled = true; b.style.opacity = '.45'; unten.replaceChildren(hinweis(GELB, i < R ? 'Diese Zeile stimmt.' : 'Hier ist es schon falsch, aber der Fehler passiert früher.', 'Such weiter.')); return; }
    [...Lz.children].forEach((x, j) => { x.disabled = true; x.style.minHeight = '48px'; if (j === R) x.style.boxShadow = 'inset 0 0 0 4px ' + ROT; else x.style.opacity = '.5'; }); const f = el('input', { inputmode: 'none', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Richtige Zeile', value: z[R], onkeydown: k => { if (k.key === 'Enter') { k.preventDefault(); heil(); } } }), m = el('div', { 'aria-live': 'polite' }); let w = 0;
    const heil = () => { let ok = false; try { ok = FALLE.passt(F, z, R, f.value); } catch (_) { m.replaceChildren(el('p', { class: 'st' }, 'Diese Zeile kann ich nicht lesen.')); return; } if (!ok) { m.replaceChildren(el('p', { class: 'st' }, ++w > 1 ? 'Noch nicht. Fragt gemeinsam nach, wer die Falle gebaut hat, weiß es.' : 'So folgt sie noch nicht aus der Zeile davor.')); return; }
      unten.replaceChildren(hinweis(GRUEN, 'Falle entschärft.', v === 1 ? 'Gleich beim ersten Tippen gefunden.' : `Sie hat ${v - 1} ${v === 2 ? 'Versuch' : 'Versuche'} lang gehalten.`, e ? el('p', {}, el('b', { style: 'font-size:inherit;color:inherit' }, 'Dazu heißt es: '), '„' + e + '“') : null), el('div', { class: 'zl' }, weg('Jetzt stelle ich eine', '#falle', ''))); runter(unten); };
    unten.replaceChildren(el('h2', { style: 'font-size:22px' }, 'Genau hier. Schreib die Zeile richtig.'), el('div', { class: 'ein' }, f), tastatur(() => f, heil), m, knopf('Prüfen', heil)); runter(unten);
  }
  zeig(F.k, [kopfz('Falle', F.k ? F.k + '. Klasse' : ''), el('h2', {}, 'In dieser Rechnung steckt genau ein Fehler. Danach wird damit richtig weitergerechnet.'), el('p', {}, 'Tippe auf die Zeile, in der er passiert.')], [Lz, unten]);
}
