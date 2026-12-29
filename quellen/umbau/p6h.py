# Achter Umbau der 6. Klasse (29.12.2026): was die zweite Testrunde gezeigt hat. Läuft nach p6g.py.
#   python3 p6h.py <mathematik6.html>     (ändert auch klasse6.html daneben)
import sys,base64,gzip,os,re
sys.path.insert(0,os.environ.get('UMBAU',os.path.dirname(os.path.abspath(__file__))))
from lib import P
p=P(sys.argv[1])
def auf(id_):
    m=re.search(r'(<script type="application/octet-stream" id="om-'+id_+r'">)([^<]+)(<)',p.t); q=P.__new__(P); q.pfad='om-'+id_; q.n=0; q.t=gzip.decompress(base64.b64decode(m[2])).decode(); return q
def zu(q):
    m=re.search(r'(<script type="application/octet-stream" id="'+q.pfad+r'">)([^<]+)(<)',p.t); b=base64.b64encode(gzip.compress(q.t.encode(),9,mtime=0)).decode(); p.t=p.t[:m.start(2)]+b+p.t[m.end(2):]; p.n+=q.n; print(q.pfad,q.n,'Änderungen')
def tour(q,key,alt,neu):
    """ersetzt nur in der Zeile des Rundgangs KEY"""
    i=q.t.index("\n  '"+key+"': [[")+1; j=q.t.index('\n',i); z=q.t[i:j]
    if z.count(alt)!=1: raise SystemExit(q.pfad+' '+key+' '+alt[:60])
    q.t=q.t[:i]+z.replace(alt,neu)+q.t[j:]; q.n+=1

ALLE='fun poly log exp trig mod vek vek3 stat'.split(); M={k:auf(k) for k in ALLE}
if 'om6h' in M['fun'].t: raise SystemExit('schon umgebaut')
CSS='''
/* om6h: achter Umbau der 6. Klasse (29.12.2026) */
/* „Erklär mir das“ liegt nicht mehr auf der Überschrift: der Text läuft um den Knopf herum */
@media (max-width:1000px){.scn.auto{grid-template-columns:minmax(0,1fr)}.scn:has(>.xplain.in-scn) .scn-top{padding-right:0!important}.scn:has(>.xplain.in-scn) .scn-q::before{content:"";float:right;width:172px;height:50px}}
.scn a:not([class]){color:inherit;text-underline-offset:3px}
.etab tr.qrow td.qv,.etab tr.drow td.dv{left:auto;transform:translateX(-50%)}
/* 3D-Bühnen: Texte und Regler neben den Raum statt darauf */
@media (min-width:901px) and (orientation:landscape){
  .scn .vwrap.v3wrap:has(>.fov.tl,>.fov.bl){display:grid;grid-template-columns:minmax(0,41%) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;column-gap:12px;row-gap:8px}
  .scn .vwrap.v3wrap:has(>.fov.tl,>.fov.bl)>svg{grid-column:2;grid-row:1/-1;width:100%;height:calc(100% - 54px)!important;min-height:0}
  .scn .vwrap.v3wrap>.fov.tl,.scn .vwrap.v3wrap>.fov.bl{position:static;max-width:none;width:auto;box-shadow:none;align-self:start}
  .scn .vwrap.v3wrap>.fov.tl{grid-column:1;grid-row:1}.scn .vwrap.v3wrap>.fov.bl{grid-column:1;grid-row:3}
  .scn .vwrap.v3wrap:has(>.fov.tl,>.fov.bl)>.v3hint{left:70.5%}.scn .vwrap.v3wrap:has(>.fov.tr)>.v3hint{display:none}
}
@media (min-width:700px) and (orientation:portrait),(min-width:700px) and (max-width:900px){
  .scn .vwrap.v3wrap:has(>.fov.dtov){display:grid;grid-template-columns:270px minmax(0,1fr);column-gap:10px}
  .scn .vwrap.v3wrap:has(>.fov.dtov)>.fov.dtov{grid-column:1;grid-row:1;width:auto}.scn .vwrap.v3wrap:has(>.fov.dtov)>svg{grid-column:2;grid-row:1;height:100%!important;width:100%}
  .scn .vwrap.v3wrap:has(>.fov.dtov)>.fov.bl,.scn .vwrap.v3wrap:has(>.fov.dtov)>.fov.br{grid-column:1/-1}
}
'''
for k,q in M.items():
    # 1 Kurzcheck: „25 %“ gilt, wenn nach Prozent gefragt ist
    q.e("pc = /%/.test(raw), v = parseNum(","pc = /%/.test(raw) && !/%/.test(Q.u || ''), v = parseNum(")
    q.e("    let ok = true, bad = false; fields.forEach((f, i) => { const v = parseNum(ins[i].value);","    let ok = true, bad = false; fields.forEach((f, i) => { if (/%/.test(f.u || '')) ins[i].value = ins[i].value.replace(/\\s*%\\s*$/, ''); const v = parseNum(ins[i].value);")
    # 2 echtes Minus in Frage, Lösung und Begründung
    q.e("const q = typeof g === 'function' ? g() : g; return Object.assign({}, q); });","const q = Object.assign({}, typeof g === 'function' ? g() : g), mi = s => typeof s === 'string' ? s.replace(/<[^>]+>|(^|[\\s(=|:;≈])-(?=\\d)/g, (m, a) => a === undefined ? m : a + '−') : s; ['q', 's', 'tip', 'why'].forEach(x => { q[x] = mi(q[x]); }); if (q.o) q.o = q.o.map(mi); return q; });")
    # 3 doppelt getippt: die Rückmeldung bleibt stehen
    q.e("right.append(h('button', { class: 'btn primary', type: 'button', onclick: () => { k++;","const t0 = performance.now();\n        right.append(h('button', { class: 'btn primary', type: 'button', onclick: () => { if (performance.now() - t0 < 500) return; k++;")
    q.e("`Fang bei Station ${first.def.nr} an: ${first.def.short}. Auf","`Fang bei Station ${first.def.nr} an: „${first.def.short}“. Auf")
    q.e("document.body.append(dlg); dlg.addEventListener('close', () => dlg.remove());","document.body.append(dlg); const zuDlg = () => dlg.close(); addEventListener('hashchange', zuDlg); dlg.addEventListener('close', () => { removeEventListener('hashchange', zuDlg); dlg.remove(); });")
    # 4 Rundgang: danach steht die Bühne wieder am Anfang, der Ton ist aus, und nichts zählt für den Auftrag
    q.e("""    if (T.btn) T.btn.classList.remove('on');
  }""","""    if (T.btn) T.btn.classList.remove('on');
    if (typeof TONE !== 'undefined') TONE.play(false);
    /* Hat noch niemand selbst etwas gemacht, wird der Schritt neu aufgebaut: gleicher Anfang wie vor dem Rundgang */
    const B = BUILT[T.def.id]; if (T.pan._hand || !B || B.panels[T.i] !== T.pan) return;
    for (let k = TICKS.length; k--;) if (TICKS[k].id === T.def.id + '/' + T.i) TICKS.splice(k, 1);
    T.pan.remove(); B.panels[T.i] = null; if (CUR && CUR.def === T.def && CUR.i === T.i && location.hash === `#${T.def.id}/${T.i + 1}`) show(T.def.id, T.i);
  }
  ['pointerdown', 'keydown', 'input'].forEach(ev => document.addEventListener(ev, e => { if (!e.isTrusted || !e.target.closest || ev === 'keydown' && e.key === 'Tab') return; const s = e.target.closest('.sp'); if (s && !e.target.closest('.xplain') && e.target.closest('.sp-b,.predict,.wette')) s._hand = true; }, true));""")
    q.e("  function tourStart(def, i, pan) {\n    tourStop();","  function tourStart(def, i, pan) {\n    tourStop(); pan = BUILT[def.id].panels[i] || pan;")
    q.e("    if (TR && TR.acting) return;","    if (TR && (TR.acting || !TR.paused && TR.k < TR.beats.length)) return;")
    # „st“ meint das Bild: Die Bühne selbst hat seit der geteilten Ansicht keine eigene Fläche, darum fehlten Rahmen und Rollen
    q.e("if (k === 'st') { const el = B.querySelector('.stage'); return","if (k === 'st') { let el = B.querySelector('.stage'); if (el && !el.getClientRects().length) el = [...el.querySelectorAll('.scn-pic, svg')].find(vis) || el; return")
    # dunkle Schrift auf farbigem Balken ohne dunklen Rand, sonst ist sie ein Fleck
    q.t=q.t.replace("style: 'fill:var(--halo)'","style: 'fill:var(--halo);stroke:none'"); q.n+=1
    # 5 Einordnen: der Ersatzsatz passt zu jeder Aufgabe
    q.e("c.nw || 'Das geht auch, aber nicht am schnellsten. Schau, welches Glied fehlt.'","c.nw || 'Noch nicht. Schau die Karte noch einmal an und prüf jede Eigenschaft einzeln.'")
    q.e("'Nimm ein eigenes Beispiel und prüf damit die rot markierte Aussage. Dann versuch es noch einmal.'","'Prüf die rot markierte Antwort am Bild oder mit einem eigenen Beispiel. Dann versuch es noch einmal.'")
    i=q.t.rindex('</style>',0,q.t.index('</head>')); q.t=q.t[:i]+CSS+q.t[i:]; q.n+=1

f=M['fun']
tour(f,'tricks:1',"['h:.say,.block@0', 'Darunter steht zum Vergleich die Änderung über die ganzen zwei Jahre.']","['st', 'Vergleich das mit dem ganzen Bild: Wo steht der Kurs ganz links, wo ganz rechts?']")
f.e("fb.className = 'fb no'; fb.textContent = 'Passt nicht zu allen Hinweisen.'; }","const auch = key === 'ind' && r < 2 && k === 1; if (auch) b.classList.remove('no'); fb.className = auch ? 'fb' : 'fb no'; fb.textContent = auch ? 'Zu diesem Hinweis passt er auch. Gesucht ist ein anderer, hol dir den nächsten Hinweis.' : 'Passt nicht zu allen Hinweisen.'; }")
f=M['poly']
tour(f,'potenz:2',"['d:.grip@0=0.14,0', 'Weiter draußen: Durch eine große Zahl geteilt bleibt fast nichts übrig. Null wird es aber nie.']","['d:.grip@0=0.45,0', 'Weiter draußen: Je größer die Zahl, durch die man teilt, desto weniger bleibt übrig. Null wird es nie.']")
tour(f,'extrem:0',"['p:.rng@0', 'Mit dem Regler kommen Wellen dazu. Darunter wird mitgezählt.']","['p:.rng@0', 'Mit diesem Regler machst du Wellen dazu. Darunter wird mitgezählt.']")
f=M['log']
f.e("wann das Start-up fünfmal mehr gewachsen ist: 1,25 : 1,05 hoch t = 5.'","wann das Start-up diesen Rückstand aufgeholt hat: (1,25 : 1,05) hoch t = 5.'")
f=M['exp']
f.e("≈ 21 692, noch zu wenig","≈ 21 731, noch zu wenig"); f.e("≈ 22 777. Nach 22 Jahren","≈ 22 817. Nach 22 Jahren")
f.e("t = 21 ergibt 21 692, t = 22 ergibt 22 777.","t = 21 ergibt 21 731, t = 22 ergibt 22 817.")
f.e("numq('Trage deine Ergebnisse ein.', d.q","numq('Trage deine Ergebnisse ein. Zwei Nachkommastellen genügen.', d.q")
f.e("a: 1.35721, tol: .00002 }, { l: 'c ≈', a: 9.7719, tol: .0002","a: 1.35721, tol: .003 }, { l: 'c ≈', a: 9.7719, tol: .006")
f=M['stat']
f.e("[{ l: 'P(Spitze oben) ≈', a: .62, tol: .03 }]","[{ l: 'P(Spitze oben) ≈', a: .62, tol: .05 }]")
f=M['trig']
tour(f,'welle:1',"['st', 'Nach 360° steht der Punkt wieder am Start. Er weiß nicht, wie viele Runden er schon gelaufen ist.'], ['', 'Darum haben 10° und 370° denselben Sinus. Man darf volle Runden abziehen, bis der Winkel zwischen 0° und 360° liegt.'], ['', 'Häufiger Fehler: eine Null wegstreichen. 400° und 4° haben nichts miteinander zu tun.']","['st', 'Der Sinus ist die Höhe des Punktes. Überleg: Kommt es darauf an, wie weit er gelaufen ist, oder nur darauf, wo er steht?'], ['', 'Frag dich bei einem großen Winkel: Wie viele ganze Runden stecken darin, und wie viel bleibt übrig?']")
# auch wer vorher schon selbst geschoben hat, bekommt vom Rundgang kein Ziel geschenkt
LAUF='window.STU_DEBUG && STU_DEBUG.TR && !STU_DEBUG.TR.paused && STU_DEBUG.TR.k < STU_DEBUG.TR.beats.length'
f.e("check(tg, cur, msg) { if (ti < T.length","check(tg, cur, msg) { if ("+LAUF+") return; if (ti < T.length")
f.e("if (ti < T.length && near(c, T[ti])) {","if (!("+LAUF+") && ti < T.length && near(c, T[ti])) {")
f=M['vek']
tour(f,'laenge:1',"['q:0', 'Häufiger Fehler: beim Mittelpunkt","['q:1', 'Häufiger Fehler: beim Mittelpunkt")
tour(f,'gerade:1',"['q:0', 'Ob ein Punkt darauf liegt","['q:1', 'Ob ein Punkt darauf liegt")
# Winkel zwischen zwei Pfeilen: Die Rechenzeilen gehen mit den Pfeilen mit
f.e("draw(); return h('div', { class: 'steps' }, eqs, h('div', { class: 'nav' }, bP, dots, bN));\n}\n/* Zuordnen","draw(); return Object.assign(h('div', { class: 'steps' }, eqs, h('div', { class: 'nav' }, bP, dots, bN)), { neu: () => eqs.querySelectorAll('.e').forEach((e, i) => { e.innerHTML = steps[i][0]; }) });\n}\n/* Zuordnen")
f.e("        function upd() {\n          const d = dot2(a, b), la = len(...a), lb = len(...b), c = d / (la * lb), phi = angDeg(a, b);","""        const zeilen = () => { const [x, y] = a, [u, v] = b, d = dot2(a, b), qa = dot2(a, a), qb = dot2(b, b), c = fmt(d / Math.sqrt(qa * qb), 4); return [
          [`${vn('a')} = ${cv(fmt(x, 0), fmt(y, 0))}, &nbsp; ${vn('b')} = ${cv(fmt(u, 0), fmt(v, 0))}`, 'Gegeben'],
          [`${vn('a')} · ${vn('b')} = ${pz(x)} · ${pz(u)} + ${pz(y)} · ${pz(v)} = ${fmt(d, 0)}`, 'Skalarprodukt'],
          [`|${vn('a')}| = ${SQ(`${x * x} + ${y * y}`)} = ${SQ(qa)}, &nbsp; |${vn('b')}| = ${SQ(`${u * u} + ${v * v}`)} = ${SQ(qb)}`, 'Längen'],
          [`cos φ = ${FR(fmt(d, 0), `${rt(qa)} · ${rt(qb)}`)} = ${FR(fmt(d, 0), rt(qa * qb))} ≈ ${c}`, 'Einsetzen'],
          [`φ = cos⁻¹(${c}) ≈ ${fmt(angDeg(a, b), 2)}°`, 'Am Taschenrechner: SHIFT cos']]; }, ZL = zeilen(), ST6 = stepper(ZL);
        function upd() {
          zeilen().forEach((z, i) => { ZL[i] = z; }); ST6.neu();
          const d = dot2(a, b), la = len(...a), lb = len(...b), c = d / (la * lb), phi = angDeg(a, b);""")
i=f.t.index("          stepper([\n            [`${vn('a')} = ${cv(2, 1)}, &nbsp; ${vn('b')} = ${cv(-1, 3)}`, 'Gegeben'],"); j=f.t.index("          ])),\n",i); f.t=f.t[:i]+"          ST6),\n"+f.t[j+len("          ])),\n"):]; f.n+=1
f.e("Wie lautet die zweite Zeile von a + ${fmt(k, 0)} · b?`","Wie lautet die zweite Zeile von a + ${pz(k)} · b?`")
f.e("why: `${fmt(a[1], 0)} + ${fmt(k, 0)} · (${fmt(b[1], 0)}) =","why: `${fmt(a[1], 0)} + ${pz(k)} · ${pz(b[1])} =")
f.e("why: `${fmt(a[0], 0)} · ${fmt(b[0], 0)} + ${fmt(a[1], 0)} · ${fmt(b[1], 0)} = ${fmt(d, 0)}.","why: `${pz(a[0])} · ${pz(b[0])} + ${pz(a[1])} · ${pz(b[1])} = ${fmt(d, 0)}.")
f=M['vek3']
tour(f,'gerade3:1','obwohl er darüber schwebt.','obwohl er darüber oder darunter liegt.')
tour(f,'normal3:2',"'Häufiger Fehler: 45° schätzen. Die Bodendiagonale ist länger als die Kante, darum ist der Winkel kleiner.'","'Häufiger Fehler: beim Würfel 45° schätzen. Die Bodendiagonale ist länger als die Kante, darum ist der Winkel dort kleiner. Bei anderen Körpern hilft nur Rechnen.'")
f.e("why: `${a.map((x, i) => fmt(x, 0) + ' · ' + fmt(b[i], 0)).join(' + ')} = ${fmt(d, 0)}.`","why: `${a.map((x, i) => pz(x) + ' · ' + pz(b[i])).join(' + ')} = ${fmt(d, 0)}.`")
for q in M.values(): zu(q)

# ================= Übungsteil =================
def uebung(q):
    # ex.luecke: bei 50 % fielen zwei Antworten zusammen
    q.e('G("ex.luecke",5,"M","Parameter vergleichen",function(){\n  if(Math.random()<.5){ var p=pick([10,20,25,40,50,75])','G("ex.luecke",5,"M","Parameter vergleichen",function(){\n  if(Math.random()<.5){ var p=pick([10,20,25,40,75])')
    # Zufallszahlen, bei denen ein falsches Angebot zufällig stimmt
    q.e('var c=pick([10,20,25,40,50]), a=pick([.8,.5,1.2,1.5,.75]), f=expF(c,a)','var c=pick([10,20,25,40,50]), a=pick([.8,.6,1.2,1.5,.75]), f=expF(c,a)')
    q.e('var m=ri(2,5), n=ri(2,4), A=["a","x","b"][ri(0,2)];','var m=ri(2,5), n=m===2?ri(3,4):ri(2,4), A=["a","x","b"][ri(0,2)];')
    q.e('  var a=pick([2,3,-2]), b=nz(-3,3), n=ri(1,3);\n  var f=function(x){ return a*x+b; }, g=function(x){ return x*x; };','  var a, b, n, v; do{ a=pick([2,3,-2]); b=nz(-3,3); n=ri(1,3); v=a*n+b; }while(v===0||v===1||a*n*n+b===v*v);\n  var f=function(x){ return a*x+b; }, g=function(x){ return x*x; };')
    q.e('  var w0=c[0], dis=[{key:"x1"','  var w0=c.filter(function(w){ return w[0]!==w[2]; })[0], dis=[{key:"x1"')
    q.e('.filter(function(v){ return vals.indexOf(v)<0; });\n  while(dis.length<2)','.filter(function(v,i,L){ return vals.indexOf(v)<0&&L.indexOf(v)===i; });\n  while(dis.length<2)')
    # am.deut: Artikel
    q.e('per:"pro Stunde",verb:"stieg der Wasserspiegel",t:"Stunde"}','per:"pro Stunde",verb:"stieg der Wasserspiegel",t:"Stunde",v:"Von der",z:"zur",e:"der",g:"Stunde"}')
    i=q.t.index('GV("am.deut","2zu4"'); j=q.t.index('\n});\n',i); z=q.t[i:j]; z=z.replace('"Vom "+a+". bis zum "+b+". "','(c.v||"Vom")+" "+a+". bis "+(c.z||"zum")+" "+b+". "').replace('"Am Ende des "+b+". "+(c.t==="Stunde"?"Stunde":c.t+"s")','"Am Ende "+(c.e||"des")+" "+b+". "+(c.g||c.t+"s")'); assert z.count('c.v||')==3 and 'c.e||' in z; q.t=q.t[:i]+z+q.t[j:]; q.n+=1
    # am.terms: Artikel
    q.e('["m","n","Einwohnerzahl eines Dorfs",2000,2010]','["m","n","Einwohnerzahl eines Dorfs",2000,2010,"Die"]')
    q.e('fmt:"input",q:"Der "+c[2]+" betrug "','fmt:"input",q:(c[5]||"Der")+" "+c[2]+" betrug "'); q.e('fmt:"luecke",q:"Der "+c[2]+" betrug "','fmt:"luecke",q:(c[5]||"Der")+" "+c[2]+" betrug "')
    # pf.eig: zu jeder falschen Aussage das passende Gegenbeispiel
    q.e('hat der Graph einen Tiefpunkt.",0],','hat der Graph einen Tiefpunkt.",0,"Gegenbeispiel "+M("f(x) = -x^2")+": Die Parabel ist nach unten offen, der Scheitel ist ein Hochpunkt."],')
    q.e('["Ist "+M("z = 3")+", ist "+M("f")+" streng monoton steigend.",0]','["Ist "+M("z = 3")+", ist "+M("f")+" streng monoton steigend.",0,"Gegenbeispiel "+M("f(x) = -x^3")+": Der Graph fällt."]')
    q.e('["Ist "+M("z")+" ungerade, geht der Graph durch den Ursprung.",0]','["Ist "+M("z")+" ungerade, geht der Graph durch den Ursprung.",0,"Gegenbeispiel "+M("f(x) = x^(-1)")+": An der Stelle 0 gibt es keinen Wert."]')
    q.e('["Der Graph geht immer durch "+M("(-1 | a)")+".",0]','["Der Graph geht immer durch "+M("(-1 | a)")+".",0,"Gegenbeispiel "+M("f(x) = x^3")+": "+M("f(-1) = -1")+", nicht 1."]')
    q.e('w:p[1]?"Gilt für alle zulässigen "+M("a")+".":"Ein Gegenbeispiel genügt, etwa mit negativem "+M("a")+" oder negativem "+M("z")+"."}','w:p[1]?"Gilt für alle zulässigen "+M("a")+".":p[2]}')
    # ex.lin: Begründung statt „mit einer kleinen Tabelle“
    W={ 'Bei einer linearen Funktion sind die Differenzen aufeinanderfolgender Werte gleich.",1':'Zum Beispiel 3, 5, 7, 9: jedes Mal plus 2.',
     'Bei einer Exponentialfunktion sind die Differenzen aufeinanderfolgender Werte gleich.",0':'Zum Beispiel 3, 6, 12, 24: Die Differenzen 3, 6, 12 werden immer größer.',
     'Jede exponentiell wachsende Funktion überholt irgendwann jede linear wachsende.",1':'Der Zuwachs wird bei ihr immer größer, bei der linearen bleibt er gleich.',
     'Eine Exponentialfunktion mit positivem Startwert hat genau eine Nullstelle.",0':'Eine positive Zahl, mit einem positiven Faktor multipliziert, bleibt positiv. Es gibt keine Nullstelle.',
     'Bei einer Abnahme um 10 % pro Jahr wird die absolute Abnahme immer kleiner.",1':'Zum Beispiel 100, 90, 81: zuerst minus 10, dann minus 9.',
     'Bei einer Exponentialfunktion sind die Quotienten aufeinanderfolgender Werte gleich.",1':'Zum Beispiel 3, 6, 12, 24: jedes Mal mal 2.',
     'Eine lineare Funktion mit positiver Steigung wächst auf Dauer schneller als jede Exponentialfunktion.",0':'Umgekehrt: Wird pro Schritt verdoppelt, ist jeder feste Zuwachs irgendwann überholt.',
     'Der Graph einer Exponentialfunktion kann die x-Achse schneiden.",0':'Er kommt der x-Achse beliebig nahe, aber kein Wert wird null.'}
    for a,b in W.items(): q.e(a,a+',"'+b+'"')
    q.e('w:p[1]?"Stimmt.":"Gegenbeispiel mit einer kleinen Tabelle."','w:p[2]')
    # lg.def: doppelter Punkt
    for a in ('"Basis hoch 1."','"Nur positive Argumente."','"Keine Hochzahl ergibt 0."','"Immer 0."'): q.e(a,a[:-2]+'"',q.t.count(a))
    # Punkte setzen ohne Graphen
    R=',rule:"Tippe auf die Gitterpunkte, an denen die gesuchten Punkte liegen. Noch einmal antippen entfernt einen Punkt.",'
    q.e('return {fmt:"punkte",q:"Gegeben sind "+PT("P",P)+" und "+PT("Q",Q)+". Setze im Grundriss','return {fmt:"punkte"'+R+'q:"Gegeben sind "+PT("P",P)+" und "+PT("Q",Q)+". Setze im Grundriss')
    i=q.t.index('function mkVzeich('); j=q.t.index('fmt:"punkte",',i); assert j-i<400; q.t=q.t[:j]+'fmt:"punkte"'+R+q.t[j+len('fmt:"punkte",'):]; q.n+=1
    # py.skizze: Nullstellen richtig geschrieben, immer Platz für eine Kurve dazwischen, Muster ohne flache Stücke
    q.e('var r=sample([-3,-2,-1,1,2,3],3).sort(function(a,b){ return a-b; })','var r=pick([[-3,-1,1],[-3,-1,2],[-3,-1,3],[-3,0,2],[-3,0,3],[-3,1,3],[-2,0,2],[-2,0,3],[-2,1,3]])')
    q.e('var f=fromRoots(.3,r), mdl2=kx2.map(function(x){ return Math.max(-4,Math.min(4,Math.round(f(x)*2)/2)); });','var mdl2=kx2.map(function(x){ var A=[0,1.5,3,4]; if(x<r[0]) return -A[r[0]-x]; if(x>r[2]) return A[x-r[2]]; if(r.indexOf(x)>=0) return 0; var k=x<r[1]?0:1, n=r[k+1]-r[k], m=x-r[k]; return (k?-1:1)*(n===2?2:n===3?(m===1?2:1.5):m===2?2.5:1.5); });')
    q.e('r.map(num).join(", ")+" und ist für große','r.map(function(v){ return num(v); }).join(", ")+" und ist für große')
    # Zahlengerade: grüner Strich endet über der Achsenzahl
    q.e('S("line",{x1:X(sp.target),y1:92,x2:X(sp.target),y2:140,stroke:"var(--rise)"','S("line",{x1:X(sp.target),y1:56,x2:X(sp.target),y2:92,stroke:"var(--rise)"')
    q.e('S("text",{x:X(sp.target),y:147,"text-anchor"','S("text",{x:X(sp.target),y:Math.abs(val-sp.target)/(sp.max-sp.min)<.12?26:48,"text-anchor"')
    # Hochzahlen auf der eingebauten Tastatur, wenn die Antwort eine Zehnerpotenz ist
    q.e('  var anyTerm=sp.fields.some(function(f){ return f.kind==="term"; });','  var anyTerm=sp.fields.some(function(f){ return f.kind==="term"; }), hochz=anyTerm||sp.fields.some(function(f){ return /\\^/.test(String(f.ex||"")); });')
    q.e('var K=anyTerm?[["7"','var K=hochz?[["7"'); q.e('h("div",{class:"pad"+(anyTerm?" t5":"")','h("div",{class:"pad"+(hochz?" t5":"")')
    # Thema wählen: eine Aufgabe darf ihr eigenes Thema mitbringen
    q.e('function themaWahl(kind){\n  var T=THEMA[kind],','function themaWahl(kind,sp){\n  var T=sp&&sp.thema||THEMA[kind],'); q.e('themaWahl(cx.kind):null','themaWahl(cx.kind,sp):null')
    q.e('"Ein Unterschied der Werte wird durch die gefahrenen Kilometer dividiert."','"Ein Unterschied der Werte wird durch die Länge des Zeitraums oder der Strecke dividiert."')
    q.e('  return {fmt:"offen",q:opt.ctx+". Interpretiere "','  var TH=["Mittlere Änderungsrate","Absolute Änderung","Relative Änderung"], th=opt.t==="abs"?1:opt.t==="rel"?2:0;\n  return {thema:[TH[th],TH[(th+1)%3],TH[(th+2)%3],["Ein Unterschied der Werte wird durch die Länge des Zeitraums dividiert.","Hier steht nur ein Unterschied, er wird durch nichts dividiert.","Der Unterschied wird durch den Anfangswert dividiert."][th]],fmt:"offen",q:opt.ctx+". Interpretiere "')
    q.e('"Zwölf Monate hintereinander ergeben zusammen den Faktor für ein Jahr."','"Die kleinen Zeitschritte hintereinander ergeben zusammen den Faktor für den großen."')
    q.e('"Die Prozente werden jedes Jahr vom neuen Wert genommen."','"Die Prozente werden bei jedem Schritt vom neuen Wert genommen."')
    # Doppeltipp auf „Auswerten“ verbraucht nicht den zweiten Versuch
    q.e('  function evaluate(force){\n','  var zvT=0;\n  function evaluate(force){\n    if(!force&&zvB&&performance.now()-zvT<700) return;\n')
    q.e('if(zv&&!res.ok){ tries=1;','if(zv&&!res.ok){ tries=1; zvT=performance.now();')
    q.e('zvB=btn("Lösung zeigen",function(){ evaluate(true); },"ghost")','zvB=btn("Lösung zeigen",function(){ if(performance.now()-zvT>700) evaluate(true); },"ghost")')
    # am.konstr: x² statt (x − 0)², kein „+ 0“
    q.e('M("f(x) = {1/2}(x - "+p+")^2 "+(q<0?"- "+(-q):"+ "+q))','M("f(x) = {1/2}"+(p?"(x - "+p+")^2":"x^2")+(q?q<0?" - "+(-q):" + "+q:""))')
    q.e('durchschnittlich 1 200 €','durchschnittlich 1\u00a0200 €')
    q.e('s.ok+" von "+s.n+" Versuchen richtig"','s.ok+" von "+s.n+(s.n===1?" Versuch":" Versuchen")+" richtig"')
    # Klammern um negative Zahlen
    q.t,z=re.subn(r'- \("\+fk\(((?:[^()]|\((?:[^()]|\([^()]*\))*\))*)\)\+"\)',lambda m:'- "+kf('+m[1]+')+"',q.t); assert z==5,z; q.n+=1
    q.e('" ist die "+c.w+". Ordne jeder Größe','" ist "+(/^Preis/.test(c.w)?"der ":"die ")+c.w+". Ordne jeder Größe')
    q.e('fields:[{l:"mittlere Änderungsrate:",r:r2(r),tol:.011,w:"("+num(ys[i2])+" − "+num(ys[i1])+") : ("+num(xs[i2])+" − "+num(xs[i1])+")."}]','fields:[{l:"mittlere Änderungsrate:",r:r2(r),tol:.011,w:"("+num(ys[i2])+" − "+kl(ys[i1])+") : ("+num(xs[i2])+" − "+kl(xs[i1])+")."}]')
    q.e('function r2(v){ return Math.round(v*100)/100; }','function r2(v){ return Math.round(v*100)/100; }\nfunction kl(v){ return v<0?"("+num(v)+")":num(v); }\nfunction kf(v){ return v<0?"("+fk(v)+")":fk(v); }')
    q.e('M(fk(BA[0])+" * "+(BC[0]<0?"("+fk(BC[0])+")":fk(BC[0]))+" + "+fk(BA[1])+" * "+','M(fk(BA[0])+" * "+(BC[0]<0?"("+fk(BC[0])+")":fk(BC[0]))+" + "+(BA[1]<0?"("+fk(BA[1])+")":fk(BA[1]))+" * "+')
    q.e('M(BA.map(function(x,i){ return fk(x)+" * "+','M(BA.map(function(x,i){ return (i&&x<0?"("+fk(x)+")":fk(x))+" * "+')
    q.e('"Hat denselben Cosinus wie der Sinus von "+a+"°, nicht denselben Sinus."','"Sein Cosinus ist so groß wie der Sinus von "+a+"°. Sein Sinus ist ein anderer."')
    q.e('also "+M("A\' = Z + AZ")+". Markiere','also "+M("A\' = 2 * Z - A")+". Markiere')
    # Sprünge landen unter der mitlaufenden Zeile, nicht dahinter
    i=q.t.index('</style>',q.t.index('</head>')); q.t=q.t[:i]+'\n/* om6h */\n.task{scroll-margin-top:calc(var(--stick) + 78px)}\n'+q.t[i:]; q.n+=1
    # Leerer Stoff
    q.e('btn("Probeschularbeit starten",function(){ pWeg();','btn("Probeschularbeit starten",function(){ if(!TOPICS.some(function(o){ return topOn(o.id); })){ location.hash="stoff"; return; } pWeg();')
    q.e('STF=pr?stfFrom(pr.on,pr.id):stfFrom(q.split(/[,~]/),"");\n    stfSave();','STF=pr?stfFrom(pr.on,pr.id):stfFrom(q.split(/[,~]/),"");\n    if(!Object.keys(STF.on).length){ pr=PRESETS.filter(function(p){ return p.id==="jahr"; })[0]; STF=stfFrom(pr.on,pr.id); }\n    stfSave();')
    # Kilometer an die Startseite
    q.e('window.OM={pStart:pStart,','window.OM={kmAll:kmAll,st:function(){ return ST; },pStart:pStart,')
q=auf('lin'); uebung(q); zu(q)
# klasse6.html ist dasselbe Liniennetz als einzelne Seite
K6=os.path.join(os.path.dirname(os.path.abspath(sys.argv[1])),'klasse6.html')
if os.path.exists(K6): k6=P(K6); uebung(k6); k6.aus()

# ================= Hülle =================
p.e("`else if(typeof TASKS!=='undefined'&&typeof ST!=='undefined'&&ST&&ST.done){","`else if(window.OM&&OM.kmAll&&OM.st){var S1=OM.st(),a1=OM.kmAll();r={d:OM.TASKS.filter(function(t){return S1.done[t.id];}).length,n:OM.TASKS.length,u:'Stationen',km:a1.s+a1.t,mk:a1.m};}` +\n      `else if(typeof TASKS!=='undefined'&&typeof ST!=='undefined'&&ST&&ST.done){")
# Die Adresse geht mit, Neuladen bleibt beim Schritt
p.e("CURH = String(d.h || '');","CURH = String(d.h || ''); try { const zh = '#' + CUR + (CURH && CURH !== 'start' ? '/' + CURH : ''); if (location.hash !== zh) history.replaceState(null, '', zh); } catch (_) { }")
p.aus()
