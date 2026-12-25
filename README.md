# Mathematik Oberstufe, Gym Knittelfeld

Gemeinsame Startseite für die 5. bis 8. Klasse und die Matura, in zwei unabhängigen Fassungen:

- `welt/`: fünf 3D-Landschaften, die mit dem Lernstand Farbe bekommen
- `kurve/`: ein Punkt zum Ziehen auf einer Kurve durch alle Jahre

`/` leitet zur zuletzt benutzten Fassung weiter, beim ersten Mal zur Welt. `portal.js` setzt in den Modulen den Knopf „Alle Klassen“.

Die Module liegen in eigenen Repositories (`mathematik_5kl`, `mathematik_6Kl`, `mathematik_7Kl`, `mathematik_8Kl`, `maturatrainer`). Weil alles unter derselben Adresse läuft, liest die Startseite den Lernstand aus dem Speicher des Browsers. Übertragen wird nichts.

Ändern: Dateien in `quellen/` bearbeiten, dann `python3 quellen/build.py`.
