# Fünfter Umbau der 5. Klasse (28.12.2026): Auch in den Lernstationen wird eine falsche Antwort gezeichnet oder eingesetzt. Läuft nach p5d.py.
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
Q=os.path.dirname(os.path.abspath(__file__))+'/../'; lies=lambda n: open(Q+n,encoding='utf8').read()
p=P(sys.argv[1] if len(sys.argv)>1 else '/home/claude/portal/repos/mathematik_5kl/index.html')
if 'function abildNach(' in p.t: raise SystemExit('schon umgebaut')
css=(lies('antwortbild.css')+'.lrow .abx{grid-column:1/-1}.lrow .abild{margin-top:0}\n').replace('\\','\\\\').replace('`','\\`')
# Baustein in den gemeinsamen Teil der Kapitel (vor numq). bild(V, roh) liefert {b, s}
p.e('/* Zahleneingabe mit Toleranz */\nfunction numq(q, fields, sol, onOk) {',lies('antwortbild.js')+lies('antwortbild2.js')+lies('antwortbild5.js')+'document.head.append(Object.assign(document.createElement("style"), { textContent: `'+css+'` }));\n'+'''/* Deine Antwort im Bild: kommt unter die Rückmeldung, nach jeder falschen Antwort. R sind die richtigen Werte */
function abildNach(fb, bild, R, V, ok) {
  if (!bild) return false; let b = fb.nextElementSibling, r = null; if (!b || !b.classList.contains('abx')) { b = h('div', { class: 'abx' }); fb.after(b); }
  if (ok && !b.firstChild) return false; b.replaceChildren(); try { r = AB.el(AB.ehrlich({ bild, fields: R.map(w => ({ r: w })) }, V, V.map(String), ok)); } catch (e) { console.error(e); }
  if (r && !(ok && r.classList.contains('nur'))) b.append(r); return !!r;
}
/* Zahleneingabe mit Toleranz */
function numq(q, fields, sol, onOk, bild) {''')
p.e("if (ok || tries >= 2) why.hidden = false; if (ok && onOk) onOk();\n  };\n  ins.forEach(i => i.addEventListener('keydown'","abildNach(fb, bild, fields.map(f => f.a), ins.map(i => parseNum(i.value)), ok); if (ok || tries >= 2) why.hidden = false; if (ok && onOk) onOk();\n  };\n  ins.forEach(i => i.addEventListener('keydown'")
n=p.t.count("setTimeout(next, 1100); })); };"); p.e("setTimeout(next, 1100); })); };","setTimeout(next, 1100); }, t.bild)); };",n)
a="fb.innerHTML = ok ? 'Richtig.' : (o.diag && o.diag(v)) || (tries < 2 ? 'Noch nicht. Ein Tipp hilft weiter.' : 'Noch nicht. Der Lösungsweg steht darunter.');"; p.e(a,a+' abildNach(fb, o.bild, [o.ans], [v], ok);')
a="'Eine Komponente stimmt schon.' : tries < 2 ? 'Noch nicht. Ein Tipp hilft weiter.' : 'Noch nicht. Der Lösungsweg steht darunter.');"; p.e(a,a+' abildNach(fb, o.bild, o.ans, v, ok);',p.t.count(a))
def bild(vor,js,z=1):
    """vor: Anfang der Aufgabe bis vor sol/tips; das Bild wird dahinter eingesetzt"""
    p.e(vor,vor+' bild: V => '+js+',',z)
# --- Zahlenmengen, Terme ---
bild("f: [{ l: 'Zahl:', a: (va + vb) / 2, tol: (vb - va) / 2 - 1e-9 }],","AB.zwischen(V[0], va, vb, a.join('/').replace('-', '−'), b.join('/').replace('-', '−'))")
bild("f: [{ l: 'T =', a: a * x + b }],",'AB.linear(V[0], a, b, x)'); bild("f: [{ l: 'T =', a: x * x - c }],",'AB.quadrat(V[0], 1, 0, -c, x)')
bild("f: [{ l: 'T =', a: 2 * (x - c) ** 2 }],","({ b: null, s: V[0] < 0 ? 'Ein Quadrat ist nie negativ, das Doppelte davon auch nicht.' : V[0] === 4 * (x - c) ** 2 ? 'Das Quadrat gehört nur zur Klammer. Zuerst quadrieren, dann mal 2.' : V[0] === (x - c) ** 2 ? 'Die Klammer zum Quadrat stimmt. Die 2 davor fehlt noch.' : `Rechne zuerst die Klammer aus: ${fmt(x, 0)} − ${c} = ${fmt(x - c, 0)}. Dann quadrieren, zum Schluss mal 2.` })")
bild("f: [{ l: 'Faktor:', a: f, tol: .001 }],",'AB.faktor(V[0], p, up)'); bild("f: [{ l: 'neu:', a: G * f, tol: .006, u: '€' }],",'AB.neuwert(V[0], G, p, up)'); bild("f: [{ l: 'vorher:', a: G, tol: .006, u: '€' }],",'AB.grundwert(V[0], p, up, N)')
# --- Lineare Funktionen, Gleichungssysteme ---
bild("f: [{ l: 'k =', a: k, tol: .01 }, { l: 'd =', a: d, tol: .01 }],","AB.gerade(V[0], V[1], [[x1, y1, 'A'], [x2, y2, 'B']])")
bild("f: [{ l: 'x =', a: x0, tol: .01 }],",'AB.nullst(k, d, V[0])',p.t.count("f: [{ l: 'x =', a: x0, tol: .01 }],"))
bild("f: [{ l: '<i>x</i> =', a: x }, { l: '<i>y</i> =', a: y }],",'AB.system([a, b, r1], [c, d, r2], V, [x, y])',p.t.count("f: [{ l: '<i>x</i> =', a: x }, { l: '<i>y</i> =', a: y }],"))
def vor_tips(anf,js,z=1):
    """setzt das Bild vor das nächste „tips:“ nach anf"""
    assert p.t.count(anf)==z,(anf,p.t.count(anf)); i=p.t.index(' tips: [',p.t.index(anf)); p.t=p.t[:i]+' bild: V => '+js+','+p.t[i:]; p.n+=1
def feld1(anf,js,z=1):
    """anf: erstes Feld ohne die schließende Klammer; das Bild hängt am ersten Feld"""
    p.e(anf+' }',anf+', bild: V => '+js+' }',z)
S=lambda s: '({ b: null, s: '+s+' })'
H=lambda s: '({ b: null, h: 1, s: '+s+' })' # allgemeiner Hinweis, siehe AB.ehrlich
# --- Trigonometrie ---
vor_tips("al, kn, wa, K, f, ans, fig: h('div', { class: 'gtfig' }, rtFig(al, lab)),",'AB.dreieckprobe(kn, wa, al, K, V[0], u)')
vor_tips("f, ans, fig: h('div', { class: 'gtfig' }, rtFig(al, { [r1]:",'AB.strahl(r1, r2, v1, v2, V[0])')
feld1("{ l: 'Höhe =', a: 15, u: 'm'",'AB.hoehe(13.5, 45, 1.5, V[0])'); feld1("{ l: 'h =', a: 1.6 + 25 * tanD(32), tol: .02, u: 'm'",'AB.hoehe(25, 32, 1.6, V[0])')
feld1("{ l: 'cos α =', a: -.8",S("AB.nah(V[0], .8) ? 'Der Betrag stimmt. Zeichne den Zeiger für einen stumpfen Winkel: Liegt er rechts oder links von der y-Achse?' : AB.nah(V[0], .4) ? 'In der Formel stehen Quadrate: sin² α + cos² α = 1.' : Math.abs(V[0]) > 1 ? 'Ein Cosinus liegt immer zwischen −1 und 1.' : `Mach die Probe: 0,6² + (${AB.D(AB.z(V[0]))})² ist ${AB.z(.36 + V[0] * V[0])}. Es muss 1 herauskommen.`"))
for q,js in (("Eine Rollstuhlrampe darf höchstens 6 %",S("V[0] > 0 ? `Mach die Probe: 0,45 m Höhe auf ${AB.D(AB.z(V[0]) + ' m')} Länge sind ${AB.z(45 / V[0], 1)} % Steigung. ${V[0] < 7.5 ? 'Erlaubt sind nur 6 %.' : 'So flach muss die Rampe nicht sein, 6 % sind erlaubt.'}` : 'Eine Länge ist immer positiv.'")),
  ("Ein Wanderweg steigt unter einem Winkel von 8°","AB.nah(V[0], tanD(8), .002) ? "+S("'Das ist der Tangens selbst. Für Prozent fehlt noch mal 100.'")+" : AB.nah(V[0], 100 * Math.tan(8), 1) ? "+S('AB.RAD')+" : AB.strahlen(8, atanD(V[0] / 100), `${AB.D(AB.z(V[0]) + ' %')} Steigung gehören zu einem Winkel von ${AB.z(atanD(V[0] / 100), 1)}°. Der Weg hat aber 8°.`)"),
  ("Eine Gerade hat den Steigungswinkel 35°","AB.nah(V[0], Math.tan(35), .01) ? "+S('AB.RAD')+" : AB.strahlen(35, atanD(V[0]), `Eine Gerade mit ${AB.D('k = ' + AB.z(V[0]))} hat den Steigungswinkel ${AB.z(atanD(V[0]), 1)}°. Verlangt sind 35°.`)"),
  ("Eine Seilbahn ist 1200 m lang","AB.dreieckprobe('h', 'g', 28, 1200, V[0], 'm', 'h')"),("Eine 4,5 m lange Leiter lehnt","AB.dreieckprobe('h', 'a', 72, 4.5, V[0], 'm', '')"),
  ("Die Schloßbergbahn fährt 212 m weit",S("AB.nah(V[0], asinD(108.95 / 212), .06) ? 'Das ist schon der Winkel α. Gefragt ist sein Sinus, also das Verhältnis.' : AB.nah(V[0], 108.95 / Math.sqrt(212 ** 2 - 108.95 ** 2), .002) ? 'Das ist der Tangens. Die 212 m sind die Fahrstrecke, also die Hypotenuse.' : V[0] > 1 ? 'Ein Sinus ist nie größer als 1. Die 212 m sind die längste Seite und gehören in den Nenner.' : `Mit ${AB.D('sin α = ' + AB.z(V[0], 3))} käme die Bahn auf 212 m Fahrt ${AB.z(212 * V[0], 1)} m hinauf. Es sind aber 108,95 m.`")),
  ("Eine Anlegeleiter darf laut","AB.strahl('g', 'a', 3, 1, V[0], 'm')"),("Die Straße auf die Turracher Höhe hat an","AB.strahl('g', 'a', 23, 100, V[0], 'm')"),("Eine 6 m lange Rampe überwindet","AB.strahl('g', 'h', .35, 6, V[0], 'm')"),
  ("Ein Kirchturm wird von zwei Punkten A und B",S("V[0] > 0 ? `Mach die Probe: Ein ${AB.D(AB.z(V[0]) + ' m')} hoher Turm wäre von A ${AB.z(V[0] / tanD(28), 1)} m entfernt und von B ${AB.z(V[0] / tanD(41), 1)} m. Dann lägen A und B ${AB.z(V[0] / tanD(28) - V[0] / tanD(41), 1)} m auseinander statt 40 m.` : 'Eine Höhe ist immer positiv.'")),
  ("Ein gleichschenkliges Dreieck hat die Basis 10 cm","AB.nah(V[0], 10 * tanD(52), .02) ? "+S("'Du hast mit der ganzen Basis gerechnet. Die Höhe teilt das Dreieck in zwei rechtwinklige Hälften.'")+" : AB.dreieckprobe('a', 'g', 52, 5, V[0], 'cm', 'h')"),
  ("Ein Rechteck ist 12 cm lang und 5 cm breit","AB.strahl('g', 'a', 5, 12, V[0])"),("Ein Kegel hat den Radius 4 cm","AB.strahl('a', 'h', 4, 10, V[0])"),
  ("Ein Schiff wird vom Radar bei r = 8 km","V[0] > 0 ? AB.dreieckprobe('h', 'a', 35, 8, V[0], 'km') : "+S("'Unter 35° geht es nach rechts oben, die x-Koordinate ist also positiv.'")),("Der Punkt Q(−6 | −2,5) soll in Polar",'AB.vLang([-6, -2.5], V[0], 1)'),("Und der Winkel φ von Q(−6 | −2,5)","AB.richtung([-6, -2.5], V[0], 'Q')"),
  ("Ein dreieckiges Grundstück hat zwei Seiten",'AB.dreiecksflaeche(42, 35, 68, V[0], 1)'),
  ("Ein Parallelogramm hat die Seiten a = 8 cm",S("AB.nah(V[0], 20 * sinD(115), .02) ? 'Das ist erst eines der beiden Dreiecke, in die eine Diagonale das Parallelogramm teilt.' : AB.nah(V[0], 40, .01) ? 'So groß wäre das Rechteck mit diesen Seiten. Das Parallelogramm steht schief und ist deshalb niedriger.' : AB.nah(Math.abs(V[0]), Math.abs(40 * Math.sin(115)), .02) ? AB.RAD : V[0] > 40 ? 'Mehr als das Rechteck mit 8 cm und 5 cm kann es nicht sein, also höchstens 40 cm².' : V[0] > 0 ? `Mit ${AB.D(AB.z(V[0]) + ' cm²')} wäre die Höhe auf a genau ${AB.z(V[0] / 8)} cm. Passt das zu b = 5 cm und 115°?` : 'Ein Flächeninhalt ist immer positiv. Auch bei 115° ist der Sinus positiv.'")),
  ("Von P aus sind zwei Bojen auf einem See","AB.cosinus(850, 620, 74, V[0], { n: ['P', 'A', 'B'], w: AB.D('Deine Strecke AB'), fern: 'So weit können die Bojen nicht auseinander sein: Sogar der Umweg über P misst nur 1470 m.', nah: 'So nah können die Bojen nicht beisammen sein: Die eine ist 230 m weiter von P entfernt als die andere.' })"),
  ("Ein Dreieck hat die Seiten a = 7 cm, b = 8 cm und c = 10 cm",'AB.gamma(7, 8, 10, V[0])'),
  ("Im Dreieck ABC ist c = 9 cm, α = 48°","AB.nah(V[0], 9 * sinD(48) / sinD(64), .02) ? "+S("'64° ist der Winkel bei B. Der Seite c liegt aber γ gegenüber, und den findest du mit der Winkelsumme.'")+" : AB.sinus(9, 68, 48, V[0], { a: 'c', b: 'a', be: 'α' })"),
  ("q: 'Berechne die Höhe h des Turms.'",S("AB.nah(V[0], af, .05) ? 'Das ist erst die waagrechte Entfernung AF. Der zweite Schritt mit dem Höhenwinkel fehlt noch.' : V[0] > 0 ? `Mach die Probe: Einen ${AB.D(AB.z(V[0]) + ' m')} hohen Turm sähe man von A aus unter ${AB.z(atanD(V[0] / af), 1)}°, nicht unter 18°.` : 'Eine Höhe ist immer positiv.'"))): vor_tips(q,js)
# Lösungsmengen: bei Gleichungen in x die Probe, sonst ein eigenes Bild je Zeile
a="setTxt(r.it.r));\n      if (r.ok || r.tries >= 2) r.why.hidden = false;"; p.e(a,a+" abildNach(r.why, r.it.bild || (V => AB.loesung(r.it.l, r.it.r, V)), r.it.r, got, r.ok);",p.t.count(a))
for l,f,s,r in (('sin α = 0,35','sin','.35','[asinD(.35), 180 - asinD(.35)]'),('cos α = −0,4','cos','-.4','[acosD(-.4), 360 - acosD(-.4)]'),('sin α = −0,8','sin','-.8','[180 - asinD(-.8), 360 + asinD(-.8)]')):
    a="{ l: '"+l+"', r: "+r+","; p.e(a,a+f" bild: V => V.length ? AB.kreis('{f}', {s}, V, {r}) : null,")
a="{ l: 'tan α = −2', r: [atanD(-2) + 180, atanD(-2) + 360],"; p.e(a,a+" bild: V => { const f = V.filter(v => !AB.nah(tanD(v), -2, .02)); return !V.length ? null : "+S("f.length ? f.map(v => `${AB.D('tan ' + AB.z(v) + '°')} ist ${AB.z(tanD(v))}, gesucht ist −2.`).join(' ') : V.length < 2 ? 'Dieser Winkel stimmt. Nach einer halben Drehung hat der Tangens wieder denselben Wert.' : 'Beide Winkel haben den Tangens −2. Gefragt sind die zwischen 0° und 360°.'")+"; },")
a="[{ l: 'γ', r: [asinD(40 / 48), 180 - asinD(40 / 48)],"; p.e(a,a+" bild: V => { const f = V.filter(v => !AB.nah(24 * sinD(v), 20, .02)); return !V.length ? null : "+S("V.some(v => v <= 0 || v >= 180) ? 'Ein Winkel im Dreieck liegt immer zwischen 0° und 180°.' : f.length ? f.map(v => `Mit ${AB.D('γ = ' + AB.z(v) + '°')} hätte das Dreieck ${AB.z(24 * sinD(v))} cm², nicht 20 cm².`).join(' ') : V.length < 2 ? 'Dieser Winkel passt. Es gibt noch ein zweites Dreieck mit derselben Höhe.' : 'Beide Winkel passen.'")+"; },")
# --- Vektoren ---
for q,js in (("Berechne den Vektor AB für A(−2 | 5) und B(4 | 1).'",'AB.vAB([-2, 5], [4, 1], V)'),("Vom Punkt A(3 | −1) geht man den Vektor",'AB.weg([3, -1], [-5, 4], V)'),("Berechne BA für A(−3 | −4) und B(−7 | 2).'","AB.vAB([-7, 2], [-3, -4], V, 'B', 'A')"),
  ("q: `Berechne 2 · ${VA} − 3 · ${VB} für",'AB.vSumme([4, -1], [2, 3], 2, -3, V)'),("Zwei Kräfte wirken auf einen Punkt: F₁ =",'AB.vSumme([120, 50], [80, -90], 1, 1, V)'),
  ("Eine Kraft von 150 N wirkt unter 35°","AB.vPolar(150, 35, V, 'N')"),("Ein Flugzeug fliegt mit 200 km/h genau nach Norden",'AB.vLang([60, 200], V[0])'),
  ("q: `Wie lang ist der Vektor ${vc(-5, 12, 0)}?`",'AB.vLang([-5, 12], V[0])'),("Wie weit sind A(−1 | 4) und B(5 | −4) voneinander entfernt?'",'AB.vLang([6, -8], V[0], 1)'),("Berechne den Einheitsvektor von ${vc(3, -4, 0)}.",'AB.vLaenge([3, -4], 1, V)'),
  ("Vom Punkt A(2 | 1) geht man 10 Einheiten in Richtung","AB.nah(V[0], 6) && AB.nah(V[1], 8) ? "+S("'Das ist der Weg selbst. Er muss noch in A(2 | 1) beginnen.'")+" : AB.vLaenge([3, 4], 10, [V[0] - 2, V[1] - 1], '(3 | 4)', 'Dein Weg ab A')"),
  ("Berechne den Mittelpunkt der Strecke A(−3 | 8), B(7 | −2).'",'AB.vMitte([-3, 8], [7, -2], V)'),("Im Parallelogramm ABCD ist A(1 | 1), B(6 | 2)",'AB.viereck([1, 1], [6, 2], [8, 6], V)'),
  ("M(4 | 1) ist der Mittelpunkt von A und B. Es gilt A(1 | 5). Berechne B.'",S("`Mach die Probe: Die Mitte zwischen A und ${AB.D('deinem B')} wäre (${AB.z((1 + V[0]) / 2)} | ${AB.z((5 + V[1]) / 2)}). M liegt aber bei (4 | 1).`")),
  ("und ${VB} = ${vc(1, 4, 0)}?`",S("`Mach die Probe: a und ${AB.D('dein Vektor')} ergeben zusammen (${AB.z(5 + V[0])} | ${AB.z(V[1] - 2)}). Herauskommen soll b, also (1 | 4).`")),
  ("Gib den Normalvektor zu ${vc(5, -2, 0)} an","5 * V[0] - 2 * V[1] || !V[0] ? AB.vNormal([5, -2], V) : "+H("V[0] < 0 ? 'Normal steht dein Vektor auch, er entsteht aber durch Drehung im Uhrzeigersinn.' : 'Normal steht dein Vektor auch. Beim Drehen bleibt aber die Länge gleich.'")),("q: `Für welches x steht ${vc(3, 'x')} normal auf",'AB.vNormal([4, -6], [3, V[0]])'),
  ("q: `Berechne den Winkel zwischen ${vc(4, 1, 0)} und ${vc(2, 5, 0)}.`",'AB.vWinkel([4, 1], [2, 5], V[0])'),("Im Dreieck A(0 | 0), B(6 | 0), C(2 | 4): Wie groß ist der Winkel bei A?'",'AB.vWinkel([6, 0], [2, 4], V[0])'),
  ("Berechne den Schnittpunkt von g: X = ${vc(0, 1, 0)}",'AB.vSchnitt([0, 1], [1, 1], [6, 1], [-2, 1], V, [2, 3])'),
  ("soll in der Form −x + 3y = c geschrieben werden",H("AB.nah(V[0], 7) ? 'Vor dem x steht ein Minus.' : AB.nah(V[0], -5) ? 'Der Betrag passt. Rechne noch einmal: −1 und dann 6 dazu.' : 'Der Punkt (1 | 2) liegt auf der Geraden, also muss er die Gleichung erfüllen. Setz ihn für x und y ein.'")),
  ("Welche Steigung k hat dieselbe Gerade?","AB.gerade(V[0], 2 - V[0], [[1, 2, '(1 | 2)'], [4, 3, '(4 | 3)']])"),
  ("Die Gerade h hat die Gleichung 2x + 3y = 12. Gib einen Richtungsvektor","2 * V[0] + 3 * V[1] || !V[0] ? AB.vNormal([2, 3], V, 'n') : "+H("'Die Richtung stimmt. Verlangt ist aber ein Vektor mit der ersten Komponente 3.'"))): vor_tips(q,js)
# --- Quadratische Funktionen und Gleichungen ---
p.e("abildNach(fb, bild, fields.map(f => f.a)","abildNach(fb, bild || fields[0].bild, fields.map(f => f.a)")
feld1("{ l: 'f(2,5) =', a: 6.25","{ const i = V.findIndex((v, j) => !AB.nah(v, [6.25, 6.25, 49][j])), x = [2.5, -2.5, -7][i]; return i < 0 ? null : V[i] < 0 ? "+S("'Ein Quadrat ist nie negativ, minus mal minus ergibt plus.'")+" : AB.nah(V[i], Math.abs(2 * x)) ? "+S("'x² heißt x · x. Du hast mit 2 multipliziert.'")+" : null; }",2)
feld1("{ l: `${M('f')}(${xx}) = 2${xx}² − 3${xx} + 5:`, a: 5",H("'Auf der senkrechten Achse ist x = 0. Setz in jede Funktion 0 ein.'"),2)
feld1("[{ l: `${M('x')}<sub>S</sub> =`, a: 2",'AB.scheitel(2, 2, -5, V, -8)',2)
feld1("{ l: 'v =', a: 50, tol: .5, u: 'km/h'",S("V[0] === 5 ? 'Das ist erst ein Zehntel der Geschwindigkeit.' : V[0] > 0 ? `Mach die Probe: Bei ${AB.D(AB.z(V[0]) + ' km/h')} ist der Reaktionsweg ${AB.z(V[0] * .3, 1)} m und der Bremsweg ${AB.z(V[0] * V[0] / 100, 1)} m, zusammen ${AB.z(V[0] * .3 + V[0] * V[0] / 100, 1)} m. Gemessen wurden 40 m.` : 'Eine negative Geschwindigkeit passt hier nicht.'"))
feld1("[{ l: `${xx} =`, a: 5, u: 'm'","{ const A = x => x * (20 - 2 * x), x = V[0], n = (x + 5) / 2; return "+H("AB.nah(x, 5) ? 'Die Stelle stimmt. Setz 5 in A(x) ein.' : AB.nah(x, 5, .1) ? 'Fast. Statt zu probieren: Der Scheitel liegt bei −b durch 2a.' : x <= 0 || x >= 10 ? `Mit x = ${AB.z(x)} bleibt kein Zaun für ein Gehege übrig.` : `Mit ${AB.D('x = ' + AB.z(x) + ' m')} ist die Fläche ${AB.z(A(x))} m². Mit x = ${AB.z(n)} m wären es schon ${AB.z(A(n))} m².`")+"; }")
feld1("[{ l: 'p =', a: 5, u: '€'","{ const p = V[0], n = 100 - 20 * p; return "+S("p === 1 ? 'Den Preis 1 € kennst du schon. Es gibt noch einen zweiten.' : p > 5 ? `Bei ${AB.D(AB.geld(p) + ' €')} käme eine negative Stückzahl heraus.` : p < 1 ? 'Der Einkauf kostet 1 €. Billiger verkaufen bringt Verlust.' : `Bei ${AB.D(AB.geld(p) + ' €')} verkauft man ${AB.z(n)} Schnitten mit je ${AB.geld(p - 1)} € Gewinn. Das sind ${AB.geld((p - 1) * n)} €, nicht null.`")+"; }")
feld1("[{ l: 'Eckchen (6 : 2)² =', a: 9",'AB.eckchen(6, 16, V)'); feld1("[{ l: 'Eckchen (8 : 2)² =', a: 16",'AB.eckchen(8, 33, V)')
feld1("'Welche zweite Lösung hat x² + 10x = 39?', [{ l: `${xx} =`, a: -13","V[0] === 3 ? "+S("'Die 3 ist die erste Lösung. (x + 5)² = 64 geht aber auch mit einer negativen Klammer auf.'")+" : AB.einsetzen('x² + 10x = 39', V[0])",2)
feld1("[{ l: `${xx}² − 6${xx} + 8 = 0: p =`, a: -6",H("V[0] === 6 || V[2] === -3 || V[3] === 10 || V[5] === 7 ? 'Bei p und q zählt das Vorzeichen davor mit.' : V[4] ? 'In x² − 7 = 0 steht kein Glied mit x. Was heißt das für p?' : 'p steht vor x, q ist die Zahl ohne x.'"))
# Abkürzungen: vier Aufgabenarten
p.e("tr.append(numq(g.q, g.f, g.w, () => { right++; showCnt(); if (right >= 3) s.done('<b>Drei Aufgaben gelöst.</b> Mit den Abkürzungen geht es ohne große Formel.'); })","tr.append(numq(g.q, g.f, g.w, () => { right++; showCnt(); if (right >= 3) s.done('<b>Drei Aufgaben gelöst.</b> Mit den Abkürzungen geht es ohne große Formel.'); }, g.bild)")
for a,js in (("return { q: `Scheitel von ${gfHtml(1, p, q)}?`,",'AB.scheitel(1, xs, ys, V, p)'),("return { q: `Scheitel von ${gfHtml(a, b, c)}?`,",'AB.scheitel(a, xs, ys, V, b)'),("return { q: `Nullstellen von ${sfHtml(a, xs, ys)}? (kleinere zuerst)`,",'AB.nullst2(a, xs, ys, V)'),("return { q: `Scheitel von ${pfHtml(a, x1, x2)}?`,",'AB.scheitel(a, xs, ys, V)')): p.e(a,a+' bild: V => '+js+',')
# --- Mengen und Zahlen ---
feld1("{ l: 'beides:', a: 8","""{ const o = { a: 'Kaffee', b: 'Tee' }, i = V.findIndex((v, j) => v !== [8, 10, 7, 5][j]); return i < 0 ? null : i === 0 ? AB.kreise('11', AB.z(V[0]), 'In die Mitte gehören alle, die beides trinken. Wie viele das sind, steht in der Angabe.', o) : i < 3 ? AB.kreise(i === 1 ? '10' : '01', AB.z(V[i]), V[i] === [0, 18, 15][i] ? `${V[i]} sind alle, die ${i === 1 ? 'Kaffee' : 'Tee'} trinken. 8 davon stehen schon in der Mitte.` : `Zähl den ganzen Kreis: ${AB.D(AB.z(V[i]))} und 8 sind zusammen ${AB.z(V[i] + 8)}. ${i === 1 ? 'Kaffee trinken aber 18' : 'Tee trinken aber 15'}.`, o) : AB.kreise('00', AB.z(V[3]), `Zähl alle vier Felder zusammen: Das sind ${AB.z(25 + V[3])}. Befragt wurden 30.`, o); }""")
for f,e,st in (('v - .5, tol: .001 }','1',0),('v - .05, tol: .0001 }','.1',1)):
    a="f: [{ l: 'von', a: "+f+","; p.e(a,"bild: V => AB.runden(v, "+e+", V), "+a)
for f,n in (('d',9),('ab',99)):
    a="f: [{ l: '▢ =', a: "+f+", tol: .01 }],"; p.e(a,a+" bild: V => "+S("`Rechne nach: ${AB.D(AB.z(V[0]))} : "+str(n)+" ist ${AB.dez(V[0] / "+str(n)+")}.`")+",")
# --- Rechenblatt: „x = □ oder x = □“ bricht nicht mehr mitten in der Gleichung um ---
p.e("z.map(x => '<div>' + setzein(x) + '</div>').join('') + '</div>'","z.map(x => { let s = setzein(x); if (!/<input/.test(s) && /keine Lösung.* oder .*keine Lösung/.test(s)) s = '<b>keine Lösung</b>'; return '<div' + (s.split('<input').length > 2 ? ' class=\"quer\"' : '') + '>' + s.replace(/ oder (.*)$/, ' <span class=\"nb\">oder $1</span>') + '</div>'; }).join('') + '</div>'")
p.e("@media(min-width:1000px){.breit .zeilen.zwei{grid-template-columns:auto auto;justify-content:start}}","@media(min-width:1100px){.breit .zeilen.zwei{grid-template-columns:auto auto;justify-content:start}.breit .zeilen.zwei>.quer{grid-column:1/-1}}.zeilen .nb{white-space:nowrap;display:inline-block;margin-top:.25rem}")
# --- „Löse 2x² + 7 = −11“: Ein einzelnes Feld würde verraten, dass es keine zwei Lösungen gibt ---
p.e("leer ? 'x = [x]' : 'x = [x] oder x = [y]'","'x = [x] oder x = [y]'")
p.e("...(leer ? { x: { z: null, ...KL } } : { x: { z: -n, ...KL }, y: { z: n, ...KL } }) }, ...(leer ? {} : { paar: ['x', 'y'] }), n: { q: 'x²', x: leer ? 'die Lösung' : 'die erste Lösung',","...L2(leer ? null : -n, n) }, paar: ['x', 'y'], n: { q: 'x²', x: 'die erste Lösung',")
p.e("...(leer ? {} : { y: [[null, 'x² ist hier positiv, also gibt es zwei Lösungen.']","...(leer ? { y: n1 => f(n1) + '² = ' + f(ru(n1 * n1)) + ', nicht ' + f(r / a) + '. Kann ein Quadrat negativ sein?' } : { y: [[null, 'x² ist hier positiv, also gibt es zwei Lösungen.']")
p.e("const id = b.dataset.kein; S.v[id] = S.v[id] === 'keine' ? '' : 'keine';","const id = b.dataset.kein, w = S.v[id] === 'keine' ? '' : 'keine'; [id, ...(S.a.paar || []).filter(i => S.a.paar.includes(id) && (!S.v[i] || S.v[i] === 'keine'))].forEach(i => { S.v[i] = w; });")
p.aus()
