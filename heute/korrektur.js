/* Punkt oder kein Punkt? Vier Antworten auf dieselbe Aufgabe beurteilen. Die Antworten sind erfunden, die Regeln folgen den Korrekturheften der AHS-Matura 2025 und 2026:
   Verlangte Einheiten müssen dastehen, nicht verlangte zählen nicht. Zwei Ergebnisse, von denen eines falsch ist, geben nichts. Ein richtiges Ergebnis reicht auch ohne Rechenweg.
   q Angabe · v Auftrag · sl was der Schlüssel verlangt · a Antworten [Text, Punkt, Begründung, Gründe (der erste stimmt)] · m so ist der Punkt sicher · satz: Station mit „Satz bauen“ */
const _i = (a, b) => `<span class="ig">∫<sup>${b}</sup><sub>${a}</sub></span>`, _g = (n, x = 't') => `<i>${n}</i>(<i>${x}</i>)`, _DE = 'Ein Punkt für eine richtige Deutung im Sachzusammenhang.', _ME = ' Die Einheit muss dabeistehen.';
const KORREKTUR = [
  { id: 'rad', k: 8, kap: 'int', st: '7', satz: '7', q: `${_g('v')} ist die Geschwindigkeit eines Radfahrers in m/s, ${_t} die Zeit in Sekunden nach dem Losfahren. Es gilt: ${_i(0, 4)} ${_g('v')} d${_t} = 12`,
    v: 'Interpretieren Sie das Ergebnis im gegebenen Sachzusammenhang unter Angabe der zugehörigen Einheiten.', sl: _DE + _ME, m: 'In den ersten 4 Sekunden nach dem Losfahren legt der Radfahrer 12 m zurück.', a: [
      ['Der Weg ist 12.', 0, '12 was? Meter, Kilometer? Die Einheit war ausdrücklich verlangt.', ['Die Einheit fehlt, und sie war verlangt.', 'Das Integral ist kein Weg.', 'Die Rechnung dazu fehlt.']],
      ['In den ersten 4 Sekunden legt er 12 m zurück.', 1, 'Zeitraum, Größe, Zahl mit Einheit: alles da.'],
      ['Nach 4 Sekunden fährt er 12 m/s.', 0, 'Wie schnell er nach 4 Sekunden ist, sagt v(4). Das Integral sammelt den Weg auf.', ['Das wäre v(4) und nicht das Integral.', 'Die Einheit müsste km/h sein.', 'Das Wort „durchschnittlich“ fehlt.']],
      ['der radler komt in den 1. 4 sek 12 meter weit', 1, 'Schön geschrieben ist es nicht. Gedeutet ist es richtig, und es fehlt nichts.']] },
  { id: 'becken', k: 8, kap: 'int', st: '3', satz: '7', q: `${_g('r')} gibt an, wie schnell sich die Wassermenge in einem Speicherbecken ändert (in m³ pro Stunde, ${_t} in Stunden). Es gilt: ${_i(0, 10)} ${_g('r')} d${_t} = 0`,
    v: 'Interpretieren Sie das Ergebnis im gegebenen Sachzusammenhang.', sl: _DE, m: 'Nach 10 Stunden ist genauso viel Wasser im Becken wie zu Beginn.', a: [
      ['Das Becken ist leer.', 0, 'Die Null ist die Änderung und nicht der Inhalt. Das Becken kann randvoll sein.', ['0 ist die Änderung, nicht der Inhalt.', 'Die Einheit m³ fehlt.', 'Das Wort „durchschnittlich“ fehlt.']],
      ['Nach 10 Stunden ist gleich viel Wasser drin wie am Anfang.', 1, 'Genau das heißt es: Unterm Strich hat sich nichts geändert.'],
      ['In den 10 Stunden ist kein Wasser geflossen.', 0, 'Es kann viel geflossen sein. Zufluss und Abfluss heben einander auf.', ['Zufluss und Abfluss können einander aufheben.', 'Es müsste „in der 10. Stunde“ heißen.', 'Dann müsste das Ergebnis negativ sein.']],
      ['Es ist in dieser Zeit so viel zugeflossen wie abgeflossen.', 1, 'Anders gesagt, aber dasselbe. Auch das ist eine richtige Deutung.']] },
  { id: 'lift', k: 8, kap: 'int', st: '3', satz: '7', q: `${_g('v')} ist die Geschwindigkeit eines Lifts in m/s, ${_t} die Zeit in Sekunden. Fährt er hinauf, ist <i>v</i> positiv, fährt er hinunter, negativ. Es gilt: ${_i(0, 60)} ${_g('v')} d${_t} = 15`,
    v: 'Interpretieren Sie das Ergebnis im gegebenen Sachzusammenhang unter Angabe der zugehörigen Einheiten.', sl: _DE + _ME, m: 'Nach 60 Sekunden ist der Lift um 15 m höher als zu Beginn.', a: [
      ['Nach einer Minute ist der Lift 15 m höher als am Anfang.', 1, '60 s sind eine Minute. Höhenunterschied, Zahl, Einheit und Zeitraum stehen da.'],
      ['Der Lift ist in 60 s insgesamt 15 m gefahren.', 0, 'Fährt er zwischendurch hinunter, ist der ganze Weg länger als 15 m. Im Integral zählen Abwärtsfahrten negativ.', ['Abwärtsfahrten zählen im Integral negativ.', 'Es müssten 15 m/s sein.', 'Es fehlt, wie schnell er war.']],
      ['Nach 60 s ist der Lift auf 15 m Höhe.', 0, 'Das wüsste man nur, wenn er bei 0 m gestartet wäre. Darüber steht nichts da.', ['Die Starthöhe ist nicht bekannt.', 'Er müsste auf −15 m sein.', 'Die Einheit fehlt.']],
      ['Höhenunterschied nach 60 s: +15 m', 1, 'Kein ganzer Satz, aber vollständig gedeutet.']] },
  { id: 'strecke', k: 8, kap: 'int', st: '5', q: `${_g('v')} = 2${_t} + 1 ist die Geschwindigkeit eines Wagens in m/s, ${_t} die Zeit in Sekunden.`,
    v: 'Berechnen Sie, wie weit der Wagen in den ersten 3 Sekunden fährt.', sl: 'Ein Punkt für das richtige Ergebnis. Rechenweg und Einheit sind hier nicht verlangt.', m: `${_i(0, 3)} (2${_t} + 1) d${_t} = 12. Der Wagen fährt 12 m weit.`, a: [
      ['12', 1, 'Das Ergebnis stimmt, mehr war nicht verlangt. Schreib den Weg trotzdem dazu: Bei einem Tippfehler rettet dich nur er.'],
      ['12 m oder 21 m', 0, 'Eine Antwort stimmt, die andere nicht. Wer beide stehen lässt, bekommt nichts. Falsches durchstreichen!', ['Zwei Ergebnisse, eines davon ist falsch.', 'Die Einheit müsste m/s sein.', 'Der Rechenweg fehlt.']],
      ['v(3) = 7, also 7 · 3 = 21 m', 0, '7 m/s fährt der Wagen erst am Ende. Am Anfang ist es nur 1 m/s.', ['So schnell ist er erst nach 3 Sekunden.', 'v(3) ist nicht 7.', 'Der Antwortsatz fehlt.']],
      ['Stammfunktion t² + t, 9 + 3 = 12 m', 1, 'Weg und Ergebnis passen. Dass das Integralzeichen fehlt, kostet nichts.']] },
  { id: 'stamm', k: 8, kap: 'int', st: '5', q: `${_g('F', 'x')} = ${_x}² + 3 und ${_g('G', 'x')} = ${_x}² − 5`,
    v: 'Begründen Sie, warum F und G Stammfunktionen derselben Funktion sind.', sl: 'Ein Punkt für eine richtige Begründung.', m: `Beide haben dieselbe Ableitung: <i>F</i> ′(${_x}) = <i>G</i> ′(${_x}) = 2${_x}.`, a: [
      ['Abgeleitet kommt bei beiden 2x heraus.', 1, 'Kurz und vollständig. Stammfunktion heißt, dass die Ableitung passt.'],
      ['Weil in beiden x² vorkommt.', 0, 'Auch in x² + 7x kommt x² vor, und das passt nicht. Es kommt aufs Ableiten an.', ['Vom Ableiten steht nichts da.', 'Es müsste 2x statt x² heißen.', 'Es fehlt ein Beispiel.']],
      ['F und G haben denselben Graphen.', 0, 'Die Graphen sind gleich geformt, aber um 8 gegeneinander verschoben.', ['Die Graphen sind verschoben, nicht gleich.', 'Es fehlt die Skizze dazu.', 'Es müsste „dieselben Nullstellen“ heißen.']],
      ['Sie unterscheiden sich nur in der Konstanten, und die fällt beim Ableiten weg.', 1, 'Damit ist es gleich für alle solchen Paare begründet.']] },
  { id: 'mehl', k: 8, kap: 'norm', st: 'n3', satz: 'n5', q: `Eine Maschine füllt Mehl ab. <i>X</i> ist die Füllmenge eines Sacks in Gramm. Es gilt: <i>P</i>(<i>X</i> ≤ 990) = 0,16`,
    v: 'Interpretieren Sie diese Gleichung im gegebenen Sachzusammenhang.', sl: _DE, m: '16 % der Säcke enthalten höchstens 990 g Mehl.', a: [
      ['16 % der Säcke enthalten höchstens 990 g Mehl.', 1, 'Anteil, Gegenstand und Grenze stehen da, und das „höchstens“ passt zum ≤.'],
      ['Ein Sack wiegt mit 16 % Wahrscheinlichkeit genau 990 g.', 0, 'Aus „höchstens“ wurde „genau“. Für einen einzelnen Wert wäre die Wahrscheinlichkeit 0.', ['Aus „höchstens“ wurde „genau“.', 'Es müsste 0,16 % heißen.', 'Von einem einzelnen Sack darf man nicht reden.']],
      ['16 % der Säcke sind zu leicht.', 0, 'Was „zu leicht“ heißt, steht nirgends. Die 990 g gehören in den Satz.', ['Die Grenze von 990 g fehlt.', 'Es müssten 84 % sein.', 'Die Standardabweichung fehlt.']],
      ['Die Wahrscheinlichkeit, dass X kleiner gleich 990 ist, beträgt 0,16.', 0, 'Das ist die Gleichung, laut vorgelesen. Säcke und Gramm kommen nicht vor.', ['Nur vorgelesen und nicht gedeutet.', '≤ heißt „kleiner“ und nicht „kleiner gleich“.', '0,16 müsste gerundet werden.']]] },
  { id: 'drohne', k: 7, kap: 'diff', st: 'bewegung', q: `${_g('h')} ist die Höhe einer Drohne in Metern, ${_t} die Zeit in Sekunden nach dem Start. Es gilt: <i>h</i> ′(6) = −2`,
    v: 'Interpretieren Sie das im gegebenen Sachzusammenhang unter Angabe der zugehörigen Einheiten.', sl: _DE + _ME, m: '6 Sekunden nach dem Start sinkt die Drohne mit einer Geschwindigkeit von 2 m/s.', a: [
      ['Nach 6 Sekunden sinkt die Drohne mit 2 m/s.', 1, 'Zeitpunkt, Richtung, Zahl mit Einheit. Das Minus steckt im Wort „sinkt“.'],
      ['Nach 6 Sekunden ist sie um 2 m gesunken.', 0, 'h′ sagt, wie schnell sie in diesem Augenblick sinkt. Eine Strecke ist das nicht.', ['h′ ist eine Geschwindigkeit, keine Strecke.', 'Es müsste „gestiegen“ heißen.', 'Der Zeitpunkt fehlt.']],
      ['Die momentane Änderungsrate an der Stelle 6 ist −2.', 0, 'Mathematisch stimmt der Satz. Von der Drohne steht aber nichts da, und die Einheit fehlt auch.', ['Ohne Drohne und ohne Einheit ist es keine Deutung.', 'Es müsste „mittlere“ statt „momentane“ heißen.', 'Das Minus gehört weg.']],
      ['Die Drohne ist nach 6 s auf −2 m.', 0, 'Das wäre h(6) = −2. Der Strich fragt danach, wie schnell sich die Höhe ändert.', ['Das wäre h(6) und nicht h′(6).', 'Die Einheit müsste cm sein.', 'Es fehlt, wo sie gestartet ist.']]] },
  { id: 'stueck', k: 7, kap: 'kurven', st: 'extrem', q: `${_g('K', 'x')} sind die Kosten pro Stück in Euro, wenn ${_x} Stück erzeugt werden. Es gilt: <i>K</i> ′(400) = 0, und <i>K</i> ″(${_x}) ist überall positiv.`,
    v: 'Interpretieren Sie diese beiden Angaben gemeinsam im gegebenen Sachzusammenhang.', sl: _DE, m: 'Werden 400 Stück erzeugt, sind die Kosten pro Stück am geringsten.', a: [
      ['K hat bei 400 einen Tiefpunkt.', 0, 'Richtig erkannt, aber nicht übersetzt. Was heißt das für die Kosten?', ['Es ist nicht auf die Kosten übertragen.', 'Es ist ein Hochpunkt.', 'Aus K′(400) = 0 folgt gar nichts.']],
      ['Bei 400 Stück ist ein Stück am billigsten.', 1, 'Alltagssprache ist erlaubt. „Am billigsten“ trifft es genau.'],
      ['Bei 400 Stück kostet ein Stück nichts.', 0, 'Die Null ist die Steigung und nicht der Preis.', ['0 ist die Steigung, nicht der Preis.', 'Es müssten 400 € sein.', 'K″ ist nicht ausgerechnet.']],
      ['Bei 400 Stück sind die Stückkosten am höchsten.', 0, 'K″ positiv heißt linksgekrümmt. Die Kurve liegt wie eine Schüssel, unten ist der kleinste Wert.', ['K″ > 0 gehört zu einem Tiefpunkt.', 'Es geht um die Gesamtkosten.', 'Die Einheit fehlt.']]] },
  { id: 'wirkt', k: 7, kap: 'stoch', st: 'bernoulli', q: 'Ein Medikament wirkt bei jeder Person mit der Wahrscheinlichkeit 0,9, unabhängig von den anderen. 10 Personen nehmen es ein.',
    v: `Geben Sie ein Ereignis in diesem Sachzusammenhang an, dessen Wahrscheinlichkeit mit 1 − 0,9${_s(10)} berechnet wird.`, sl: 'Ein Punkt für das Angeben eines passenden Ereignisses.', m: 'Das Medikament wirkt bei mindestens einer der 10 Personen nicht.', a: [
      ['Bei mindestens einer Person wirkt es nicht.', 1, '0,9 hoch 10 heißt: Es wirkt bei allen zehn. Das Gegenteil davon ist mindestens eine Ausnahme.'],
      ['Es wirkt bei mindestens einer Person.', 0, 'Dafür müsste man den Fall abziehen, dass es bei keiner wirkt. Das wäre 1 − 0,1 hoch 10.', ['Abgezogen wird „wirkt bei allen“, nicht „wirkt bei keiner“.', 'Es müsste „bei genau einer Person“ heißen.', 'Die Zahl 0,9 fehlt.']],
      ['Es wirkt bei keiner Person.', 0, 'Das Gegenteil von „alle“ ist nicht „keine“. Eine einzige Ausnahme reicht schon.', ['Das Gegenteil von „alle“ ist nicht „keine“.', 'Dafür müsste man 0,9 · 10 rechnen.', 'Es fehlt, wie viele es nehmen.']],
      ['Es wirkt bei höchstens 9 von den 10 Leuten.', 1, 'Höchstens neun heißt: nicht bei allen. Das ist dasselbe Ereignis.']] },
  { id: 'los', k: 7, kap: 'stoch', st: 'erwartung', q: 'Ein Los kostet 2 €. <i>X</i> ist der Gewinn pro Los in Euro, der Einsatz ist schon abgezogen. Es gilt: <i>E</i>(<i>X</i>) = −0,40',
    v: 'Interpretieren Sie diesen Erwartungswert im gegebenen Sachzusammenhang.', sl: _DE, m: 'Auf lange Sicht verliert man durchschnittlich 0,40 € pro Los.', a: [
      ['Bei sehr vielen Losen verliert man im Schnitt 40 Cent pro Los.', 1, '„Im Schnitt“ und „pro Los“: Genau das sagt ein Erwartungswert.'],
      ['Bei jedem Los verliert man 40 Cent.', 0, 'Das kommt vielleicht nie vor. Einmal sind 2 € weg, einmal gewinnt man. 40 Cent sind der Durchschnitt.', ['Es ist ein Durchschnitt und nicht jedes Los.', 'Es müssten 40 € sein.', 'Die Wahrscheinlichkeit fehlt.']],
      ['Man verliert mit 40 % Wahrscheinlichkeit.', 0, 'Der Erwartungswert ist hier ein Betrag in Euro, keine Wahrscheinlichkeit.', ['Das ist ein Betrag, keine Wahrscheinlichkeit.', 'Es müssten 60 % sein.', 'Es fehlt, was ein Los kostet.']],
      ['Nach 100 Losen hat man ungefähr 40 € weniger.', 1, '100 · 0,40 € = 40 €. Das „ungefähr“ ist wichtig, denn sicher ist nichts.']] },
  { id: 'bakt', k: 6, kap: 'fun', st: 'sekante', q: `${_g('N')} ist die Zahl der Bakterien in Tausend, ${_t} die Zeit in Stunden. Es gilt: ${_b('<i>N</i>(5) − <i>N</i>(2)', '5 − 2')} = 4`,
    v: 'Interpretieren Sie das Ergebnis im gegebenen Sachzusammenhang unter Angabe der zugehörigen Einheiten.', sl: _DE + _ME, m: `Von ${_t} = 2 bis ${_t} = 5 Stunden kommen durchschnittlich 4000 Bakterien pro Stunde dazu.`, a: [
      ['Von t = 2 bis t = 5 kommen im Schnitt 4000 Bakterien pro Stunde dazu.', 1, 'Zeitraum, „im Schnitt“, Zahl mit Einheit. So klingt eine mittlere Änderungsrate in Worten.'],
      ['Nach 5 Stunden sind es um 4000 mehr als nach 2 Stunden.', 0, 'Durch 3 wurde schon dividiert, 4000 sind es also pro Stunde. Insgesamt kommen 12 000 dazu.', ['Das ist pro Stunde und nicht insgesamt.', 'Es müssten 4 statt 4000 sein.', 'Es müsste „weniger“ heißen.']],
      ['Zwischen 2 h und 5 h werden es jede Stunde genau 4000 mehr.', 0, 'Es ist nur der Durchschnitt. In einer Stunde können es 3000 sein, in einer anderen 5000.', ['Es ist ein Mittelwert, nicht jede Stunde gleich.', 'Der Zeitraum fehlt.', 'Es sind 4000 pro Minute.']],
      ['im Mittel +4 Tausend Bakterien je Stunde (von 2 h bis 5 h)', 1, 'Kein ganzer Satz, aber es steht alles da.']] },
  { id: 'auto', k: 6, kap: 'exp', st: 'ca', q: `Der Wert eines Autos beträgt <i>W</i>(${_t}) = 24\u202f000 · 0,85${_s(_t)}, <i>W</i> in Euro, ${_t} in Jahren nach dem Kauf.`,
    v: 'Interpretieren Sie die Zahl 0,85 im gegebenen Sachzusammenhang.', sl: _DE, m: 'Der Wert des Autos nimmt jedes Jahr um 15 % ab.', a: [
      ['Das Auto verliert jedes Jahr 15 % seines Werts.', 1, '0,85 = 1 − 0,15. Gemeint ist der Wert vom Jahr davor, und so liest man den Satz auch.'],
      ['Das Auto verliert jedes Jahr 85 %.', 0, '85 % bleiben übrig, verloren gehen 15 %.', ['85 % bleiben übrig, 15 % gehen verloren.', 'Es müsste 0,85 % heißen.', 'Es gilt nur im ersten Jahr.']],
      ['Jedes Jahr ist es um 3600 € weniger wert.', 0, 'Das stimmt nur im ersten Jahr. Danach sind es 15 % von einem kleineren Betrag.', ['Das stimmt nur im ersten Jahr.', '15 % von 24 000 € sind 2400 €.', 'Das Auto wird jedes Jahr mehr wert.']],
      ['Es ist jedes Jahr nur noch 85 % von dem wert, was es im Jahr davor wert war.', 1, 'Etwas umständlich, aber richtig und vollständig.']] },
  { id: 'pool', k: 5, kap: 'funktionen', st: 'deuten', q: `Ein Schwimmbecken wird ausgelassen. <i>V</i>(${_t}) = 90 − 1,5${_t} ist die Wassermenge in m³, ${_t} die Zeit in Stunden.`,
    v: 'Interpretieren Sie die Zahl 1,5 im gegebenen Sachzusammenhang unter Angabe der zugehörigen Einheit.', sl: _DE + _ME, m: 'Pro Stunde fließen 1,5 m³ Wasser aus dem Becken.', a: [
      ['Pro Stunde rinnen 1,5 m³ aus dem Becken.', 1, 'Zahl, Einheit und was passiert. Mehr braucht es nicht.'],
      ['Nach 1,5 Stunden ist das Becken leer.', 0, '1,5 sagt, wie viel pro Stunde abrinnt. Leer ist das Becken erst nach 90 : 1,5 = 60 Stunden.', ['1,5 sagt, wie schnell es abrinnt, nicht wie lange.', 'Es müsste „voll“ heißen.', 'Die Einheit fehlt.']],
      ['Das hat mit der Steigung zu tun.', 0, 'Ein Fachwort allein deutet nichts. Was passiert im Becken?', ['Vom Becken steht nichts da.', '1,5 ist der Startwert.', 'Es fehlt der Graph dazu.']],
      ['Es werden jede Stunde 1,5 m³ weniger.', 1, '„Weniger“ sagt dasselbe wie „rinnt ab“.']] },
  { id: 'keine', k: 5, kap: 'quad', st: 'disk', q: `${_x}² + 4 = 0`,
    v: 'Begründen Sie, warum diese Gleichung keine reelle Lösung hat.', sl: 'Ein Punkt für eine richtige Begründung.', m: `Es müsste ${_x}² = −4 sein. Das Quadrat einer reellen Zahl ist aber nie negativ.`, a: [
      ['x² müsste −4 sein, aber ein Quadrat ist nie negativ.', 1, 'Was herauskommen müsste und warum das nicht geht: beides da.'],
      ['Weil man das nicht ausrechnen kann.', 0, 'Das sagt nur noch einmal, was zu begründen war.', ['Das ist die Behauptung noch einmal, kein Grund.', 'Man kann es ausrechnen, x ist 2.', 'Die Probe fehlt.']],
      ['x = 2 eingesetzt ist 8, also nicht null.', 0, 'Damit ist nur die Zahl 2 ausgeschlossen. Es gibt aber unendlich viele andere.', ['Ein Beispiel schließt nur eine einzige Zahl aus.', '2² + 4 ist nicht 8.', 'Man müsste −2 einsetzen.']],
      ['Unter der Wurzel steht −4, das geht bei reellen Zahlen nicht.', 1, 'Auch über die Lösungsformel kommt man zu diesem Grund.']] }
];
