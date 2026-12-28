# Vierter Umbau der 5. Klasse (28.12.2026): Im Übungsteil wird eine falsche Antwort gezeichnet oder eingesetzt. Läuft nach p5c.py.
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
Q=os.path.dirname(os.path.abspath(__file__))+'/../'; lies=lambda n: open(Q+n,encoding='utf8').read()
p=P(sys.argv[1] if len(sys.argv)>1 else '/home/claude/portal/repos/mathematik_5kl/index.html')
if 'var AB=(function(){' in p.t: raise SystemExit('schon umgebaut')
# Motor: Das Bild kommt unter die Rückmeldung, nach dem ersten und nach dem zweiten falschen Versuch, auch in der Auswertung der Probeschularbeit
p.e('function taskCard(sp,cx){',lies('antwortbild.js')+lies('antwortbild2.js')+'function taskCard(sp,cx){')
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
def lm(id,js,nr=1):
    """wie bild(), aber auch für Terme, Mengen, Intervalle und halb ausgefüllte Aufgaben; nr: die wievielte Fassung der Aufgabe"""
    a='G("'+id+'",'; i=p.t.index(a); k=p.t.find('\nG("',i+5); k=k if k>0 else len(p.t); j=i; assert p.t.count(a)==1,id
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
p.aus()
