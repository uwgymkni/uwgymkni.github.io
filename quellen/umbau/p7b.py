# Zweiter Umbau der 7. Klasse (27.12.2026, abends): Denkfallen zum Widerlegen, Münzserie zu zweit. Läuft nach p7.py.
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
H=os.path.dirname(os.path.abspath(__file__))+'/'
p=P(sys.argv[1] if len(sys.argv)>1 else '/home/claude/portal/repos/mathematik_7Kl/index.html')
if 'function widerleg(' in p.t: raise SystemExit('schon umgebaut')
p.e("function felix(claim, resolve, onOpen) {\n",open(H+'widerleg7.js').read())
p.e("/* Denkfalle */\n",open(H+'widerleg7.css').read()+"/* Denkfalle */\n")
p.e("const wideAsk = x => x.e.matches('.steps') ||","const wideAsk = x => x.e.matches('.steps,.wdl') ||")
p.e("FALLE = 'Überleg zuerst, ob das stimmt. Löse dann auf.'","FALLE = 'Leg dich fest, ob das stimmt. Dann bau ein Gegenbeispiel.'")
p.e("{ task: 'Ordne zu und löse dann die Denkfalle auf.' }","{ task: 'Ordne zu und widerleg dann die Behauptung.' }")
p.e("{ task: 'Löse die Denkfalle auf und entscheide, welche Tabellen Verteilungen sein können.' }","{ task: 'Widerleg die Behauptung und entscheide, welche Tabellen Verteilungen sein können.' }")
p.e("{ task: 'Löse die Denkfalle auf und beantworte dann die Frage.' }","{ task: 'Widerleg die Behauptung und beantworte dann die Frage.' }")
# Regie und Aufträge im Lehrermodul
p.e("task: 'Löst die Denkfalle auf.'","task: 'Stimmt ab und baut dann ein Gegenbeispiel.'")
p.e("task: 'Ordne zu und löst dann die Denkfalle auf.'","task: 'Ordnet zu und widerlegt dann die Behauptung.'")
p.e("task: 'Löst die Denkfalle auf und entscheidet, welche Tabellen Verteilungen sein können.'","task: 'Widerlegt die Behauptung und entscheidet, welche Tabellen Verteilungen sein können.'")
p.e("task: 'Löst die Denkfalle auf und beantwortet die Frage darunter.'","task: 'Widerlegt die Behauptung und beantwortet die Frage darunter.'")
p.e("task: 'Entlarve die Denkfalle und beantworte dann die Frage.'","task: 'Widerleg die Behauptung und beantworte dann die Frage.'")
# Grad 3 ohne Nullstelle: eine Behauptung, die stimmt
p.e("Was, wenn man trotzdem eine Lösung haben will?</p>', () => s.done()));","Was, wenn man trotzdem eine Lösung haben will?</p>', () => s.done()),\n          felix('„Jede Polynomfunktion dritten Grades hat mindestens eine reelle Nullstelle.“', ['Bei geradem Grad geht das Argument nicht auf: Dort kommen beide Enden von oben oder beide von unten, und x² + 1 bleibt ganz über der Achse.']));")
# Die erfundene Münzserie kennt man aus der 6. Klasse: hier zu zweit
p.e("'Schritt 1 machen alle gleichzeitig auf dem iPad, ohne Vorwarnung.","'Die erfundene Serie kennen viele aus der 6. Klasse. Spannender ist sie dann zu zweit: Eine Hälfte der Klasse wirft, die andere erfindet, und die Sitznachbarn urteilen (Knopf „Zu zweit“ unter der Münze).', 'Schritt 1 machen alle gleichzeitig auf dem iPad, ohne Vorwarnung.")
p.e("why: 'Tu so, als würdest du eine faire Münze werfen, und tipp die Ergebnisse ein. Es soll echt aussehen. Danach wird geprüft.'","why: 'Tu so, als würdest du eine faire Münze werfen. In der 6. Klasse hast du das vielleicht schon probiert. Diesmal wird mit der Binomialverteilung geprüft. Oder zu zweit: Eine Person wirft oder erfindet, die andere urteilt.'")
p.e("toolbar(btn('Echte Münze', () => {","toolbar(btn('Zu zweit', () => { window.open('https://uwgymkni.github.io/labor/#muenzen', /github\\.io$/.test(location.hostname) ? '_self' : '_blank'); }, 'ghost'), btn('Echte Münze', () => {")
p.aus()
