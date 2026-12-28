# Sechster Umbau der 5. Klasse (28.12.2026, Abend): Befunde aus den zwanzig Schülerdurchgängen. Läuft nach p5e.py.
# Lösungsformel, Diskriminante und Scheitelform im Übungsteil, ein Stand für alles, Thema selbst wählen, Probeschularbeit übersteht das Neuladen, Reihen mit Schlussfrage.
import sys,os,re; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
H=os.path.dirname(os.path.abspath(__file__))+'/'; lies=lambda n: open(H+n,encoding='utf8').read()
p=P(sys.argv[1] if len(sys.argv)>1 else '/home/claude/portal/repos/mathematik_5kl/index.html')
if 'function wegWahl(' in p.t: raise SystemExit('schon umgebaut')
e=p.e
def rx(muster,neu,z=1):
    n=len(re.findall(muster,p.t)); assert n==z,(muster[:80],n); p.t=re.sub(muster,neu,p.t); p.n+=1

# ================= 1. Falsche Mathematik =================
# „k und d deuten“: Zahlen wurden addiert statt der Term gebaut
e("{ term: k < 0 ? d + k + v : k + v + '+' + d }","{ term: k < 0 ? d + '' + k + v : k + v + '+' + d }")
# parallele Vektoren galten als „nicht parallel“, wenn a eine Null enthält; gleiche Zeilen kommen nicht mehr doppelt vor
e('for(var i=0;i<5;i++){ var k=pick([-3,-2,-.5,.5,2,3]), par=Math.random()<.5, b=[k*a[0],k*a[1]]; if(!par){ b[pick([0,1])]+=pick([-1,1]); }',
  'var da={}; for(var i=0;i<5;i++){ var k, par=Math.random()<.5, b; do { k=pick([-3,-2,-.5,.5,2,3]); b=[k*a[0],k*a[1]]; if(!par) b[pick([0,1])]+=pick([-1,1]); } while(da[b.join()]||(!par&&b[0]*a[1]===b[1]*a[0])); da[b.join()]=1;')
e('for(var i=0;i<3;i++){ var b=[pick([-2,2,3])*a[0],pick([-2,2,3])*a[1]]; if(b[0]*a[1]===b[1]*a[0]) b[0]+=1; its.push(',
  'var da={}; for(var i=0;i<3;i++){ var b; do { b=[pick([-2,2,3])*a[0],pick([-2,2,3])*a[1]]; if(b[0]*a[1]===b[1]*a[0]) b[pick([0,1])]+=pick([-1,1]); } while(da[b.join()]||b[0]*a[1]===b[1]*a[0]); da[b.join()]=1; its.push(')
# Angaben mit Platzhaltern: M() hat {a} und {H} verschluckt
e('durch "+M("h(x) = -{a}x^2 + {H}")+" beschreiben','durch {Tx} beschreiben'); e('Sekunden ist "+M("h(t) = -{a}t^2 + {H}")+" (in m).",A:[5]','Sekunden ist {Tt} (in m).",A:[5]'); e('hat die Form "+M("h(x) = -{a}x^2 + {H}")+" ("+M("x")','hat die Form {Tx} ("+M("x")')
e('return s.replace(/\\{a\\}/g,fk(a)).replace(/\\{H\\}/g,num(H)); };','return s.replace(/\\{T([xt])\\}/g,function(m,v){ return M("h("+v+") = "+qterm(-a,0,H,v)); }).replace(/\\{H\\}/g,num(H)); };')
e('m:F(M("h(0) = {H}"))','m:M("h(0) = "+fk(H))')
# Gipfeltour 7: Der Kirchplatz bekommt eigene Ecken, AB ist schon die Messstrecke
e('"Der Kirchplatz ist ein Dreieck mit den Ecken A, B und dem Brunnen C. Es gilt CA = "+N(P.ca)+" m, CB = "','"Neben der Kirche liegt der dreieckige Kirchplatz mit den Ecken D und E und dem Brunnen C. Es gilt CD = "+N(P.ca)+" m, CE = "')
e('" m², Zaun AB etwa "','" m², Seite DE etwa "'); e('Kirchplatzes und die Länge der Seite AB. Runde','Kirchplatzes und die Länge der Seite DE. Runde'); e('+"°")+"."},{l:"AB ≈",r:r1(AB)','+"°")+"."},{l:"DE ≈",r:r1(AB)')
e('m:M("AB^2 = "+N(P.ca)','m:M("DE^2 = "+N(P.ca)'); e('m:M("AB ≈ "+N(r1(AB)))','m:M("DE ≈ "+N(r1(AB)))')
# Begründungen zu falschen Antworten sagen, wann sie stimmen würden
e('"Die Zahlen vor "+M("x")+" sind verschieden, am Ende steht "+M("x = ")+" eine Zahl."]','"Die Zahlen vor "+M("x")+" sind verschieden, am Ende steht "+M("x = ")+" eine Zahl.","Dazu müssten die Zahlen vor "+M("x")+" verschieden sein."]')
e('und eine falsche Aussage bleibt übrig, etwa "+M("0 = 3")+"."]','und eine falsche Aussage bleibt übrig, etwa "+M("0 = 3")+".","Dazu müssten die "+M("x")+" wegfallen und eine falsche Aussage übrig bleiben."]')
e('"Beide Seiten sind nach dem Ausmultiplizieren gleich. Jede Zahl passt."]','"Beide Seiten sind nach dem Ausmultiplizieren gleich. Jede Zahl passt.","Dazu müssten beide Seiten nach dem Ausmultiplizieren gleich sein."]')
e('items:shuffle(O.map(function(o,i){ return {s:o[0],r:i===ok?1:0,w:o[1]}; })),','items:shuffle(O.map(function(o,i){ return {s:o[0],r:i===ok?1:0,w:i===ok?o[1]:o[2]||o[1]}; })),',2)
e('["genau eine Lösung","Die Steigungen sind verschieden, die Geraden schneiden einander."],["keine Lösung","Gleiche Steigung, verschiedene Abschnitte: Die Geraden sind parallel."],["unendlich viele Lösungen","Beide Gleichungen beschreiben dieselbe Gerade."]',
  '["genau eine Lösung","Die Steigungen sind verschieden, die Geraden schneiden einander.","Dazu müssten die Steigungen verschieden sein."],["keine Lösung","Gleiche Steigung, verschiedene Abschnitte: Die Geraden sind parallel.","Dazu müssten die Geraden parallel sein: gleiche Steigung, verschiedene Abschnitte."],["unendlich viele Lösungen","Beide Gleichungen beschreiben dieselbe Gerade.","Dazu müssten beide Gleichungen dieselbe Gerade beschreiben."]')
# doppelte Antwortmöglichkeiten
e('var v=pick(["a","b","n","u","z"]), A=ri(2,9), N=ri(2,5),','var v=pick(["a","b","n","u","z"]), N=ri(2,5), A=pick([2,3,4,5,6,7,8,9].filter(function(z){ return z!==N; })),',2)
e('  var its=[[c.ok(c.a,c.b),1,"Stelle "+c.a','  if(c.a===c.b) c.b++;\n  var its=[[c.ok(c.a,c.b),1,"Stelle "+c.a')
e('var a=pick([2,3,4,5]), s=pick([2,3,4,5,6,-2,-3,-4]), k=a*s;','var s=pick([2,3,4,5,6,-2,-3,-4]), a=pick([2,3,4,5].filter(function(z){ return z!==Math.abs(s); })), k=a*s;')
e('  return {fmt:"sort",q:"Sortiere die Intervalle nach ihrer Sorte.",bins:ART_BINS,cards:shuffle(cards),','  var ds={}; cards=cards.filter(function(c){ if(ds[c.s]) return false; return ds[c.s]=1; });\n  return {fmt:"sort",q:"Sortiere die Intervalle nach ihrer Sorte.",bins:ART_BINS,cards:shuffle(cards),')
# Kleineres: „5,0“, Fälle, 1x, „+ −1s“, verbotene Zahlen bekommen ein Feld
e('.map(num).join("; ")+"}")','.map(function(v){ return num(v); }).join("; ")+"}")',3); e('L.map(num).join(", ")','L.map(function(v){ return num(v); }).join(", ")')
e('obj=pick(["eine Fichte","den Kirchturm","einen Strommast","die Kletterwand"])','obj=pick(["einer Fichte","dem Kirchturm","einem Strommast","der Kletterwand"])')
e('"Die mittleren Glieder: "+M(a*d+"x")+" und "+M(b*c+"x")+"."','"Die mittleren Glieder: "+M(lin(a*d,0))+" und "+M(lin(b*c,0))+"."')
e('+(a*d<0?"- ":"+ ")+Math.abs(a*d)+"x "+(b*c<0?"- ":"+ ")+Math.abs(b*c)+"x "','+(a*d<0?"- ":"+ ")+lin(Math.abs(a*d),0)+" "+(b*c<0?"- ":"+ ")+lin(Math.abs(b*c),0)+" "')
e('{t:"Lösen",m:M((k1-k2)+"x = "+(k2*n-n))','{t:"Lösen",m:M(glL(k1-k2,0)+" = "+(k2*n-n))')
e('VC(P.A[0]+" + "+N(P.d[0])+"s",P.A[1]+" + "+N(P.d[1])+"s")','VC(P.A[0]+(P.d[0]<0?" − ":" + ")+(Math.abs(P.d[0])===1?"":N(Math.abs(P.d[0])))+"s",P.A[1]+(P.d[1]<0?" − ":" + ")+(Math.abs(P.d[1])===1?"":N(Math.abs(P.d[1])))+"s")')
e('return {bild:function(V,roh){ if(!isFinite(V[0])) return null; if(!V[0]||V[0]===p) return {b:null,s:"x = "+num(V[0])+" ist verboten: Damit wird ein Nenner 0."}; return AB.waage(a/(V[0]-p),b/V[0],AB.klar(fk(a)+" : ("+den+")"),AB.klar(fk(b)+" : x"),V[0]); }',
  'return {bild:function(V,roh){ var W=parseMenge(roh[0],true), x=V[1]; if(W&&!mEq(W,[0,p])){ var f=W.filter(function(z){ return z!==0&&z!==p; }); return {b:null,s:f.length?"Zu den verbotenen Zahlen: Setz "+AB.D("x = "+num(f[0]))+" ein. Kein Nenner wird 0, die Zahl ist also erlaubt.":"Zu den verbotenen Zahlen: Es gibt zwei Nenner. Jeder darf nicht 0 werden."}; } if(!isFinite(x)||AB.nah(x,x0)) return null; if(!x||x===p) return {b:null,s:"x = "+num(x)+" ist verboten: Damit wird ein Nenner 0."}; return AB.waage(a/(x-p),b/x,AB.klar(fk(a)+" : ("+den+")"),AB.klar(fk(b)+" : x"),x); }')
e('Gib zuerst an, welche Zahlen nicht eingesetzt werden dürfen.",\n    fields:[{l:M("x ="),r:x0}],','Gib zuerst an, welche Zahlen nicht eingesetzt werden dürfen.",\n    fields:[{l:"verboten:",kind:"menge",r:[0,p],w:"Dort wird ein Nenner 0."},{l:M("x ="),r:x0}],')
# „y = −1 läuft durch die Zahlen der x-Achse“: eine waagrechte Gerade so dicht unter der Achse kommt nicht mehr vor
e("|| Math.abs(d1) > 5 || Math.abs(d2) > 5 || !x);","|| Math.abs(d1) > 5 || Math.abs(d2) > 5 || !x || (k2 === 0 && y === -1));")
# Ähnliche Kennungen ergaben fast dieselben Zufallszahlen: Darum kam in Route 13 fast immer 5 heraus. Jetzt werden die ersten Zahlen verworfen
e('s=s||1;\n  Math.random=function(){ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; try{ return fn(); }','s=s||1;\n  Math.random=function(){ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; for(i=0;i<5;i++) Math.random(); try{ return fn(); }')
e('s=s||7;\n  Math.random=function(){ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; try{ return fn(); }','s=s||7;\n  Math.random=function(){ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; for(i=0;i<5;i++) Math.random(); try{ return fn(); }')

# ================= 2. Lösungsformel, Diskriminante, Scheitelform =================
e('\n/* ============ Routen 11 und 12: Trigonometrie und Vektoren (Dez. 2026)','\n'+lies('../antwortbild5.js')+lies('ueben5f.js')+'\n/* ============ Routen 11 und 12: Trigonometrie und Vektoren (Dez. 2026)')
e('Bei b interessiert hier nur, ob b = 0 ist.\n   Gleichungen nur in den Formen a·x² + c = 0 und a·x² + b·x = 0, also ohne Lösungsformel. */','Lösungsformel, Diskriminante und Scheitelform stehen weiter unten (ueben5f.js). */')
e('   Nur a·x² + c = 0 und a·x² + b·x = 0, also ohne Lösungsformel. Schwerpunkt:','   Zuerst a·x² + c = 0 und a·x² + b·x = 0 ohne Lösungsformel, danach die beiden Formeln (ueben5f.js). Schwerpunkt:')
e('CH.push({n:9,t:"Quadratische Funktionen",s:"a, c und die Form der Parabel"});','CH.push({n:9,t:"Quadratische Funktionen",s:"a, c, Scheitelform und die Form der Parabel"});')
e('CH.push({n:10,t:"Quadratische Gleichungen",s:"Lösungen, Anzahl und Graph"});','CH.push({n:10,t:"Quadratische Gleichungen",s:"Lösen mit und ohne Formel, Anzahl und Graph"});')
e('kannst du noch nicht rechnerisch lösen. Lies ihre Lösungen aus der Abbildung ab und überprüfe sie durch Einsetzen. ','hat zwei Lösungen. Lies sie aus der Abbildung ab oder rechne sie mit der Lösungsformel aus, und mach die Probe. ')
e('merk:"Eine Gleichung, die man noch nicht rechnen kann, löst man grafisch und sichert das Ergebnis mit der Probe ab."','merk:"Ablesen und rechnen führen zu denselben Stellen. Die Probe sichert das Ergebnis ab."')
e('{t:"Probe.",m:pr(x1)+" ✓ &nbsp; "+pr(x2)+" ✓"}]} }; }},','{t:"Mit der Formel: Alles auf eine Seite, dann sind "+M("a = -"+N(a))+", "+M("b = "+N(b))+" und "+M("c = -"+N(hc))+".",m:M("x = {-b ± sqrt(b^2 - 4ac)/2a}")},\n      {t:"Probe.",m:pr(x1)+" ✓ &nbsp; "+pr(x2)+" ✓"}]} }; }},')
# Ich-kann-Sätze und Stoffauswahl führen dorthin (die Zuordnung steht dreimal in der Datei)
e("'qf.graph', 'sform detektiv formen'","'qf.scheitel qf.sform qf.auf qf.sber qf.graph', 'sform detektiv formen'",3)
e("'qg.rein qg.gemischt qg.begriff', 'frage kurz'","'qg.rein qg.gemischt qg.begriff qg.fehler', 'frage kurz'",3)
e("'qg.grafisch qg.fehler', 'eckchen klein gross'","'qg.pq qg.klein qg.gross qg.grafisch', 'eckchen klein gross'",3)
e("'qg.anzahl', 'disk'","'qg.disk qg.diskc qg.anzahl', 'disk'",3)
e('ik:"Ich kann am Term ablesen, wie die Parabel aussieht, und umgekehrt."','ik:"Ich kann am Term ablesen, wie die Parabel aussieht, und umgekehrt, auch mit der Scheitelform."')
e('ik:"Ich kann a·x² + c = 0 und a·x² + b·x = 0 ohne Lösungsformel lösen, die Anzahl der Lösungen begründen und Lösungen mit dem Satz von Vieta finden und prüfen."','ik:"Ich kann quadratische Gleichungen auf dem kürzesten Weg lösen, auch mit der kleinen und der großen Lösungsformel, und mit der Diskriminante sagen, wie viele Lösungen es gibt."')
e('var EXPL={"tr.def":"t:seiten",','var EXPL={"qf.scheitel":"quad:sform","qf.sform":"quad:sform","qf.auf":"quad:sform","qf.sber":"quad:formen","qg.pq":"quad:klein","qg.klein":"quad:klein","qg.gross":"quad:gross","qg.disk":"quad:disk","qg.diskc":"quad:disk","tr.def":"t:seiten",')
# Unter einem Ich-kann-Satz stehen die Aufgaben in der Reihenfolge des Satzes: zuerst die Formel, dann das Ablesen
e('a.forEach(function(t,i){ t.idx=i; }); BY[c.n][lv]=a; }); });','if(FOCUS&&FOCUS.ik) a.sort(function(x,y){ return FOCUS.kinds.indexOf(x.kind)-FOCUS.kinds.indexOf(y.kind); }); a.forEach(function(t,i){ t.idx=i; }); BY[c.n][lv]=a; }); });')
# Routen 11 bis 14 siezen nicht mehr
a=p.t.index('id="src-hm">'); z=p.t.index('</script>\n',a); s=p.t[a:z]
for alt,neu in (('Kreuzen','Kreuze'),('Berechnen','Berechne'),('Skizzieren','Skizziere'),('Ergänzen','Ergänze'),('Ordnen','Ordne'),('Tippen','Tippe'),('Zeichnen','Zeichne'),('Suchen','Such'),('Begründen','Begründe'),('Rechnen','Rechne'),('Denken','Denk'),('Geben','Gib'),('Interpretieren','Interpretiere'),('Vergleichen','Vergleiche'),('Nennen','Nenne'),('Setzen','Setz'),('Achten','Achte'),('Verwechseln','Verwechsle'),('Addieren','Addiere')):
    s,n=re.subn(r'\b'+alt+r' Sie\b',neu,s); assert n,alt; p.n+=1
p.t=p.t[:a]+s+p.t[z:]
e('eu(P.c)+"x - "','(P.c===1?"":eu(P.c))+"x - "',2)
e('  var x0=ri(-2,2), y0=ri(-2,2), k1, k2; do {','  var x0, y0, k1, k2; do { x0=ri(-2,2); y0=ri(-2,2); } while(!x0&&!y0); do {')
e('.ab-l{fill:none;','.rt:has(.fr){white-space:nowrap;-webkit-text-fill-color:transparent}.rt>span:has(.fr){display:inline-block;position:relative;padding:.12em .12em .06em .1em;line-height:1.15;vertical-align:middle;-webkit-text-fill-color:currentColor}.rt>span:has(.fr)::before{content:"";position:absolute;right:100%;top:-1.5px;bottom:0;width:.62em;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 10 20%22 preserveAspectRatio=%22none%22%3E%3Cpath d=%22M.6 12.4 2.6 11 5.6 19 9.7 .4%22 fill=%22none%22 stroke=%22%23000%22 stroke-width=%221.5%22 vector-effect=%22non-scaling-stroke%22/%3E%3C/svg%3E") 0 0/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 10 20%22 preserveAspectRatio=%22none%22%3E%3Cpath d=%22M.6 12.4 2.6 11 5.6 19 9.7 .4%22 fill=%22none%22 stroke=%22%23000%22 stroke-width=%221.5%22 vector-effect=%22non-scaling-stroke%22/%3E%3C/svg%3E") 0 0/100% 100% no-repeat}.ab-l{fill:none;',p.t.count('.ab-l{fill:none;'))

# ================= 3. Übungskarten: Rückmeldung, zweiter Versuch, Zeile nennen =================
def hm(alt,neu,z=1):
    global a
    i=p.t.index('id="src-hm">'); j=p.t.index('</script>\n',i); t=p.t[i:j]; c=t.count(alt)
    if c!=z: raise SystemExit(f'Übungsteil: {c}-mal statt {z}-mal: {alt[:110]!r}')
    p.t=p.t[:i]+t.replace(alt,neu)+p.t[j:]; p.n+=1
hm('var evB=btn(R.twoStep?"Musterlösung zeigen":"Auswerten",','var evB=btn(R.twoStep?"Musterlösung zeigen":"Prüfen",'); hm('evB.textContent="Noch einmal auswerten";','evB.textContent="Noch einmal prüfen";')
hm('Vor dem Auswerten gibt es zu jeder Aufgabe einen oder zwei Hinweise.','Vor dem Prüfen gibt es zu jeder Aufgabe einen oder zwei Hinweise.',2); hm('Nach dem Auswerten lässt sich die Lösung','Nach dem Prüfen lässt sich die Lösung',2); hm('stehen nach dem Auswerten bei den Karten','stehen nach dem Prüfen bei den Karten')
# Bei mehreren falschen Zeilen steht dabei, zu welcher der Hinweis gehört
hm('function zeigBild(roh,ok){ var r=null, V; if(sp.bild&&roh&&roh.length){ V=roh.map(zvZahl); try{ r=AB.el(AB.ehrlich(sp,V,roh,ok)); }',
   'function zeile(rows,roh){ var F=[]; (rows||[]).forEach(function(o,i){ if(o.el.classList.contains("no")&&String(roh[i]||"").trim()) F.push(i); }); return F.length>1&&/AB\\.erste|AB\\.abc|for\\(var i|roh\\[i\\]/.test(String(sp.bild))?"Zur "+(F[0]+1)+". Zeile: ":""; }\n  function zeigBild(roh,ok,rows){ var r=null, V; if(sp.bild&&roh&&roh.length){ V=roh.map(zvZahl); try{ r=AB.ehrlich(sp,V,roh,ok); if(r&&r.s&&!ok&&!/^Zu[rm]? /.test(r.s)) r.s=zeile(rows,roh)+r.s; r=AB.el(r); }')
hm('var mb=zeigBild(zv.v);','var mb=zeigBild(zv.v,false,R0.rows);'); hm('zeigBild(R.rows.map(function(o){ return o.inp.value; }),res.ok);','zeigBild(R.rows.map(function(o){ return o.inp.value; }),res.ok,R.rows);')
# Zweiter Versuch auch beim Zeichnen und Sortieren
hm('    var zv=!cx.exam&&!cx.once&&!force&&!tries&&zvOK(sp)?zvSnap(R):null','    if(R.halb&&!cx.exam&&!cx.once&&!force&&!tries){ var hb=R.halb(); if(hb!=null){ tries++; fb.hidden=false; fb.className="fb zv"; fb.innerHTML="<b class=\'v\'>Noch nicht.</b> "+hb+" Du hast noch einen Versuch."; evB.textContent="Noch einmal prüfen"; zvB=btn("Lösung zeigen",function(){ evaluate(true); },"ghost"); evB.before(zvB); tidy(card); return; } }\n    var zv=!cx.exam&&!cx.once&&!force&&!tries&&zvOK(sp)?zvSnap(R):null')
def fmt(name,js,nr=1):
    i=p.t.index('\nFMT.'+name+'=function'); 
    for _ in range(nr): i=p.t.index('ready:function(',i+1)
    p.t=p.t[:i]+js+p.t[i:]; p.n+=1
fmt('konstr','''stand:function(s){ if(!s) return pts; pts=s; draw(); },
    halb:function(){ var g=kd(); if(Math.abs(g.k-sp.k)<1e-6*Math.max(1,Math.abs(sp.k))&&Math.abs(g.d-sp.d)<1e-6*Math.max(1,Math.abs(sp.d))) return null; return "Deine Gerade hat die Steigung "+M(num(g.k,Math.abs(g.k*10-Math.round(g.k*10))<1e-6?undefined:2))+" und schneidet die senkrechte Achse bei "+M(num(g.d,Math.abs(g.d*10-Math.round(g.d*10))<1e-6?undefined:2))+". "+(Math.abs(g.d-sp.d)<1e-6?"Der Schnitt mit der Achse passt, die Steigung nicht.":Math.abs(g.k-sp.k)<1e-6?"Die Steigung passt, die Höhe nicht.":"Vergleiche beides mit der Angabe."); },
    ''')
fmt('sort','''stand:function(s){ if(!s) return cards.map(function(el){ var z=null; bins.forEach(function(b){ if(b.items.contains(el)) z=b.key; }); return z; }); cards.forEach(function(el,i){ bins.forEach(function(b){ if(s[i]!=null&&b.key===s[i]) b.items.append(el); }); }); },
    halb:function(){ var n=0; cards.forEach(function(el){ var z=null; bins.forEach(function(b){ if(b.items.contains(el)) z=b; }); if(!z||z.key!==el.dat.k){ n++; tray.append(el); } }); return n?(cards.length-n)+" von "+cards.length+" Karten liegen richtig. Die "+(n===1?"andere liegt":"anderen "+n+" liegen")+" wieder im Vorrat.":null; },
    ''')
fmt('zline','''stand:function(s){ if(!s) return val==null?null:[val]; val=s[0]; draw(); },
    halb:function(){ return Math.abs(val-sp.target)<=(sp.tol||0.08)?null:"Dein Marker steht bei etwa "+M(num(Math.round(val*100)/100).replace("−","-"))+U0+". Die gesuchte Stelle liegt weiter "+(val<sp.target?"rechts":"links")+"."; },
    ''')
fmt('punkte','''stand:function(s){ if(!s) return pts; pts=s; draw(); },
    halb:function(){ var g=pts.filter(function(p){ return sp.pts.some(function(q){ return same(p,q); }); }).length, f=pts.length-g, o=sp.pts.length-g; return !f&&!o?null:sp.pts.length===1&&pts.length===1?"Der Punkt liegt noch nicht richtig. Schau auf beide Richtungen.":g+" von "+sp.pts.length+" Punkten "+(g===1?"sitzt":"sitzen")+" richtig"+(f?", "+(f===1?"einer liegt":f+" liegen")+" daneben":"")+"."; },
    ''')
fmt('felder','''stand:function(s){ if(!s) return Object.keys(sel).filter(function(k){ return sel[k]; }); sel={}; s.forEach(function(k){ sel[k]=1; }); draw(); },
    halb:function(){ var S=Object.keys(sel).filter(function(k){ return sel[k]; }), zu=S.filter(function(k){ return sp.r.indexOf(k)<0; }).length, fe=sp.r.filter(function(k){ return !sel[k]; }).length; return !zu&&!fe?null:(zu?(zu===1?"Eine markierte Fläche gehört":zu+" markierte Flächen gehören")+" nicht dazu.":"Was markiert ist, stimmt.")+(fe?" Es fehlt noch etwas.":""); },
    ''')
fmt('venn','''stand:function(s){ if(!s) return B.keys.filter(function(k){ return sel[k]; }); sel={}; s.forEach(function(k){ sel[k]=1; }); draw(); },
    halb:function(){ var zu=B.keys.filter(function(k){ return sel[k]&&want.indexOf(k)<0; }), fe=B.keys.filter(function(k){ return !sel[k]&&want.indexOf(k)>=0; }), aus=function(L){ return L.some(function(k){ return !/1/.test(k); }); }; if(!zu.length&&!fe.length) return null; return (zu.length?(zu.length===1?"Ein markiertes Feld gehört":zu.length+" markierte Felder gehören")+" nicht dazu.":"Was markiert ist, stimmt.")+(fe.length?" Es "+(fe.length===1?"fehlt noch ein Feld.":"fehlen noch "+fe.length+" Felder."):"")+(aus(fe)||aus(zu)?" Denk auch an das Feld außerhalb der Kreise.":""); },
    ''')
hm('msg:ok?"":"Bei der Matura zählt nur die vollständig richtige Markierung. Auch das Feld außerhalb aller Kreise gehört zur Grundmenge und wird mitgeprüft."','msg:ok?"":"Bei der Matura zählt nur die vollständig richtige Markierung."+(B.keys.some(function(k){ return !/1/.test(k)&&!!sel[k]!==(want.indexOf(k)>=0); })?" Auch das Feld außerhalb aller Kreise gehört zur Grundmenge.":"")')
fmt('vsort','''stand:function(s){ if(!s) return sp.items.map(function(it,i){ return place[i]==null?null:place[i]; }); place={}; s.forEach(function(k,i){ if(k!=null) place[i]=k; }); draw(); },
    halb:function(){ var n=0; sp.items.forEach(function(it,i){ if(place[i]!==it.k){ n++; delete place[i]; } }); if(!n) return null; cur=null; draw(); return (sp.items.length-n)+" von "+sp.items.length+" Zahlen liegen richtig. Die "+(n===1?"andere liegt":"anderen "+n+" liegen")+" wieder oben."; },
    ''')
fmt('vfill','''stand:function(s){ if(!s) return ins.map(function(o){ return o.inp.value; }); ins.forEach(function(o,i){ o.inp.value=s[i]||""; }); },
    halb:function(){ var n=0; ins.forEach(function(o){ var v=parseNum(o.inp.value), ok=isFinite(v)&&Math.abs(v-o.f.r)<1e-9; o.inp.classList.remove("ok","no"); o.inp.classList.add(ok?"ok":"no"); if(!ok) n++; }); return n?(ins.length-n)+" von "+ins.length+" Feldern stimmen. Probe: Zähl in jedem Kreis alle Felder zusammen und vergleiche mit der Angabe.":null; },
    ''')
fmt('ivline','''stand:function(s){ if(!s) return Object.keys(on).filter(function(k){ return on[k]; }).map(Number); on={}; s.forEach(function(v){ on[v]=true; }); draw(); },
      halb:function(){ var G=Object.keys(on).filter(function(k){ return on[k]; }).map(Number), zu=G.filter(function(v){ return sp.r.indexOf(v)<0; }).length, fe=sp.r.filter(function(v){ return G.indexOf(v)<0; }).length; return !zu&&!fe?null:(zu?(zu===1?"Eine markierte Zahl gehört":zu+" markierte Zahlen gehören")+" nicht dazu.":"Was markiert ist, stimmt.")+(fe?" Es fehlt noch etwas.":""); },
      ''')
fmt('ivline','''stand:function(s){ if(!s) return [a,b,lm,rm]; a=s[0]; b=s[1]; lm=s[2]; rm=s[3]; [[sl,lm],[sr,rm]].forEach(function(q){ [].forEach.call(q[0].children,function(x,i){ x.setAttribute("aria-pressed",i===q[1]?"true":"false"); }); }); drawIv(); },
    halb:function(){ var o=cur(), r=sp.r; if(ivEq(o,r)) return null; var T=[["Links",o.a===r.a,o.ao===r.ao],["Rechts",o.b===r.b,o.bo===r.bo]].map(function(t){ return !t[1]?t[0]+" passt das Ende noch nicht.":!t[2]?t[0]+" stimmt die Zahl. Überleg noch, ob sie dazugehört.":""; }); return T.filter(Boolean).join(" "); },
    ''',2)
fmt('parab','''stand:function(s){ if(!s) return pts; pts=s; draw(); },
    halb:function(){ var g=par(), sOk=Math.abs(g.u-U)<1e-6&&Math.abs(g.v-sp.v)<1e-6, aOk=Math.abs(g.a-sp.a)<1e-6; if(sOk&&aOk) return null; return (sOk?"Der Scheitel stimmt. ":"Dein Scheitel liegt bei "+M("("+fk(g.u)+" | "+fk(g.v)+")")+". Lies ihn noch einmal aus dem Funktionsterm ab. ")+(aOk?"Die Öffnung passt.":"Bei deiner Parabel geht es vom Scheitel einen Schritt zur Seite um "+num(Math.round(Math.abs(g.a)*100)/100)+(g.a>0?" hinauf":" hinunter")+". Vergleiche das mit der Zahl vor dem Quadrat."); },
    ''')
# Nach dem letzten Versuch steht „So geht es“ statt „Noch nicht“; „genau die Hälfte“ entfällt
hm('"<b class=\'v\'>"+(res.ok?pick(PRAISE):"Noch nicht.")+"</b> "+(res.msg||"")+','"<b class=\'v\'>"+(res.ok?pick(PRAISE):R.twoStep?"Noch nicht vollständig.":"So geht es:")+"</b> "+(res.ok||R.twoStep?res.msg||"":{input:R.rows&&R.rows.length>1?"Die richtigen Ergebnisse stehen jetzt bei den Feldern.":"Das richtige Ergebnis steht jetzt beim Feld.",tf:"Unter jeder Zeile steht die Begründung.",luecke:"Unter dem Satz steht, was in die Lücken gehört.",zuord:"Bei jeder Zeile steht der richtige Buchstabe.",sort:"Unten steht zu jeder Karte die Begründung.",vfill:"Unten stehen die richtigen Zahlen.",vsort:"Unten steht, wohin die roten Zahlen gehören.",zline:"Die gesuchte Stelle ist jetzt grün."}[sp.fmt]||(sp.fmt==="mc"?"Unter jeder Antwort steht, warum sie zutrifft oder nicht.":res.msg)||"")+')
n=p.t.count("  if (g(v, 2 * r)) return 'Das ist genau doppelt so viel.';\n"); e("  if (g(v, 2 * r)) return 'Das ist genau doppelt so viel.';\n",'',n); e("  if (g(v, r / 2)) return 'Das ist genau die Hälfte.';\n",'',p.t.count("  if (g(v, r / 2)) return 'Das ist genau die Hälfte.';\n"))
hm('|Der Betrag stimmt|Das ist genau)/','|Der Betrag stimmt)/')
# falsches Feld mit Cursor: roter Rahmen, nicht blaugrün
hm('.frow.ok{border-color:var(--rise)} .frow.no{border-color:var(--fall)}','.frow.ok{border-color:var(--rise)} .frow.no,.frow.no.act{border-color:var(--fall)}'); e('.ab-l{fill:none;stroke-width:4;','.frow.act.no{border-color:var(--fall);box-shadow:0 0 0 2px color-mix(in srgb,var(--fall) 24%,transparent)}.vfield input.ok{border-color:var(--rise)}.vfield input.no{border-color:var(--fall)}.ab-l{fill:none;stroke-width:4;',p.t.count('.ab-l{fill:none;stroke-width:4;'))
hm('b=btn("Nochmal erklären",function(){ H.go(','b=btn("Erklärung ansehen",function(){ H.go('); hm('["Nochmal erklären",ex]','["Erklärung ansehen",ex]',2)

# ================= 4. Thema selbst wählen =================
i=p.t.index('/* Gemischte Runde: Worum es ging, steht erst nach der Antwort'); j=p.t.index('/* Deine Antwort im Bild (28.12.2026)',i); p.t=p.t[:i]+lies('wahl5f.js')+p.t[j:]; p.n+=1
hm('var spaet=cx.spaeter?wegSpaeter(cx.title,cx.kind,cx.spaeter,function(){ tipN++; }):null;','var spaet=cx.spaeter?wegWahl(cx.title,cx.kind,sp.q+(sp.satz||"")):null; if(!spaet) cx.spaeter=0;')
i=p.t.index('/* Wegweiser: Thema erst nach der Antwort (28.12.2026) */'); j=p.t.index('button.excard{',i); p.t=p.t[:i]+lies('wahl5f.css')+p.t[j:]; p.n+=1
hm('h("span",{},sel.value==="*"&&!open?"Worum geht es hier?":g.name)));','h("span",{},sel.value==="*"&&!open?"":g.name)));\n    if(sel.value==="*"&&!open){ if(!wahl) wahl=wegWahl(g.name,kind,sp.q); if(wahl) host.append(wahl.el); }')
hm('votes=[], open=false;','votes=[], open=false, wahl=null;'); hm('kind=pick(kinds()); sp=trainMake(kind);','wahl=null; kind=pick(kinds()); sp=trainMake(kind);')

# ================= 5. Probeschularbeit =================
hm('/* ---------- Einstellungen ---------- */\nfunction probeSetup(){\n  var C=PCFG; C.kinds=null;',lies('probe5f.js')+'/* ---------- Einstellungen ---------- */\nfunction probeSetup(){\n  var C=PCFG; C.kinds=null;')
hm('kurze Aufgaben in den Formaten der Schularbeit und, wo es passt, lange Aufgaben. Bei jedem Start kommen neue Aufgaben."));','kurze Aufgaben in den Formaten der Schularbeit und, wo es passt, lange Aufgaben. Bei jedem Start kommen neue Aufgaben. Deine Antworten bleiben auch nach dem Neuladen erhalten."));\n  var alt=psKarte(); if(alt){ view.append(alt); if(alt.offen) return; }')
hm('fn(probeBuild(cfgNow())); };','fn(psBau(cfgNow(),Date.now()+"-"+Math.random())); };')
hm('function probeGo(D){ scaleCuts(D); probeStart(D);','function probeGo(D){ psWeg(); scaleCuts(D); probeStart(D);')
hm('function probeClone(D){ return {cfg:D.cfg,t1:D.t1,t2:D.t2}; }','function probeClone(D){ return {cfg:D.cfg,t1:D.t1,t2:D.t2,seed:D.seed,cfg0:D.cfg0,kinds:D.kinds}; }')
hm('  PS.finish=finish; PS.score=score;\n','  PS.finish=finish; PS.score=score; psHorch();\n')
hm('if(PS&&PS.timer) clearInterval(PS.timer); PS=null; route(); },"sm prim")','if(PS&&PS.timer) clearInterval(PS.timer); PS=null; psWeg(); route(); },"sm prim")')
hm('btn("Neue Probeschularbeit",function(){ if(PS&&PS.timer) clearInterval(PS.timer); PS=null; route(); },"prim"),\n        btn("Dieselben Aufgaben nochmal",','btn("Neue Probeschularbeit",function(){ if(PS&&PS.timer) clearInterval(PS.timer); PS=null; psWeg(); route(); },falsch.length?"":"prim"),\n        btn("Dieselben Aufgaben nochmal",')
hm('      grid,ikProbeBox(items,D),','      falsch.length?h("div",{class:"pacts"},btn("Genau das üben",function(){ try{ localStorage.setItem(KEY+"-genau",JSON.stringify({k:falsch,r:[]})); }catch(e){} location.hash="#genau"; },"prim")):null,\n      grid,ikProbeBox(items,D),')
hm('    var sc=score(), s=sc[0]+sc[1], cuts=cfg.cuts,','    var sc=score(), s=sc[0]+sc[1], falsch=psFalsch(items), cuts=cfg.cuts,'); hm('    clr(resBox); resBox.hidden=false;\n','    PS.punkte=[s,max]; clr(resBox); resBox.hidden=false;\n')
hm('  function finish(auto){\n    if(PS.done) return; PS.done=true; clearInterval(PS.timer); clr(confHost); timerEl.textContent="Abgegeben · "+mmss(Date.now()-PS.t0);','  function finish(auto,zeit){\n    if(PS.done) return; PS.done=true; PS.zeit=zeit||Date.now()-PS.t0; clearInterval(PS.timer); clr(confHost); timerEl.textContent="Abgegeben · "+mmss(PS.zeit);')
hm('    items.forEach(function(it){ it.card.api.finish(); });','    items.forEach(function(it){ it.leer=psLeer(kStand(it.card.api.R)); it.card.api.finish(); });')
hm('    drawResult(auto); tidy(root);\n','    /* Falsches kommt morgen als Baustelle wieder; offene Antworten bewertet man erst selbst */\n    if(!D.alt||!zeit) items.forEach(function(it){ var r=it.card.api.res(); if(it.kind&&r&&!r.ok&&!it.leer&&!it.card.api.R.twoStep) BAU.note(it.kind,false); });\n    drawResult(auto); tidy(root); psMerk();\n')
hm('+" · Teil 2: "+num(sc[1])+" von "+(D.t2.length*P2_SUM)+" · "','+(D.t2.length?" · Teil 2: "+num(sc[1])+" von "+(D.t2.length*P2_SUM):"")+" · "')
hm('"Teil 1: "+D.t1.length+" kurze Aufgaben zu je "+P1_W+" Punkten. Teil 2: "+D.t2.length+" lange Aufgaben zu je "+P2_SUM+" Punkten. Zusammen "','(D.t2.length?"Teil 1: ":"")+D.t1.length+(D.t1.length===1?" kurze Aufgabe":" kurze Aufgaben")+" zu je "+P1_W+" Punkten."+(D.t2.length?" Teil 2: "+D.t2.length+(D.t2.length===1?" lange Aufgabe":" lange Aufgaben")+" zu je "+P2_SUM+" Punkten.":"")+" Zusammen "')
hm('Ein Punkt gibt es, wenn mindestens die Hälfte stimmt.','Einen Punkt gibt es, wenn mindestens die Hälfte stimmt.')
hm('PS?(PS.done?"fertig":"läuft"):"")','PS?(PS.done?"fertig":"läuft"):(psLies()||{done:1}).done?"":"angefangen")',2)
hm('var V={tag:tagView,bau:bauView,','var V={genau:genauView,tag:tagView,bau:bauView,')

# ================= 6. Ein Stand für alles: „sitzt“ =================
# Eine Station, die zweimal hintereinander ohne Hilfe gelöst ist, zählt sofort als vorläufig sitzend; „Wieder dran“ nach drei Tagen bestätigt sie. Es zählt nur, was schon gespeichert wird, alte Stände wandern also mit.
e("  function status(id, o) {\n    o = o || load(); var it = byId[id]; if (!it) return null;\n","""  /* Aus den Einträgen einer Kennung: vorläufig (zwei Stationsaufgaben hintereinander ohne Hilfe), bestätigt (danach mit mindestens zwei Tagen Abstand noch eine), verloren (die Wiederholung ging daneben) */
  function stationen(a) {
    var T = 864e5, paar = null, best = false, weg = false, vor = 0, seit = [];
    a.forEach(function (e) {
      var st = e[2] === 'st', neu = false;
      if (st && e[1] === 1) { if (paar != null && e[0] - paar >= 2 * T) best = true; if (vor && paar == null) { paar = e[0]; weg = false; seit = []; neu = true; } vor = 1; }
      else if (st) { if (paar != null && e[0] - paar >= T) { paar = null; best = false; weg = true; seit = []; neu = true; } vor = 0; }
      if (!neu) seit.push(e[1]);
      var s = seit.slice(-4); if (paar != null && s.length >= 2 && s.reduce(function (x, y) { return x + y; }, 0) / s.length < .5) { paar = null; best = false; vor = 0; }
    });
    var m = seit.reduce(function (x, y) { return x + y; }, 0) / (seit.length || 1); if (weg && seit.length >= 2 && m >= .8) weg = false;
    return { v: paar != null, b: best, weg: weg };
  }
  function status(id, o) {
    o = o || load(); var it = byId[id]; if (!it) return null;
""",3)
e("    var txt = !n ? (stDone ? 'Erklärt, noch nicht geübt' : 'Noch offen')","    var S = stationen(o.r[id] || []), vorl = false; if (S.weg && c === 'g') c = 'y'; if (S.b) c = 'g'; else if (S.v && c !== 'g') { c = 'g'; vorl = true; }\n    var txt = vorl ? 'Station ohne Hilfe geschafft. Nach drei Tagen kommt eine Frage dazu, dann ist es fix' : !n ? (stDone ? 'Erklärt, noch nicht geübt' : 'Noch offen')",3)
e("return { c: c, n: n, rate: rate,","return { c: c, v: vorl, n: n, rate: rate,",3)
e("return E('span', { class: 'ikdot c-' + st.c, title: id + ' · ' + CW[st.c] + ' · ' + st.txt, role: 'img', 'aria-label': CW[st.c] }); }","return E('span', { class: 'ikdot c-' + st.c + (st.v ? ' vor' : ''), title: id + ' · ' + (st.v ? CW.v : CW[st.c]) + ' · ' + st.txt, role: 'img', 'aria-label': st.v ? CW.v : CW[st.c] }); }",3)
e("var CW = { g: 'grün: sitzt',","var CW = { g: 'grün: sitzt', v: 'grüner Ring: sitzt vorläufig',",3)
e("'.ikdot.c-g{background:#2F9D5C}","'.ikdot.c-g{background:#2F9D5C}.ikdot.vor{background:#fff!important;border:4px solid #2F9D5C!important;box-shadow:none!important}",3)
e("[dotOf('g'), document.createTextNode('sitzt: mindestens drei Aufgaben, 80 % richtig')]), ","[dotOf('g'), document.createTextNode('sitzt: mindestens drei Aufgaben, 80 % richtig')]), E('span', {}, [dotOf('g vor', CW.v), document.createTextNode('sitzt vorläufig: Station ohne Hilfe geschafft')]), ",3)
hm('Sie entsteht aus den Aufgaben in Höhenmeter, den Gipfeltouren und der Probeschularbeit; eine durchgearbeitete Station färbt ihn gelb.','Eine Station ohne Hilfe zählt sofort als vorläufig, nach drei Tagen kommt eine Frage dazu. Gezählt werden auch die Aufgaben in Höhenmeter, die Gipfeltouren und die Probeschularbeit.')
# Startseite: Station über Direktlink zählt mit, auch wenn das Kapitel noch nie offen war
e("if (sm) merk(sk, [Math.min(sm[1], sm[0] + neu.length), sm[1]]);","{ const s0 = sm || [0, Object.values(SCHRITTE[kap]).reduce((x, y) => x + y, 1)]; merk(sk, [Math.min(s0[1], s0[0] + neu.length), s0[1]]); }")
e("const WORT = { g: 'Sitzt', y: 'Angefangen', r: 'Wackelt noch', 0: 'Offen' };","const WORT = { g: 'Sitzt', v: 'Sitzt vorläufig', y: 'Angefangen', r: 'Wackelt noch', 0: 'Offen' }, wt = x => x.v ? 'v' : x.c, ferig = k => { const Z = STATION[k] || Object.values(STATION).find(s => s.kap === K.id && s.st === k); return !!((O.st || {})[K.id + ':' + k] || Z && (O.st || {})[K.id + ':' + Z.st]); };")
e("[lehrer() ? '' : anz(kap) ? anz(kap) + ' von ' + hk + ' sitzen' : '', sm && sm[0] ? sm[0] + ' von ' + sm[1] + ' Schritten ' + (lehrer() ? 'gezeigt' : 'erklärt') : ''].filter(Boolean).join(', ')","(lehrer() ? sm && sm[0] ? sm[0] + ' von ' + sm[1] + ' Schritten gezeigt' : '' : anz(kap) + ' von ' + hk + (hk === 1 ? ' sitzt' : ' sitzen'))")
e("""const c = stand(kap, j).c; return '<button class="' + ({ g: 'gut', y: 'halb', r: 'halb' }[c] || '') + '\"""","""const z0 = stand(kap, j), c = z0.c; return '<button class="' + (z0.v ? 'gut vor' : { g: 'gut', y: 'halb', r: 'halb' }[c] || '') + '\"""")
e("""' ' + WORT[c] + '.">'""","""' ' + WORT[wt(z0)] + '.">'""")
e("""'<p class="st">' + WORT[z.c] + (z.c === '0' ? '. ' : ': ' + z.txt + '. ')""","""'<p class="st">' + WORT[wt(z)] + (z.c === '0' ? '. ' : ': ' + z.txt + '. ')""")
e("""'/1">' + NAMEN[K.id][n] + '</button>').join(', ') + '. <button data-ort="uebung/ik-' + q.id + '">Aufgaben dazu</button></p>'""","""'/1">' + NAMEN[K.id][n] + (!lehrer() && ferig(n) ? ' ✓' : '') + '</button>').join(', ') + '. <button data-ort="uebung/los-ik-' + q.id + '">Aufgaben dazu</button></p>'""")
e(""".felder .gut{background:#fff}""",""".felder .gut{background:#fff}.felder .gut.vor{background:#ffffffb0;border-style:dashed}""")
e("""<button class="leise" data-ort="uebung/kap-' + K.id + '">Üben</button>""","""<button class="leise" data-ort="uebung/' + (lehrer() ? 'kap-' : 'los-kap-') + K.id + '">Üben</button>""")
e("$('mehr').dataset.ort = 'uebung/st-' + Z.kap + '-' + (Z.st || Z.id);","$('mehr').dataset.ort = 'uebung/los-ik-' + (IK5.byStation[Z.kap + ':' + (Z.st || Z.id)] || [])[0];")
# „Üben“ und „Mehr Aufgaben“ öffnen gleich die erste offene Aufgabe; die Übersicht bleibt unter „Alle Routen zeigen“
hm('  if(hsh==="alle"){ FOCUS=null; applyVis(); return show(home); }','  if((m=/^los-(?:kap-([a-z]+)|ik-(5\\.\\d\\.\\d))$/.exec(hsh))){ var LK=m[1]&&KAP[m[1]], LI=m[2]&&IK5.byId[m[2]];\n    if(LK) setFocus(LK.t,kapK(LK),LK.id); else if(LI) ikFokus(LI); if(LK||LI){ var lc=ROUTEN.filter(routeVis), lo=lc.filter(function(n){ return LVS.some(function(l){ return BY[n][l].some(function(t){ return !isDone(t); }); }); })[0]||lc[0];\n      if(lo){ var lr=resume(lo); try{ history.replaceState(null,"","#k"+lo+lr.lv+"-"+(lr.idx+1)); window.dispatchEvent(new HashChangeEvent("hashchange")); }catch(x){ location.replace("#k"+lo+lr.lv+"-"+(lr.idx+1)); } return; } return show(home); } }\n  if(hsh==="alle"){ FOCUS=null; applyVis(); return show(home); }')
hm('function setFocus(lab,kinds,kap){','/* Reihenfolge der Routen wie die Kapitel auf der Startseite */\nvar ROUTEN=[]; KAT.forEach(function(K){ ROUTEN=ROUTEN.concat(K.r); });\nfunction ikFokus(it){ var ks=it.k.filter(function(k){ return GEN[k]; }), K=KAP[it.kap]; setFocus(it.t.replace(/^Ich kann /,"").replace(/\\.$/,""),ks,K?K.id:null); FOCUS.ik=it.id; applyVis(); }\nfunction setFocus(lab,kinds,kap){')
hm('var it=IK5.byId[m[1]], ks=it.k.filter(function(k){ return GEN[k]; }), K=KAP[it.kap];\n    setFocus(it.id+" · "+it.t.replace(/^Ich kann /,"").replace(/\\.$/,""),ks,K?K.id:null);','ikFokus(IK5.byId[m[1]]);')
hm('function ikTrain(id){ return function(){ location.hash="#ik-"+id; }; }','function ikTrain(id){ return function(){ location.hash="#los-ik-"+id; }; }')
# Eine Zählung der Kapitel: Routen ohne Nummern, in der Reihenfolge der Startseite
hm('  CH.forEach(function(c){\n    if(!routeVis(c.n)) return;\n    var k=cnt(c.n);\n    var li=h("li",{},h("a",{class:"rt-h",href:"#k"+c.n},h("span",{class:"n"},c.n+"."),h("span",{},c.t)','  ROUTEN.map(function(n){ return CH[n-1]; }).forEach(function(c){\n    if(!routeVis(c.n)) return;\n    var k=cnt(c.n);\n    var li=h("li",{},h("a",{class:"rt-h",href:"#k"+c.n},h("span",{},c.t)')
hm('h("a",{class:"rt-h",href:"#"+vt[0].T.id},h("span",{class:"n"},"T2"),','h("a",{class:"rt-h",href:"#"+vt[0].T.id},'); hm('h("a",{class:"rt-h",href:"#probe"},h("span",{class:"n"},"SA"),','h("a",{class:"rt-h",href:"#probe"},',2)
hm('h("header",{},h("span",{class:"n"},"Route "+c.n),h("h2",{},c.t),h("span",{class:"hm"},num(hm.s)+" / "+num(hm.m)+" hm")),\n        h("div",{class:"sub"},c.s),ukc)','h("header",{},h("h2",{},c.t),h("span",{class:"hm"},num(hm.s)+" / "+num(hm.m)+" hm")),\n        h("div",{class:"sub"},c.s),ukc)')
hm('h("small",{},(begun||last===ch?"Weiter auf Route ":"Start auf Route ")+ch),','h("small",{},begun||last===ch?"Hier weiter":"Hier geht es los"),')
hm('(CH.filter(function(c){ return c.n>last&&open(c.n); })[0]||CH.filter(function(c){ return open(c.n); })[0]||{}).n;','(ROUTEN.slice(ROUTEN.indexOf(last)+1).filter(open)[0]||ROUTEN.filter(open)[0]);')
hm('var nx=CH.filter(function(c){ return c.n>ch&&routeVis(c.n); })[0];\n  if(nx) return {hash:"#k"+nx.n+firstLv(nx.n)+"-1",label:"Zur Route "+nx.n};','var nx=ROUTEN.slice(ROUTEN.indexOf(ch)+1).filter(routeVis)[0];\n  if(nx) return {hash:"#k"+nx+firstLv(nx)+"-1",label:"Weiter: "+CH[nx-1].t};')
hm('h("p",{class:"kicker"},"Route "+ch+" · "+c.t)','h("p",{class:"kicker"},"Höhenmeter · "+(kapOfRoute(ch)||{t:c.t}).t)',3)
hm('setFocus("Route "+ch+" · "+CH[ch-1].t,rk(ch)','setFocus(CH[ch-1].t,rk(ch)')
hm('h("h2",{class:"t2h kh"},h("span",{class:"kn"},"Kapitel "+(K.i+1)),K.t)','h("h2",{class:"t2h kh"},K.t)'); hm('h("span",{class:"skn"},"Kapitel "+(K.i+1)),K.t)','K.t)'); hm('h("span",{class:"kn"},"Kapitel "+K.n),h("h3"','h("h3"')
hm('Vierzehn Routen, von flach bis zu den Formaten der Matura.','Aufgaben zu allen acht Kapiteln, von leicht bis zu den Formaten der Matura.')
rx(r'Eine zusammenhängende Aufgabe über die Routen 1 bis 5\.','Eine zusammenhängende Aufgabe über Zahlen, Terme, Prozente und Funktionen.',len(re.findall(r'Eine zusammenhängende Aufgabe über die Routen 1 bis 5\.',p.t)))
# Kapitelkacheln zeigen, wie viele Sätze sitzen; Höhenmeter bleiben klein in der Route und oben
hm('KV.forEach(function(K){ var s=0,m=0; K.r.filter(routeVis).forEach(function(n){ var x=hmOf(n); s+=x.s; m+=x.m; });','var iko=IK5.load(); KV.forEach(function(K){ var L=IK5.byKap[K.id]||[], m=L.length, s=L.filter(function(it){ return IK5.status(it.id,iko).c==="g"; }).length;')
hm('h("small",{},"Kapitel "+(K.i+1)),h("b",{},K.t),h("span",{class:"hmb"','h("b",{},K.t),h("span",{class:"hmb"'); hm('h("span",{class:"hmz"},num(s)+" / "+num(m)+" hm"));','h("span",{class:"hmz"},s+" von "+m+" sitzen"));')
hm('"Leicht bringt 10 Höhenmeter pro Aufgabe, Mittel 20, Matura 30. Die Reihenfolge ist frei: Jeder Punkt im Profil öffnet seine Aufgabe."),\n    h("div",{},h("b",{},"Dein Stoff"),','"Leicht, Mittel, Matura. Die Reihenfolge ist frei: Jeder Punkt im Profil öffnet seine Aufgabe."),\n    h("div",{},h("b",{},"Was zählt"),"Wie weit du bist, zeigen die Ich-kann-Sätze: Ein Satz sitzt vorläufig, wenn du seine Station ohne Hilfe schaffst. Nach drei Tagen kommt eine Frage dazu. Drei Aufgaben hier mit 80 % zählen genauso."),\n    h("div",{},h("b",{},"Dein Stoff"),')
hm('Fällige Baustellen kommen zuerst. Für die ganze Etappe gibt es 20 Höhenmeter extra.','Fällige Baustellen kommen zuerst.'); hm('die Zahlen wiederholen sich kaum. Pro richtiger Lösung gibt es 5 Höhenmeter.','die Zahlen wiederholen sich kaum.',2)
hm('s.g||s.y||s.r?"grün "+s.g+" · gelb "+s.y+" · rot "+s.r:s.n+" Sätze mit Ampel"','s.g+" von "+s.n+" sitzen"')
# Seilschaft und Klassenmodus nicht mehr in der ersten Reihe
hm('    h("a",{class:"excard",href:"#seil"},h("b",{},"Seilschaft"),h("span",{},"zu zweit")),\n    h("a",{class:"excard",href:"#klasse"},h("b",{},"Klassenmodus"),h("span",{},"groß am Beamer")));\n','    "");\n  var fd=view.querySelector(".srcs"), zw=h("p",{class:"zwei"},h("a",{href:"#seil"},"Zu zweit üben (Seilschaft)"),h("a",{href:"#klasse"},"Aufgabe groß am Beamer (Klassenmodus)")); if(fd) fd.before(zw); else view.append(zw);\n')
e('button.excard{font:inherit;','.zwei{display:flex;flex-wrap:wrap;gap:4px 24px;margin:16px 0 0}.zwei a{color:var(--ink);font:600 1rem/1.3 var(--ff-ui);min-height:44px;display:inline-flex;align-items:center}\nbutton.excard{font:inherit;')

# ================= 7. Klassenmodus, Laden, Regenbogen, Hell/Dunkel =================
hm('.exkopts{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:10px}\n.exko{display:grid;grid-template-columns:auto 1fr auto;','.exkopts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,430px),1fr));gap:10px}\n.exko .t{overflow-wrap:anywhere;overflow-x:auto}.exko .v .btn{min-width:44px;padding-inline:0;justify-content:center}\n.exko{min-width:0;display:grid;grid-template-columns:auto minmax(0,1fr) auto;')
# „Wird geladen …“: Der Rahmen kommt bei jedem Kapitelwechsel frisch auf die Seite. So bleibt kein alter Schritt im Verlauf, auf den „Zurück“ ins Leere führt
e('  CURK = key; load.hidden = false; load.textContent = "Wird geladen …";\n  setTimeout(function () { frame.onload = function () { load.hidden = true; }; if (!lade(mod, mode, inner)) load.textContent = "Dieses Modul fehlt in der Datei."; }, 30);',
  '  CURK = key; load.hidden = false; load.textContent = "Wird geladen …"; frame.onload = null; frame.remove(); frame.removeAttribute("src"); frame.removeAttribute("srcdoc"); view.prepend(frame);\n  setTimeout(function () { if (CURK !== key) return; frame.onload = function () { load.hidden = true; }; if (!lade(mod, mode, inner)) load.textContent = "Dieses Modul fehlt in der Datei."; }, 30);')
e("neuLaden: function () { CURK = null; try { frame.contentWindow.location.replace(\"about:blank\"); } catch (e) { } },","neuLaden: function () { CURK = null; frame.onload = null; frame.remove(); frame.removeAttribute(\"src\"); frame.removeAttribute(\"srcdoc\"); view.prepend(frame); },")
e('return Math.max(0, Math.min(180, Math.round(Math.atan2(S.yB - py, px - cx) * 36 / Math.PI) * 5)); };','return Math.max(0, Math.min(180, Math.round(Math.atan2(Math.max(0, S.yB - py), px - cx) * 36 / Math.PI) * 5)); };')
# Überall hell, wie Startseite und Stationen. Dunkel gibt es weiter, wenn man es selbst einschaltet
n=p.t.count("th = localStorage.getItem('om-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');"); e("th = localStorage.getItem('om-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');","th = localStorage.getItem('om5-theme') || 'light';",n)
e("try { localStorage.setItem('om-theme', t); } catch (_) { }","try { localStorage.setItem('om5-theme', t); } catch (_) { }",n)
hm('var th=localStorage.getItem(KEY+"-theme"); if(th) document.documentElement.setAttribute("data-theme",th); }catch(e){}','var th=localStorage.getItem(KEY+"-theme"); document.documentElement.setAttribute("data-theme",th||"light"); }catch(e){ document.documentElement.setAttribute("data-theme","light"); }')

# ================= 8. Stationen: Handy, Neues Blatt, Schlussseite, iPad hoch =================
e("const wisch = p => {","/* Am Handy ist das Blatt zugeklappt, bis man es zum Schreiben öffnet: So rollt der Finger die Seite, statt zu malen */\nconst HANDY = matchMedia('(max-width:479px)'); let AUF = false; const zuBlatt = () => HANDY.matches && !AUF && !PEN;\nconst wisch = p => {")
e("  if (e.pointerType === 'pen') PEN = true; if (e.pointerType === 'touch' && PEN) return; /* Handballen */","  if (e.pointerType === 'pen') PEN = true; if (e.pointerType === 'touch' && PEN) return; /* Handballen */ if (zuBlatt()) return;")
e("$('blatt').addEventListener('touchmove', e => e.preventDefault(), { passive: false });","$('blatt').addEventListener('touchmove', e => { if (!zuBlatt()) e.preventDefault(); }, { passive: false });")
e("  $('geraet').innerHTML = (Z.zahl","  tisch.classList.toggle('zu', zuBlatt());\n  $('geraet').innerHTML = zuBlatt() ? '<button class=\"leise\" data-w=\"auf\">' + (S.str.length ? 'Blatt wieder öffnen' : 'Blatt zum Schreiben öffnen') + '</button>' : (HANDY.matches ? '<button class=\"leise\" data-w=\"auf\">Zuklappen</button>' : '') + (Z.zahl")
e("rueck() { S.str.pop(); male(); sichere(); }, leer() { S.str = []; male(); sichere(); },","auf() { AUF = !AUF; zeige(); }, rueck() { if (!S.str.length && S.weg0) { S.str = S.weg0; S.weg0 = null; } else S.str.pop(); male(); sichere(); }, leer() { if (S.str.length) S.weg0 = S.str; S.str = []; male(); sichere(); },")
e("/* Aufgaben zum Ausfüllen: Auswahl, lange Felder, zusätzliche Tasten */","@media(max-width:479px){.tisch.zu .blatt{flex:1 0 3.1rem;height:auto;touch-action:auto}.tisch.zu .wort{display:none}.tisch.zu:has(.zettel:not([hidden])) .blatt,.tisch.zu:has(.einstieg:not([hidden])) .blatt{height:min(38dvh,20rem)}.tisch.zu .geraet{left:.6rem;right:auto}.tisch.zu .bild{height:min(33dvh,16rem)}}\n/* Aufgaben zum Ausfüllen: Auswahl, lange Felder, zusätzliche Tasten */")
# Schlussseite: nur Blätter zeigen, auf denen etwas steht
e("T = l.fertig.slice(-3); teile(['liste']); male();","T = l.fertig.slice(-3).filter(s => s.str.length); teile(['liste']); male();")
e("$('liste').innerHTML = '<h2>' + (w ? 'Dein Blatt' : 'Deine Blätter') + '</h2><p>Am ' + DATUM() + ' kommt ' + (w ? 'wieder eine Frage dazu.' : 'eine Frage dazu wieder. Sie steht dann auf der Startseite.') + '</p><div class=\"blaetter\">'","const satz = IK5.byId[IK5.byStation[kap + ':' + (WEG[S.weg].st || id)][0]], zs = IK5.status(satz.id);\n  $('liste').innerHTML = '<h2>' + (zs.c === 'g' ? zs.v ? 'Das sitzt vorläufig.' : 'Das sitzt.' : 'Noch nicht ganz sicher.') + '</h2><p style=\"font:500 1.1875rem/1.3 var(--m);padding-bottom:.4rem\">' + satz.t + '</p><p>Am ' + DATUM() + ' kommt ' + (w ? 'wieder eine Frage dazu.' : 'eine Frage dazu. Sie steht dann auf der Startseite.') + '</p><div class=\"blaetter\">'")
# iPad hoch: alle acht Gipfel passen nebeneinander; am Handy zeigt ein Verlauf, dass es rechts weitergeht
e("@media(max-width:820px){.auf{flex-direction:column;gap:.2rem}","@media(min-width:700px) and (max-width:1000px){.tafel>div{min-width:0}.gipfel{font-size:.96rem;width:12.2%;hyphens:manual}}@media(max-width:699px){.tafel:not(.ende){-webkit-mask-image:linear-gradient(90deg,#000 82%,#0000);mask-image:linear-gradient(90deg,#000 82%,#0000)}}\n@media(max-width:820px){.auf{flex-direction:column;gap:.2rem}")
e("$('gipfel').onclick = e => {","$('tafel').addEventListener('scroll', () => { const t = $('tafel'); t.classList.toggle('ende', t.scrollLeft + t.clientWidth > t.scrollWidth - 30); }, { passive: true });\n$('gipfel').onclick = e => {")

# ================= 9. Reihen: mit einer Frage enden =================
def art(id,neu):
    i=p.t.index('  ART.'+id+' = {'); j=p.t.index('    bau(S, V) {',i); k=p.t.index('    schluss: ',i); assert k<j,id; m=p.t.index('\n',k); p.t=p.t[:k]+neu+p.t[m:]; p.n+=1
art('quad',"""frage: V => V.b === 6 ? { q: 'Und bei <i>x</i>² − 14<i>x</i> + <i>c</i> = 0: Bei welchem <i>x</i> steht der Gipfel?', a: 7, h: 'Bei 6<i>x</i> stand er bei 3. Was hat die 3 mit der 6 zu tun?' } : V.b === 4 ? { q: 'Für welches <i>c</i> hat <i>x</i>² − 10<i>x</i> + <i>c</i> = 0 genau eine Lösung?', a: 25, h: 'Bei 4<i>x</i> war es c = 4, bei 6<i>x</i> war es 9. Wo steht der Gipfel bei 10<i>x</i>, und wie hoch ist er?' } : { q: 'Eine Lösung von <i>x</i>² − 12<i>x</i> + 20 = 0 ist 2. Wie heißt die andere?', a: 10, h: 'Beide liegen gleich weit vom Gipfel weg. Wo steht der bei 12<i>x</i>?' },
    schluss: V => `Der Gipfel steht immer bei der Hälfte der Zahl vor <i>x</i>, hier bei ${V.b / 2}. Die beiden Lösungen liegen gleich weit davon entfernt: Zusammen ergeben sie ${V.b}, miteinander multipliziert <i>c</i>.`,""")
art('regen',"""frage: () => ({ q: 'sin 40° ist ungefähr 0,64. Welcher andere Winkel zwischen 0° und 180° hat denselben Sinus?', a: 140, u: '°', h: 'Schau dir die Paare noch einmal an: 0° und 180°, 30° und 150°, 60° und 120°.' }),
    schluss: () => 'Zwei passende Winkel ergeben zusammen immer 180°. Darum ist sin\\u00a0α\\u00a0= sin\\u00a0(180°\\u00a0−\\u00a0α).',""")
art('zaun',"""frage: V => V.h === 10 ? { q: 'Eine Weide bekommt 36 m Zaun. Wie lang ist eine Seite, wenn am meisten Gras hineinpassen soll?', a: 9, u: 'm', h: 'Bei 20 m Zaun war es die Weide mit 5 m. Welche Form hatte sie?' } : { q: 'Und bei 50 m Zaun? Wie lang ist eine Seite der größten Weide?', a: 12.5, u: 'm', h: 'Die größte Weide hat vier gleich lange Seiten.' },
    schluss: () => 'Das Quadrat hat am meisten Platz. Bis dorthin kommt jedes Mal um 2 m² weniger dazu, danach wird es genauso wieder weniger.',""")
art('hinauf',"""frage: V => V.um ? { q: 'Ein Preis von 100 € sinkt um 40 % und steigt dann um 40 %. Wo landet er?', a: 84, u: '€', h: 'Unten sind es 60 €. Wie viel sind 40 % davon?' } : { q: 'Und bei 40 %? Wie viel bleibt von 100 €?', a: 84, u: '€', h: 'Bei 10 % fehlt 1 €, bei 20 % fehlen 4 €, bei 30 % fehlen 9 €.' },
    schluss: V => V.um ? 'Es kommt immer dasselbe heraus, denn 0,6\\u00a0·\\u00a01,4\\u00a0=\\u00a01,4\\u00a0·\\u00a00,6. Die Reihenfolge ist beim Multiplizieren egal.' : 'Verloren gehen 1, 4, 9, 16 und 25 €. Das ist immer p² : 100.',""")
art('stein',"""frage: V => V.a === 3 ? { q: 'Zwei Seiten sind 5 und 6 lang. Wie groß ist <i>c</i>² bei 90°?', a: 61, h: 'Bei 3 und 4 waren es 25. Woher kam die 25?' } : { q: 'Zwei Seiten sind 6 und 8 lang. Wie groß ist <i>c</i>² bei 180°?', a: 196, h: 'Bei 180° liegen die beiden Wege auf einer Linie. Wie lang ist <i>c</i> dann?' },
    schluss: () => 'Bei 90° steht Pythagoras: <i>c</i>² = a² + b². Davor wird etwas abgezogen, danach kommt etwas dazu. Aber Achtung: Von 0° auf 60° steigt <i>c</i>² so viel wie von 60° auf 90°. Es wächst nicht gleichmäßig mit dem Winkel, sondern so, wie der Cosinus fällt.',""")
art('vorsprung',"""frage: V => V.d === 1 ? { q: 'Theo hat 3 km Vorsprung und schafft für jeden Kilometer von Anna 0,5 km. Nach wie vielen Kilometern holt sie ihn ein?', a: 6, u: 'km', h: 'Pro Kilometer holt Anna einen halben Kilometer auf. Wie oft braucht sie das?' } : { q: 'Theo hat 4 km Vorsprung, k = 0,8. Nach wie vielen Kilometern holt Anna ihn ein?', a: 20, u: 'km', h: 'Wie viel holt Anna pro Kilometer auf?' },
    schluss: V => `Pro Kilometer holt Anna 1 − k auf. Darum dauert es Vorsprung\\u00a0:\\u00a0(1\\u00a0−\\u00a0k) Kilometer, hier also ${V.d}\\u00a0:\\u00a0(1\\u00a0−\\u00a0k).`,""")
e("setTimeout(() => { if (mein === buch && el.isConnected) sag(A.schluss(V, blatt.offsetHeight > 0), 'ja'); }, h ? 5200 : 3200); }","setTimeout(() => { if (mein === buch && el.isConnected) fragen(mein); }, h ? 5200 : 3200); }")
e("    const setz = x => { keine = false;","""    /* Zum Schluss eine Frage mit einer neuen Zahl, erst danach die Regel. Zwei Versuche */
    function fragen(mein) {
      const F = A.frage(V), ein1 = D('input', 'feld klein'), kn = D('button', 'schild', 'Prüfen'), hin = D('p', 'bn-hin'), fo = D('form', 'bn-f', ein1, F.u ? D('span', '', F.u) : null, kn); let n = 0; ein1.inputMode = 'decimal'; ein1.autocomplete = 'off'; ein1.setAttribute('aria-label', 'Deine Antwort'); kn.type = 'submit';
      sag('<b>Zum Schluss:</b> ' + F.q); wort.append(fo, hin); if (!matchMedia('(pointer:coarse)').matches) ein1.focus({ preventScroll: true });
      fo.onsubmit = e => { e.preventDefault(); if (mein !== buch) return; const s = ein1.value.trim().replace(/[−–]/g, '-').replace(',', '.').replace(/[^\\d.\\-]/g, ''), x = s === '' ? NaN : +s; if (isNaN(x)) { hin.textContent = 'Trag zuerst eine Zahl ein.'; return; }
        if (Math.abs(x - F.a) < 1e-6) return sag('<b>Genau.</b> ' + A.schluss(V), 'ja'); if (n++) return sag('Es sind ' + zahl(F.a, 2) + (F.u ? (F.u === '°' ? '' : ' ') + F.u : '') + '. ' + A.schluss(V), 'nein'); ein1.classList.add('nein'); hin.innerHTML = 'Noch nicht. ' + F.h; };
    }
    const setz = x => { keine = false;""")
e("zu ? [knopf(`Weiter:","zu ? [knopf(`Weiter:"); e("[knopf('Nachsehen', schau, 1)","[knopf('Prüfen', schau, 1)")
e("dann schau nach. Am Schluss zeigt sich ein Muster.'","dann schau nach. Am Schluss kommt eine Frage, bei der du das Muster selbst anwendest.'")
# Übersicht: das Bild einer Reihe, die man noch nicht kennt, zeigt den Anfang und keine Lösung
e("    A.bau(S, V); const buch = V.z.map(z => ({ z, e: A.loes(z, V), ok: 1 })); buch.forEach((b, k) => A.weg && A.weg(S, b, k, true)); A.zeig(S, { z: V.z[V.z.length - 1], buch, zu: 1, ende: 1, Z: V.z }, V);","    const da = lies()[id]; A.bau(S, V); const buch = da ? V.z.map(z => ({ z, e: A.loes(z, V), ok: 1 })) : []; buch.forEach((b, k) => A.weg && A.weg(S, b, k, true)); A.zeig(S, da ? { z: V.z[V.z.length - 1], buch, zu: 1, ende: 1, Z: V.z } : { z: V.z[1], buch, zu: 0, ende: 0, Z: V.z }, V);")
e("/* ---------- Übersicht: jede Reihe zeigt ihr fertiges Bild ---------- */","/* ---------- Übersicht: gelöste Reihen zeigen ihr fertiges Bild, die anderen den Anfang ---------- */")
# Zwei Wege: Die Stufen stehen dort, wo ihr Winkel auf der Achse liegt
e("sw = (S.x1 - sx + (h ? 0 : 14)) / 5;","sw = (S.x1 - sx + (h ? 0 : 14)) / 7;"); e("mx = bw * .6, ho = S.yB - S.oben,","mx = bw * .5, ho = S.yB - S.oben,"); e("S.st = z => V.z.indexOf(z);","S.st = z => z / 30;"); e("[S.st(z) > 2 ? -62 : 0, S.st(z) > 2 ? 0 : -36]","[S.st(z) > 3 ? -62 : 0, S.st(z) > 3 ? 0 : -36]")
e("V.z.forEach((z, k) => achse(S, sx + (k + .5) * sw, z + '°'));","V.z.forEach(z => achse(S, sx + (z / 30 + .5) * sw, z + '°'));")
e("t = E('text', { x: sx + (k + .5) * sw, 'text-anchor': 'middle', class: 'wz' }, S.svg), m = v => { g.replaceChildren(); stufe(k, v, g);","t = E('text', { x: sx + (q.z / 30 + .5) * sw, 'text-anchor': 'middle', class: 'wz' }, S.svg), m = v => { g.replaceChildren(); stufe(q.z / 30, v, g);")
e("`M${sx - 8} ${Y(q)}h${sw * 2}`","`M${sx - 8} ${Y(q)}h${sw * 3}`"); e("Zwischen 0° und 180° wächst c² in gleich hohen Stufen, Pythagoras steht in der Mitte","Die Stufen stehen bei ihrem Winkel, damit man sieht, dass c² nicht gleichmäßig mit dem Winkel wächst")
# Zwanzig Meter Zaun: Skala am Rand, damit die Höhe nicht geraten ist
e("      tal(S); for (let x = 1; x < h; x++) achse(S, X(x), S.schmal ? x : x + ' m');","      { let d = ''; for (let a = 5; a <= 25; a += 5) { d += `M${S.x0 - 34} ${Y(a)}H${S.x1}`; E('text', { x: S.x1 + (S.hoch ? 0 : 24), y: Y(a) - 6, 'text-anchor': 'end', class: 'wz' }, S.hint, a + (S.hoch ? '' : ' m²')); } E('path', { d, stroke: T, 'stroke-width': 1, 'stroke-dasharray': '2 7', opacity: .55 }, S.hint); }\n      tal(S); for (let x = 1; x < h; x++) achse(S, X(x), S.schmal ? x : x + ' m');")
e("/* Übersicht */\n.reihen{",".bn-f{display:flex;align-items:center;gap:.6rem;margin-top:.6rem;flex-wrap:wrap}.bn-f .schild{padding-block:.6rem .45rem;min-height:2.75rem;font-size:1.0625rem}.bn-f .feld{width:5.6rem}.bn-hin{padding-top:.4rem;font-size:1rem;line-height:1.35}.rb text{display:none}\n/* Übersicht */\n.reihen{")

# ================= 10. Kapitel: keine Sterne, kein Rang, freie Sicht, verdeckte Antwort im Lehrermodul =================
e("function starRow(n, of, cls) { const w = h('span', {","function starRow() { return h('span', { hidden: true }); }\n  function starRowAlt(n, of, cls) { const w = h('span', {")
e("'. Ohne Tipp gäbe es den dritten Stern.'","', einmal mit Tipp.'"); e("'Zwei von drei. Der zweite Stern gehört dir.'","'Zwei von drei. Eine Frage lohnt noch einen Blick.'")
e("h('span', { html: STAR }), t)))));","h('span', {}, ok ? '✓' : '·'), t)))));")
e("'Alles sitzt. Dann ab zu den Kurzchecks, da gibt es Sterne.'","'Alles sitzt.'"); e("'Alles sitzt. Die Kurzchecks bringen die Sterne.'","'Alles sitzt.'")
e(" + (n < 3 ? 'Neuer Versuch, neue Chance auf die fehlenden Sterne.' : 'Alle drei Sterne geholt.')",'')
e("1: 'Eine Frage zur ganzen Station. Richtig gelöst bringt sie den zweiten Stern, ohne Tipp auch den dritten.', 2: 'Zwei Fragen zur ganzen Station. Beide richtig bringen den zweiten Stern, ohne Tipp auch den dritten.', 3: 'Drei Fragen zur ganzen Station. Zwei Richtige bringen den zweiten Stern, drei ohne Tipp den dritten.'","1: 'Eine Frage zur ganzen Station.', 2: 'Zwei Fragen zur ganzen Station.', 3: 'Drei Fragen zur ganzen Station.'")
e("' Der erste Stern gehört dir.' + (hasCheck(def) ? ' Der Kurzcheck bringt die nächsten zwei.' : '')" if "' Der erste Stern gehört dir.'" in p.t else " Der erste Stern gehört dir.` + (hasCheck(def) ? ' Der Kurzcheck bringt die nächsten zwei.' : '')","` + (hasCheck(def) ? ' Zum Schluss wartet noch der Kurzcheck.' : '')")
e("left.append(tb, h('small', { class: 'kcnote' }, 'kostet den dritten Stern'));","left.append(tb);")
e("box.append(rank, entry);","box.append(entry);"); e("    if (k > last) setTimeout(() => toast(`<b>Aufgestiegen: ${RANKS[k][1]}.</b> ${RANKS[k][2]}`), 2900);\n","")
e("  function updChip() {\n","  function updChip() {\n    return; /* Sterne und Rang werden nicht mehr gezeigt, gespeichert bleiben sie */\n")
e(".tu-dot{position:fixed;",".mstars{display:none}.tu-dot{position:fixed;"); e("background:rgba(255,255,255,.26);border:2.5px solid #fff;box-shadow:0 0 0 1.5px rgba(10,21,33,.55)","background:none;border:2.5px solid #fff;box-shadow:0 0 0 1.5px rgba(10,21,33,.55)")
e('.tu-dot::before{content:"";position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px 0 0 -5px;','.tu-dot::before{content:none;position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px 0 0 -5px;')
# „ziehen“ steht schon unter dem Bild; am Griff bleibt nur der kleine Pfeil und verdeckt keine Punkte mehr
n=p.t.count("S('rect', { x: ox, y: oy, width: 84, height: 28, rx: 14 }, hn);"); e("S('rect', { x: ox, y: oy, width: 84, height: 28, rx: 14 }, hn);","S('rect', { x: ox, y: oy, width: 28, height: 28, rx: 14 }, hn);",n); e("const ox = gx > pl.W - 120 ? -102 : 18, oy","const ox = gx > pl.W - 60 ? -46 : 18, oy",n); e("    S('text', { x: ox + 48, y: oy + 19, 'text-anchor': 'middle', text: 'ziehen' }, hn);\n","",n)
# Lehrermodul: Bei „Zwei Punkte“ und „Zwei Geraden“ erscheint die Antwort erst auf Tippen
e("rows(panel.body, [[`k = ${FR(`${fmt(B[1], 0)}","if (ZU) panel.body.replaceChildren(h('button', { class: 'btn primary', type: 'button', onclick: () => { ZU = false; draw(); } }, 'Rechnung zeigen'), h('p', { style: 'margin:.7rem 0' }, 'Wie groß ist k, wie groß ist d? Zuerst die Klasse fragen.'));\n            else rows(panel.body, [[`k = ${FR(`${fmt(B[1], 0)}")
e("const pl = linePlot({ x0: -6.5, x1: 12, y0: -5 }); let A = [0, 1], B = [4, 3];","const pl = linePlot({ x0: -6.5, x1: 12, y0: -5 }); let A = [0, 1], B = [4, 3], ZU = !STU;")
e("let k1 = .5, d1 = 1, k2 = -1, d2 = 4; const seen = new Set();\n        const draw = () => {","let k1 = .5, d1 = 1, k2 = -1, d2 = 4, ZU = !STU; const seen = new Set();\n        const draw = () => {")
e("glDot(pl, pl.top, x, y, 'var(--ink)', `S(${fmt(x, 2)} | ${fmt(y, 2)})`); }","glDot(pl, pl.top, x, y, 'var(--ink)', ZU ? 'S' : `S(${fmt(x, 2)} | ${fmt(y, 2)})`); }")
e("""</div></div><div class="glmsg">${r[1]}</div>`;""","""</div></div><div class="glmsg">${ZU ? '' : r[1]}</div>`; if (ZU) info.lastChild.append(h('button', { class: 'btn primary', type: 'button', onclick: () => { ZU = false; draw(); } }, 'Lösung zeigen'));""")
# Lesbare Schrift in den Antwortbildern am Handy
e('.ab-gr{font-size:26px}','.ab-gr{font-size:26px}@media (max-width:600px){.ab-t{font-size:23px}.ab-gr{font-size:31px}.ab-g text{font-size:20px}}',p.t.count('.ab-gr{font-size:26px}'))

# ================= 11. Schreibweisen =================
hm('    if(/[a-zA-Z]/.test(c)){ o+="<i>"+c+"</i>"; i++; continue; }','    if((m=/^(sin|cos|tan)(?![a-z])/.exec(s.slice(i)))&&!/[a-zA-Z]/.test(s[i-1]||"")){ o+="<span class=\'fn\'>"+m[0]+"</span>"; i+=3; continue; }\n    if(/[a-zA-Z]/.test(c)){ o+="<i>"+c+"</i>"; i++; continue; }')
hm('hat die Länge "+M("c")+". Kreuze die zutreffende Formel an.','hat die Länge "+M("b")+", die Seite BC die Länge "+M("a")+". Kreuze die zutreffende Formel an.')
hm('{s:M("h = c * sin α"),r:1,w:"Im linken Teildreieck ist h die Gegenkathete von α, c die Hypotenuse."},{s:M("h = c * cos α"),r:0,w:"cos α gehört zur Ankathete."},{s:M("h = b * sin α"),r:0,w:"b ist nicht die Hypotenuse des Teildreiecks mit α."},{s:M("h = c * tan α"),r:0,w:"tan verbindet zwei Katheten."},{s:M("h = c : sin α"),r:0,w:"Dann wäre h länger als c."}','{s:M("h = b * sin α"),r:1,w:"Im linken Teildreieck ist h die Gegenkathete von α, b die Hypotenuse."},{s:M("h = b * cos α"),r:0,w:"cos α gehört zur Ankathete."},{s:M("h = a * sin α"),r:0,w:"a ist nicht die Hypotenuse des Teildreiecks mit α."},{s:M("h = b * tan α"),r:0,w:"tan verbindet zwei Katheten."},{s:M("h = b : sin α"),r:0,w:"Dann wäre h länger als b."}')
hm("font-style='italic' font-weight='700'>c</text><text x='84' y='182'","font-style='italic' font-weight='700'>b</text><text x='272' y='102' font-size='20' fill='var(--dx)' font-style='italic' font-weight='700'>a</text><text x='84' y='182'")
hm('"In diesem Teildreieck ist c die Hypotenuse."','"In diesem Teildreieck ist b die Hypotenuse."'); hm('"h liegt α gegenüber, c ist die Hypotenuse: sin α = h : c."','"h liegt α gegenüber, b ist die Hypotenuse: sin α = h : b."')
# In den Stationen stehen Vektoren in einer Zeile, Intervalle mit umgedrehten Klammern, die Grundmenge heißt G: einmal sagen, dass es dasselbe ist
e("  $('angabe').innerHTML = a.t; $('wort').textContent","  $('angabe').innerHTML = a.t + (S.nr === 0 && !Z.zahl ? Z.kap === 'vek' && /class=\"vp\"/.test(a.t) && / \\| /.test(a.t.replace(/[\\u00a0\\u2060]/g, ' ').replace(/ +/g, ' ')) ? '<small class=\"sw\">Vektoren stehen hier in einer Zeile. Untereinander geschrieben ist es derselbe Vektor.</small>' : Object.values(a.W || {}).some(w => w && typeof w === 'object' && 'iv' in w) ? '<small class=\"sw\">[2; 5[ und [2; 5) bedeuten dasselbe: Die 5 gehört nicht mehr dazu. Beides geht.</small>' : '' : ''); $('wort').textContent")
e(".angabe{font:500 1.375rem/1.3 var(--m);",".angabe .sw{display:block;font:500 .9375rem/1.35 var(--z);color:var(--grau);padding-top:.15rem}.angabe{font:500 1.375rem/1.3 var(--m);")
hm('etwa [2; 5) oder (−∞; 3]. Für ∞ gibt es eine eigene Taste.','etwa [2; 5) oder (−∞; 3]. [2; 5[ geht auch. Für ∞ gibt es eine eigene Taste.')
hm('venn:"Tippe die Felder an, die zur gesuchten Menge gehören. Noch einmal antippen nimmt die Markierung zurück."','venn:"Tippe die Felder an, die zur gesuchten Menge gehören. Noch einmal antippen nimmt die Markierung zurück. Ω ist die Grundmenge, sie heißt auch G."')

e("if (CURK === key) { try { if (frame.contentWindow.location.hash.slice(1) !== inner) frame.contentWindow.location.hash = inner; } catch (e) { } return; }","if (CURK === key) { try { var fl = frame.contentWindow.location; if (fl.hash.slice(1) !== inner) if (location.protocol === \"file:\") fl.hash = inner; else fl.replace(fl.href.split(\"#\")[0] + \"#\" + inner); } catch (e) { } return; }")
hm('h("span",{class:"iksum"},"grün "+sm.g+" · gelb "+sm.y+" · rot "+sm.r+" · offen "+sm["0"])','h("span",{class:"iksum"},sm.g+" von "+sm.n+" sitzen"+(sm.r?", "+sm.r+(sm.r===1?" wackelt":" wackeln"):""))')
e("const bis = Math.min(1, n / g), W = [];","const bis = n >= g ? 1 : .25 + .75 * n / g, W = [];")
# Gleichungen nicht mitten in der Zeile trennen
e("t: 'Löse das Gleichungssystem: (I) ' + zwei(a, b, c1) + ' &nbsp; (II) ' + zwei(d, e, c2)","t: 'Löse das Gleichungssystem: <span class=gz>(I) ' + zwei(a, b, c1) + '</span> &nbsp; <span class=gz>(II) ' + zwei(d, e, c2) + '</span>'")
e("t: 'Löse das Gleichungssystem: (I) y = ' + gerT(k, d) + ' &nbsp; (II) ' + zwei(a, b, c1)","t: 'Löse das Gleichungssystem: <span class=gz>(I) y = ' + gerT(k, d) + '</span> &nbsp; <span class=gz>(II) ' + zwei(a, b, c1) + '</span>'")
e(".tisch>canvas{",".gz{white-space:nowrap}\n.tisch>canvas{")
# Seitenleiste am Computer: ohne Nummern rücken Name und Stufen an den Rand
e(".rnav .rt-h .n{color:",".rnav .rt-h>span:first-child:not(.n){grid-column:1/3}\n.rnav li:has(>.rt-h>span:first-child:not(.n)) .lv{padding-left:0}\n.rnav .rt-h .n{color:")
# Klassenmodus: Zuordnen, Sortieren, Zeichnen usw. waren am Beamer gar nicht zu sehen
hm('else host.append(h("p",{class:"exkhint"},"Diese Aufgabe wird an der Tafel besprochen."));','else { kR=kR||FMT[sp.fmt](sp); host.append(h("div",{class:"exkw"},kR.el)); if(open) kR.solve(); }')
hm('function neu(){ wahl=null; kind=pick(kinds());','var kR=null; function neu(){ wahl=null; kR=null; kind=pick(kinds());')
e(".rnav .rt-h>span:first-child:not(.n){",".exkw{--z:1.35;margin:.6rem 0}\n.rnav .rt-h>span:first-child:not(.n){")
# Periodenstrich genau über den Ziffern
hm('function M(s){ return "<span class=\'m\'>"+Mi(String(s))+"</span>"; }','function M(s){ return "<span class=\'m\'>"+Mi(String(s)).replace(/(?:\\d\\u0305)+/g,function(x){ return "<span style=\'text-decoration:overline;text-decoration-thickness:.07em\'>"+x.replace(/\\u0305/g,"")+"</span>"; })+"</span>"; }')
# Lange Mengen links vom Feld wurden bei schmalen Fenstern vom Feld verdeckt
hm('.frow label{font-size:calc(17px*var(--z));min-width:0}','.frow label{font-size:calc(17px*var(--z));min-width:0}\n@media(min-width:821px) and (max-width:1179px){.frow:has(input.wide){grid-template-columns:minmax(0,1fr)}}')
hm('(D.t2.length===1?" lange Aufgabe":" lange Aufgaben")+" zu je "+P2_SUM','(D.t2.length===1?" lange Aufgabe zu ":" lange Aufgaben zu je ")+P2_SUM')
# Handy: Einstellungen der Probeschularbeit und Klassenmodus ragten über den Rand
hm('.pmode{display:grid;grid-template-columns:1fr 1fr;gap:12px}','.pmode{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:12px}\n.pform{grid-template-columns:minmax(0,1fr)!important}\n@media(max-width:479px){body.exbeam .exkh select{max-width:100%}.exko{grid-template-columns:auto minmax(0,1fr)!important}.exko .v{grid-column:2}}')
# Dreiecksfläche: bei genau 90° stand die Lösung im Hinweis
hm('var a=ri(4,14), b=ri(4,14), g=ri(25,150), A=a*b*sinD(g)/2;','var a=ri(4,14), b=ri(4,14), g=ri(25,150); if(g>84&&g<96) g=78; var A=a*b*sinD(g)/2;')
# Ausdruck: Bildschirmknöpfe haben auf Papier nichts verloren
hm('  .pans .frow{padding:3px 8px!important;min-height:0!important}','  .pans .padsw,.pans .btn.ghost{display:none!important}.pans ::placeholder{color:transparent!important}\n  .psheet.sol .pans button[aria-pressed=true]{border:2.5px solid #000!important;font-weight:800}\n  .pans .frow{padding:3px 8px!important;min-height:0!important}')
# „Jetzt abgeben?“ stand oben auf der Seite und war beim Scrollen nicht zu sehen
hm('root.append(kick,t,sub,bar,confHost,resBox);','root.append(kick,t,sub,bar,resBox); bar.append(confHost);')
hm('confHost=h("div",{});','confHost=h("div",{class:"pkonf"});')
hm('.pbar .sp{flex:1}','.pbar .sp{flex:1}.pkonf{order:9;flex:1 1 100%}.pkonf:empty{display:none}.pkonf .pconf{margin:2px 0}')
# Handy: die Sätze standen neben den Knöpfen in einer Spalte von 60 px
e('.ikrow:first-child{border-top:0}\' +','.ikrow:first-child{border-top:0}@media(max-width:600px){.ikrow{flex-wrap:wrap}.ikrow .ikt{flex:1 1 60%!important}.ikrow .ika{flex:1 1 100%;justify-content:flex-start!important;padding-left:4em}}\' +',3)
hm('.probe .task,.presult,.pt2 .angabe{scroll-margin-top:76px}','.probe .task,.pt2 .angabe{scroll-margin-top:76px}.presult{scroll-margin-top:130px}')
p.aus()
