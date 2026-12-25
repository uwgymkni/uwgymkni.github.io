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
  const lies = {
    5(L) {
      const d = sum(Object.keys(N5).map(k => min((LS.js('om5sum-' + k + '-S', [0]) || [0])[0], N5[k]))), l = LS.js(L ? 'om5-last-lehrer' : 'om5-last-schueler', null), t = l && String(l[1] || '').split(' · ').pop();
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
      const da = (LS.get('om-i3-visited') || '').split(','), z = LS.js('om-nv2-seen', {}), l = LS.js('om8-last-' + (L ? 'L' : 'S'), null);
      const S = 'flaeche-weg ein-rechteck bestimmtes-integral dx-bedeutung experimentierflaeche vorzeichen nullstellen stammfunktion-grafisch stammfunktion-symbolisch plus-c akkumulation hauptsatz fb-minus-fa bestimmt-unbestimmt rechenwerkstatt potenzen weitere-funktionen trigonometrie spezielle-stammfunktion bedingungen flaeche-zwischen-graphen wissenschaft wirtschaft auto-motorrad typ2-speicherteich'.split(' ');
      const d = S.filter(k => da.includes(k)).length + ['glocke', 'sigma', 'formel'].filter(k => z[k]).length + min((((LS.js('om8i-prog', {}).summen || {}).d) || []).length, 6);
      return { d, n: S.length + 9, w: 'Schritten', t: l && l.t ? l.t : 'Fläche = Weg', neu: !(l && l.t), z: U[8] + '#' + (l && l.t ? l.m + '/' + l.h : 'integral/flaeche-weg') };
    },
    M() {
      const D = LS.js('maturatrainer.v1', {}), g = D.gk || {}, l = (D.v2 || {}).last, auf = Object.keys(SM.a), off = SM.k.find(k => !g[k]), x = l && SM.a[l] && !g[SM.a[l][0]] ? l : auf.find(a => SM.a[a][0] === off);
      return { d: SM.k.filter(k => g[k]).length, n: SM.k.length, w: 'Kernstationen', t: x ? SM.a[x][1] : 'Probematura', neu: !l, z: x ? U.M + 'grundkompetenzen.html#' + x : U.M + 'probematura.html' };
    }
  };
  /* Die gewählte Ansicht gilt für alle Module, die eine haben */
  const ansicht = L => { LS.set('portal.ansicht', L ? 'L' : 'S'); LS.set('om5-hub-mode', L ? 'lehrer' : 'schueler'); LS.set('om6-hub-mode', L ? 'L' : 'S'); LS.set('om8-mode', L ? 'L' : 'S'); };
  const KL = ['5', '6', '7', '8', 'M'];
  return { U, KL, LS, ansicht, lehrer: () => LS.get('portal.ansicht') === 'L', alle: L => KL.map(k => { const r = lies[k](L); r.d = Math.min(r.d, r.n); r.q = r.d / r.n; return r; }), klasse: () => Math.max(0, KL.indexOf(LS.get('portal.klasse') || '')), merke: (i, seite) => { LS.set('portal.klasse', KL[i]); LS.set('portal.start', seite); } };
})();
/* Türen neben dem großen Knopf */
const TUER = [
  [['Lernen', STAND.U[5]], ['Höhenmeter', STAND.U[5] + '#uebung/alle'], ['Probeschularbeit', STAND.U[5] + '#uebung/probe']],
  [['Lernen', STAND.U[6]], ['Liniennetz', STAND.U[6] + '#lin'], ['Probeschularbeit', STAND.U[6] + '#lin/probe']],
  [['Lernen', STAND.U[7]], ['Meilensteine', STAND.U[7] + '#via'], ['Probeschularbeit', STAND.U[7] + '#via/probe']],
  [['Lernen', STAND.U[8]], ['Hüttentour', STAND.U[8] + '#huette'], ['Probeschularbeit', STAND.U[8] + '#huette/probe']],
  [['Lernen', STAND.U.M + 'grundkompetenzen.html'], ['Simulator', STAND.U.M + 'simulator.html'], ['Probematura', STAND.U.M + 'probematura.html']]
];
