# Sechster Umbau der 6. Klasse (28.12.2026): Knoten und Probeschularbeit halten sich an den gewählten Stoff. Läuft nach p6e.py.
#   python3 p6f.py <mathematik6.html>      schreibt auch klasse6.html daneben (wie p6e.py)
import sys,base64,gzip,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
p=P(sys.argv[1])
m=re.search(r'(<script type="application/octet-stream" id="om-lin">)([^<]+)(<)',p.t); q=P.__new__(P); q.pfad='om-lin'; q.n=0; q.t=gzip.decompress(base64.b64decode(m[2])).decode()
if 'function teilOn(' in q.t: raise SystemExit('schon umgebaut')

# Teilaufgaben mit eigenem Unterkapitel: Sie fallen weg, wenn keines davon gewählt ist
MAR='need:["a.mar"],'; REL='need:["a.grund","e.eig"],'; LAGE='need:["r.lage"],'
for t,n in (('Die ersten zwei Stunden',MAR),('Änderungsmaße 2020 bis 2024',MAR),('Der erste und der vierte Kilometer',MAR),('Relative Änderung im zehnten Monat',REL),('Die Drohne vom Stadtfernsehen',LAGE),('Wie knapp?',LAGE)):
    q.e('{title:"'+t+'",','{title:"'+t+'",'+n)
q.e('{title:"Änderungsmaße",marks:["M"],','{title:"Änderungsmaße",'+MAR+'marks:["M"],')
q.e('{title:"Mittlere Änderungsrate",marks:["E","Q"],','{title:"Mittlere Änderungsrate",'+MAR+'marks:["E","Q"],')
q.e('Vergleiche die relativen Änderungen aus Teilaufgabe d).','Vergleiche, um wie viel Prozent beide in einem Monat wachsen.')
q.e('Prozent und Faktor, Änderungsmaße"','Prozent und Faktor"'); q.e('zweite Dosis, Änderungsmaße"','zweite Dosis"'); q.e('exponentiell gegen Polynom, Änderungsmaße, Schnittpunkte"','exponentiell gegen Polynom, Schnittpunkte"')
q.e('KNOTEN.length=0; KN_ALL.forEach(function(K){ if(knOn(K)) KNOTEN.push(K); });','''KNOTEN.length=0; KN_ALL.forEach(function(K){ if(!knOn(K)) return;
    /* ix: Platz in der vollen Aufgabe, damit Gelöstes beim Wechsel des Stoffs bei seiner Teilaufgabe bleibt */
    K.parts.forEach(function(t,i){ if(t.ix==null) t.ix=i; }); K.alle=K.alle||K.parts; K.parts=K.alle.filter(function(t){ return teilOn(t,topOn); }); KNOTEN.push(K); });''')
q.e('function applyStoff(){','function teilOn(t,on){ return !t.need||t.need.some(on); }\nfunction pix(T,i){ var x=T.parts[i].ix; return PL[x==null?i:x]; }\nfunction applyStoff(){')
q.e('T.parts.forEach(function(p,i){ if(ST.done[T.id+PL[i]]) d++; });','T.parts.forEach(function(p,i){ if(ST.done[T.id+pix(T,i)]) d++; });')
q.e('class:ST.done[T.id+PL[k]]?"on":""','class:ST.done[T.id+pix(T,k)]?"on":""')
q.e('function pid(i){ return T.id+VT+PL[i]; }','function pid(i){ return T.id+VT+pix(T,i); }')
q.e('var first=!ST.done[T.id+PL[i]]; ST.done[pid(i)]=1; ST.done[T.id+PL[i]]=1;','var first=!ST.done[T.id+pix(T,i)]; ST.done[pid(i)]=1; ST.done[T.id+pix(T,i)]=1;')

# Probeschularbeit: Plätze nach Unterkapiteln statt nach Linien
q.e('''function pPool(S,ch){ var out=[];
  TOPICS.forEach(function(o){ if(o.ch!==ch||S.top.indexOf(o.id)<0) return;
    var pa=Object.keys(PA).filter(function(k){ return PA[k].top===o.id; });
    out=out.concat(pa.length?pa:o.k.filter(function(k){ return GEN[k]; })); });
  return out; }''','''/* n: Plätze für das Unterkapitel. Reichen die eigenen Prüfungsaufgaben dafür nicht, kommen die Aufgabenarten des Netzes dazu. */
function pPool(S,id,n){ var on=function(x){ return S.top.indexOf(x)>=0; };
  var pa=Object.keys(PA).filter(function(k){ return PA[k].top===id&&teilOn(PA[k],on); });
  return pa.length>=(n||1)?pa:pa.concat(TOP[id].k.filter(function(k){ return GEN[k]; })); }
/* Jedes gewählte Unterkapitel bekommt einen Platz, soweit 16 reichen; was übrig bleibt, verteilt sich gleichmäßig auf die Linien */
function pPlaetze(S){ var n={}, l={}, a=[];
  S.top.forEach(function(id){ n[id]=0; l[TOP[id].ch]=0; });
  while(a.length<P_N1){ var id=shuffle(S.top).sort(function(x,y){ return n[x]-n[y]||l[TOP[x].ch]-l[TOP[y].ch]; })[0]; n[id]++; l[TOP[id].ch]++; a.push(id); }
  return {a:shuffle(a),n:n}; }''')
q.e('''  var order=shuffle(S.lines), slots=[], i, used={}, W={L:.25,M:.4,X:.35};
  for(i=0;i<P_N1;i++) slots.push(order[i%order.length]);
  slots=shuffle(slots);
''','''  var pl=pPlaetze(S), used={}, W={L:.25,M:.4,X:.35};
''')
q.e('''  var t1=slots.map(function(ch){
    var kinds=pPool(S,ch);''','''  var t1=pl.a.map(function(id){
    var ch=TOP[id].ch, kinds=pPool(S,id,pl.n[id]);''')
q.e('return {teil:1,ch:ch,kind','return {teil:1,ch:ch,top:id,kind')
q.e('var kn=sample(pKnoten(S),2).map(pInst);','var kn=sample(pKnoten(S),2).map(function(K){ return pInst(K,S); });')
q.e('function pInst(K){ if(!K.make) return K;','function pInst(K,S){ if(!K.make) return {id:K.id,title:K.title,sub:K.sub,lines:K.lines,angabe:K.angabe,parts:K.parts.filter(function(t){ return teilOn(t,function(x){ return S.top.indexOf(x)>=0; }); })};')
j=q.t.index('PAdd("pa.e.aend",'); i=q.t.index('\n});\n',j)+5; q.t=q.t[:i]+'PA["pa.e.aend"].need=["a.mar"];\n'+q.t[i:]; q.n+=1
q.e('{s:"Die mittlere Änderungsrate in "+M("[0; 2]")+" ist gleich groß wie in "+M("[2; 4]")+".",r:0,','{s:"Pro Schritt ändert sich der Wert in "+M("[0; 2]")+" im Schnitt gleich stark wie in "+M("[2; 4]")+".",r:0,')
q.e('window.OM={FASS:FASS,','window.OM={pBuild:pBuild,pLoad:pLoad,FASS:FASS,')

b=base64.b64encode(gzip.compress(q.t.encode(),9,mtime=0)).decode(); p.t=p.t[:m.start(2)]+b+p.t[m.end(2):]; p.n+=q.n; print('lin',q.n,'Änderungen')
p.aus()
k,e=q.t.rsplit('</body>',1); k=k.replace('</head>','<link rel="stylesheet" href="https://uwgymkni.github.io/schriften/schriften.css">\n</head>',1)
open(os.path.join(os.path.dirname(p.pfad),'klasse6.html'),'w',encoding='utf8').write(k+'<script src="https://uwgymkni.github.io/recht.js" defer></script>\n</body>'+e)
