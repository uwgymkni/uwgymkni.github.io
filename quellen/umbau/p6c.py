# Dritter Umbau der 6. Klasse (28.12.2026): Knoten 31 mit drei Fassungen im Liniennetz. Läuft nach p6.py und p6b.py.
#   python3 p6c.py <mathematik6.html> <klasse6.html>
import sys,base64,gzip,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
U=os.path.dirname(os.path.abspath(__file__))+'/'
def lin(q):
    if 'knoten31' in q.t or 'FASS.n31' in q.t: raise SystemExit('schon umgebaut')
    q.e('/* ---- Stoffkatalog anwenden: nur aktive Unterkapitel bleiben im Netz ---- */',open(U+'knoten31.js',encoding='utf8').read()+'\n/* ---- Stoffkatalog anwenden: nur aktive Unterkapitel bleiben im Netz ---- */')
    q.e('/* ============ Knoten-Leiste ============ */',open(U+'knoten31.css',encoding='utf8').read()+'/* ============ Knoten-Leiste ============ */')
    # Fassung und Zahlensatz werden gemerkt; gelöst wird je Fassung und Zahlensatz, die Kilometer zählen einmal
    q.e('  var T=KNOTEN[ti], n=T.parts.length, hosts=[], cur=null;','''  var T=KNOTEN[ti], FS=FASS[T.id], fw=null, VT="";
  if(FS){ ST.fass=ST.fass||{}; fw=ST.fass[T.id]||(ST.fass[T.id]={v:0,z:[]}); var FI=FS.make(fw.v,fw.z[fw.v]||0); T={id:T.id,title:FI.title,sub:T.sub,lines:T.lines,angabe:FI.angabe,parts:FI.parts}; VT="."+fw.v+(fw.z[fw.v]||0); }
  var n=T.parts.length, hosts=[], cur=null;''')
    q.e('function pid(i){ return T.id+PL[i]; }','function pid(i){ return T.id+VT+PL[i]; }')
    q.e('var c=knCnt(T); if(c.d<n) return;','if(T.parts.some(function(p,i){ return !ST.done[pid(i)]; })) return;')
    q.e('var first=!ST.done[pid(i)]; ST.done[pid(i)]=1;','var first=!ST.done[T.id+PL[i]]; ST.done[pid(i)]=1; ST.done[T.id+PL[i]]=1;')
    q.e('window.OM={probe:function(){ return PX; },','window.OM={FASS:FASS,probe:function(){ return PX; },')
    q.e('  drawSteps(); drawNotes(); drawSummit();\n}','''  if(FS){
    var fz=h("div",{class:"fass",role:"group","aria-label":"Fassung wählen"},h("b",{},"Fassung"));
    var neu=function(){ save(); route(); };
    FS.namen.forEach(function(nm,i){ fz.append(h("button",{type:"button",class:"btn sm","aria-pressed":i===fw.v?"true":"false",onclick:function(){ if(i===fw.v) return; fw.v=i; neu(); }},nm)); });
    fz.append(h("span",{class:"sp"}),h("button",{type:"button",class:"btn sm",onclick:function(){ var z=((fw.z[fw.v]||0)+1)%FS.zahl; fw.z[fw.v]=z; T.parts.forEach(function(p,i){ var k=T.id+"."+fw.v+z+PL[i]; delete ST.done[k]; delete ST.seen[k]; delete ST.tried[k]; }); neu(); }},"Andere Zahlen"));
    view.insertBefore(fz,view.querySelector(".tourv"));
  }
  drawSteps(); drawNotes(); drawSummit();
}''')
def mod(p,id,fn):
    m=re.search(r'(<script type="application/octet-stream" id="om-'+id+r'">)([^<]+)(<)',p.t); q=P.__new__(P); q.pfad=id; q.n=0; q.t=gzip.decompress(base64.b64decode(m[2])).decode(); fn(q)
    b=base64.b64encode(gzip.compress(q.t.encode(),9,mtime=0)).decode(); p.t=p.t[:m.start(2)]+b+p.t[m.end(2):]; p.n+=q.n
def idx(q): q.e('"lin/n30", "Knoten lange Aufgabe Teil 2"]','"lin/n30", "Knoten lange Aufgabe Teil 2"], ["K", "Unterwegs in drei Welten", "Drohne, Tauchroboter, Wetterballon: Bahn im Raum und exponentielles Modell", "lin/n31", "Knoten lange Aufgabe Teil 2 Kaiserschmarrn Grundlsee"]')
if __name__=='__main__':
    g=P(sys.argv[1]); mod(g,'lin',lin); mod(g,'idx',idx); g.aus()
    k=P(sys.argv[2]); lin(k); k.aus()
