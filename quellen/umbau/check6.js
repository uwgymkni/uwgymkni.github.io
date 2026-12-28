/* 6. Klasse: zusätzliche Fragen für den Kurzcheck, damit jede Station mindestens drei hat (28.12.2026).
   Aufbau wie CHECK in den Modulen: q Frage, o Antworten (a: Nummer der richtigen, gemischt wird beim Anzeigen) oder n Zahl,
   tol Spielraum, l und u Beschriftung, s Lösung als Text, tip Tipp, why Begründung. z6(a, b) liefert eine ganze Zufallszahl. */
/*@fun*/
{
  maschine: [
    { q: 'Eine Maschine rechnet x · x. Die Eingaben 3 und −3 liefern beide 9. Ist das eine Funktion?', o: ['ja', 'nein, weil 9 zweimal vorkommt', 'nur für positive x'], a: 0, tip: 'Zähl die Ausgaben pro Eingabe, nicht die Eingaben pro Ausgabe.', why: 'Jede Eingabe hat genau eine Ausgabe. Dass zwei Eingaben dieselbe Ausgabe haben, ist erlaubt.' },
    { q: 'Welche Zuordnung ist sicher eine Funktion?', o: ['Schüler/in → Geburtsmonat', 'Geburtsmonat → Schüler/in', 'Schuhgröße → Schüler/in'], a: 0, tip: 'Gibt es zu jeder Eingabe nur eine Antwort?', why: 'Jede Person hat genau einen Geburtsmonat. Umgekehrt gehören zu einem Monat meist mehrere Personen.' }],
  darstellung: [
    () => { const x = z6(3, 9); return { q: `f(x) = 5 · x − 4. Bei welcher Stelle ist der Funktionswert ${5 * x - 4}?`, n: x, tol: .01, l: 'x =', s: String(x), tip: 'Der Wert ist gegeben. Rechne rückwärts.', why: `${5 * x - 4} + 4 = ${5 * x}, und ${5 * x} : 5 = ${x}.` }; },
    { q: 'Der Punkt (6 | 2) liegt auf dem Graphen von f. Welche Aussage passt?', o: ['f(6) = 2', 'f(2) = 6', 'f(6) + 2 = 0'], a: 0, tip: 'Die erste Zahl ist die Stelle.', why: 'Der Punkt (x | f(x)) hat zuerst die Stelle, dann den Wert.' }],
  linear: [
    () => { const k = z6(2, 5), d = z6(1, 6); return { q: `Eine Gerade geht durch (0 | ${d}) und (1 | ${d + k}). Wie groß ist k?`, n: k, tol: .01, l: 'k =', s: String(k), tip: 'Um wie viel geht es bei einem Schritt nach rechts hinauf?', why: `${d + k} − ${d} = ${k}. Die Höhe bei x = 1 allein wäre k + d.` }; },
    { q: 'Tarif A: 5 € plus 1 € pro Stunde. Tarif B: 2 € pro Stunde. Was stimmt?', o: ['Bis 5 Stunden ist B billiger, danach A.', 'A ist immer billiger.', 'B ist immer billiger.'], a: 0, tip: 'Wo kosten beide gleich viel?', why: '5 + x = 2 · x gilt bei x = 5. Davor zahlt man bei A noch den Startpreis ab.' }],
  quadratisch: [
    { q: 'Welche Parabel ist schmaler als die Normalparabel?', o: ['f(x) = 3x²', 'f(x) = 0,3x²', 'f(x) = x² + 3'], a: 0, tip: 'Welche Zahl streckt die Werte?', why: 'Mal 3 wächst dreimal so schnell. Mal 0,3 wird breiter, plus 3 schiebt nur hinauf.' },
    { q: 'f(x) = x² + c hat keine Nullstelle. Was gilt für c?', o: ['c ist positiv', 'c ist negativ', 'c ist 0'], a: 0, tip: 'Wo liegt der tiefste Punkt?', why: 'Der Scheitel ist (0 | c). Liegt er über der x-Achse, wird die Achse nie erreicht.' }],
  steigen: [
    { q: 'f(2) < f(5). Folgt daraus, dass f in [2; 5] streng monoton steigt?', o: ['nein', 'ja', 'nur bei Geraden nicht'], a: 0, tip: 'Was kann zwischen 2 und 5 passieren?', why: 'Dazwischen darf der Graph fallen und wieder steigen. Ein passendes Paar beweist noch nichts.' },
    { q: 'f ist in [0; 10] streng monoton fallend. Welche Reihenfolge stimmt sicher?', o: ['f(1) > f(4) > f(9)', 'f(1) < f(4) < f(9)', 'f(9) = f(1)'], a: 0, tip: 'Weiter rechts heißt hier …', why: 'Fallend heißt: Je größer die Stelle, desto kleiner der Wert.' }],
  extrem: [
    { q: 'Ein Graph hat auf [0; 8] die Hochpunkte (2 | 5) und (6 | 4). Am rechten Rand ist f(8) = 7, am linken f(0) = 1. Wie groß ist das Maximum?', n: 7, tol: .01, l: 'Maximum =', s: '7', tip: 'Vergleiche Hochpunkte und Ränder.', why: 'Der Randwert 7 ist größer als beide Hochpunkte.' },
    { q: 'Bei (3 | 5) liegt ein Hochpunkt. Was ist die Extremstelle?', o: ['3', '5', '(3 | 5)'], a: 0, tip: 'Eine Stelle ist immer ein x-Wert.', why: 'Stelle heißt x-Wert, also 3. Der Punkt selbst heißt Extrempunkt.' }],
  kurve: [
    { q: 'Ein Graph fällt und wird dabei immer flacher. Er ist …', o: ['fallend und linksgekrümmt', 'fallend und rechtsgekrümmt', 'steigend und linksgekrümmt'], a: 0, tip: 'Fahr ihn in Gedanken von links nach rechts ab.', why: 'Bergab und immer flacher heißt: Man lenkt nach links, wie am Weg in einen Talboden.' },
    { q: 'Rund um einen Tiefpunkt ist ein Graph …', o: ['linksgekrümmt', 'rechtsgekrümmt', 'gar nicht gekrümmt'], a: 0, tip: 'Denk an eine Schüssel.', why: 'Hinunter und wieder hinauf ist eine Linkskurve.' }],
  detektiv: [
    { q: 'Ein Graph geht bei x = 4 von oberhalb nach unterhalb der x-Achse. Dort liegt …', o: ['eine Nullstelle', 'ein Hochpunkt', 'ein Tiefpunkt'], a: 0, tip: 'Welchen Wert hat f auf der x-Achse?', why: 'Auf der x-Achse ist der Funktionswert 0.' },
    { q: 'Ein Graph steigt bis x = 2, fällt bis x = 5 und steigt dann wieder. Wo liegt der Tiefpunkt?', n: 5, tol: .01, l: 'x =', s: '5', tip: 'Zuerst hinunter, dann hinauf.', why: 'Bei x = 5 wechselt die Richtung von Fallen auf Steigen.' },
    { q: 'Ein Graph hat genau einen Hochpunkt und einen Tiefpunkt. Auf wie vielen Stücken ist er streng monoton?', n: 3, tol: .01, l: 'Stücke:', s: '3', tip: 'Zähl die Richtungswechsel.', why: 'Zwei Richtungswechsel teilen den Graphen in drei Stücke.' }],
  aenderung: [
    { q: 'f(3) = 14 und f(7) = 6. Wie groß ist die absolute Änderung von 3 bis 7?', n: -8, tol: .01, l: 'Δy =', s: '−8', tip: 'Ende minus Anfang.', why: '6 − 14 = −8. Das Minus zeigt, dass der Wert gesunken ist.' },
    { q: 'Ort A: plus 12 cm in 3 Stunden. Ort B: plus 15 cm in 5 Stunden. Wo steigt das Wasser schneller?', o: ['in A', 'in B', 'gleich schnell'], a: 0, tip: 'Rechne pro Stunde.', why: 'A: 12 : 3 = 4 cm pro Stunde. B: 15 : 5 = 3 cm pro Stunde.' },
    { q: 'Was bedeutet Δx = 6 h bei einer Pegelkurve?', o: ['Es sind 6 Stunden vergangen.', 'Es ist 6 Uhr.', 'Der Pegel steigt 6 Stunden lang.'], a: 0, tip: 'Δ heißt Unterschied.', why: 'Δx ist die Zeit zwischen Anfang und Ende. Was der Pegel dabei macht, sagt Δy.' }],
  sekante: [
    () => { const a = z6(1, 3), h = z6(2, 4), k = z6(2, 6) * (Math.random() < .5 ? -1 : 1), y = z6(20, 30); return { q: `f(${a}) = ${y} und f(${a + h}) = ${y + k * h}. Wie groß ist die mittlere Änderungsrate?`, n: k, tol: .01, l: '', s: String(k).replace('-', '−'), tip: 'Unterschied der Werte durch Unterschied der Stellen, beide Male Ende minus Anfang.', why: `(${y + k * h} − ${y}) : (${a + h} − ${a}) = ${String(k * h).replace('-', '−')} : ${h} = ${String(k).replace('-', '−')}.` }; },
    { q: 'Eine Sekante ist waagrecht. Was weiß man sicher?', o: ['Beide Randwerte sind gleich.', 'Der Graph ist dazwischen waagrecht.', 'Es gibt dort keine Hochpunkte.'], a: 0, tip: 'Die Sekante kennt nur zwei Punkte.', why: 'Steigung 0 heißt nur: Anfang und Ende liegen gleich hoch.' }],
  relativ: [
    { q: 'Ein Preis sinkt von 80 € auf 60 €. Um wie viel Prozent?', n: 25, tol: .01, l: '', u: '%', s: '25 %', tip: 'Geteilt wird durch den alten Preis.', why: '20 : 80 = 0,25. Wer durch 60 teilt, vergleicht mit dem falschen Preis.' },
    { q: 'Eine Zahl verdreifacht sich. Um wie viel Prozent ist sie gestiegen?', n: 200, tol: .01, l: '+', u: '%', s: '200 %', tip: 'Wie viel kommt dazu?', why: 'Aus 100 % werden 300 %. Dazugekommen sind 200 %.' }],
  lesen: [
    { q: '„Die Zahl der Radfahrten ist um ein Fünftel gestiegen.“ Welches Maß?', o: ['relative Änderung', 'absolute Änderung', 'Änderungsrate'], a: 0, tip: 'Ein Fünftel wovon?', why: 'Ein Anteil vom Ausgangswert ist eine relative Änderung, hier plus 20 %.' },
    { q: '„Der See ist heute um 4 °C wärmer als gestern.“ Welches Maß?', o: ['absolute Änderung', 'relative Änderung', 'Prozentpunkte'], a: 0, tip: 'Welche Einheit steht dabei?', why: 'Ein Unterschied in der Einheit der Größe ist eine absolute Änderung.' },
    { q: 'Welches Maß braucht man für die Frage „Wie schnell ist es gegangen?“', o: ['die Änderungsrate', 'die absolute Änderung', 'die relative Änderung'], a: 0, tip: 'Es kommt auf die Zeit an.', why: 'Die Rate teilt die Änderung durch die vergangene Zeit.' }],
  tricks: [
    { q: 'Zwei Balken stehen für 90 und 100. Die Achse beginnt bei 80. Wievielmal so hoch wirkt der zweite Balken?', n: 2, tol: .01, l: '', u: '-mal', s: '2-mal', tip: 'Von beiden Balken fehlen unten 80.', why: 'Zu sehen sind nur 10 und 20. Der zweite wirkt doppelt so hoch, ist aber nur rund 11 % größer.' },
    { q: 'Eine Aktie fiel zuerst von 100 auf 60 und stieg dann auf 90. Welche Schlagzeile ist richtig gerechnet, zeigt aber nur einen Teil?', o: ['„Aktie um 50 % gestiegen“', '„Aktie um 30 % gestiegen“', '„Aktie um 10 % gestiegen“'], a: 0, tip: 'Von welchem Punkt aus wird gerechnet?', why: 'Von 60 auf 90 sind es plus 50 %. Insgesamt liegt die Aktie aber 10 % unter dem Anfang.' },
    { q: 'Was hilft am besten gegen eine irreführende Grafik?', o: ['die Zahlen an Achse und Balken lesen', 'nur die Überschrift lesen', 'die Balken mit dem Auge vergleichen'], a: 0, tip: 'Das Auge sieht nur Längen.', why: 'Die Zahlen stimmen meistens. Die Wirkung entsteht durch Achse und Ausschnitt.' }],
  lab: [
    { q: 'Die mittlere Änderungsrate in [1; 4] ist −2. Was folgt sicher?', o: ['f(4) ist um 6 kleiner als f(1).', 'f fällt überall zwischen 1 und 4.', 'f(4) ist negativ.'], a: 0, tip: 'Rate mal Länge des Intervalls.', why: '−2 · 3 = −6. Wie der Graph dazwischen verläuft, sagt die Rate nicht.' },
    { q: 'f ist in [2; 6] streng monoton steigend. Wie ist dort jede mittlere Änderungsrate?', o: ['positiv', 'negativ', 'null'], a: 0, tip: 'Welche Richtung hat jede Sekante?', why: 'Der spätere Wert ist immer größer, also ist der Zähler positiv.' },
    { q: 'Ein Graph geht durch (0 | 3), (2 | 7) und (4 | 3). Wie groß ist die mittlere Änderungsrate in [0; 4]?', n: 0, tol: .01, l: '', s: '0', tip: 'Nur Anfang und Ende zählen.', why: '(3 − 3) : 4 = 0, obwohl der Graph dazwischen bis 7 hinaufgeht.' }],
  umkehr: [
    { q: 'f(x) = 2 · x + 6. Welche Stelle gehört zum Wert 14?', n: 4, tol: .01, l: 'x =', s: '4', tip: 'Rechne rückwärts: zuerst minus 6.', why: '14 − 6 = 8 und 8 : 2 = 4.' },
    { q: 'Warum ist f(x) = x² auf ganz ℝ nicht umkehrbar?', o: ['Zum Wert 9 gehören zwei Stellen.', 'Zu x = 3 gehören zwei Werte.', 'Der Graph geht durch den Ursprung.'], a: 0, tip: 'Denk an die waagrechte Linie.', why: '3 und −3 haben beide den Wert 9. Rückwärts weiß man nicht, welche Stelle gemeint ist.' },
    { q: 'g(x) = x + 3 und f(x) = 2 · x. Was ist f(g(4))?', n: 14, tol: .01, l: '', s: '14', tip: 'Von innen nach außen: zuerst g.', why: 'g(4) = 7, dann f(7) = 14. Andersherum käme 11 heraus.' }],
  potenz: [
    () => { const m = z6(2, 5), n = z6(2, 4); return { q: `(a hoch ${m}) hoch ${n} = a hoch ?`, n: m * n, tol: .01, l: '', s: String(m * n), tip: 'Wie viele Gruppen, wie viele Faktoren pro Gruppe?', why: `${n} Gruppen zu je ${m} Faktoren: ${n} · ${m} = ${m * n}.` }; },
    { q: 'Was ist 5 hoch 0?', o: ['1', '0', '5'], a: 0, tip: 'Geh die Treppe hinunter: 25, 5, …', why: 'Jede Stufe hinunter heißt durch 5. Nach 5 kommt 5 : 5 = 1.' }],
  bruch: [
    { q: '64 hoch 1/3 = ?', n: 4, tol: .01, l: '', s: '4', tip: 'Welche Zahl dreimal mit sich selbst multipliziert ergibt 64?', why: '4 · 4 · 4 = 64.' },
    { q: 'Welche Schreibweise ist die Gleitkommadarstellung von 47 000?', o: ['4,7 · 10⁴', '47 · 10³', '0,47 · 10⁵'], a: 0, tip: 'Genau eine Stelle vor dem Komma, und die ist nicht 0.', why: 'Alle drei sind 47 000. Nur bei 4,7 steht genau eine Ziffer (nicht 0) vor dem Komma.' }],
  typen: [
    { q: 'Welcher Graph besteht aus zwei getrennten Ästen?', o: ['f(x) = 2 : x', 'f(x) = x²', 'f(x) = √x'], a: 0, tip: 'Wo darf man x nicht einsetzen?', why: 'Durch 0 kann man nicht dividieren. Links und rechts davon entsteht je ein Ast.' },
    { q: 'Ein Graph steigt für x ≥ 0 immer langsamer und beginnt in (0 | 0). Welcher Typ passt?', o: ['Wurzelfunktion', 'Exponentialfunktion', 'Potenzfunktion x³'], a: 0, tip: 'Welcher Graph wird immer flacher?', why: '√x wächst immer langsamer. Die beiden anderen werden rechts immer steiler.' },
    { q: 'Welche Funktion ist eine Gerade?', o: ['f(x) = 4 − 3 · x', 'f(x) = 4 : x', 'f(x) = 4ˣ'], a: 0, tip: 'Die Form k · x + d darf auch verdreht dastehen.', why: 'k = −3 und d = 4.' }],
  zettel: [
    { q: 'Ein Preis steigt von 50 € auf 60 €. Um wie viel Prozent?', n: 20, tol: .01, l: '', u: '%', s: '20 %', tip: 'Änderung durch alten Preis.', why: '10 : 50 = 0,2 = 20 %.' },
    { q: 'f ist in [2; 8] streng monoton steigend. Was folgt sicher?', o: ['f(3) < f(7)', 'f(3) > 0', 'f hat eine Nullstelle.'], a: 0, tip: 'Was sagt die Monotonie über Vorzeichen?', why: 'Nur die Reihenfolge der Werte ist sicher. Alle Werte könnten auch negativ sein.' },
    { q: 'f(1) = 9 und f(4) = 3. Wie groß ist die mittlere Änderungsrate in [1; 4]?', n: -2, tol: .01, l: '', s: '−2', tip: '(f(4) − f(1)) : (4 − 1).', why: '(3 − 9) : 3 = −2.' }]
}
/*@poly*/
{
  potenz: [
    { q: 'Welcher Punkt liegt auf jedem Graphen von f(x) = xⁿ (n = 1, 2, 3, …)?', o: ['(1 | 1)', '(−1 | 1)', '(1 | 0)'], a: 0, tip: 'Setz x = 1 ein.', why: '1 hoch n ist immer 1. Bei −1 hängt es davon ab, ob n gerade ist.' },
    { q: 'f(x) = 1 : x². Was passiert, wenn x sehr groß wird?', o: ['Die Werte kommen immer näher an 0.', 'Die Werte werden negativ.', 'Die Werte wachsen immer weiter.'], a: 0, tip: 'Teil 1 durch eine riesige Zahl.', why: '1 : 100² = 0,0001. Null wird es nie, aber fast.' }],
  param: [
    { q: 'f(x) = −2 · x² + 5. Wie liegt die Parabel?', o: ['nach unten offen, höchster Punkt (0 | 5)', 'nach oben offen, tiefster Punkt (0 | 5)', 'nach unten offen, höchster Punkt (5 | 0)'], a: 0, tip: 'Vorzeichen von a, dann f(0).', why: 'a = −2 klappt sie um, b = 5 hebt sie auf die Höhe 5.' },
    { q: 'Der Graph von x³ wird um 4 nach unten geschoben. Wie lautet der Term?', o: ['x³ − 4', '(x − 4)³', '−4 · x³'], a: 0, tip: 'Jeder Wert wird um 4 kleiner.', why: 'Hinauf und hinunter schiebt eine Zahl, die man zum ganzen Wert addiert.' },
    () => { const b = z6(1, 6), a = z6(2, 4), x = 2; return { q: `f(x) = a · x² + b geht durch (0 | ${b}) und (2 | ${a * 4 + b}). a = ?`, n: a, tol: .01, l: 'a =', s: String(a), tip: 'Vergiss beim Einsetzen das Quadrat nicht.', why: `${a * 4 + b} = a · 4 + ${b}, also a = ${a * 4} : 4 = ${a}.` }; }],
  wurzel: [
    { q: 'Welcher Punkt liegt auf dem Graphen von f(x) = √x?', o: ['(9 | 3)', '(3 | 9)', '(9 | 4,5)'], a: 0, tip: 'Stelle zuerst, dann Wert.', why: '√9 = 3. (3 | 9) liegt auf x², dem Spiegelbild.' },
    { q: 'Für welche x kann man √x berechnen (reelle Zahlen)?', o: ['für x ≥ 0', 'für alle x', 'nur für x > 1'], a: 0, tip: 'Gibt es eine Zahl, deren Quadrat negativ ist?', why: 'Kein Quadrat ist negativ, darum braucht man x ≥ 0. Die Null gehört dazu.' },
    { q: 'Ein Quadrat hat 49 m² Fläche. Wie lang ist die Seite?', n: 7, tol: .01, l: '', u: 'm', s: '7 m', tip: 'Rückwärts zu a².', why: '√49 = 7. Die Hälfte von 49 wäre etwas ganz anderes.' }],
  grad: [
    { q: 'Welchen Grad hat f(x) = 4 · x² − x⁵ + 3?', n: 5, tol: .01, l: 'Grad', s: '5', tip: 'Such die höchste Hochzahl, nicht den ersten Summanden.', why: 'Die höchste Hochzahl ist 5.' },
    { q: 'Welcher Summand bestimmt bei x² + 100 · x + x³ den Verlauf für sehr große x?', o: ['x³', '100 · x', 'x²'], a: 0, tip: 'Setz x = 1000 ein.', why: 'x³ ist dann eine Milliarde, 100 · x nur hunderttausend.' },
    { q: 'Die Enden eines Graphen zeigen links nach oben und rechts nach unten. Was kann es sein?', o: ['−x³ + 2x', 'x³ + 2x', '−x² + 2x'], a: 0, tip: 'Verschiedene Richtungen: gerader oder ungerader Grad?', why: 'Verschiedene Richtungen heißt ungerader Grad, rechts unten heißt Minus davor.' }],
  null: [
    { q: 'Höchstens wie viele Nullstellen hat eine Polynomfunktion vom Grad 4?', n: 4, tol: .01, l: '', s: '4', tip: 'So viele, wie der Grad angibt.', why: 'Grad n erlaubt höchstens n Nullstellen. Es können auch weniger sein.' },
    { q: 'f(x) = (x − 3)². Was macht der Graph bei x = 3?', o: ['Er berührt die x-Achse.', 'Er kreuzt die x-Achse.', 'Er hat dort eine Lücke.'], a: 0, tip: 'Können Werte negativ werden?', why: 'Ein Quadrat ist nie negativ. Der Graph kommt herunter, berührt und geht wieder hinauf.' }],
  extrem: [
    { q: 'Zwischen einem Hochpunkt und dem nächsten Tiefpunkt liegt immer …', o: ['ein Wendepunkt', 'eine Nullstelle', 'das Maximum'], a: 0, tip: 'Was macht das Lenkrad?', why: 'Aus der Rechtskurve muss eine Linkskurve werden.' },
    { q: 'Kann einer Polynomfunktion vom Grad 4 das Minimum fehlen?', o: ['ja, wenn beide Enden nach unten zeigen', 'nein, nie', 'ja, immer'], a: 0, tip: 'Denk an −x⁴.', why: 'Bei −x⁴ geht es auf beiden Seiten unbegrenzt hinunter. Es gibt nur ein Maximum.' }],
  regeln: [
    { q: 'Kann der Graph einer Polynomfunktion vom Grad 3 genau drei Hoch- und Tiefpunkte haben?', o: ['nein, höchstens zwei', 'ja, genau drei', 'ja, auch vier'], a: 0, tip: 'Grad minus 1.', why: 'Grad 3 erlaubt höchstens 3 − 1 = 2.' },
    { q: 'Welches Beispiel widerlegt „Jede Funktion vom Grad 2 hat zwei Nullstellen“?', o: ['x² + 1', 'x² − 1', 'x² − 4x'], a: 0, tip: 'Such eine Parabel, die die Achse nicht trifft.', why: 'x² + 1 ist überall mindestens 1, hat also keine Nullstelle.' },
    { q: 'Ein Graph hat genau einen Hochpunkt, sonst keinen Extrempunkt. Beide Enden zeigen nach unten. Welcher Grad ist mindestens nötig?', n: 2, tol: .01, l: '', s: '2', tip: 'Zahl der Extrempunkte plus eins.', why: '1 + 1 = 2, zum Beispiel −x².' }],
  zettel: [
    { q: 'f(x) = a · x³ + 1 geht durch (2 | 17). a = ?', n: 2, tol: .01, l: 'a =', s: '2', tip: '2 hoch 3 ist 8.', why: '17 = a · 8 + 1, also a = 16 : 8 = 2.' },
    { q: 'Welche Funktion ist spiegelsymmetrisch zur y-Achse?', o: ['x⁴ − 3x²', 'x³ − 3x', 'x² + x'], a: 0, tip: 'Sind alle Hochzahlen gerade?', why: 'Nur gerade Hochzahlen: Für x und −x kommt dasselbe heraus.' },
    { q: 'Eine Polynomfunktion vom Grad 5 hat …', o: ['mindestens eine Nullstelle', 'genau fünf Nullstellen', 'keine Nullstelle, wenn man sie weit genug hinaufschiebt'], a: 0, tip: 'Wohin zeigen die Enden?', why: 'Ein Ende zeigt hinauf, eines hinunter. Dazwischen muss die Achse gekreuzt werden.' }]
}
/*@log*/
{
  denken: [
    { q: 'Mit jeder Runde halbiert sich die Zahl der Spieler. 32 beginnen. Nach wie vielen Runden ist einer übrig?', n: 5, tol: .01, l: '', u: 'Runden', s: '5 Runden', tip: '2 hoch wie viel ist 32?', why: '32, 16, 8, 4, 2, 1: fünfmal halbieren.' },
    { q: 'Auf einer logarithmischen Achse sind 1 und 10 genau 3 cm auseinander. Wie weit ist es von 10 bis 1000?', n: 6, tol: .01, l: '', u: 'cm', s: '6 cm', tip: 'Wie oft mal 10?', why: 'Von 10 auf 1000 sind es zwei Schritte mal 10, also 2 · 3 cm.' }],
  skalen: [
    { q: 'Eine Lösung hat pH 3, eine andere pH 5. Der pH-Wert sinkt um 1, wenn die Säurekonzentration zehnmal so groß wird. Was stimmt?', o: ['Die mit pH 3 ist 100-mal so stark konzentriert.', 'Die mit pH 5 ist doppelt so stark konzentriert.', 'Die mit pH 3 ist 20-mal so stark konzentriert.'], a: 0, tip: 'Zwei Stufen, jede ist der Faktor 10.', why: '10 · 10 = 100. Der kleinere pH-Wert gehört zur stärkeren Konzentration.' },
    { q: 'Ein Lautsprecher macht 50 dB. Zehn gleiche zusammen machen …', o: ['60 dB', '500 dB', '55 dB'], a: 0, tip: 'Mal 10 heißt plus 10 dB.', why: 'Zehnfacher Schall sind 10 dB mehr.' }],
  gleichung: [
    { q: 'Ein Betrag wächst mit dem Faktor 1,04 pro Jahr. Welche Rechnung liefert die Zeit bis zur Verdopplung?', o: ['lg(2) : lg(1,04)', '2 : 1,04', 'lg(1,04) : lg(2)'], a: 0, tip: '1,04 hoch x = 2.', why: 'x · lg(1,04) = lg(2), also x = lg(2) : lg(1,04), rund 17,7 Jahre.' },
    { q: 'Löse 10<sup>x</sup> = 5000. Auf zwei Nachkommastellen.', n: 3.699, tol: .006, l: 'x ≈', s: '3,70', tip: 'Basis 10: Da hilft lg direkt.', why: 'x = lg(5000) ≈ 3,70. Zwischen 10³ = 1000 und 10⁴ = 10 000 passt das.' }],
  zettel: [
    { q: 'Welcher Ausdruck ist nicht definiert?', o: ['lg(−10)', 'lg(0,1)', 'lg(1)'], a: 0, tip: '10 hoch wie viel kann negativ werden?', why: 'Potenzen von 10 sind immer positiv. lg(0,1) = −1 und lg(1) = 0 gibt es.' },
    { q: 'log<sub>3</sub>(81) = ?', n: 4, tol: .01, l: '=', s: '4', tip: '3 · 3 = 9, weiter …', why: '3 hoch 4 = 81.' }]
}
/*@trig*/
{
  welle: [
    { q: 'Wo auf dem Einheitskreis steht der Punkt, wenn die Sinuskurve gerade ihren höchsten Wert hat?', o: ['ganz oben', 'ganz rechts', 'ganz links'], a: 0, tip: 'Der Sinus ist die Höhe.', why: 'Die größte Höhe hat der Punkt bei 90°, ganz oben.' },
    { q: 'Wie viele ganze Wellen macht die Sinuskurve zwischen 0° und 1080°?', n: 3, tol: .01, l: '', u: 'Wellen', s: '3', tip: 'Eine Runde sind 360°.', why: '1080 : 360 = 3.' }],
  cos: [
    { q: 'Bei α = 0° steht der Punkt ganz rechts. Welche Werte gehören dazu?', o: ['cos = 1 und sin = 0', 'cos = 0 und sin = 1', 'cos = 1 und sin = 1'], a: 0, tip: 'Cosinus nach rechts, Sinus nach oben.', why: 'Der Punkt ist (1 | 0): 1 nach rechts, 0 hinauf.' },
    { q: 'sin(x + π/2) ist gleich …', o: ['cos(x)', '−cos(x)', 'sin(x) + π/2'], a: 0, tip: 'Setz x = 0 ein.', why: 'sin(π/2) = 1 und cos(0) = 1. Die Kurve ist um π/2 nach links gerutscht.' }],
  amp: [
    { q: 'Eine Sinuskurve schwankt zwischen −4 und 4. Wie groß ist die Amplitude?', n: 4, tol: .01, l: '', s: '4', tip: 'Von der Mitte bis ganz oben.', why: 'Von 0 bis 4. Der Abstand von ganz unten bis ganz oben wäre das Doppelte.' },
    { q: 'Was ändert sich nicht, wenn man bei a · sin(x) das a vergrößert?', o: ['die Nullstellen', 'der größte Wert', 'der kleinste Wert'], a: 0, tip: 'Was ist a · 0?', why: 'Null bleibt beim Multiplizieren null. Darum bleiben die Nullstellen stehen.' }],
  freq: [
    { q: 'Wie viele ganze Wellen hat sin(5 · x) zwischen 0 und 2π?', n: 5, tol: .01, l: '', s: '5', tip: 'b zählt die Wellen auf 2π.', why: 'Die Periode ist 2π : 5, sie passt fünfmal hinein.' },
    { q: 'f(x) = sin(0,5 · x). Wie lang ist die Periode?', o: ['4π', 'π', '2,5π'], a: 0, tip: '2π durch 0,5.', why: 'Durch eine Hälfte dividieren heißt verdoppeln: 4π.' }],
  shift: [
    { q: 'Der höchste Wert einer Schwingung ist 9, der tiefste 1. Wo liegt die Mittellinie?', n: 5, tol: .01, l: 'y =', s: '5', tip: 'Genau dazwischen.', why: '(9 + 1) : 2 = 5. Die Amplitude ist dann 4.' },
    { q: 'Welcher Parameter ändert die Länge einer Welle in a · sin(b · x) + d?', o: ['b', 'a', 'd'], a: 0, tip: 'Was streckt nach oben, was hebt?', why: 'a ändert die Höhe, d die Mittellinie, b die Periode.' }],
  rad: [
    { q: 'Ein Riesenrad: tiefster Punkt 3 m, höchster 33 m. Wie groß ist die Amplitude?', n: 15, tol: .01, l: 'a =', u: 'm', s: '15 m', tip: 'Von der Mitte bis ganz oben.', why: '(33 − 3) : 2 = 15. Das ist der Radius.' },
    { q: 'Man steigt ganz unten ein. Welcher Term passt zur Höhe?', o: ['d − a · cos(b · t)', 'd + a · cos(b · t)', 'd + a · sin(b · t)'], a: 0, tip: 'Setz t = 0 ein. cos(0) = 1.', why: 'Bei t = 0 muss d − a herauskommen, der tiefste Punkt.' }],
  detektiv: [
    { q: 'Eine Kurve beginnt bei (0 | 0), geht zuerst hinunter und schwankt zwischen −3 und 3. Periode 2π. Welcher Term passt?', o: ['−3 · sin(x)', '3 · sin(x)', '−3 · cos(x)'], a: 0, tip: 'Startet sie auf der Achse: Sinus.', why: 'Start auf der Achse heißt Sinus, zuerst hinunter heißt negatives a.' },
    { q: 'Von einem Hochpunkt zum nächsten sind es 4 Einheiten. Wie groß ist b? Auf zwei Nachkommastellen.', n: 1.5708, tol: .006, l: 'b ≈', s: '1,57', tip: 'Das ist eine ganze Periode.', why: 'b = 2π : 4 = π/2 ≈ 1,57.' },
    { q: 'Vom ersten Nulldurchgang bis zum nächsten sind es bei einer Sinuskurve 3 Einheiten. Wie lang ist die Periode?', n: 6, tol: .01, l: '', s: '6', tip: 'Wie viel von einer Welle liegt dazwischen?', why: 'Zwischen zwei benachbarten Nullstellen liegt nur eine halbe Welle.' }],
  matura: [
    { q: 'Wie viel ist 3π/4 in Grad?', n: 135, tol: .01, l: '', u: '°', s: '135°', tip: 'π sind 180°.', why: '180 : 4 · 3 = 135.' },
    { q: 'f(x) = 2 · sin(3 · x). Welche Aussage stimmt?', o: ['Alle Werte liegen zwischen −2 und 2.', 'Alle Werte liegen zwischen −3 und 3.', 'Die Periode ist 6π.'], a: 0, tip: 'Welche Zahl streckt nach oben?', why: 'a = 2 begrenzt die Werte. Die Periode ist 2π : 3.' }]
}
/*@mod*/
{
  tarif: [
    { q: 'Für welche x gilt x + 5 < 2?', o: ['x < −3', 'x > −3', 'x < 7'], a: 0, tip: 'Minus 5 auf beiden Seiten. Dreht sich dabei das Zeichen?', why: 'x < 2 − 5. Beim Subtrahieren dreht sich das Zeichen nicht um.' },
    { q: 'Abo: 20 € plus 1 € pro Besuch. Ohne Abo: 3 € pro Besuch. Ab wie vielen Besuchen ist das Abo billiger?', n: 11, tol: .01, l: 'ab', u: 'Besuchen', s: '11 Besuchen', tip: 'Bei welcher Zahl kosten beide gleich viel?', why: '20 + x = 3 · x ergibt x = 10. Dort ist es gleich, ab 11 ist das Abo billiger.' }],
  loesung: [
    { q: 'Wann hat x² + p · x + q = 0 keine reelle Lösung?', o: ['wenn (p : 2)² − q negativ ist', 'wenn q negativ ist', 'wenn p negativ ist'], a: 0, tip: 'Was steht unter der Wurzel?', why: 'Aus einer negativen Zahl gibt es keine reelle Wurzel.' },
    { q: 'Eine nach oben offene Parabel hat die Nullstellen 1 und 5. Wo ist sie negativ?', o: ['zwischen 1 und 5', 'links von 1 und rechts von 5', 'überall'], a: 0, tip: 'Skizziere sie.', why: 'Zwischen den Nullstellen liegt sie unter der Achse.' }],
  system: [
    { q: 'y = 3 · x + 1 und 2 · y = 6 · x + 2. Wie viele Lösungen hat das System?', o: ['unendlich viele', 'keine', 'genau eine'], a: 0, tip: 'Dividiere die zweite Gleichung durch 2.', why: 'Beide Gleichungen beschreiben dieselbe Gerade.' },
    { q: '3 Kaffee und 2 Tee kosten 17 €, 1 Kaffee und 2 Tee kosten 9 €. Was kostet ein Kaffee?', n: 4, tol: .01, l: '', u: '€', s: '4 €', tip: 'Was ist der Unterschied der beiden Rechnungen?', why: 'Zwei Kaffee mehr kosten 8 € mehr, also einer 4 €.' }],
  gewinn: [
    { q: 'Erlös 240 €, Kosten 180 €. Wie groß ist der Gewinn?', n: 60, tol: .01, l: '', u: '€', s: '60 €', tip: 'Was bleibt übrig?', why: 'Gewinn = Erlös − Kosten = 240 − 180.' },
    { q: 'Was passiert mit der Gewinnschwelle, wenn die Fixkosten steigen?', o: ['Man muss mehr Stück verkaufen.', 'Man muss weniger Stück verkaufen.', 'Sie bleibt gleich.'], a: 0, tip: 'Was muss zuerst gedeckt werden?', why: 'Pro Stück bleibt gleich viel übrig, es muss aber mehr gedeckt werden.' },
    { q: 'Der Gewinn in Abhängigkeit vom Preis ist eine nach unten offene Parabel mit den Nullstellen 2 € und 8 €. Welcher Preis ist am besten?', n: 5, tol: .01, l: '', u: '€', s: '5 €', tip: 'Parabeln sind symmetrisch.', why: 'Der Scheitel liegt genau in der Mitte: (2 + 8) : 2 = 5.' }],
  verhaeltnis: [
    { q: 'Ein Quadrat hat die halbe Seitenlänge eines anderen. Wie groß ist seine Fläche im Vergleich?', o: ['ein Viertel', 'die Hälfte', 'ein Achtel'], a: 0, tip: '(½)².', why: 'Die Seite kommt zweimal vor: ½ · ½ = ¼.' },
    { q: 'Welcher Zusammenhang ist direkt proportional?', o: ['Zahl der Semmeln und Preis (ohne Rabatt)', 'Alter und Körpergröße', 'Geschwindigkeit und Fahrzeit auf fester Strecke'], a: 0, tip: 'Mach die Verdopplungsprobe.', why: 'Doppelt so viele Semmeln kosten doppelt so viel.' }],
  winkel: [
    { q: 'Eine Straße steigt auf 200 m waagrecht um 24 m. Wie groß ist die Steigung in Prozent?', n: 12, tol: .01, l: '', u: '%', s: '12 %', tip: 'Höhe durch waagrechte Strecke.', why: '24 : 200 = 0,12 = 12 %.' },
    { q: 'Kann eine Steigung mehr als 100 % haben?', o: ['ja, ab über 45°', 'nein, 100 % ist senkrecht', 'nein, mehr als 100 % gibt es nie'], a: 0, tip: '100 % heißt: gleich viel hinauf wie nach vorn.', why: 'Geht es mehr hinauf als nach vorn, sind es mehr als 100 %.' },
    { q: 'Von 30 m Entfernung sieht man die Spitze eines Baums unter 45°, gemessen am Boden. Wie hoch ist der Baum?', n: 30, tol: .1, l: '', u: 'm', s: '30 m', tip: 'tan(45°) = 1.', why: '30 · 1 = 30 m.' }],
  zettel: [
    { q: 'x · y = 24. Aus x = 3 wird x = 6. Was passiert mit y?', o: ['Es halbiert sich.', 'Es verdoppelt sich.', 'Es wird um 3 kleiner.'], a: 0, tip: 'Das Produkt bleibt 24.', why: '24 : 3 = 8 und 24 : 6 = 4.' },
    { q: '40 Fahrzeuge, Räder und Autos, haben zusammen 110 Reifen (Rad 2, Auto 4). Welches System passt?', o: ['r + a = 40 und 2 · r + 4 · a = 110', 'r + a = 110 und 2 · r + 4 · a = 40', 'r + a = 40 und 4 · r + 2 · a = 110'], a: 0, tip: 'Eine Gleichung zählt Fahrzeuge, eine Reifen.', why: '40 Fahrzeuge insgesamt, jedes Rad hat 2 Reifen, jedes Auto 4.' }]
}
/*@vek*/
{
  ki: [
    { q: 'Zwei Vektoren haben cos φ = 0. Was heißt das in der Empfehlung einer App?', o: ['Die beiden haben nichts gemeinsam.', 'Die beiden sind sehr ähnlich.', 'Die beiden sind genau gegenteilig.'], a: 0, tip: 'Welcher Winkel hat den Cosinus 0?', why: 'Der Winkel ist 90°. Ähnlich wäre nahe bei 1, gegenteilig bei −1.' }],
  geheim: [
    { q: 'Bei der Hill-Chiffre ergibt ein Skalarprodukt 45. Welche Zahl schreibt man an (mod 26)?', n: 19, tol: .01, l: '', s: '19', tip: 'Zieh 26 ab, so oft es geht.', why: '45 − 26 = 19. Das ist der Buchstabe T.' }]
}
/*@vek3*/
{
  spur: [
    { q: 'g: X = (1 | 2 | 4) + t · (3 | 0 | −2). Welche x-Koordinate hat der Spurpunkt am Boden?', n: 7, tol: .01, l: 'x =', s: '7', tip: 'Zuerst t aus der dritten Zeile.', why: '4 − 2t = 0, also t = 2. Dann x = 1 + 3 · 2 = 7.' }],
  abstand: [
    { q: 'X ist der nächste Punkt auf der Geraden zu Q. Wie steht die Verbindung QX zur Geraden?', o: ['normal', 'parallel', 'in einem Winkel von 45°'], a: 0, tip: 'Denk an ein Lot.', why: 'Der kürzeste Weg trifft die Gerade immer im rechten Winkel.' },
    { q: 'Q(0 | 0 | 0) und X(2 | 1 | 2) ist der nächste Punkt der Geraden. Wie groß ist der Abstand?', n: 3, tol: .01, l: '', s: '3', tip: 'Länge des Vektors (2 | 1 | 2).', why: '√(4 + 1 + 4) = √9 = 3.' }]
}
