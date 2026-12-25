# Mathematik Oberstufe, Gym Knittelfeld

Gemeinsame Startseite für die 5. bis 8. Klasse und die Matura, in zwei unabhängigen Fassungen:

- `welt/`: fünf 3D-Landschaften, die mit dem Lernstand Farbe bekommen
- `kurve/`: ein Punkt zum Ziehen auf einer Kurve durch alle Jahre

`/` leitet zur zuletzt benutzten Fassung weiter, beim ersten Mal zur Welt. `portal.js` setzt in den Modulen den Knopf „Alle Klassen“.

Die Module liegen in eigenen Repositories (`mathematik_5kl`, `mathematik_6Kl`, `mathematik_7Kl`, `mathematik_8Kl`, `maturatrainer`). Weil alles unter derselben Adresse läuft, liest die Startseite den Lernstand aus dem Speicher des Browsers. Übertragen wird nichts.

Ändern: Dateien in `quellen/` bearbeiten, dann `python3 quellen/build.py`.

## Impressum, Datenschutz, Schriften

- `impressum/` gilt für alle Seiten unter uwgymkni.github.io (Impressum, Kontakt, Datenschutz, Lizenzen).
- Seiten mit der gemeinsamen Leiste haben den Link unter „Mehr“ (`portal.js`). Alle anderen binden vor `</body>` ein: `<script src="https://uwgymkni.github.io/recht.js" defer></script>`. Die Schalter `data-ort`, `data-in` und `data-nur` sind in der Datei erklärt.
- Schriften kommen aus `schriften/schriften.css`, nie von fonts.googleapis.com: `<link rel="stylesheet" href="https://uwgymkni.github.io/schriften/schriften.css">`.
- Vorschaubilder von YouTube und das GeoGebra-Skript nicht beim Öffnen laden, sondern erst nach einem Tipp.
- Kommt ein neuer fremder Dienst dazu oder werden Eingaben gespeichert, gehört das in `impressum/index.html`.
