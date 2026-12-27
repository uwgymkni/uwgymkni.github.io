/* Echt oder erfunden? Eine Person wirft oder erfindet 40 Münzwürfe, die andere urteilt. */
'use strict';
function muenzen() {
  const N = 40, we = q => q.reduce((c, v, i) => c + (i && v !== q[i - 1] ? 1 : 0), 0), lg = q => { let b = 0, r = 0; q.forEach((v, i) => { r = i && v === q[i - 1] ? r + 1 : 1; b = Math.max(b, r); }); return b; }, T = () => LAB.muenz || [0, 0, 0, 0];
  /* P(längste Serie höchstens m) bei 40 Würfen */ const plg = m => { let a = [1]; a = new Array(m + 1).fill(0); a[1] = 1; for (let i = 2; i <= N; i++) { const b = new Array(m + 1).fill(0); for (let j = 1; j <= m; j++) { b[1] += a[j] / 2; if (j < m) b[j + 1] += a[j] / 2; } a = b; } return a.reduce((x, y) => x + y, 0); };
  const tafel = q => el('div', { class: 'mz', role: 'img', 'aria-label': q.length + ' Würfe' }, ...Array.from({ length: N }, (_, i) => el('span', { class: q[i] == null ? null : q[i] ? 'k' : 'n' }, q[i] == null ? '·' : q[i] ? 'K' : 'Z')));
  function start() {
    const t = T(); zeig(7, [el('h1', {}, 'Echt oder erfunden?'), el('h2', {}, 'Eine Person liefert 40 Münzwürfe. Die andere sagt, ob sie wirklich gefallen sind.'), el('p', {}, 'In der 6. Klasse prüft das ein Programm. Hier seid ihr das Programm. Worauf achtet man?'), t[0] + t[1] + t[2] + t[3] ? el('div', { class: 'un tw' }, 'Auf diesem Gerät erkannt', el('b', {}, `${t[0] + t[3]} von ${t[0] + t[1] + t[2] + t[3]}`)) : null],
      [el('h2', {}, 'Du bist zuerst dran'), el('p', {}, 'Tipp auf den Knopf und lass niemanden mitschauen. Der Zufall entscheidet, ob du wirfst oder erfindest.'), knopf('Mein Auftrag', () => auftrag(Math.random() < .5))]);
  }
  function auftrag(echt) {
    const q = []; let tf = tafel(q); const z = el('p', { class: 'st' }, `0 von ${N}`), tasten = el('div', { class: 'zl' }), fertig = knopf('Fertig, umdrehen', () => urteil(q, echt)); fertig.disabled = true;
    const neu = () => { const a = tafel(q); tf.replaceWith(a); tf = a; z.textContent = `${q.length} von ${N}`; fertig.disabled = q.length < N; }, dazu = v => { if (q.length < N) { q.push(v); neu(); } };
    const rein = () => tasten.replaceChildren(knopf('Kopf', () => dazu(1)), knopf('Zahl', () => dazu(0), 'li'), knopf('Zurück', () => { q.pop(); neu(); }, 'li')); rein();
    zeig(7, [kopfz('Dein Auftrag', 'nur für dich'), el('h2', {}, echt ? 'Wirf eine echte Münze 40-mal und tipp mit.' : 'Erfinde 40 Würfe. Es soll echt aussehen.'), el('p', {}, echt ? 'Keine Münze da? Das Gerät kann für dich werfen.' : 'Keine Münze, kein Würfel, nur dein Kopf. Tipp zügig.'), echt ? knopf('Gerät wirft alle', () => { while (q.length < N) q.push(Math.random() < .5 ? 1 : 0); neu(); }, 'li') : null], [tf, z, tasten, fertig]);
  }
  function urteil(q, echt) {
    zeig(7, [el('h1', {}, 'Weitergeben'), el('h2', {}, 'Reich das Gerät hinüber und verzieh keine Miene.')], [knopf('Ich urteile', () => {
      const w = we(q), L = lg(q), hilf = el('div', {}), hb = knopf('Nachzählen lassen', () => { hilf.replaceChildren(el('div', { class: 'tw' }, 'Wechsel zwischen Kopf und Zahl', el('b', {}, String(w)), 'längste gleiche Serie', el('b', {}, String(L))), el('p', { style: 'margin-top:10px' }, `Eine faire Münze wechselt bei 40 Würfen im Mittel 19,5-mal, meistens 14- bis 25-mal. Fünf gleiche hintereinander oder mehr kommen in ${de(100 * (1 - plg(4)), 0)} % der Fälle vor.`)); hb.hidden = true; }, 'li');
      const sag = s => { const t = T().slice(); t[(echt ? 0 : 2) + (s === echt ? (echt ? 0 : 1) : (echt ? 1 : 0))]++; LAB.muenz = t; labSpei(); const ok = s === echt; r.replaceChildren(tafel(q), hinweis(ok ? GRUEN : ROT, echt ? 'Echt geworfen.' : 'Erfunden.', ok ? 'Richtig erkannt.' : echt ? 'Der Zufall sieht oft unordentlicher aus, als man ihm zutraut.' : 'Diese Fälschung ist durchgegangen.', `${w} Wechsel, längste Serie ${L}. ` + (L >= 5 ? 'Lange Serien wirken verdächtig, gehören aber zum Zufall dazu.' : 'Wer erfindet, vermeidet lange Serien und wechselt zu oft.')), el('p', { class: 'st' }, `Bisher erkannt: ${t[0] + t[3]} von ${t[0] + t[1] + t[2] + t[3]}`), el('div', { class: 'zl' }, knopf('Tauschen', start), weg('Mit der Binomialverteilung prüfen', '/mathematik_7Kl/?schueler#verdacht/2'))); };
      zeig(7, [kopfz('Echt oder erfunden?', ''), el('h2', {}, 'Sind diese 40 Würfe wirklich gefallen?'), el('p', {}, 'Begründe zuerst laut, dann tipp.'), hb, hilf], [tafel(q), el('div', { class: 'zl' }, knopf('Echt', () => sag(true)), knopf('Erfunden', () => sag(false), 'li'))]);
    })]);
  }
  start(); muenzen.probe = { we, lg, plg, auftrag, urteil };
}
