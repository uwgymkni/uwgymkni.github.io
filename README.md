# Mathematik Oberstufe, Gym Knittelfeld

Gemeinsame Startseite für die 5. bis 8. Klasse und die Matura, in zwei unabhängigen Fassungen:

- `welt/`: fünf 3D-Landschaften, die mit dem Lernstand Farbe bekommen
- `kurve/`: ein Punkt zum Ziehen auf einer Kurve durch alle Jahre

`/` leitet zur Kurve weiter (Entscheidung vom 25.12.2026), die Welt bleibt unter ihrer Adresse erreichbar. `heute/` ist für alle Oberstufenklassen gemeinsam: sechs gemischte Fragen am Tag, Skizzen, Fehler finden, „Punkt oder kein Punkt?“ (fremde Antworten beurteilen, `#korrigieren`, Aufgaben in `heute/korrektur.js`), „Eine Tonne, vier Jahre“, Lernstand mitnehmen, Stand zeigen (Quelle `quellen/heute.html`, Fragen in `heute/fragen.js` und `heute/aufgaben.js`, Bau mit `quellen/build.py`, Prüfung mit `quellen/korrektur_test.py 1180x748`). `labor/` rechnet mit dem, was von den Schülern kommt: Der Faden (`faden.js`, Lösungsmengen Zeile für Zeile), Derselbe Gang, vier Jahre (`gang.js`, Kamera und Marker), Zwei Hände, Falle, Münzen (Quelle `quellen/labor.html`, die Teile liegen in `labor/`). Eine Gleichung kommt mit `/labor/#faden/g/<Rückweg>/<Gleichung>` von außen herein. `lern.js` stellt Lernstand-Code und Rechenblatt bereit, `quellen/umbau/` enthält die Änderungen an den Modulen der 5. bis 7. Klasse samt Anleitung. `oberstufe.webmanifest` macht aus der Seite ein Symbol am Home-Bildschirm, das alle Teile ohne Adressleiste zeigt. `portal.js` setzt in den Modulen den Knopf „Alle Klassen“.

Die Module liegen in eigenen Repositories (`mathematik_5kl`, `mathematik_6Kl`, `mathematik_7Kl`, `mathematik_8Kl`, `maturatrainer`). Weil alles unter derselben Adresse läuft, liest die Startseite den Lernstand aus dem Speicher des Browsers. Übertragen wird nichts.

Ändern: Dateien in `quellen/` bearbeiten, dann `python3 quellen/build.py`.

## Impressum, Datenschutz, Schriften

- `impressum/` gilt für alle Seiten unter uwgymkni.github.io (Impressum, Kontakt, Datenschutz, Lizenzen).
- Seiten mit der gemeinsamen Leiste haben den Link unter „Mehr“ (`portal.js`). Alle anderen binden vor `</body>` ein: `<script src="https://uwgymkni.github.io/recht.js" defer></script>`. Die Schalter `data-ort`, `data-in` und `data-nur` sind in der Datei erklärt.
- Schriften kommen aus `schriften/schriften.css`, nie von fonts.googleapis.com: `<link rel="stylesheet" href="https://uwgymkni.github.io/schriften/schriften.css">`.
- Vorschaubilder von YouTube und das GeoGebra-Skript nicht beim Öffnen laden, sondern erst nach einem Tipp.
- Kommt ein neuer fremder Dienst dazu oder werden Eingaben gespeichert, gehört das in `impressum/index.html`.

## Unterstufe

`unterstufe/` ist die eigene Startseite für die 1. bis 4. Klasse („Tag und Nacht“). Sie ist von der Oberstufe getrennt.

- 1. Klasse: Repositories `rechnen` (Lernen) und `zahlenwald` (Üben)
- 2. bis 4. Klasse: Ordner `unterstufe/2-lernen/`, `2-ueben/` bis `4-ueben/`, je eine fertige Datei
- Neues Modul einsetzen: `python3 quellen/unterstufe.py 2-lernen fertig.html`. Das fügt die Zeile für `unterstufe/modul.js` an und bricht ab, wenn die Datei beim Öffnen etwas Fremdes laden würde. Dabei bessert es die Stellen aus `FLICKEN` aus (Meldung „ACHTUNG“: dort hat sich das Modul geändert, Flicken anpassen oder streichen) und schreibt die Stationsnamen nach `unterstufe/stationen.js`.
- `unterstufe/modul.js` setzt in den Modulen „Alle Klassen“, „Zum Üben“ oder „Zum Lernen“ und das Impressum. In `rechnen` und `zahlenwald` steht dafür die Zeile `<script src="https://uwgymkni.github.io/unterstufe/modul.js" defer></script>` vor `</body>`.
- Ändert sich die Zahl der Murkse, Lampen, Flöze oder Sterne, in `unterstufe/index.html` bei `T` nachziehen. Die Zahl der Lernstationen kommt aus `stationen.js`.
- 1. Klasse: `unterstufe/schritte.js` zeigt die Seiten von `rechnen` in Schritten (samt „Rate zuerst“, Zifferntasten, Lernstand). Das Modul selbst bleibt unverändert. `klasse1.js` ordnet Lernseiten den Stationen im Zahlenwald zu, `klasse1-liste.js` enthält Seiten- und Stationsnamen für Aufträge. Kommen Seiten dazu, beide ergänzen.
- `unterstufe/fehler/`: Fehler des Tages, die Aufgaben stehen in `fehler.js`. `unterstufe/qr.js`: QR-Codes für Aufträge.
- `sw.js`: hält geöffnete Seiten der Unterstufe fürs Arbeiten ohne WLAN am Gerät. Mit Netz kommt immer zuerst die neueste Fassung.
- `unterstufe/rate.js`: Fragen „Rate zuerst“. `woerter.js` und `vorlesen.js`: Wörter und Vorlesen in der 2. bis 4. Klasse. `zwei.js`: „Zu zweit“. `laden.js`: Anzeige beim ersten Öffnen. `sichern.js`: Lernstand als Datei.
- `unterstufe/ratefragen.js` und `raten.js`: Ratefrage vor jeder Lernstation der 2. und 3. Klasse, Abstimmen beim Vorführen (2. bis 4.). `ueben.js`: Früheres mischt sich in die Übungsrunden der 3. und 4. Klasse, „Zeig mir meine Antwort“. `hand.js`: Stationen zum Selbstziehen. Alle ergänzen die Module erst im Browser.
- `unterstufe/werkstatt/`: eine Seite je Methode, Inhalte in der gleichnamigen `.js`-Datei (`immer`, `eins`, `blick`, `namenlos`, `punkte`, `labyrinth`, `gedacht`, `messer`, `reihe`). Gemeinsam sind `seite.js`, `zeichnen.js`, `tafel.js` und `stil.css`. `unterstufe/dazu.js` verbindet Lernstationen mit diesen Seiten.
- `unterstufe/wabensaal/`: eigene Einheit zu den Flächen, 3. Klasse, hängt an Saal 7. Labyrinth, Punktgitter und Foto-Aufgabe (`raetsel.js`) verwendet auch die Werkstatt.
- Tests dazu: `python3 quellen/raten_test.py`, `ueben_test.py`, `hand_test.py`, `werkstatt_test.py` und `methoden_test.py http://127.0.0.1:8791/unterstufe/`. `methoden_test.py` rechnet alle Aufgaben der Werkstatt nach.
- `unterstufe/lehrkraefte/`: Seite für Lehrkräfte, mit `#durchsicht` auch die Liste zum Abhaken. Ändern sich Zauberwörter im Zahlenwald: `python3 quellen/zauberwoerter.py ../zahlenwald/index.html`
- Test: alle Repositories unter einer Adresse bereitstellen, dann `python3 quellen/unterstufe_test.py http://127.0.0.1:8791`
