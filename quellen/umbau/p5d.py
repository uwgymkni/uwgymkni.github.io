# Vierter Umbau der 5. Klasse (28.12.2026): Im Übungsteil wird eine falsche Antwort gezeichnet oder eingesetzt. Läuft nach p5c.py.
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
Q=os.path.dirname(os.path.abspath(__file__))+'/../'; lies=lambda n: open(Q+n,encoding='utf8').read()
p=P(sys.argv[1] if len(sys.argv)>1 else '/home/claude/portal/repos/mathematik_5kl/index.html')
if 'var AB=(function(){' in p.t: raise SystemExit('schon umgebaut')
# Motor: Das Bild kommt unter die Rückmeldung, nach dem ersten und nach dem zweiten falschen Versuch, auch in der Auswertung der Probeschularbeit
p.e('function taskCard(sp,cx){',lies('antwortbild.js')+lies('antwortbild2.js')+lies('antwortbild6.js')+'function taskCard(sp,cx){')
p.e('right.append(acts,hints,fb);\n  card.append(post,solHost);','var bildb=h("div",{});\n  /* sp.bild(V, roh): V sind die eingegebenen Zahlen, roh die Eingaben als Text */\n  function zeigBild(roh,ok){ var r=null, V; if(sp.bild&&roh&&roh.length){ V=roh.map(zvZahl); try{ r=AB.el(AB.ehrlich(sp,V,roh,ok)); }catch(e){ if(window.console) console.error(cx.kind,e); } } clr(bildb); if(r){ AB.platz(bildb,left,right); bildb.append(r); } return !!r; }\n  right.append(acts,hints,fb,bildb);\n  card.append(post,solHost);')
# steht ein Bild dabei, bleibt von der allgemeinen Deutung nur, was sicher dazupasst
p.e('function zvOK(sp){','function dtKurz(t){ var p=/^(Eine der beiden Zahlen stimmt schon\\. |Nur eine Zahl stimmt noch nicht\\. )/.exec(t), r=p?t.slice(p[0].length):t; return (p?p[0]:"")+(/^(Beide Zahlen stimmen|Die Beträge stimmen|Der Betrag stimmt|Das ist genau)/.test(r)?r:""); }\nfunction zvOK(sp){')
p.e('if(!dt&&!tipN&&tips.length) tipB.click();','var mb=zeigBild(zv.v); if(mb) dt=dtKurz(dt); if(!dt&&!tipN&&tips.length&&!mb) tipB.click();')
p.e('evB.disabled=true; tipB.disabled=true; if(spaet) spaet.auf();','evB.disabled=true; tipB.disabled=true; if(spaet) spaet.auf(); if(R.rows&&!res.blank&&(!res.ok||bildb.firstChild)) zeigBild(R.rows.map(function(o){ return o.inp.value; }),res.ok);')
j=p.t.index('.fb.zv'); i=p.t.rindex('\n',0,j)+1; p.t=p.t[:i]+lies('antwortbild.css')+p.t[i:]; p.n+=1
p.e('(dt&&zm.indexOf("Eingaben")<0?"":zm)','(dt&&(zm.indexOf("Eingaben")<0||/^(Eine der beiden|Nur eine Zahl)/.test(dt))?"":zm)')
# Rückmeldung und Bild liegen am iPad oft unter dem Fensterrand: hinscrollen, aber nur nach dem Tippen auf „Auswerten“
p.e('function(){ evaluate(); },"prim")','function(){ evaluate(); AB.sicht(fb,bildb); },"prim")'); p.e('e.preventDefault(); evaluate(); }','e.preventDefault(); evaluate(); AB.sicht(fb,bildb); }')
def bild(id,js):
    a='G("'+id+'",'; i=p.t.index(a); assert p.t.count(a)==1,(id,p.t.count(a)); j=p.t.index('return {fmt:"input",',i); k=p.t.find('\nG("',i+5); assert j<k,id
    p.t=p.t[:j]+'return {bild:function(V,roh){ if(!V.every(isFinite)) return null; '+js+' },fmt:"input",'+p.t[j+len('return {fmt:"input",'):]; p.n+=1
bild('lf.steigung','return AB.abgelesen(V[0],V[1],g.k,g.d);')
bild('lf.zweipunkte','return AB.gerade(V[0],V[1],[[x1,y1,"A"],[x2,y2,"B"]]);')
bild('lf.modell','return AB.gerade(V[0],V[1],[[0,d,"Start","den Startwert","dem Startwert"],[n,v,"("+n+" | "+num(v)+")","den zweiten Wert","dem zweiten Wert"]]);')
bild('lf.nullstelle','return AB.nah(V[1],x0)?AB.nah(V[0],d)?null:{b:null,s:"Die Nullstelle stimmt. Auf der senkrechten Achse ist x = 0: Setz 0 in den Funktionsterm ein."}:AB.nullst(k,d,V[1]);')
bild('fb.nullstelle','return AB.nullst(k,d,V[0]);')
bild('qf.graph','return AB.parabel(V[0],V[1],p.a,p.c);')
bild('gl.loesen','return AB.waage(a*V[0]+b,c*V[0]+d,AB.klar(glL(a,b)),AB.klar(glL(c,d)),V[0]);')
bild('gl.klammer','return AB.waage(a*(V[0]+p),b*V[0]+q,a+" · (x "+(p<0?"− "+(-p):"+ "+p)+")",AB.klar(glL(b,q)),V[0]);')
bild('gs.gleich','return AB.system([-k1,1,d1],[-k2,1,d2],V,[x0,y0],[[k1,d1],[k2,d2]]);')
bild('gs.rech','return AB.system([s.a,s.b,s.e],[s.c,s.d,s.f],V,[s.x,s.y]);')
bild('tr.wert','return AB.tasten(V,as);')
bild('tr.seite','return AB.kathete(k,al,c,V[0]);')
bild('tr.winkel','return AB.winkel(a,b,V[0]);')
bild('tr.hoehe','return AB.hoehe(d,al,aug,V[0]);')
bild('tr.zwei','return AB.kreis(f,v,V,x);')
bild('tr.sinussatz','return AB.sinus(a,al,be,V[0]);')
bild('tr.cosinussatz','return AB.cosinus(a,b,g,V[0]);')
bild('tr.tiefen','return AB.tiefe(h0,de,V[0]);')
bild('vk.ab','return AB.vAB(A,B,V);')
bild('vk.mitte','return AB.vMitte(A,B,V);')
bild('vk.normal','return AB.vNormal([a1,a2],[V[0],b2]);')
bild('vk.winkel','return AB.vWinkel(a,b,V[0]);')
bild('vk.einheit','return AB.vLaenge(a,L,V);')
bild('vk.schnitt','return AB.vSchnitt(P,a,Q,b,V,S0);')
bild('vk.halboffen','return AB.vNormalLang(A,B,5,V);')
bild('pz.grundwert','return AB.grundwert(V[0],p,up,v);')
bild('pz.kette','return AB.erste(V,this.fields)<0?null:AB.nah(V[1],(u1?p1:-p1)+(u2?p2:-p2))&&!AB.nah(V[1],ch)?{b:null,s:"Die Prozente darf man nicht zusammenzählen. Nimm 100 €: Nach der ersten Änderung sind es "+AB.z(100*f1)+" €, und die "+p2+" % beziehen sich jetzt auf diesen Betrag."}:AB.nah(V[0],F)?{b:null,s:"Der Faktor stimmt. Wie weit ist er von 1 entfernt?"}:null;')
bild('pz.mwst','return AB.nah(V[0],n)?null:AB.grundwert(V[0],st,true,br,"Nettopreis");')
JS={}   # was je Aufgabenart gezeichnet wird; die festen Aufgaben weiter unten nehmen dasselbe
def lm(id,js,nr=1):
    """wie bild(), aber auch für Terme, Mengen, Intervalle und halb ausgefüllte Aufgaben; nr: die wievielte Fassung der Aufgabe"""
    JS.setdefault(id,js); a='G("'+id+'",'; i=p.t.index(a); k=p.t.find('\nG("',i+5); k=k if k>0 else len(p.t); j=i; assert p.t.count(a)==1,id
    for _ in range(nr): j=p.t.index('fmt:"input",',j+1); assert j<k,(id,nr)
    p.t=p.t[:j]+'bild:function(V,roh){ '+js+' },'+p.t[j:]; p.n+=1
LM='for(var i=0;i<E.length;i++){ var W=parseMenge(roh[i],true); if(W&&!mEq(W,E[i].L)){ var r=AB.menge(W,E[i].L,function(x){ return %s; }); r.s=(E.length>1?"Zur "+(i+1)+". Gleichung: ":"")+r.s; return r; } } return null;'
lm('qg.rein',LM%'E[i].a*x*x+E[i].c'); lm('qg.gemischt',LM%'E[i].a*x*x+E[i].b*x')
# Intervalle: eine Zahl herausgreifen, an der sich die Antwort entscheidet
IVS='for(var i=0;i<%s;i++){ var W=parseIv(roh[i]), S=%s, r=W&&AB.intervall(W,S,%s); if(r) return r; } return null;'
lm('iv.lesen',IVS%('3','L[i]','{reihen:[[S,"im Bild","geg"]],satz:function(t,w){ var n=num(t); return t===S.a||t===S.b?"Bei "+n+" ist der Punkt im Bild "+(w?"leer, die Zahl gehört also nicht dazu. Deine Klammer nimmt sie mit.":"voll, die Zahl gehört also dazu. Deine Klammer lässt sie weg."):"Nimm die "+n+": Im Bild liegt sie "+(w?"nicht auf dem Strich, in deinem Intervall aber schon.":"auf dem Strich, in deinem Intervall fehlt sie."); }}'))
lm('iv.text',IVS%('3','L[i]','{satz:function(t,w){ return "Nimm die "+num(t)+": Sie gehört "+(w?"nicht zu den beschriebenen Zahlen, liegt aber in deinem Intervall.":"zu den beschriebenen Zahlen, in deinem Intervall fehlt sie."); }}'))
lm('iv.runden',IVS%('3','fs[i].r','{mitte:[(S.a+S.b)/2,num((S.a+S.b)/2)],satz:function(t,w){ var e=S.b-S.a, st=e>.5?0:e>.05?1:2, q=(S.a+S.b)/2; if(i===2) return num(t)+" ist von "+num(q)+" um "+num(Math.abs(t-q))+" entfernt. "+(w?"Erlaubt ist höchstens "+num(e/2)+".":"Das ist noch erlaubt, in deinem Intervall fehlt die Zahl aber."); return num(t)+" wird auf "+num(Math.floor(t/e+.5+1e-9)*e,st)+" gerundet, "+(w?"liegt aber in deinem Intervall.":"fehlt aber in deinem Intervall."); }}'))
lm('iv.schnitt',IVS%('fs.length','fs[i].r','{reihen:[[A,"erstes Intervall","geg"],[B,"zweites Intervall","geg2"]],satz:function(t,w){ var g=function(o){ return (t>o.a||(t===o.a&&!o.ao))&&(t<o.b||(t===o.b&&!o.bo)); }, n=(g(A)?1:0)+(g(B)?1:0), x="Die "+num(t); return i?(w?x+" liegt in keinem der beiden Intervalle, in deinem aber schon.":x+" liegt "+(n>1?"in beiden Intervallen":"in einem der beiden Intervalle, das genügt für ∪")+". In deinem fehlt sie."):(w?x+" liegt in deinem Intervall, aber "+(n?"nur in einem der beiden gegebenen. Für ∩ muss sie in beiden liegen.":"in keinem der beiden gegebenen."):x+" liegt in beiden Intervallen, in deinem fehlt sie."); }}'))
lm('gl.ungl',IVS%('1','iv','{satz:function(t,w){ var l=a*t+b, r=c*t+d; return "Setz x = "+num(t)+" ein: "+num(l)+" "+{"<":"&lt;","<=":"≤",">":"&gt;",">=":"≥"}[s]+" "+num(r)+" "+(w?"ist falsch, die Zahl liegt aber in deinem Intervall.":"stimmt, in deinem Intervall fehlt die Zahl aber."); }}'))
lm('gl.ungtext',IVS%('1','IV(0,n,false,false)','{satz:function(t,w){ return t<0?"In deinem Intervall liegt auch "+num(t)+". Eine Strecke kann aber nicht negativ sein.":num(t)+" km kosten "+num(g+k*t,2)+" €. "+(w?"So viel hat Lea nicht.":"Das kann sich Lea leisten, in deinem Intervall fehlt die Strecke aber."); }}'))
lm('zm.betrag',(IVS%('1','iv','{mitte:[a,num(a)],satz:function(t,w){ return num(t)+" hat von "+num(a)+" den Abstand "+num(Math.abs(t-a))+". "+(w?"Erlaubt ist "+(s==="<"?"nur weniger als ":"höchstens ")+r+".":"Das passt, in deinem Intervall fehlt die Zahl aber."); }}')).replace(', r=W&&AB',', e=W&&AB').replace('if(r) return r;','if(e) return e;'))
# Terme: eine Zahl einsetzen, fehlende Teilprodukte als Fläche
lm('te.zusammen','var P=AB.lies(t,["x"]), Q=AB.lies(roh[0],["x"]), r=P&&Q&&AB.term(P,Q); if(r&&d&&TE.same(roh[0],lin(K,b+d+s3*f)).ok) r.s="Das Minus vor der zweiten Klammer gilt für alles, was darin steht, also auch für "+num(d)+". "+r.s; return r||null;')
lm('te.aus','var P=AB.lies("("+lin(a,b)+")("+lin(c,d)+")",["x"]), Q=AB.lies(roh[0],["x"]), r=P&&Q&&AB.term(P,Q); if(!r) return null; if(B&&TE.same(roh[0],q(A,0,C)).ok){ var x="Klammer mal Klammer ergibt vier Teilprodukte. Die beiden gemischten fehlen bei dir."; if(pos) return AB.flaeche((a===1?"":a)+"x",b,(c===1?"":c)+"x",d,(A===1?"":A)+"x²",C,"fehlt","fehlt",x); r.s=x+" "+r.s; } return r;')
lm('te.binom','var al=two?["x","y"]:["x"], P=AB.lies(t,al), Q=AB.lies(roh[0],al), r=P&&Q&&AB.term(P,Q,two); if(!r) return null; var q=(a*a===1?"":a*a)+"x^2", u=b*b+(two?"y^2":""); if(typ<2&&(TE.same(roh[0],q+" + "+u,al).ok||TE.same(roh[0],q+" - "+u,al).ok)){ if(!typ&&TE.same(roh[0],q+" + "+u,al).ok) return AB.flaeche(AB.klar(A),AB.klar(B),AB.klar(A),AB.klar(B),AB.klar(q),AB.klar(u),"fehlt","fehlt",AB.klar("("+A+" + "+B+")^2 ist die Fläche eines Quadrats mit der Seite "+A+" + "+B)+". Deine beiden Teile sind die blauen Felder, die goldenen fehlen."); var bi="("+A+(typ?" - ":" + ")+B+")"; r.s=AB.klar(bi+"^2 heißt "+bi+" * "+bi)+". Dabei entstehen auch gemischte Produkte. "+r.s; } return r;')
lm('te.heraus','var P=AB.lies(full,["x"]), Q=AB.lies(roh[0],["x"]); return P&&Q&&AB.term(P,function(e){ return g*e.x*Q(e); },0,null,gx+" · Klammer")||null;')
lm('te.wert','var i=AB.erste(V,this.fields); return i<0?null:AB.quadrat(V[i],a,b,c,xs[i]);')
lm('qf.wert','var i=AB.erste(V,this.fields); return i<0?null:AB.quadrat(V[i],w.a,0,w.c,w.xs[i]);')
lm('fb.wert','var i=AB.erste(V,this.fields), y=f(xr); return i!==2?null:{b:null,s:AB.nah(V[2],f(y))?"Du hast "+num(y)+" für x eingesetzt. "+num(y)+" ist aber schon der Funktionswert, gesucht ist das x dazu.":"Mach die Probe: f("+num(V[2])+") ist "+num(f(V[2]))+". Herauskommen soll "+num(y)+"."};')
# Zahlen
lm('zm.dual','return AB.dezimal(V[0],bin);'); lm('zm.dual','return AB.dual(roh[0],v);',2)
lm('zm.potenz','if(!V.every(isFinite)||Math.round(V[1])!==V[1]||Math.abs(V[1])>12||!V[0]||AB.erste(V,this.fields)<0) return null; var x=V[0]*Math.pow(10,V[1]), y=m*Math.pow(10,n); return {b:null,s:Math.abs(x/y-1)<1e-9?"Der Wert stimmt. Vor dem Komma soll aber genau eine Ziffer stehen, und die darf nicht 0 sein.":"Rechne zurück: "+AB.D(num(V[0])+" · 10<sup>"+num(V[1])+"</sup>")+" ist "+num(+x.toPrecision(6),x<1?Math.min(12,2-Math.min(0,V[1])):undefined).replace(/(,\\d*?)0+$/,"$1").replace(/,$/,"")+". Gegeben ist "+glDec(m,n)+"."};')
lm('zm.per2bruch','var i=AB.erste(V,this.fields); return i<0||!/\\//.test(roh[i])?null:{b:null,s:"Rechne nach: "+AB.D(AB.klar(roh[i]))+" ist "+AB.dez(V[i])+". Gesucht ist "+AB.dez(this.fields[i].r)+"."};')
lm('zm.dezimal','var i=AB.erste(V,this.fields); if(i<0||(rev&&!/\\//.test(roh[i]))) return null; var F=fs[i]; return {b:null,s:rev?"Rechne nach: "+AB.D(AB.klar(roh[i]))+" ist "+AB.dez(V[i])+". Gesucht ist "+num(F[0]/F[1])+".":"Mach die Probe: Nenner mal Ergebnis muss den Zähler geben. "+F[1]+" · "+AB.D(pz(V[i]))+" ist "+num(F[1]*V[i])+", im Zähler steht "+F[0]+"."};')
lm('zm.zwischen','return AB.zwischen(V[0],L,H,lo[0]+"/"+lo[1],hi[0]+"/"+hi[1]);')
# Prozente
lm('pz.faktor','var i=AB.erste(V,this.fields); return i<0?null:i<2?AB.faktor(V[i],i?b:a,!i):{b:null,s:AB.nah(V[2],100*f)?"Das ist, was am Ende da ist: "+num(100*f)+" % vom alten Wert. Gefragt ist nur die Änderung.":"Nimm 100 €: Mit dem Faktor "+num(f)+" werden daraus "+AB.geld(100*f)+" €. Wie viel ist "+(up?"dazugekommen":"weggefallen")+"?"};')
lm('pz.aendern','var i=AB.erste(V,this.fields); return i<0?null:AB.neuwert(V[i],rows[i].g,rows[i].p,rows[i].up);')
lm('pz.anteil','var i=AB.erste(V,this.fields); return i<0?null:{b:null,s:i?"Mach die Probe: "+AB.D(num(V[1]))+" sind "+AB.z(V[1]/g2*100,1)+" % von "+num(g2)+", verlangt sind "+p2+" %.":AB.nah(V[0],p/100)?"Das ist der Anteil als Dezimalzahl. In Prozent wird er noch mit 100 multipliziert.":"Mach die Probe: "+AB.D(num(V[0])+" %")+" von "+num(g)+" sind "+num(g*V[0]/100)+", es sollen "+num(w)+" sein."};')
lm('pz.zins','return AB.erste(V,this.fields)<0?null:AB.nah(V[0],z)?{b:null,s:"Das sind die Zinsen vor der Steuer. 25 % davon gehen noch weg."}:AB.nah(V[0],z/4)?{b:null,s:"Das ist die Steuer. Ausbezahlt wird, was danach übrig bleibt."}:AB.nah(V[0],K+n,.02)||AB.nah(V[0],K+z,.02)?{b:null,s:"Gefragt sind nur die Zinsen, das ist schon das ganze Guthaben."}:null;')
lm('pz.zins','return AB.erste(V,this.fields)<0?null:AB.nah(V[0],K*(1+j*p/100),.02)?{b:null,s:"So wären es jedes Jahr gleich viele Zinsen, immer von "+num(K)+" €. Ab dem zweiten Jahr werden aber auch die Zinsen vom Vorjahr verzinst."}:AB.nah(V[0],E-K,.02)?{b:null,s:"Das sind nur die Zinsen. Gefragt ist das ganze Guthaben."}:AB.nah(V[0],K*(1+p/100),.02)?{b:null,s:"So viel ist es nach einem Jahr. Gefragt ist es nach "+j+" Jahren."}:null;',2)
PM='return AB.nah(V[0],%s)?{b:null,s:"Du hast mit Prozent gerechnet, also pro Hundert. ‰ heißt pro Tausend."}:%snull;'
lm('pz.promille',PM%('s*L/100','')); lm('pz.promille',PM%('g*kg*10','AB.nah(V[0],g*kg/1000)?{b:null,s:"Das wären Kilogramm. Gefragt sind Gramm."}:'),2); lm('pz.promille',PM%('E*n/100',''),3)
# Funktionen
lm('lf.aenderung','var i=AB.erste(V,this.fields); return i<0?null:i?{b:null,s:"Mach die Probe: Mit "+AB.D("k = "+num(V[1]))+" ändert sich g bei "+a2+" Schritten um "+num(a2*V[1])+". Angegeben ist "+num(c2)+"."}:AB.stufen(k,d,a,V[0]);')
lm('lf.kd','for(var i=0;i<4;i+=2){ var o=i?b:a; if(AB.nah(V[i],o.d)&&AB.nah(V[i+1],o.k)&&!AB.nah(o.k,o.d)) return {b:null,s:"Die beiden Zahlen von "+(i?"g":"f")+" sind vertauscht. k ist die Zahl, die mit x multipliziert wird."}; } if(/\\//.test(b.s)&&AB.nah(V[2],n)) return {b:null,s:"x durch "+n+" ist dasselbe wie x mal ein "+(n===2?"halb":n===4?"Viertel":"Fünftel")+". Diese Zahl ist k."}; return null;')
lm('fb.ablesen','var i=AB.erste(V,this.fields); return i<0?null:i<2?AB.stelle(pts,i?xs[ib]:xs[ia],i?ys[ib]:ys[ia],V[i]):AB.hoehenlinie(pts,V[i],i===2?mx:mn,i===2);')
# Gleichungen: die Lösung einsetzen
lm('gl.bruch','if(!isFinite(V[0])) return null; if(!V[0]||V[0]===p) return {b:null,s:"x = "+num(V[0])+" ist verboten: Damit wird ein Nenner 0."}; return AB.waage(a/(V[0]-p),b/V[0],AB.klar(fk(a)+" : ("+den+")"),AB.klar(fk(b)+" : x"),V[0]);')
lm('qg.aufstellen','var i=AB.erste(V,this.fields); if(i<0) return null; var x=[r,s,q][i], y=[r*r+V[0],s*s+V[1]*s,V[2]*q*q-k*q*q][i]; return {b:null,s:"Mach die Probe mit der Lösung "+num(x)+": Mit "+AB.D(["c","b","a"][i]+" = "+num(V[i]))+" ergibt die linke Seite "+num(y)+". Bei einer Lösung muss 0 herauskommen."};')
lm('qg.vieta','var i=AB.erste(V,this.fields); if(i<0) return null; if(i<2){ if(!isFinite(V[0])||!isFinite(V[1])) return null; if(AB.nah(V[0],a+b)&&AB.nah(V[1],a*b)) return {b:null,s:"q passt. Bei p musst du auf das Vorzeichen schauen: Die Summe der Lösungen ist −p."}; var x=a, y=a*a+V[0]*a+V[1]; if(!y){ x=b; y=b*b+V[0]*b+V[1]; } return {b:null,s:"Mach die Probe mit der Lösung "+num(x)+": Mit deinen Zahlen ergibt x² + px + q dann "+num(y)+". Es muss 0 sein."}; } var u=V[i], w=u*u-(r1+r2)*u+r1*r2; return {b:null,s:w?"Setz "+AB.D("x = "+num(u))+" ein: Die linke Seite ergibt "+num(w)+". Bei einer Lösung muss 0 herauskommen.":"Diese Zahl ist eine Lösung, sie gehört aber in das andere Feld."};')
TX='if(!V.every(isFinite)||AB.erste(V,this.fields)<0) return null; '
lm('gl.text',TX+'return {b:null,s:"Mach die Probe: Bei "+AB.D(num(V[0])+" cm")+" Breite wäre das Rechteck "+num(V[0]+d)+" cm lang. Der Umfang wäre "+num(4*V[0]+2*d)+" cm, angegeben sind "+u+" cm."};')
lm('gl.text',TX+'return {b:null,s:"Mach die Probe: Heute wären sie "+AB.D(num(V[0]))+" und "+num(k1*V[0])+" Jahre alt, in "+n+" Jahren also "+num(V[0]+n)+" und "+num(k1*V[0]+n)+". "+num(k1*V[0]+n)+" ist aber nicht "+wort[k2]+" so viel wie "+num(V[0]+n)+"."};',2)
lm('gl.text',TX+'return {b:null,s:"Mach die Probe: Bei "+AB.D(num(V[0])+" Minuten")+" kostet Tarif A "+num(g+a*V[0],2)+" € und Tarif B "+num(bb*V[0],2)+" €. Das ist nicht gleich viel."};',3)
lm('gs.text',TX+'var N=V[0]+V[1], S=V[0]*pe+V[1]*pk; return {b:null,s:"Mach die Probe: Zusammen sind es "+AB.D(num(N)+" Karten")+(N===n?", das stimmt.":", verkauft wurden "+n+".")+" Die Einnahmen wären "+num(S)+" €"+(S===g?", auch das stimmt.":", es waren "+(N===n?"aber ":"")+num(g)+" €.")};')
lm('gs.text',TX+'var N=V[0]+V[1], S=2*V[0]+4*V[1]; return {b:null,s:"Mach die Probe: Zusammen sind es "+AB.D(num(N)+" Tiere")+(N===kp?", das stimmt.":", es sollen "+kp+" sein.")+" Sie haben "+num(S)+" Beine"+(S===bn?", auch das stimmt.":", es sollen "+(N===kp?"aber ":"")+bn+" sein.")};',2)
lm('gs.text',TX+'return {b:null,s:V[0]<V[1]&&AB.nah(V[0],b)&&AB.nah(V[1],a)?"Die beiden Zahlen passen, die größere gehört aber ins erste Feld.":"Mach die Probe: Die Summe deiner Zahlen ist "+num(V[0]+V[1])+(V[0]+V[1]===a+b?", das stimmt.":", sie soll "+(a+b)+" sein.")+" Die Differenz ist "+num(V[0]-V[1])+(V[0]-V[1]===a-b?", das stimmt.":", sie soll "+(a-b)+" sein.")};',3)
bild('gs.ablesen','return AB.punktBild([[k1,d1],[k2,d2]],x0,y0,V);')
# Vektoren und Flächen
bild('vk.lin','return AB.vSumme(a,b,k,m,V);'); bild('vk.len','return AB.vLang(a,V[0]);'); bild('vk.gerade','return AB.nah(V[0],t)?null:AB.vPunkt(P,g,Q,t,V[0]);'); bild('tr.flaeche','return AB.dreiecksflaeche(a,b,g,V[0]);')
# Mengen
lm('vn.ablesen','for(var i=0;i<ex.length;i++){ var W=parseMenge(roh[i]), r=W&&AB.mengen(W,this.fields[i].r,A,B,SR(ex[i])); if(r) return r; } return null;')
lm('mg.aufz','for(var i=0;i<fs.length;i++){ var W=parseMenge(roh[i]), r=W&&AB.element(W,fs[i].r); if(r) return r; } return null;')
lm('vn.add','var i=AB.erste(V,this.fields), o={a:c.A,b:c.B}; if(i<0) return null; if(i===0) return AB.nah(V[0],A+B)?AB.kreise("11","2×",A+" + "+B+" ist zu viel: Wer beides "+({spielen:"spielt",nutzen:"nutzt",haben:"hat"}[c.v]||"wählt")+", ist dabei doppelt gezählt.",{a:c.A,b:c.B,mitte:1,f:"ziel"}):AB.nah(V[0],tot)?AB.kreise("00",none,"In den "+tot+" stecken auch die "+none+", auf die keines von beiden zutrifft.",o):{b:null,s:"Mach die Probe: Mit den "+none+", auf die keines von beiden zutrifft, wären das "+num(V[0]+none)+". Insgesamt sind es aber "+tot+"."}; if(i===1) return {b:null,s:"Mach die Probe: "+A+" + "+B+" − "+AB.D(num(V[1]))+" + "+none+" = "+num(A+B-V[1]+none)+". Insgesamt sind es aber "+tot+"."}; return AB.nah(V[2],A)?AB.kreise("11","✗","In den "+A+" sind auch die dabei, auf die beides zutrifft. Die gehören hier weg.",{a:c.A,b:c.B,mitte:1,f:"ziel"}):AB.nah(V[2],ob)?{b:null,s:"Das ist die andere Seite: nur "+c.b+"."}:{b:null,s:"Mach die Probe: Mit den "+both+", auf die beides zutrifft, wären das "+num(V[2]+both)+". Bei "+c.A+" sind es aber "+A+"."};')

# ---------- Zwölf Aufgabenarten, die noch nichts hatten ----------
F1='var i=AB.erste(V,this.fields); if(i<0) return null; '
lm('te.definiert',F1+'return AB.satz(AB.nah(V[0],-a)&&AB.nah(V[1],-b)?"Die beiden Werte sind vertauscht. Nicht definiert ist der Term dort, wo der Nenner 0 wird.":"Setz "+AB.D("x = "+num(V[i]))+" ein: Der "+(i?"Zähler":"Nenner")+" ist dann "+num(V[i]+(i?a:b))+". Er soll aber 0 sein.");')
lm('mg.maecht',F1+'var j=fs.indexOf(this.fields[i]); return !j?AB.vonbis(V[i],a,b):AB.satz(j>1?"Das erste Element ist "+first+", das letzte "+last+". Geh in Schritten von "+m+" und zähl beide mit.":V[i]===u?"So viele natürliche Zahlen gibt es unter "+u+", gerade und ungerade zusammen.":"Schreib Anfang und Ende auf: 1, 3, 5, …, "+(u-1)+". Wie viele sind das?");')
ZAEHL='var g=gs[i], Z=function(o,u,f){ return rangeInt(a+o,b-u,f).length; }; return AB.zaehl(V[i],this.fields[i].r,{alle:Z(ls?1:0,hs?1:0),name:M(g[0]),mit:Z(0,0,g[1]),ohne:Z(1,1,g[1]),nu:g[1](0)});'
lm('mg.grund',F1+ZAEHL)
lm('mg.bauen','var W=parseMenge(roh[0]||""), r=W&&this.fields[0].test(W); return typeof r==="string"?AB.satz(r.trim()):null;')
lm('iv.grund','for(var i=0;i<this.fields.length;i++){ var F=this.fields[i], W=parseMenge(roh[i]||""), I=W?null:parseIv(roh[i]||""), r=null; if(F.menge){ if(I) return AB.satz("Diese Menge kannst du Zahl für Zahl aufschreiben. Zu einem Intervall gehören auch alle Kommazahlen dazwischen."); r=W&&AB.element(W,F.menge); } else { if(W) return AB.satz("In ℝ liegen zwischen zwei Zahlen unendlich viele andere, hier zum Beispiel auch "+num(F.iv.a+1.5)+". Aufzählen geht da nicht."); r=I&&AB.intervall(I,F.iv,{satz:function(t,w){ return "Nimm die "+num(t)+": Sie "+(w?"erfüllt die Bedingung nicht, liegt aber in deinem Intervall.":"erfüllt die Bedingung, in deinem Intervall fehlt sie."); }}); } if(r) return r; } return null;')
FEHLER='var S=this.fields[0].r, W=parseIv(roh[0]||""), q=%s, r=W&&AB.intervall(W,S,{mitte:[q,num(q)],satz:function(t,w){ return num(t)+(w?" kann nicht herauskommen, liegt aber in deinem Intervall. ":" ist noch möglich, fehlt aber in deinem Intervall. ")+"%s"; }}); if(r&&AB.nah(W.a,q-.05,1e-6)&&AB.nah(W.b,q+.05,1e-6)) r.s="So wäre es, wenn erst das Ergebnis gerundet wäre. Gerundet sind aber Länge und Breite."; return r||null;'
lm('iv.fehler',FEHLER%('area?l*b:2*(l+b)','"+(area?"Rechne einmal mit den kleinsten und einmal mit den größten Werten für beide Seiten.":"Länge und Breite können beide um 0,05 cm abweichen, und beide kommen im Umfang zweimal vor.")+"'))
lm('vn.lesen3',F1+'var l=this.fields[i].l; return AB.feld3(V[i],f,/genau eine/.test(l)?"eins":/mindestens zwei/.test(l)?"zwei+":/genau zwei/.test(l)?"zwei":/insgesamt/.test(l)?"alle":ctx.n[0]);')
lm('qf.param',F1+'return AB.abc(V,this.fields,i);')
lm('qf.c',F1+'return AB.satz("Auf der y-Achse ist x = 0. Setz 0 für x ein: "+(this.fields[i].r?"Was bleibt übrig?":"Bleibt da eine Zahl übrig?"));')
p.e('fields:[{l:M("s("+v+") ="),r:.01*v*v','b:function(V,i){ return AB.brems(i,V[i],v,k); },fields:[{l:M("s("+v+") ="),r:.01*v*v'); p.e('fields:[{l:"Höhe nach "+t+(t===1','b:function(V,i){ return AB.fall(i,V[i],H,t,n); },fields:[{l:"Höhe nach "+t+(t===1')
p.e('fields:[{l:M("A("+a+") ="),r:a*a','b:function(V,i){ return AB.satz(i?"Zeichne ein Quadrat und daneben eines mit "+(f===2?"doppelter":"dreifacher")+" Seite: Wie oft passt das kleine hinein?":AB.nah(V[0],4*a)&&a!==4?"Das wäre der Umfang.":"Der Flächeninhalt eines Quadrats ist Seite mal Seite."); },fields:[{l:M("A("+a+") ="),r:a*a')
lm('qf.modell',F1+'return c.b(V,i);')
lm('qg.kontext',F1+'var j=F.indexOf(this.fields[i]); return AB.wurzelprobe(["seite","radius","fall"][j],[A,K,H][j],V[i],0);')
lm('tr.ortho',F1+'return AB.seil(h0,al,V[0]);')

# Varianten GV("art","input",…) und eine Art mit zwei Fassungen
def gv(id,js):
    a='GV("'+id+'","input",'; assert p.t.count(a)==1,id; i=p.t.index(a); j=p.t.index('fmt:"input",',i); assert not 0<p.t.find('\nG',i+5)<j,id; p.t=p.t[:j]+'bild:function(V,roh){ '+js+' },'+p.t[j:]; p.n+=1
gv('te.formel','return AB.formel(roh[0],this.fields[0],{e:2,k:3,t:40,p:24,n:8,x:200,y:6,a:2,g:10,m:30,c:20});'); gv('pz.term','return AB.formel(roh[0],this.fields[0],{x:1000,K:(this.fields[0].vars||[]).length>1?200:1000});')
gv('fb.tabelle',F1+'var x=xs[i]; return AB.satz(x<=n0?"So lange kostet alles "+p1+" € pro Einheit.":AB.nah(V[i],p1*x)?"Teuer sind nur die ersten "+n0+". Danach kostet jede weitere Einheit nur "+p2+" €.":AB.nah(V[i],p2*x)?"Die ersten "+n0+" kosten mehr, nämlich je "+p1+" €.":AB.nah(V[i],p1*n0+p2*x)?"Die ersten "+n0+" sind hier doppelt gezählt.":"Teil auf: die ersten "+n0+" zu je "+p1+" €"+(x-n0>1?", die übrigen "+(x-n0)+" zu je ":" und eine weitere zu ")+p2+" €.");')
LEER='if((parseMenge(roh[0],true)||[1]).length===0) return AB.satz("Denk dir die waagrechte Linie dazu, die zur rechten Seite gehört. Trifft sie die Parabel?"); '
gv('qg.grafisch',LEER+'var E=[{a:p.a,b:0,c:p.c-p.d,L:[-p.r,p.r]}]; '+LM%'E[i].a*x*x+E[i].c')
INDI=F1+'var v=V[0]; if(v<=0) return AB.satz("Eine Dauer ist immer länger als 0."); return AB.satz(%s);'
lm('fb.indirekt',INDI%'AB.nah(v,y1*x2/x1)?"So wäre es direkt proportional: "+(x2>x1?"mehr Leute, mehr Zeit":"weniger Leute, weniger Zeit")+". Hier ist es umgekehrt.":"Mach die Probe: "+x1+" · "+y1+" sind "+k+" Arbeitsstunden, bei dir wären es "+x2+" · "+AB.D(num(v))+" = "+AB.z(x2*v)+"."')
lm('fb.indirekt',INDI%'AB.nah(v,s/v1*v2/v1)?"So wäre es direkt proportional. "+(v2>v1?"Schneller":"Langsamer")+" heißt aber "+(v2>v1?"kürzer":"länger")+".":"Mach die Probe: Mit "+v2+" km/h kommt man in "+AB.D(num(v)+" h")+" "+AB.z(v2*v)+" km weit. Die Strecke ist aber "+v1+" · "+num(s/v1)+" = "+s+" km lang."',2)

# ---------- Die festen Aufgaben: die ersten, die man in einer Etappe sieht ----------
def fest(id,js,f=0):
    """js für die Aufgabe T("id", …); f: nur bei falschen Zahlen, i ist das erste falsche Feld"""
    a='T("'+id+'",'; assert p.t.count(a)==1,(id,p.t.count(a)); i=p.t.index(a); j=p.t.index('fmt:"input",',i); assert not 0<p.t.find('\nT("',i+5)<j,id
    p.t=p.t[:j]+'bild:function(V,roh){ '+(F1 if f else '')+js+' },'+p.t[j:]; p.n+=1
ALLE='if(!V.every(isFinite)) return null; '
S=lambda s:'return AB.satz(%s);'%s
# Zahlen und Terme
fest('z9',JS['zm.per2bruch']); fest('z10','var L=1/3, H=.5, lo=[1,3], hi=[1,2]; '+JS['zm.zwischen']); fest('zx11','return AB.zwischen(V[0],Math.SQRT2,Math.sqrt(3),"√2","√3");')
fest('t2','var a=3, b=-5, c=0, xs=[0,-2,3]; '+JS['te.wert'])
fest('t4','var x=TE.same(roh[0]||"","-8t",["s","t"]).ok, y=TE.same(roh[1]||"","2x - 9").ok; if(x||y) return AB.satz("Das Minus vor der Klammer gilt für alles, was darin steht, also auch für "+(x?"−5t":"−7")+". Minus mal Minus ist Plus."); return AB.terme(roh,this.fields);')
fest('t5','if(TE.same(roh[0]||"","x^2 + 6").ok) return AB.flaeche("x",3,"x",2,"x²",6,"fehlt","fehlt","Das Rechteck besteht aus vier Teilen. Die beiden goldenen fehlen bei dir."); return AB.terme(roh,this.fields);')
fest('t6','if(TE.same(roh[0]||"","6x - 4").ok) return AB.satz("Die 3 gehört zu beiden Summanden in der Klammer, auch zur 4."); if(TE.same(roh[1]||"","-2x - 10").ok) return AB.satz("−2 · (−5) ist positiv: Minus mal Minus ist Plus."); if(TE.same(roh[2]||"","13x + 1").ok) return AB.satz("Das Minus vor der 3 gilt für die ganze Klammer, also auch für 3x."); return AB.terme(roh,this.fields);')
fest('t7','if(TE.same(roh[0]||"","4x^2 + 81y^2",["x","y"]).ok) return AB.flaeche("2x","9y","2x","9y","4x²","81y²","fehlt","fehlt","(2x + 9y)² ist die Fläche eines Quadrats mit der Seite 2x + 9y. Deine beiden Teile sind die blauen Felder, die goldenen fehlen."); if(TE.same(roh[1]||"","49x^2 + 4").ok||TE.same(roh[1]||"","49x^2 - 4").ok) return AB.satz("(7x − 2)² heißt (7x − 2) · (7x − 2). Dabei entstehen auch gemischte Produkte."); return AB.terme(roh,this.fields);')
fest('t8','for(var i=0;i<4;i++){ var al=i<2?["x","y"]:["a","b"], Q, w; if(TE.same(roh[i]||"",this.fields[i].r,al).ok) continue; Q=AB.lies(roh[i]||"",al); w=Q?Q(i<2?{x:1,y:1}:{a:2,b:1}):NaN; if(!isFinite(w)) continue; return AB.satz(!i?"2 · x · ① muss 6xy ergeben. Setz zur Probe x = 1 und y = 1 ein: Verlangt ist 6, mit "+AB.D("deinem Eintrag")+" kommt "+AB.z(2*w)+" heraus.":i===1?"② ist das Quadrat von ①, und zwar von allem, was dort steht.":i===2?"③ zum Quadrat muss 16a⁴ ergeben. Setz zur Probe a = 2 ein: Verlangt ist 256, mit "+AB.D("deinem Eintrag")+" kommt "+AB.z(w*w)+" heraus.":"④ ist das doppelte Produkt aus ③ und 3b³."); } return null;')
fest('t9','for(var i=0;i<2;i++){ var al=i?["e"]:["x"], P=AB.lies(i?"12e^2 - 16e + 4":"9x^2 - 36x",al), Q=AB.lies(roh[i]||"",al), r=P&&Q&&AB.term(P,(function(k,q){ return function(e){ return k?4*q(e):9*e.x*q(e); }; })(i,Q),0,null,(i?"4":"9x")+" · Klammer",al[0]); if(r) return r; } return !isFinite(V[2])||AB.nah(V[2],5,1e-6)?null:AB.satz(AB.nah(V[2],25)?"Im Kästchen steht die Zahl, deren Quadrat 25 ist.":"Multipliziere zur Probe aus: Mit "+AB.D(num(V[2]))+" entsteht 9x² − "+AB.z(V[2]*V[2])+". Verlangt ist 9x² − 25.");')
fest('t13','return AB.probe(roh[0],{x:6},18,"Nimm zur Probe x = 6: Das Rechteck ist 7 lang und 2 breit, der Umfang ist 18")||AB.probe(roh[1],{x:6},14,"Nimm zur Probe x = 6: Das Rechteck ist 7 lang und 2 breit, der Flächeninhalt ist 14");')
fest('tx4','return AB.probe(roh[0],{e:2,k:3,t:40},140,"Nimm zur Probe 2 Erwachsene, 3 Kinder und 40 € für den Tagesskipass: Das kostet 2 · 40 € + 3 · 20 € = 140 €")||AB.probe(roh[1],{p:24,n:8},4,"Nimm zur Probe 24 € und 8 Personen: Zahlen müssen nur 6, jede also 4 €");')
fest('tx7','return AB.probe(roh[0],{x:200,y:6,a:2},24,"Nimm zur Probe 200 km, 6 Liter auf 100 km und 2 € pro Liter: Das sind 12 Liter, also 24 €");')
# Prozente
fest('p2','var rows=[{g:1000,p:15,up:true},{g:500,p:10,up:false},{g:1200,p:25,up:false},{g:800,p:10,up:true}]; '+JS['pz.aendern'])
fest('p5','if(i===1) return AB.satz(AB.nah(V[1],5)?"So viele sind es weniger. Gefragt ist, wie viele es heuer sind.":AB.nah(V[1],40)?"10 % von 50 sind nicht 10.":V[1]>50?"Heuer sind es weniger, nicht mehr.":"Rechne zuerst aus, wie viele Anmeldungen 10 % von 50 sind."); return AB.neuwert(V[i],i?800:75000,20,true);',1)
fest('p7','return i?AB.satz(AB.nah(V[1],2.62,.01)?"Das sind 4 % von 65,60 €. Die 65,60 € sind aber selbst schon die 4 %.":AB.nah(V[1],1705.6)?"Das ist der neue Preis. Gefragt ist der ursprüngliche.":"Mach die Probe: 4 % von "+AB.D(AB.geld(V[1])+" €")+" sind "+AB.geld(V[1]*.04)+" €. Der Preis stieg aber um 65,60 €."):AB.grundwert(V[0],12,true,201.6);',1)
fest('p8','return AB.satz(!i&&(AB.nah(V[0],.9)||AB.nah(V[0],1.1))||i&&AB.nah(V[1],10)?"Die Prozente darf man nicht zusammenzählen. Nimm 100 €: Zuerst werden es 80 €, und die 10 % beziehen sich dann auf diese 80 €.":i?AB.nah(V[1],88)?"So viel Prozent sind noch da. Gefragt ist, wie viel weggefallen ist.":"Nimm 100 € und rechne beide Schritte. Wie viel fehlt am Ende auf 100 €?":AB.nah(V[0],1.32)?"Gesunken heißt: Der erste Faktor ist kleiner als 1.":"Nimm 100 € und rechne beide Schritte. Wie viel ist am Ende noch da?");',1)
fest('p13','return AB.satz(i?AB.nah(V[1],540000)?"So viel ist es in einem Monat. Ein Quartal hat drei.":"Rechne zuerst einen Monat: Wie viele Stifte kosten 0,75 € und wie viele 0,25 €?":"Mach die Probe: 95 % + 3 % + "+AB.D(num(V[0])+" %")+" sind "+num(98+V[0])+" %. Zusammen müssen es 100 % sein.");',1)
fest('px3','return AB.probe(roh[0],{p:200,r:10,s:20},176,"Nimm zur Probe p = 200, r = 10 und s = 20: Zuerst werden es 220 €, dann gehen davon 20 % weg, es bleiben 176 €");')
fest('px5','return AB.probe(roh[0],{x:1000},733.2,"Nimm zur Probe x = 1000: 780 sind angemeldet, 6 % davon fallen aus, es fahren 733,2 mit");')
fest('px7','return AB.probe(roh[0],{K:1000},1050.2838,"Nimm zur Probe K = 1000 €: Nach zwei Jahren sind es 1040,40 €, nach dem dritten rund 1050,28 €");')
# Funktionen
fest('f3','if(i===3) return AB.satz(AB.nah(V[3],-9.5)?"Du hast −9 für x eingesetzt. −9 ist aber schon der Funktionswert, gesucht ist das x dazu.":"Mach die Probe: f("+num(V[3])+") ist "+num(V[3]/2-5)+". Herauskommen soll −9."); var x=[-20,0,4][i]; return AB.satz(x&&AB.nah(V[i],-x/2-5)?"Schau auf das Vorzeichen: Die Hälfte von "+num(x)+" ist "+num(x/2)+".":x&&AB.nah(V[i],x/2)?"Das ist erst die Hälfte von "+num(x)+". Davon gehen noch 5 weg.":AB.nah(V[i],x/2+5)?"5 wird abgezogen, nicht addiert.":"Setz "+num(x)+" für x ein: zuerst halbieren, dann 5 abziehen.");',1)
fest('f5','if(i<3) return AB.stelle(F5,[-2,3,0][i],[3,2,1][i],V[i]); var y=polyF(F5)(V[3]); return AB.satz(V[3]<0&&Math.abs(y)<.35?"Dort ist die andere Nullstelle. Gefragt ist die größere der beiden.":isFinite(y)?"An der Stelle "+AB.D(num(V[3]))+" liegt der Graph auf der Höhe "+AB.z(y)+". Bei einer Nullstelle trifft er die x-Achse.":"An dieser Stelle gibt es im Bild gar keinen Graphen.");',1)
fest('f11','if(i<2) return AB.nullst(i?-.5:2,i?3:-8,V[i]); return AB.satz(AB.nah(V[2],2)&&AB.nah(V[3],-2)?"Beide Zahlen stimmen, sie sind nur vertauscht: Negative Zahlen sind kleiner als positive.":AB.nah(V[i]*V[i],4)?"Diese Zahl ist eine Nullstelle, gefragt ist hier aber die "+(i===2?"kleinere":"größere")+".":"Mach die Probe: h("+AB.D(num(V[i]))+") ist "+AB.z(V[i]*V[i]-4)+". An einer Nullstelle kommt 0 heraus.");',1)
fest('fx3','var v=[160,230,290,350][i], d=V[i]-v, n=i===3?2:1; return AB.satz(d<=0&&V[i]!==70?"Die Gesamtmiete wird mit jedem Tag mehr. "+["M(3)","M(4)","M(5)","M(7)"][i]+" muss also größer als "+num(v)+" sein.":!i&&AB.nah(V[0],70)?"So viel kostet der dritte Tag allein. M(3) ist die Miete für alle drei Tage.":!i&&AB.nah(V[0],210)?"Die ersten zwei Tage kosten weiterhin 80 € pro Tag, erst der dritte ist billiger.":"Für "+["den dritten Tag","den vierten Tag","den fünften Tag","den sechsten und siebenten Tag"][i]+" verlangst du "+AB.D(num(d)+" €")+(n>1?" zusammen":"")+". Jeder Tag kostet um 10 € weniger als der vorige, aber keiner weniger als 60 €.");',1)
fest('l2','var j=i>>1, n="fgh".charAt(j), k=[-7,-3,.5][j], d=[.5,4,0][j]; return AB.satz(AB.nah(V[2*j],d)&&AB.nah(V[2*j+1],k)?"Die beiden Zahlen von "+n+" sind vertauscht. k ist die Zahl, die mit x multipliziert wird.":i===4&&AB.nah(V[4],2)?"x durch 2 ist dasselbe wie x mal ein halb. Diese Zahl ist k.":i===5?"Bei h steht keine Zahl ohne x. Welcher Wert passt dann zu d?":i%2===0&&k<0&&AB.nah(V[i],-k)?"Das Minus vor "+num(-k)+"x gehört zu k dazu.":"k ist die Zahl, die mit x multipliziert wird, d steht allein.");',1)
fest('l3',ALLE+'return AB.abgelesen(V[0],V[1],.5,1);'); fest('l7',ALLE+'return AB.gerade(V[0],V[1],[[-4,1,"A"],[2,-2,"B"]]);')
fest('l11','return i===1?AB.nullst(-.25,1.5,V[1]):AB.satz(i?AB.nah(V[2],1)?"−0,25 · (−2) ist positiv: Minus mal Minus ist Plus.":"Setz −2 für x ein. Achte auf das Vorzeichen von −0,25 · (−2).":AB.nah(V[0],6)?"Das ist die Nullstelle, sie liegt auf der x-Achse.":"Auf der y-Achse ist x = 0. Setz 0 für x ein.");',1)
fest('l12',ALLE+'var r=AB.gerade(V[0],V[1],[[5,10.9,"(5 | 10,90)"],[20,32.2,"(20 | 32,20)"]]); r.s=r.s.replace("am d.","am b."); return r;'); fest('lx3',ALLE+'return AB.gerade(V[0],V[1],[[0,40,"(0 | 40)"],[8,0,"(8 | 0)"]]);')
GER='var Q=AB.lies(roh[0]||"",["%s"]), d=Q?Q({%s:0}):NaN, k=Q?Q({%s:1})-d:NaN; if(!isFinite(k)||!AB.nah(Q({%s:3}),3*k+d,1e-6)) return null; '
fest('lx2',GER%(('x',)*4)+'return AB.gerade(k,d,[[2,8,"P"],[4,4,"Q"]]);'); fest('lx19',GER%(('t',)*4)+'return AB.gerade(k,d,[[0,10,"(0 | 10)"],[120,4,"(120 | 4)"]]);')
fest('lx5','return AB.probe(roh[0],{a:1,b:2},-2,"Nimm zur Probe a = 1 und b = 2: Die Punkte sind dann (1 | 2) und (5 | −6), die Steigung ist −8 : 4 = −2");')
fest('lx7','if(AB.nah(Math.abs(V[0]),3)) return AB.satz("3 steht zwar bei x, aber y ist noch mit 5 multipliziert. Bring die Gleichung zuerst auf die Form y = k · x + d."); return AB.abgelesen(V[0],3,-.6,3);',1)
fest('lx11',GER%(('x',)*4)+'return AB.nah(d,1,1e-6)?AB.nah(k,-2,1e-6)?null:AB.satz("Mach die Probe: Geht x um 2 weiter, ändert sich "+AB.D("dein f(x)")+" um "+AB.z(2*k)+". Verlangt ist −4."):AB.satz("Mach die Probe: f(0) ist bei dir "+AB.z(d)+", verlangt ist 1.");')
fest('lx13','return AB.satz("Unter dem Bruchstrich muss die Strecke von a bis 5 stehen. Von "+AB.D(num(V[0]))+" bis 5 sind es "+num(5-V[0])+", dort steht aber 2.");',1)
fest('lx17','return AB.satz(!V[0]?"Bei x = 0 müsste auch der Funktionswert 0 sein.":"Bei direkter Proportionalität ist y : x überall gleich. In B ist das 16 : 12 ≈ 1,33, in A wäre es mit "+AB.D(num(V[0]))+" aber 6 : "+(V[0]<0?"("+num(V[0])+")":num(V[0]))+(AB.nah(6/V[0],+(6/V[0]).toFixed(2),1e-9)?" = ":" ≈ ")+AB.z(6/V[0])+".");',1)
# Mengen und Intervalle
for x in ('m2','m10'): fest(x,'var fs=this.fields; '+JS['mg.aufz'])
fest('m6','return !i?AB.vonbis(V[0],5,23):AB.satz(i>1?"In {0} steht eine Zahl, nämlich 0. Leer wäre nur { }.":AB.nah(V[1],20)?"So viele natürliche Zahlen gibt es unter 20, gerade und ungerade zusammen.":"Schreib Anfang und Ende auf: 1, 3, 5, …, 19. Wie viele sind das?");',1)
fest('m12','var a=-3, b=4, ls=true, hs=false, gs=[["ℕ",GMN.N.f],["ℤ",GMN.Z.f],["ℕ_g",GMN.Ng.f]]; '+ZAEHL,1)
fest('mx6',S('AB.nah(V[0],11)?"9 ist kleiner als 10 und gehört nicht dazu.":"Das erste Element ist 18, das letzte 99. Geh in Schritten von 9 und zähl beide mit."'),1); fest('mx7',JS['mg.bauen'])
for x in ('i1','i6'): fest(x,'var L=this.fields.map(function(f){ return f.r; }); '+JS['iv.lesen' if x=='i1' else 'iv.text'])
fest('i8',JS['iv.grund']); fest('i9','var fs=this.fields; '+JS['iv.runden'])
sch=JS['iv.schnitt']; assert sch.count('return i?(w?')==1 and sch.count('var W=')==1
fest('i12','var fs=this.fields; '+sch.replace('return i?(w?','return i===1?(w?').replace('var W=','var A=i<2?IV(-2,5,false,true):IV(-INF,3,true,false), B=i<2?IV(1,8,true,false):IV(0,6,false,true), W='))
fest('ix6','var fs=this.fields, A=IV(-4,2,false,false), B=IV(0,6,true,true); '+sch); fest('ix7',FEHLER%('16.6','Länge und Breite können beide um 0,05 cm abweichen, und beide kommen im Umfang zweimal vor.'))
fest('v3',r'var A=[1,2,3,4,5], B=[4,5,6,7], ex=["A ∩ B","A ∪ B","A \\ B","B \\ A"]; '+JS['vn.ablesen']); fest('v13','var A=[2,4,6,8,10], B=[1,2,3,4], ex=["A\'","(A ∪ B)\'","A\' ∩ B"]; '+JS['vn.ablesen'])
fest('v6','var c={A:"Volleyball",B:"Basketball",a:"Volleyball",b:"Basketball",v:"spielen"}, A=18, B=14, none=5, tot=30, both=7, ob=7; '+JS['vn.add'])
fest('v11','return AB.feld3(V[i],SPORT,["eins","zwei+","alle","F"][i]);',1)
fest('vx7','return AB.nah(V[0],-15)?AB.kreise("11","2×","70 + 65 ist mehr als 120: Wer beides isst, wird dabei doppelt gezählt.",{a:"Fleisch",b:"Gemüse",mitte:1,f:"ziel"}):AB.satz(AB.nah(V[0],105)?"So viele essen mindestens eines von beiden. Gefragt sind die anderen.":"Rechne zuerst aus, wie viele mindestens eines essen: In 70 + 65 sind die 30, die beides essen, doppelt gezählt.");',1)
# Quadratische Funktionen und Gleichungen
fest('q2',JS['qf.param']); fest('q6',JS['qf.c']); fest('q3','var w={a:2,c:-3,xs:[0,2,-2,.5]}; '+JS['qf.wert']); fest('q12','var w={a:-1,c:4,xs:[-3,-1,0,2]}; '+JS['qf.wert'])
fest('q8',ALLE+'return AB.parabel(V[0],V[1],-.5,3);'); fest('qx6',ALLE+'return AB.durch(function(x){ return V[1]*x*x+V[0]; },[[0,-2,"P"],[2,6,"Q"]],"Parabel");')
fest('q13','return i<2?AB.brems(0,V[i],i?100:50,2):AB.brems(1,V[2],50,2);',1); fest('qx8','return i?AB.fall(1,V[i],80,3,i===1?1:3):AB.fall(0,V[0],80,3,3);',1)
G2=lambda L:'var E=['+','.join('{a:%s,b:%s,c:%s,L:%s}'%x for x in L)+']; '+LM%'E[i].a*x*x+E[i].b*x+E[i].c'
fest('e2',G2([(1,0,-49,'[-7,7]'),(1,0,-16,'[-4,4]'),(3,0,-27,'[-3,3]')])); fest('e5',G2([(1,-5,0,'[0,5]'),(1,3,0,'[-3,0]')])); fest('e6',LEER+G2([(1,0,-4,'[-2,2]')]))
fest('e7',G2([(2,0,-50,'[-5,5]'),(5,0,20,'[]'),(-3,0,12,'[-2,2]'),(4,0,0,'[0]')])); fest('e8',G2([(2,-8,0,'[0,4]'),(3,12,0,'[-4,0]'),(-1,6,0,'[0,6]')])); fest('ex6',G2([(.5,0,-32,'[-8,8]'),(-2,0,-8,'[]'),(1,0,-2.25,'[-1.5,1.5]')]))
fest('e12','var r=6, s=7, q=2, k=2; '+JS['qg.aufstellen']); fest('e14','var a=3, b=-5, r1=4, r2=5; '+JS['qg.vieta'])
fest('e13','return AB.wurzelprobe(i?"radius":"seite",i?50:144,V[i],0);',1); fest('ex8','return AB.wurzelprobe("fall",45,V[i],i?22.5:0);',1)
p.aus()
