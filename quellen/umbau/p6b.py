# Zweiter Umbau der 6. Klasse (27.12.2026, abends): Exponentialgleichung mit eigenen Zeilen am Faden. Läuft nach p6.py.
import sys,base64,gzip,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
p=P(sys.argv[1] if len(sys.argv)>1 else '/home/claude/portal/repos/mathematik_6Kl/mathematik6.html')
m=re.search(r'(id="om-exp">)([^<]+)(<)',p.t); q=P.__new__(P); q.pfad='exp'; q.n=0; q.t=gzip.decompress(base64.b64decode(m[2])).decode()
if '/labor/' in q.t: raise SystemExit('schon umgebaut')
q.e("also rund 8 Tage.', one));","also rund 8 Tage.', one),\n          h('p', { class: 'cap', html: 'Lieber mit der Hand? <a href=\"https://uwgymkni.github.io/labor/#faden/e1\" target=\"_top\">3 · 2ˣ = 48 mit eigenen Zeilen lösen</a>. Bei jeder Zeile siehst du, ob die Lösung noch dieselbe ist.' }));")
b=base64.b64encode(gzip.compress(q.t.encode(),9,mtime=0)).decode(); p.t=p.t[:m.start(2)]+b+p.t[m.end(2):]; p.n=q.n; p.aus()
