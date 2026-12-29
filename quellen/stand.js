/* Lernstand der fünf Bereiche. Alle Module liegen unter derselben Adresse, deshalb kann diese Seite lesen, was sie im Browser speichern. */
const STAND = (() => {
  const B = /github\.io$|^localhost$|^127\./.test(location.hostname) ? '' : 'https://uwgymkni.github.io';
  const U = { 5: B + '/mathematik_5kl/', 6: B + '/mathematik_6Kl/mathematik6.html', 7: B + '/mathematik_7Kl/', 8: B + '/mathematik_8Kl/mathematik8.html', M: B + '/maturatrainer/' };
  const S7 = /*S7*/, SM = /*SM*/;
  const LS = { get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }, js(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (_) { return d; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (_) { } } };
  /* Schritte je Kapitel im Schülermodul der 5. und 6. Klasse */
  const N5 = { zahlenmengen: 19, terme: 21, funktionen: 19, mengen: 14, gleichungen: 14, quad: 48, trig: 51, vek: 35 }, N6 = { fun: 40, poly: 19, log: 16, exp: 41, trig: 21, mod: 16, vek: 24, vek3: 21, stat: 30 };
  const T6 = { fun: 'Funktionen und Potenzen', poly: 'Polynomfunktionen', log: 'Logarithmus', exp: 'Exponentialfunktionen', trig: 'Sinus und Cosinus', mod: 'Gleichungen und Modelle', vek: 'Vektoren in der Ebene', vek3: 'Vektoren im Raum', stat: 'Daten und Zufall', lin: 'Liniennetz', ggb: 'GeoGebra' };
  const min = (a, b) => Math.min(+a || 0, b), sum = a => a.reduce((x, y) => x + y, 0);
  /* 5. Klasse: Die Summe im Speicher fehlt, solange ein Kapitel nie offen war (Station über einen Link). Deshalb zählen auch die Schritte selbst */
  const B5 = { zahlenmengen: 'z', terme: 'e', funktionen: 'f', mengen: 'm', gleichungen: 'g', quad: 'q', trig: 't', vek: 'v' };
  const fuenf = k => { const p = LS.js('om5' + B5[k] + '-prog-S', {}) || {}; return Math.max(min((LS.js('om5sum-' + k + '-S', [0]) || [0])[0], N5[k]), min(sum(Object.keys(p).map(s => ((p[s] || {}).d || []).length)), N5[k])); };
  const lies = {
    5(L) {
      const d = sum(Object.keys(N5).map(k => fuenf(k))), l = LS.js(L ? 'om5-last-lehrer' : 'om5-last-schueler', null), t = l && String(l[1] || '').split(' · ').pop();
      return { d, n: sum(Object.values(N5)), w: 'Schritten', t: t || 'Zahlenmengen', neu: !t, z: U[5] + (t ? l[0] : '#zahlenmengen/' + (L ? 'lehrer' : 'schueler')) };
    },
    6(L) {
      const P = LS.js('om6-hub-prog-S', {}), l = LS.js('om6-hub-last-' + (L ? 'L' : 'S'), null), ok = l && T6[l.id];
      return { d: sum(Object.keys(N6).map(k => min((P[k] || {}).d, N6[k]))), n: sum(Object.values(N6)), w: 'Schritten', t: ok ? (l.t && l.t !== 'Überblick' ? l.t : T6[l.id]) : T6.fun, neu: !ok, z: U[6] + (ok ? '#' + l.id + (l.h ? '/' + l.h : '') : '#fun') };
    },
    7(L) {
      const P = LS.js('om7-prog', {}); let l = null; Object.keys(P).forEach(k => { if (S7[k] && P[k].t && (!l || P[k].t > P[l].t)) l = k; });
      return { d: sum(Object.keys(S7).map(k => min(((P[k] || {}).d || []).length, S7[k][0]))), n: sum(Object.values(S7).map(s => s[0])), w: 'Schritten', t: l ? S7[l][1] : S7.poldiv[1], neu: !l, z: U[7] + (L ? '?lehrer' : '?schueler') + '#' + (l || 'poldiv') };
    },
    /* Nur der neue Stoff: zehn Stationen Integral (Station 2 mit sechs Schritten) und drei zur Normalverteilung */
    8(L) {
      const l = LS.js('om8-last-' + (L ? 'L' : 'S'), null), P = LS.js('om8g-prog', {}), F = { 1: 5, 2: 4, 3: 4, 4: 5, 5: 4, 6: 4, 7: 4, n1: 5, n2: 4, n3: 4, n4: 4, n5: 4 };
      const d = Object.keys(F).reduce((s, k) => s + min(((P[k] || {}).d || []).length, F[k]), 0);
      return { d, n: 51, w: 'Schritten', t: l && l.t ? l.t : 'Wie viel ist drin?', neu: !(l && l.t), z: U[8] + '#' + (l && l.t ? l.m + '/' + l.h : 'glas/1') };
    },
    /* Nächstes Ziel wie im Maturatrainer (MT2.next in v2.js): die zuletzt geöffnete Station, solange sie offen ist, dann Kernroute, Teil 2, Rest nach Häufigkeit */
    M() {
      const D = LS.js('maturatrainer.v1', {}), g = D.gk || {}, l = (D.v2 || {}).last, auf = Object.keys(SM.a), offen = a => SM.a[a] && !g[SM.a[a][0]], kern = SM.k.map(k => auf.find(a => SM.a[a][0] === k)).filter(offen);
      const x = l && offen(l) ? l : kern.find(a => l && a.split('-')[0] === l.split('-')[0]) || kern[0] || auf.find(a => a.startsWith('t2') && offen(a)) || SM.r.find(offen);
      return { d: SM.k.filter(k => g[k]).length, n: SM.k.length, w: 'Kernstationen', t: x ? SM.a[x][1] : 'Probematura', neu: !SM.k.some(k => g[k]) && !l, z: x ? U.M + 'grundkompetenzen.html#' + x : U.M + 'probematura.html' };
    }
  };
  /* Je Kapitel [Kürzel, Name, geschafft, Schritte], für „Heute“ und den Blick auf die Klasse */
  const T5 = { zahlenmengen: 'Zahlenmengen', terme: 'Terme und Prozent', funktionen: 'Lineare Funktionen', mengen: 'Mengen', gleichungen: 'Gleichungen', quad: 'Quadratische Funktionen', trig: 'Trigonometrie', vek: 'Vektoren' };
  const K7 = [['gleich', 'Gleichungen und komplexe Zahlen', 'poldiv linfak imag cmult fundament'], ['diff', 'Änderungsraten und Ableitung', 'section sekante pass ablfkt potenz regeln bewegung stratos'], ['kurven', 'Kurven untersuchen und optimieren', 'extrem kruemmung wende new werkstatt schachtel optim aufstellen'], ['grenz', 'Grenzwerte und neue Funktionen', 'zenon grenzwert stetig mikroskop sincos expln kette'], ['stoch', 'Stochastik', 'zufallsgr erwartung streuung bernoulli binomial einsatz verdacht']];
  const K8 = [['int', 'Integral', { 1: 5, 2: 4, 3: 4, 4: 5, 5: 4, 6: 4, 7: 4 }], ['norm', 'Normalverteilung', { n1: 5, n2: 4, n3: 4, n4: 4, n5: 4 }]];
  const kapitel = k => {
    if (k === 5) return Object.keys(N5).map(c => [c, T5[c], fuenf(c), N5[c]]);
    if (k === 6) { const P = LS.js('om6-hub-prog-S', {}); return Object.keys(N6).map(c => [c, T6[c], min((P[c] || {}).d, N6[c]), N6[c]]); }
    const P = LS.js(k === 7 ? 'om7-prog' : 'om8g-prog', {}), d = s => ((P[s] || {}).d || []).length;
    return k === 7 ? K7.map(([c, n, s]) => { const L = s.split(' '); return [c, n, sum(L.map(q => min(d(q), S7[q][0]))), sum(L.map(q => S7[q][0]))]; }) : K8.map(([c, n, F]) => [c, n, sum(Object.keys(F).map(q => min(d(q), F[q]))), sum(Object.values(F))]);
  };
  /* Die gewählte Ansicht gilt für alle Module, die eine haben */
  const ansicht = L => { LS.set('portal.ansicht', L ? 'L' : 'S'); LS.set('om5-hub-mode', L ? 'lehrer' : 'schueler'); LS.set('om6-hub-mode', L ? 'L' : 'S'); LS.set('om8-mode', L ? 'L' : 'S'); };
  /* Dunkle Ansicht: dieselbe Einstellung wie in den Klassen, sonst die des Geräts */
  const dunkel = an => { const r = document.documentElement; if (an != null) { LS.set('om-theme', an ? 'dark' : 'light'); r.toggleAttribute('data-dunkel', an); } return r.hasAttribute('data-dunkel'); };
  const KL = ['5', '6', '7', '8', 'M'];
  return { U, KL, LS, dunkel, ansicht, kapitel, lehrer: () => LS.get('portal.ansicht') === 'L', alle: L => KL.map(k => { const r = lies[k](L); r.d = Math.min(r.d, r.n); r.q = r.d / r.n; return r; }), klasse: () => Math.max(0, KL.indexOf(LS.get('portal.klasse') || '')), merke: (i, seite) => { LS.set('portal.klasse', KL[i]); LS.set('portal.start', seite); } };
})();
/* Türen neben dem großen Knopf */
const TUER = [
  [['Lernen', STAND.U[5]], ['Üben: Höhenmeter', STAND.U[5] + '#uebung/alle'], ['Probeschularbeit', STAND.U[5] + '#uebung/probe']],
  [['Lernen', STAND.U[6]], ['Üben: Liniennetz', STAND.U[6] + '#lin'], ['Probeschularbeit', STAND.U[6] + '#lin/probe']],
  [['Lernen', STAND.U[7]], ['Üben: Dunkelkammer', STAND.U[7] + '#via'], ['Probeschularbeit', STAND.U[7] + '#via/probe']],
  [['Lernen', STAND.U[8]], ['Üben: Hüttentour', STAND.U[8] + '#huette'], ['Probeschularbeit', STAND.U[8] + '#huette/probe']],
  [['Lernen', STAND.U.M + 'grundkompetenzen.html'], ['Üben', STAND.U.M + 'probematura.html#ueben'], ['Simulator', STAND.U.M + 'simulator.html'], ['Probematura', STAND.U.M + 'probematura.html']]
];
/* Für die Lehrkraft: Blick auf die Klasse und kurze Aufgaben für den Beamer */
const LEHRE = [['Klassenmodus am Beamer', STAND.U[5] + '#uebung/klasse'], ['Stundenstart am Beamer', STAND.U[6] + '#lin/stunde'], ['Stundenstart am Beamer', STAND.U[7] + '?lehrer#via/stunde']];
/* Stationen, die mehr sind als Regler und Kästchen: [Klasse, Name, worum es geht, Adresse]. Startseite und Labor zeigen sie */
const FUND = [
  [5, 'Das iPad als Neigungsmesser', 'Wie hoch ist die Schule?', '/mathematik_5kl/#trig/schueler/vermessen/2'], [5, 'Steig oder Forststraße?', 'Vier Lösungswege im Wettlauf', '/mathematik_5kl/#quad/schueler/weg/1/szene'], [5, 'Der Berg im Nebel', 'eine Zahl ändert sich, bis es keine Lösung mehr gibt', '/mathematik_5kl/#reihe/quad'],
  [6, 'Geheimschrift mit Vektoren', 'von Caesar bis zum Quantencomputer', '/mathematik_6Kl/mathematik6.html#vek/geheim/1'], [6, 'König − Mann + Frau', 'wie Sprachmodelle rechnen', '/mathematik_6Kl/mathematik6.html#vek/ki/1'], [6, 'Lügen mit Grafiken', 'aus 3 % wird eine Sensation', '/mathematik_6Kl/mathematik6.html#stat/luegen/1'], [6, 'Wann ist die Hälfte weg?', 'zuerst wetten, dann würfeln', '/mathematik_6Kl/mathematik6.html#exp/halbwert/1'],
  [7, 'Im Dunkeln ins Tal', 'so lernt ein neuronales Netz', '/mathematik_7Kl/?schueler#extrem/6'], [7, 'Wer hat die Belege erfunden?', 'die erste Ziffer verrät es', '/mathematik_7Kl/?schueler#zufallsgr/6'], [7, 'Zeiger, die zeichnen', 'ein Stern aus lauter Kreisen', '/mathematik_7Kl/?schueler#fundament/5'], [7, 'Die Rettungsschwimmerin', 'Wo soll sie ins Wasser?', '/mathematik_7Kl/?schueler#optim/5'],
  [8, 'Der Hahn in der Hand', 'zwölf Liter, nach Gefühl', '/mathematik_8Kl/mathematik8.html#glas/1'], [8, 'Deine eigene Glocke', 'zwanzigmal drei Sekunden', '/mathematik_8Kl/mathematik8.html#glas/n1/eigen'], [8, 'Punkt oder kein Punkt?', 'fremde Antworten beurteilen', '/heute/#korrigieren/rad']];
