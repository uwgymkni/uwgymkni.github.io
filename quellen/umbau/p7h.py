# 7. Klasse, nach p7g.py (29.12.2026): Bei Schritten mit „Was glaubst du?“ ist der Einleitungstext nach dem Tipp weg. Hier steht darin eine Angabe,
# die sonst nirgends vorkommt (5 Stunden Halbwertszeit, die drei Firmen). Darum bleibt er in diesen Schritten sichtbar.
# Aufruf: python3 p7h.py …/mathematik_7Kl/index.html. Reihenfolge zu schutz.py ist egal.
import sys,os; sys.dont_write_bytecode=True; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
p=P(sys.argv[1])
if 'const TIPPTEXT' in p.t: raise SystemExit('schon umgebaut')
p.e("const TIPPHELL = new Set(","const TIPPTEXT = new Set(['expln/5', 'zufallsgr/6']);\nconst TIPPHELL = new Set(")
p.e("scn.classList.toggle('onask', !p.tipp && cur > 0 && p.m === figBox)","scn.classList.toggle('onask', !p.tipp && cur > 0 && p.m === figBox && !TIPPTEXT.has(key))")
p.aus()
