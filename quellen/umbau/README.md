# Umbau der 5., 6. und 7. Klasse vom 27.12.2026

Die Module dieser Klassen entstehen in eigenen Chats. Die Änderungen vom 27.12. (Kurzcheck gemischt, Auftrag im Bild, zweiter Versuch, Zwillingsaufgabe, Einstieg wählen, Zahlen behalten, halber Bildschirm) stehen deshalb als Skripte hier.

**Wird ein Modul neu gebaut, gehen diese Änderungen verloren, bis das Skript wieder gelaufen ist:**

| Skript | ändert |
|---|---|
| `p5.py` | `mathematik_5kl/index.html` |
| `p6.py` (lädt `p6lin.py`, `ansicht6.js`, `ansicht6.css`, `zwilling.js`) | `mathematik_6Kl/mathematik6.html` |
| `p7.py` | `mathematik_7Kl/index.html` |

Jede Ersetzung prüft, ob die Stelle noch genau so oft vorkommt wie damals. Passt etwas nicht mehr, bricht das Skript ab und nennt die Stelle. Es darf nur auf eine Fassung ohne diese Änderungen laufen. Die Repositories werden unter `/home/claude/portal/repos/` erwartet, sonst den Pfad am Anfang der Skripte anpassen.

## Zweiter Umbau (27.12.2026, abends)

Läuft nach dem ersten, auf die Fassung mit `p5.py`, `p6.py`, `p7.py`:

| Skript | ändert |
|---|---|
| `p5b.py` | 5. Klasse: „Mit eigenen Zeilen rechnen“ auf den Übungsblättern zu Gleichungen und Ungleichungen (führt zu `/labor/#faden/g/…`). Adressen mit Schritt 2 aufwärts oder `/szene` am Ende öffnen die Szene statt des Übungsblatts |
| `p6b.py` | 6. Klasse: Hinweis auf den Faden bei den Exponentialgleichungen |
| `p7b.py` (lädt `widerleg7.js`, `widerleg7.css`) | 7. Klasse: „Widerleg mich“ in elf Denkfallen, Münzserie zu zweit |

Reihenfolge bei einer neuen Fassung: erst `p5.py`, dann `p5b.py`, ebenso bei der 6. und 7. Klasse.

## Dritter Umbau (28.12.2026)

Läuft nach `p5b.py`, `p6b.py`, `p7b.py`:

| Skript | ändert |
|---|---|
| `p5c.py` (lädt `reihe5.js`, `reihen5.js`, `reihe5.css`, `spaeter5.js`, `spaeter5.css`) | 5. Klasse: Reihen unter `#reihe` (sechs Reihen, in denen sich von Zeile zu Zeile genau eine Zahl ändert), Thema in gemischten Runden erst nach der Antwort, Minuszeichen in zusammengesetzten Texten |
| `p5d.py` (lädt `antwortbild.js`, `antwortbild2.js`, `antwortbild.css`), läuft nach `p5c.py` | 5. Klasse, Übungsteil: Eine falsche Antwort wird gezeichnet oder eingesetzt, bei 70 Aufgabenarten |

Eine neue Reihe ist ein Eintrag in `reihen5.js`; der Ablauf steht in `reihe5.js`.

### Deine Antwort im Bild (28.12.2026)

`antwortbild.js` ist ein eigenständiger Baustein `AB` für die Übungsteile. Jede Funktion bekommt die eingegebenen Zahlen und liefert `{b: Bild oder null, s: Satz}`. Rosa ist die Antwort, blau und grün die Angabe, gold das Ziel. Der Satz sagt, was die Zeichnung zeigt, und nennt die Lösung nicht. `antwortbild2.js` ergänzt Intervalle, Terme, Zahlen, Prozente und Textaufgaben.

In den Aufgaben steht dafür `bild: function(V, roh){ … }` neben `fmt: "input"`: `V` sind die Eingaben als Zahlen, `roh` als Text. Das Bild erscheint nach dem ersten und dem zweiten falschen Versuch und in der Auswertung der Probeschularbeit. Wer eine Funktion ändert, muss zuerst den richtigen Wert abfragen: Bei 45° oder 90° fallen richtige Antwort und typischer Fehler sonst zusammen.

## 6. Klasse: Knoten 31 (28.12.2026)

`p6c.py` (lädt `knoten31.js`, `knoten31.css`) setzt im Liniennetz den Knoten „Unterwegs in drei Welten“ ein: drei Fassungen (Drohne, Tauchroboter, Wetterballon) mit je drei Zahlensätzen, dazu je zwei eigene Zahlensätze für die Probeschularbeit. Läuft nach `p6b.py` und ändert beide Dateien:

    python3 p6c.py <mathematik6.html> <klasse6.html>

## 6. Klasse: Wetten und verdeckte Themen (28.12.2026)

`p6d.py` läuft nach `p6c.py` und ändert `mathematik6.html`. Es lädt `wette6.js`, `wetten6.js`, `wette6.css`, `kegel6.js`, `kegel6.css`, `skizze6.js`, `spaeter6.js`, `spaeter6.css`:

- Vor neun Szenen liegt eine Wette (`verhaeltnis:0`, `halbwert:0`, `prozent:2`, `gleichung:1`, `basen:1`, `gewinn:1`, `mind:1`, `rechnen:1`, `spur:0`). Die bisherige Szene kommt danach mit „Genauer ansehen“.
- Am Riesenrad (`rad:0`) wird zuerst skizziert.
- Im Liniennetz steht das Thema in Tagesfahrt, gemischter Schleife und Stundenstart erst nach der Antwort.
- Die Module starten in Chrome nicht mehr dunkel, gefüllte Knöpfe sind in der Beameransicht wieder dunkel.

Eine neue Wette ist ein Eintrag `WETTEN['station:schritt']` in `wetten6.js`, im Abschnitt des Moduls (`/*@exp*/` usw.). Tafel, Fähnchen und Ablauf stehen in `wette6.js`.

### Deine Antwort im Bild im Liniennetz (28.12.2026)

`p6e.py` läuft nach `p6d.py` und ändert `mathematik6.html`. Es setzt `antwortbild.js`, `antwortbild2.js` und `antwortbild3.js` (Wachstum, Statistik, Winkelfunktionen, Kosten) ins Liniennetz. Bei 77 Aufgabenarten wird eine falsche Antwort gezeichnet oder eingesetzt. Aufbau wie beim Umbau der 5. Klasse. Dazu sind kleine Fehler in Angaben behoben (Zehnerpotenzen mit Hochzahl −6, „Der Preis“, „jede Fahrt“, „mit Erdnüssen“).

Seit dem Nachmittag haben auch die festen Aufgaben ein Bild oder einen Satz, also die, die in einer Station zuerst erscheinen. Zuvor hatten es nur die nachgelieferten Zahlen („Noch so eine“). `fest(id, js)` in `p6e.py` ist für die Aufgabe `T("id", …)`, `setz/falsch/alle` sind für die Aufgabenart `G("art", …)`.

`p6e.py` schreibt am Ende auch **`klasse6.html`**: dasselbe Liniennetz als eigene Seite, mit den Schriften und dem Impressum von hier. Auf diese Seite zeigen die QR-Codes der Stoffblätter (`klasse6.html?stoff=…`). Änderungen am Liniennetz gehören deshalb in `mathematik6.html`, danach einmal `p6e.py` ausführen, sonst laufen die beiden Fassungen auseinander.

## 7. Klasse: Wetten, falsche Antworten im Bild, verdeckte Themen (28.12.2026)

`p7c.py` läuft nach `p7b.py` und ändert `mathematik_7Kl/index.html`. Es lädt `wette7.js`, `wetten7.js`, `rennen7.js`, `wette7.css`, `bild7.js`, `bild7.css`, `spaeter7.js`, `spaeter7.css`:

- Wetten: `optim/5` (Rettungsschwimmerin, vor der bisherigen Szene), `schachtel/1` und `stratos/1` (statt der Ankreuzfrage). Eine Szene bekommt eine Wette mit `s.wette = wette(s, {…})`; die Felder stehen oben in `wette7.js`.
- Dunkelkammer: Hat eine Aufgabe `bild: V => …`, wird eine falsche Antwort gezeichnet (`VB` in `bild7.js`, zwanzig Aufgabenarten, auch in der Auswertung der Probeschularbeit). `fehl: […]` nennt bei Ankreuzaufgaben den Grund je falscher Antwort.
- Das Thema steht in Tagesbild, gemischtem Training, „Eine Aufgabe groß“ und Stundenstart erst nach der Antwort. „Noch unscharf“, Thementraining und Probeschularbeit bleiben, wie sie waren.
- Elf Auftaktkarten verraten ihre Antwort nicht mehr.
- `p7d.py` läuft nach `p7c.py`: Nach dem Prüfen kommen Rückmeldung und Bild ins Fenster.
- `p7e.py` läuft nach `p7d.py`: Die übrigen 27 Rechenaufgaben deuten eine falsche Antwort (Probe, typischer Fehler, ein Bild beim Tempo), acht Ankreuzaufgaben nennen den Grund. `s(t)` enthielt x statt t, „die Wasserstand“ ist behoben.

## 8. Klasse: Klettergarten mit zweitem Versuch und Antwortbildern (28.12.2026)

Hier gibt es kein Umbauskript. `mathematik_8Kl/quellen/build.py` ruft `antwort.py` auf, das Hüttentour und Glocknerrunde beim Bauen ergänzt. Der vierte Teil des Bausteins (`antwortbild4.js`: Integral als Rechteck, Säulen der Binomialverteilung, Glocke, Wippe) liegt hier in `quellen/`, Kopien davon in `mathematik_8Kl/quellen/antwort/`.

## Wo das Bild steht

`AB.platz(b, links, rechts)` setzt das Bild unter die Angabe, wenn Angabe und Antwort nebeneinander stehen (iPad mit eigener Tastatur). So bleibt das Eingabefeld im Fenster. `AB.sicht(fb, bild)` scrollt nach dem Tippen auf „Auswerten“ nur so weit wie nötig, nie bei der Auswertung einer ganzen Probeschularbeit.

## 6. Klasse: Knoten und Probeschularbeit nach dem Stoff (28.12.2026)

`p6f.py` läuft nach `p6e.py`, ändert `mathematik6.html` und schreibt `klasse6.html` daneben:

    python3 p6f.py <mathematik6.html>

- Eine Teilaufgabe im Knoten kann ein eigenes Unterkapitel verlangen (`need:["a.mar"]`, eines davon genügt). Ist es nicht gewählt, fällt sie weg, im Netz und in der Probeschularbeit. Betrifft Änderungsmaße in den Knoten Koffein, Sonnenstrom, Schmerzmittel, Luftdruck und App sowie die Drohne an der Lichterkette (Lage zweier Geraden). Ebenso eine Prüfungsvorlage: `PA["pa.e.aend"].need`.
- Teil 1 der Probeschularbeit vergibt die 16 Plätze nach Unterkapiteln: Jedes gewählte kommt vor, soweit die Plätze reichen. Hat ein Unterkapitel weniger Prüfungsvorlagen als Plätze, kommen die Aufgabenarten des Netzes dazu.
- `OM.pLoad()` und `OM.pBuild(S)` sind für Prüfungen im Browser erreichbar.

## Feste Aufgaben und Lernstationen der 5. Klasse (28.12.2026, Nachmittag)

- `p5d.py` versorgt jetzt auch die 82 festen Aufgaben des Übungsteils (`fest(id, js)`) und zwölf Aufgabenarten, die noch nichts hatten. `JS[art]` ist der Text, den `lm(art, …)` schon verwendet hat; die festen Aufgaben setzen davor nur ihre Zahlen (`var a=3, b=-5; `). Bausteine dafür: `antwortbild6.js` (Proben mit Zahlen, Graph durch Punkte, Seil, Zählen, Diagramm mit drei Kreisen).
- `p5e.py` läuft nach `p5d.py` und versorgt rund 75 Aufgaben in den Lernstationen (`numq`, `gtask`, `vtask`, `lsg`). Bausteine: `antwortbild5.js`. Dazu das Rechenblatt: Zwei Felder nebeneinander brechen nicht mehr mitten um, und die Zahl der Felder verrät nicht mehr, ob es eine Lösung gibt.

## Regeln für neue Sätze

- Rosa ist die Antwort, Blau die Angabe, Gold das Ziel. Der Satz nennt die Lösung nicht.
- Eine Aufgabe liefert mit `bild(V, roh)` entweder `null` (nichts zu sagen) oder `{b: SVG oder null, s: Satz}`. Allgemeine Hinweise, die nichts über die Antwort behaupten, bekommen `h: 1`.
- `AB.ehrlich` ersetzt einen Satz, der auch für die richtigen Zahlen käme, durch „Das ist sehr nah dran …“. Ohne `h: 1` trifft das auch allgemeine Hinweise.
- Bei richtigen Zahlen muss `null` oder ein bestätigender Satz kommen. Das und die Sätze zu typischen Fehlern prüft man am schnellsten mit vielen Zufallszahlen im Browser.

# Sechster Umbau (28.12.2026, abends): Ergebnis der 100 Schülerdurchgänge

Reihenfolge jetzt: 5. … p5e, p5f, p5g · 6. … p6f, p6g, p6h · 7. … p7e, p7f, p7g, p7h, p7i · 8. `mathematik_8Kl/quellen/build.py`. Der frühere Baustein „Thema erst nach der Antwort“ ist überall durch „Worum geht es?“ (drei Vorschläge, freiwillig) ersetzt.

**`p5f.py` (28.12.2026, 5. Klasse, nach `p5e`).** Setzt den Bericht der zwanzig Durchgänge um. Lädt `ueben5f.js` (Lösungsformel, Diskriminante, Scheitelform), `probe5f.js` (Probeschularbeit übersteht Neuladen, Schlüssel `om-hoehenmeter-5-v1-ps` und `-genau`) und `wahl5f.js/.css` (Thema wählen; `OFFEN` nennt die Aufgabenarten und den Satz, woran man sie erkennt). Ein Stand für alles: `stationen()` in `IK5` rechnet „vorläufig“ und „fix“ aus `om5-ik` und `om5-wieder`. Neue Adressen `#los-kap-…` und `#los-ik-…` öffnen die erste offene Aufgabe. Hell ist Standard, Schlüssel `om5-theme`. Helfer im Skript: `hm()` ändert nur den Übungsteil, `fmt()` gibt einem Aufgabenformat Speichern und zweiten Versuch, `art()` setzt die Schlussfrage einer Reihe. `IK5` steht dreimal in der Datei, Änderungen daran immer mit Anzahl 3.

`p6g.py` (28.12.2026) läuft nach `p6f.py` und bekommt `mathematik6.html`. Lernkapitel: Rundgänge aus `erklaer6.js`, zusätzliche Kurzcheckfragen aus `check6.js`, Aussehen aus `lern6.css`, Regieleiste aus `lern6.js`. Übungsteil: `uebung6.js` und `uebung6.css` (zweiter Versuch in allen Formaten, Thema wählen, Vektorpfeile, „Genau das üben“), `probe6.js` (Probeschularbeit mit Startwert, dadurch nach dem Neuladen dieselben Aufgaben). Das Skript schreibt `klasse6.html` daneben. Liegt dort auch `klasse6lehrer.html`, macht es aus `index.html`, `klasse6lehrer.html` und `6klasseT2.html` kleine Weiterleitungen nach dem Muster `weg6.html`. Ein zweiter Lauf bricht mit „schon umgebaut“ ab.

**p7f.py** (nach p7e): Umsetzung der 20 Schülerdurchgänge. Liest `karte7.js` (Karten, Ankreuzen, Kurzcheck, Fenster, „Finde den Fehler“, Abschnitte `/*@…*/`), `probe7.js` (gespeicherte Probeschularbeit), `thema7.js` (Thema selbst wählen), `saetze7.js` (Rückmeldungen in den Stationen, Gründe zu Ankreuzaufgaben, verdeckte Regie), `tasten7.js` (Zifferntasten) und `karte7.css`. Aufruf `python3 p7f.py …/mathematik_7Kl/index.html`, bricht ab, wenn eine Stelle nicht passt. Neue Ankreuzaufgaben als `[Text, Grund]` schreiben. Wer eine neue „Was glaubst du?“-Frage anlegt, deren Bild sichtbar bleiben soll, trägt sie in `TIPPHELL` ein.

**Heute, Labor, Lernstand (28.12.2026).** `heute/fragen.js`: Jede Frage hat `s` (Tipp), `x` (typische falsche Zahl mit Satz) oder `y` (Satz je falscher Auswahl), bei Gleichungen `gl` für den Faden. Die laufende Runde liegt in `heute.runde` und gilt für einen Tag. `heute/korrektur.js`: `REIF` prüft selbst geschriebene Antworten; nach jeder Änderung `node quellen/reif_test.js`. `lern.js`: `OHNE` nennt, was nie in den Code kommt (Farben, Schrift, laufende Probeschularbeiten: Schlüssel auf `-ps`, `-genau`, `-probe…`, `-lauf`, `-tag`), `EIGEN` die Speicher mit eigener Regel beim Zusammenführen. Neue Speicher ohne Regel werden vereint, Zählerstände nehmen das Größere. `quellen/sm.json`: `r` ist die Reihenfolge der übrigen Stationen nach Häufigkeit und muss zu `MT2.next` im Maturatrainer passen. Dunkle Ansicht: Schlüssel `om-theme`, Farben über Variablen in den Quellen. Die Tonne steht im Labor, `heute/#tonne` bleibt gültig.

**`p5g.py`, `p6h.py`, `p7g.py` (29.12.2026).** Korrekturen aus der Kontrolle mit zwanzig Testern. Aufruf wie bisher mit dem Pfad der Datei; `p6h.py` ändert auch `klasse6.html` daneben. Merkregeln daraus: HTML-Bausteine nie als reinen Text einsetzen (`textContent`, `h(…, string)`); bei Ankreuzaufgaben mit Zufallszahlen prüfen, ob zwei Antworten gleich werden; ein Doppeltipp auf „Prüfen“ zählt nur einmal; richtig gerundete Werte gelten; „%“ in der Eingabe nur umrechnen, wenn nicht ohnehin nach Prozent gefragt ist.

**`schutz.py` (29.12.2026), immer als letztes.** Manche Safari-Erweiterungen ersetzen `append` und Verwandte durch Fassungen, die an reinem Text scheitern (`element.nodeName.toLowerCase`). „Heute“, „Labor“ und die 8. Klasse blieben damit leer. `schutz.py DATEI …` setzt `quellen/schutz.js` als erstes Skript in den Kopf (5., 6., 7. Klasse, Maturatrainer) und reicht es an die inneren Rahmen weiter. Startseite, Heute, Labor und Welt bekommen es über `quellen/build.py`, die 8. Klasse über ihr eigenes `quellen/build.py`.

## 6. Klasse: Fehler aus der Analyse (29.12.2026)

`p6i.py` läuft nach `p6h.py` und ändert `mathematik6.html`: Zahl neben dem Regler bei den Autofahrten, Koffein Schritt 4 mit der echten Kurve, „Flug abspielen“ oben beim Bild, Anrede per Du.

`p6j.py` läuft nach `p6i.py` und macht aus der 6. Klasse das Stadtplakat (29.12.2026): ein Farbfeld je Kapitel, weiße Schilder, Schrift Jost, Bedienung neben dem Bild, Straße, Busse und Rad als Zeichnung, helle Startseite. Es braucht `plakat6.css` und `plakat6.js` (Lernkapitel), `plakat6-start.css` (Startseite) und `jost.woff2`. Das Liniennetz und GeoGebra bleiben, wie sie sind.

`p6k.py` läuft nach `p6j.py`: Die Schritte „zwölf Pfeile der Länge 5“ (vek/laenge) und „Fliege“ (vek3/raum) sind weg, der Abstand ist jetzt die Luftlinie im Stadtplan, die Vektorbilder haben engere Raster. Die Schritte dahinter rücken in der Adresse um eins vor (`vek/laenge/1` ist der Abstand, `vek3/raum/1` das Ablesen), Suche, Verweise und gespeicherter Fortschritt sind angepasst.

`p6l.py` läuft nach `p6k.py`: 13 doppelte Schritte sind weg (Liste oben im Skript), ihr Kern steckt in den Nachbarschritten: „Lügen mit Grafiken“ hat drei Aufträge, „Wer bin ich?“ sechs Rätsel mit Namen und Merkmal, „Gipfel, Täler, Wendepunkte“ zählt alles in einer Tabelle, die langen Aufgaben des Liniennetzes stehen unter „Mehr“. Suche, Verweise, alte Adressen und gespeicherter Fortschritt sind angepasst. Danach `schutz.py`.
