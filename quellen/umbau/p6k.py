# Elfter Umbau der 6. Klasse (29.12.2026): zwei Schritte weg (zwölf Pfeile der Länge 5, Fliege), Vektorbilder einfacher. Läuft nach p6j.py, danach schutz.py.
#   python3 p6k.py <mathematik6.html>
import sys,base64,gzip,os,re,json
O=os.environ.get('UMBAU',os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0,O)
from lib import P
p=P(sys.argv[1])
if 'PLAKAT6' not in p.t: raise SystemExit('zuerst p6j.py')
def auf(id_):
    m=re.search(r'(<script type="application/octet-stream" id="om-'+id_+r'">)([^<]+)(<)',p.t); q=P.__new__(P); q.pfad='om-'+id_; q.n=0; q.t=gzip.decompress(base64.b64decode(m[2])).decode(); return q
def zu(q):
    m=re.search(r'(<script type="application/octet-stream" id="'+q.pfad+r'">)([^<]+)(<)',p.t); p.t=p.t[:m.start(2)]+base64.b64encode(gzip.compress(q.t.encode(),9,mtime=0)).decode()+p.t[m.end(2):]; p.n+=q.n; print(q.pfad,q.n,'Änderungen')
def weg(q,von,bis,neu):
    """ein Stück von `von` (einschließlich) bis `bis` (ausschließlich) ersetzen"""
    if q.t.count(von)!=1: raise SystemExit(q.pfad+': '+von[:80])
    i=q.t.index(von); j=q.t.index(bis,i); q.t=q.t[:i]+neu+q.t[j:]; q.n+=1
def zeile(q,anf,neu=''):
    """ganze Zeile, die mit anf beginnt (nach Leerzeichen)"""
    m=re.findall(r'^[ \t]*'+re.escape(anf)+r'.*\n',q.t,re.M)
    if len(m)!=1: raise SystemExit(f'{q.pfad}: {len(m)}-mal Zeile {anf}')
    q.t=q.t.replace(m[0],neu); q.n+=1
# Der Fortschritt zählt nach Platz: nach dem Wegfall des ersten Schritts einmal um eins vorrücken
RUECK="""
/* Ein erster Schritt ist weggefallen (29.12.2026): gespeicherten Fortschritt einmal nachziehen */
(() => { const k = PK + '-ohne1'; if (LS.get(k, 0)) return; const q = PROG['%s']; if (q) { q.d = (q.d || []).filter(x => x > 0).map(x => x - 1); q.l = Math.max(0, (q.l || 0) - 1); LS.set(PK, PROG); } LS.set(k, 1); })();
"""
ANKER='/* ================= Szenen: jeder Schritt'

# ---------- Vektoren in der Ebene ----------
q=auf('vek')
weg(q,"    {\n      t: 'Pythagoras steckt im Pfeil'","    {\n      t: 'Abstand und Mittelpunkt'",'')
q.e("hook: { q: 'Wie viele Pfeile mit ganzzahligen Koordinaten sind genau 5 Einheiten lang?', t: 'Zwei fallen sofort ein: nach rechts und hinauf. Es gibt aber deutlich mehr. Wer alle findet und einzeichnet, sieht eine bekannte Figur.' }","hook: { q: 'Zu Fuß geht man um die Häuser. Wie weit ist es Luftlinie?', t: 'Der Weg nach rechts und der Weg hinauf bilden mit dem Pfeil ein rechtwinkliges Dreieck. Den Rest erledigt Pythagoras.' }")
q.e("t: 'Abstand und Mittelpunkt', kind: 'rechne', why: `","oi: 1, t: 'Abstand und Mittelpunkt', kind: 'rechne', why: `")
q.e("t: 'Der Diagonal-Bug', kind: 'denke',","oi: 2, t: 'Der Diagonal-Bug', kind: 'denke',")
q.e("let A = [-3, -2], B = [5, 3], mode = 'abst';\n        const pl = vplot({ x0: -14, x1: 10, y0: -3, y1: 8, W: 960 });","let A = [-2, 1], B = [6, 5], mode = 'abst';\n        const pl = vplot({ x0: -4.6, x1: 8.6, y0: -2.6, y1: 7.6, W: 900 }); STADT(pl).classList.add('blass');")
q.e("s: `Länge von ${ovs(V('AB'))}` }, { k: 'mitte', t: 'Mittelpunkt', s: 'genau in der Mitte' }","s: 'Luftlinie von A nach B' }, { k: 'mitte', t: 'Mittelpunkt', s: 'Treffpunkt auf halbem Weg' }")
q.e("${Number.isInteger(d) ? '=' : '≈'} <b>${fmt(d, 2)}</b>`\n            : ","${Number.isInteger(d) ? '=' : '≈'} <b>${fmt(d, 2)}</b><div class=\"fsub\">Luftlinie ${fmt(d, 1)} Häuserblöcke, zu Fuß ${fmt(Math.abs(v[0]) + Math.abs(v[1]), 0)}.</div>`\n            : ")
q.e("const st = vsteps(pl, 'under'), ar = varrow(pl, 'over', COL.a, { lab: '', side: 1 }), half = varrow(pl, 'over', COL.s, { w: 6, glow: true });","const st = vsteps(pl, 'under'), ar = varrow(pl, 'over', COL.a, { lab: '', side: 1, w: 7, hl: 24, hw: 11 }), half = varrow(pl, 'over', COL.s, { w: 9, hl: 26, hw: 12 });")
q.t,n=re.subn(r"A = \[snap\(x, 1, -5, 10\), snap\(y, 1, -3, 8\)\]","A = [snap(x, 1, -4, 8), snap(y, 1, -2, 7)]",q.t); q.t,m=re.subn(r"B = \[snap\(x, 1, -5, 10\), snap\(y, 1, -3, 8\)\]","B = [snap(x, 1, -4, 8), snap(y, 1, -2, 7)]",q.t); q.n+=2
if (n,m)!=(1,1): raise SystemExit('Abstand: Grenzen')
zeile(q,"'laenge:0': { h:")
q.e("'laenge:1': { h: `Abstand = |${ovs(V('AB'))}|, Mittelpunkt = (${V('A')} + ${V('B')}) : 2.`, s: 'Beim Mittelpunkt wird Zeile für Zeile der Durchschnitt gebildet.' }","'laenge:1': { h: `Länge eines Vektors: |${vn('v')}| = ${SQ(pw(V('x'), 2) + ' + ' + pw(V('y'), 2))}. Der Abstand von ${V('A')} und ${V('B')} ist die Länge von ${ovs(V('AB'))}.`, s: `Das ist Pythagoras. Mittelpunkt = (${V('A')} + ${V('B')}) : 2, Zeile für Zeile.` }")
q.e("laenge: ['Die zwölf Pfeile der Länge 5 als Wettbewerb: Wer findet die meisten in einer Minute?',","laenge: ['Zuerst schätzen lassen: Wie viel kürzer ist die Luftlinie als der Weg um die Häuser?',")
weg(q,"    0: ol(`Gesucht sind ganze Zahlen mit","    1: ol(`${ovs(V('AB'))} = ${cv(6, 8)}",'')
zeile(q,"'laenge:0': [['st'"); zeile(q,"'laenge:0': ['Länge 5 heißt"); zeile(q,"'laenge:0': { q:")
q.e("'laenge:1': { q: 'Wie weit liegen zwei Punkte auseinander, und wo ist die Mitte?' }","'laenge:1': { q: 'Wie weit ist es Luftlinie?' }")
q.e("'laenge:1': [['q:0', 'Der Abstand ist","'laenge:1': [['q:0', 'Zu Fuß geht man um die Häuser: zuerst nach rechts, dann hinauf. Die Luftlinie ist der Pfeil. Der Abstand ist")
# Goldener Pfeil war auch dort zu sehen, wo er noch nicht dran ist: set() blendet wieder ein, darum erst setzen, dann ausblenden
q.e("half.hide(mode !== 'mitte');",""); q.e("half.set(...A, ...M);","half.set(...A, ...M); half.hide(mode !== 'mitte');")
q.e("An.hide(mode !== 'nvf'); An.set(...P, P[0] + n[0], P[1] + n[1]);","An.set(...P, P[0] + n[0], P[1] + n[1]); An.hide(mode !== 'nvf');")
# Raster an den Inhalt anpassen: weniger Zahlen, größere Pfeile
for a,b in ((  "vplot({ x0: -12, x1: 8, y0: -4.5, y1: 4.5, W: 960 })","vplot({ x0: -5.6, x1: 8.6, y0: -4.6, y1: 4.6, W: 900 })"),
            ("vplot({ x0: -13, x1: 8, y0: -4.5, y1: 4.5, W: 960 })","vplot({ x0: -5.6, x1: 8.6, y0: -4.6, y1: 4.6, W: 900 })"),
            ("vplot({ x0: -13, x1: 13, y0: -3.5, y1: 6.5, W: 960 })","vplot({ x0: -6.6, x1: 9.6, y0: -3.5, y1: 6.5, W: 900 })"),
            ("vplot({ x0: -13, x1: 11, y0: -3.5, y1: 7, W: 960 })","vplot({ x0: -5.6, x1: 9.6, y0: -3.5, y1: 7, W: 900 })"),
            ("vplot({ x0: -12, x1: 9, y0: -4.5, y1: 4.5, W: 960 })","vplot({ x0: -6.6, x1: 6.6, y0: -4.6, y1: 4.6, W: 900 })"),
            ("vplot({ x0: -10, x1: 14, y0: -3.5, y1: 8.5, W: 960, every: 2 })","vplot({ x0: -5.6, x1: 13.8, y0: -1.7, y1: 8.4, W: 900 })"),
            ("vplot({ x0: -12, x1: 9, y0: -3.5, y1: 5.5, W: 960 })","vplot({ x0: -6.6, x1: 7.6, y0: -3.5, y1: 5.5, W: 900 })"),
            ("snap(x, 1, -11, 8), snap(y, 1, -4, 4)","snap(x, 1, -5, 8), snap(y, 1, -4, 4)"),
            ("D = [snap(x, 1, -5, 11), snap(y, 1, -3, 7)]","D = [snap(x, 1, -5, 9), snap(y, 1, -3, 7)]"),
            ("slider(`${V('k')} =`, -2, 3, .5,","slider(`${V('k')} =`, -1, 2, .5,"),
            ("slider(`${V('t')} =`, -3, 4, .5, t,","slider(`${V('t')} =`, -2, 4, .5, t,"),
            ("for (let k = -3; k <= 4; k++) { const q = [P[0] + k * g[0]","for (let k = -2; k <= 4; k++) { const q = [P[0] + k * g[0]"),
            ("play = tween(3.2, u => { t = -3 + 7 * u;","play = tween(3.2, u => { t = -2 + 6 * u;"),
            ("P = [snap(x, 1, -9, 13), snap(y, 1, -3, 8)]","P = [snap(x, 1, -5, 13), snap(y, 1, -1, 8)]"),
            ("[snap(x, 1, -9, 13) - P[0], snap(y, 1, -3, 8) - P[1]]","[snap(x, 1, -5, 13) - P[0], snap(y, 1, -1, 8) - P[1]]"),
            ("P = [snap(x, 1, -8, 8), snap(y, 1, -3, 5)]","P = [snap(x, 1, -6, 7), snap(y, 1, -3, 5)]"),
            ("[snap(x, 1, -8, 8) - P[0], snap(y, 1, -3, 5) - P[1]]","[snap(x, 1, -6, 7) - P[0], snap(y, 1, -3, 5) - P[1]]")): q.e(a,b)
q.e(ANKER,RUECK%'laenge'+ANKER); zu(q)

# ---------- Vektoren im Raum ----------
q=auf('vek3')
weg(q,"    {\n      t: 'Der Weg zum Punkt'","    {\n      t: 'Ein Bild täuscht'",'')
weg(q,"hook: { q: 'Wo genau sitzt die Fliege?'","\n  steps:","hook: { q: 'Reicht ein Foto, um zu wissen, wo eine Drohne schwebt?', t: 'Nein. Ein Ort im Raum braucht drei Zahlen: x zählt nach vorne, y nach rechts, z hinauf.' },")
q.e("t: 'Ein Bild täuscht', kind: 'probiere', why: '","oi: 1, t: 'Ein Bild täuscht', kind: 'probiere', why: 'Ein Punkt im Raum hat drei Koordinaten: x nach vorne, y nach rechts, z hinauf. ")
zeile(q,"'raum:0': { h:"); q.e("'raum:1': { h: 'Ein Schrägbild allein ist mehrdeutig.', s: 'Erst Hilfslinien zum Boden oder ein zweiter Blickwinkel zeigen, wo ein Punkt wirklich liegt.' }","'raum:1': { h: 'Ein Punkt im Raum hat drei Koordinaten: P(x | y | z).', s: 'x zählt nach vorne, y nach rechts, z hinauf. Ein Schrägbild allein täuscht: Hilfslinien zum Boden zeigen, wo der Punkt wirklich liegt.' }")
q.e("raum: ['Mit der Descartes-Legende einsteigen. Eine Schülerin oder ein Schüler bedient die Fliegenklatsche, die Klasse sagt die Koordinaten an.', 'Bei „Ein Bild täuscht“ zuerst fragen, wie viele Punkte zu sehen sind, dann drehen.']","raum: ['Zuerst fragen, wie viele Punkte zu sehen sind, dann drehen.', 'Beim Ablesen sagt die Klasse an: x nach vorne, y nach rechts, z hinauf.']")
zeile(q,"0: ol('Die Fliege sitzt bei"); zeile(q,"'raum:0': [['st'"); zeile(q,"'raum:0': ['Lies den Punkt"); zeile(q,"'raum:0': { q:")
q.e("'raum:1': { q: 'Ein Bild täuscht: Welcher Punkt ist es wirklich?' }","'raum:1': { q: 'Ein Punkt oder zwei? Dreh den Raum.', sub: 'x nach vorne, y nach rechts, z hinauf.' }")
q.e(ANKER,RUECK%'raum'+ANKER); zu(q)

# ---------- Suche ----------
q=auf('idx')
def eintrag(q,ziel,neu):
    m=[x for x in re.finditer(r'\["L", "(?:[^"\\]|\\.)*", "(?:[^"\\]|\\.)*", "'+re.escape(ziel)+r'", "(?:[^"\\]|\\.)*", "(?:[^"\\]|\\.)*"\](, )?',q.t)]
    if len(m)!=1: raise SystemExit(f'Suche {ziel}: {len(m)}')
    q.t=q.t[:m[0].start()]+(neu(m[0][0]) if neu else '')+q.t[m[0].end():]; q.n+=1
eintrag(q,'vek/laenge/1',None); eintrag(q,'vek/laenge/2',lambda s:s.replace('vek/laenge/2','vek/laenge/1').replace('Wie weit liegen zwei Punkte auseinander, und wo ist die Mitte?','Wie weit ist es Luftlinie?').replace('Abstand und Mittelpunkt Abstand','Abstand und Mittelpunkt Länge eines Vektors, Betrag, Pythagoras. Abstand')); eintrag(q,'vek/laenge/3',lambda s:s.replace('vek/laenge/3','vek/laenge/2'))
eintrag(q,'vek3/raum/1',None); eintrag(q,'vek3/raum/2',lambda s:s.replace('vek3/raum/2','vek3/raum/1').replace('Ein Bild täuscht: Welcher Punkt ist es wirklich?','Ein Punkt oder zwei? Dreh den Raum.').replace('Ein Bild täuscht Ein','Ein Bild täuscht Punkt im Raum, drei Koordinaten P(x | y | z). Ein'))
zu(q)

# ---------- Verweise zwischen Lernen und Üben ----------
p.e('"laenge/1": "v2.len", "laenge/2": "v2.mitte", "laenge/3": "v2.mitte"','"laenge/1": "v2.len", "laenge/2": "v2.einh"')
p.e('"v2.mitte": "vek/laenge/2"','"v2.mitte": "vek/laenge/1"'); p.e('"v2.einh": "vek/laenge/1"','"v2.einh": "vek/laenge/2"')
p.e('"raum/1": "r.ablesen", "raum/2": "r.quader"','"raum/1": "r.ablesen"')
p.e('"r.quader": "vek3/raum/2"','"r.quader": "vek3/raum/1"'); p.e('"r.grund": "vek3/raum/2"','"r.grund": "vek3/raum/1"')
# Achsenzahlen nach jeder Größenänderung ausdünnen
p.e("        var z = Math.min(e * 1.7, MINS / k); if (x._gr !== z) { x._gr = z; x.style.fontSize = z.toFixed(1) + 'px'; }\\n      });\\n    });\\n","        var z = Math.min(e * 1.7, MINS / k); if (x._gr !== z) { x._gr = z; x.style.fontSize = z.toFixed(1) + 'px'; }\\n      });\\n    });\\n    if (window.DUENN) DUENN();\\n")
p.aus()
