/* „Mach die Antwort punktreif“: Jede Antwort mit Punkt und jedes Muster muss bestehen, jede ohne Punkt nicht. Aufruf im Hauptordner: node quellen/reif_test.js */
const fs = require('fs'), stil = "const _x='x',_t='t',_s=e=>'^'+e,_b=(a,b)=>'('+a+')/('+b+')';";
const { K, reif } = new Function(stil + fs.readFileSync('heute/korrektur.js', 'utf8') + ';return {K:KORREKTUR,reif}')();
const glatt = s => s.replace(/<[^>]+>/g, ''), Z = [
  ['rad', 'Der Radfahrer fährt in den ersten vier Sekunden 12 Meter weit.', 1], ['rad', 'Der zurückgelegte Weg von 0 bis 4 Sekunden beträgt 12 m.', 1], ['rad', '12 m', 0], ['rad', 'Er fährt 12 m weit.', 0], ['rad', 'In den ersten 4 Sekunden fährt er 12 m pro Sekunde.', 0],
  ['becken', 'Nach 10 h ist die Wassermenge gleich groß wie am Anfang.', 1], ['becken', 'Die Wassermenge hat sich in 10 Stunden insgesamt nicht geändert.', 1], ['becken', 'Es ist so viel zugeflossen wie abgeflossen.', 0], ['becken', 'Nach 10 Stunden ist das Becken leer.', 0],
  ['lift', 'Der Lift steht nach 60 s um 15 m über dem Startpunkt.', 1], ['lift', 'Er ist 15 m höher.', 0], ['lift', 'Nach 60 s fährt der Lift 15 m/s.', 0],
  ['strecke', 'Er fährt 12 m weit.', 1], ['strecke', '21', 0], ['strecke', '12 m/s', 0], ['strecke', '120', 0],
  ['stamm', "F'(x) = G'(x) = 2x", 1], ['stamm', 'Beide haben die gleiche Ableitung.', 1], ['stamm', 'Weil man sie ableiten kann.', 0],
  ['mehl', 'Mit einer Wahrscheinlichkeit von 16 % enthält ein zufällig gewählter Sack höchstens 990 g.', 1], ['mehl', '16 % der Säcke enthalten mindestens 990 g.', 0], ['mehl', '16 % enthalten höchstens 990 g', 0],
  ['drohne', '6 s nach dem Start bewegt sich die Drohne mit 2 m/s nach unten.', 1], ['drohne', 'Die Drohne sinkt durchschnittlich mit 2 m/s in 6 s.', 0], ['drohne', 'Nach 6 s steigt sie mit 2 m/s.', 0], ['drohne', 'Die Drohne sinkt mit 2 m/s.', 0],
  ['stueck', 'Die Stückkosten sind bei 400 Stück minimal.', 1], ['stueck', 'Bei 400 Stück kostet die Herstellung für ein Stück am wenigsten.', 1], ['stueck', 'Bei 400 Stück ist ein Stück am billigsten.', 0],
  ['wirkt', 'Es wirkt nicht bei allen zehn Personen.', 1], ['wirkt', 'Bei weniger als 10 Personen wirkt das Medikament.', 1], ['wirkt', 'Bei genau einer Person wirkt es nicht.', 0], ['wirkt', 'Es wirkt bei allen.', 0],
  ['los', 'Man verliert im Mittel 0,4 € je Los.', 1], ['los', 'Man verliert 40 Cent pro Los.', 0], ['los', 'Man gewinnt im Schnitt 40 Cent pro Los.', 0], ['los', 'Man verliert im Schnitt 40 € pro Los.', 0],
  ['bakt', 'Die Zahl der Bakterien steigt zwischen der 2. und der 5. Stunde im Mittel um 4 000 pro Stunde.', 1], ['bakt', 'Von 2 bis 5 kommen durchschnittlich 4 Bakterien pro Stunde dazu.', 0], ['bakt', 'Im Schnitt kommen 4000 pro Stunde dazu.', 0],
  ['auto', 'Der Wert sinkt jährlich um 15 Prozent.', 1], ['auto', 'Der Wert sinkt pro Jahr auf 85 % des Vorjahreswerts.', 1], ['auto', 'Der Wert sinkt pro Jahr um 85 %.', 0], ['auto', 'Der Wert nimmt um 15 % ab.', 0], ['auto', 'Jedes Jahr nimmt der Wert um 85 % des Werts ab.', 0],
  ['pool', 'Die Wassermenge nimmt stündlich um 1,5 m³ ab.', 1], ['pool', 'Es fließen 1,5 m³ ab.', 0], ['pool', 'Pro Stunde kommen 1,5 m³ dazu.', 0], ['pool', 'Pro Stunde rinnen 1,5 Liter aus dem Becken.', 0],
  ['keine', 'x² ist immer mindestens 0, also ist x² + 4 mindestens 4.', 1], ['keine', 'Die Diskriminante ist negativ, daher gibt es keine reelle Lösung.', 1], ['keine', 'Es geht nicht.', 0], ['keine', 'x² müsste −4 sein.', 0]
];
let f = 0, n = 0; const t = (id, s, p) => { n++; const h = reif(id, glatt(s)); if (!h !== !!p) { f++; console.log('FALSCH', id, p ? 'sollte bestehen' : 'dürfte nicht bestehen', '|', glatt(s), '|', h); } };
K.forEach(q => { q.a.forEach(a => t(q.id, a[0], a[1])); t(q.id, q.m, 1); }); Z.forEach(z => t(...z));
console.log(f ? f + ' Fehler' : 'alles richtig', 'bei', n, 'Sätzen'); process.exitCode = f ? 1 : 0;
