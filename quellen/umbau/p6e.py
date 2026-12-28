# Fünfter Umbau der 6. Klasse (28.12.2026): Im Liniennetz wird eine falsche Antwort gezeichnet oder eingesetzt. Läuft nach p6d.py.
import sys,base64,gzip,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
Q=os.path.dirname(os.path.abspath(__file__))+'/../'; lies=lambda n: open(Q+n,encoding='utf8').read()
p=P(sys.argv[1] if len(sys.argv)>1 else '/home/claude/portal/repos/mathematik_6Kl/mathematik6.html')
m=re.search(r'(<script type="application/octet-stream" id="om-lin">)([^<]+)(<)',p.t); q=P.__new__(P); q.pfad='om-lin'; q.n=0; q.t=gzip.decompress(base64.b64decode(m[2])).decode()
if 'var AB=(function(){' in q.t: raise SystemExit('schon umgebaut')

# Motor: Das Bild kommt unter die Rückmeldung, nach dem ersten und zweiten falschen Versuch, auch in der Auswertung der Probeschularbeit
q.e('function taskCard(sp,cx){',lies('antwortbild.js')+lies('antwortbild2.js')+lies('antwortbild3.js')+'function taskCard(sp,cx){')
q.e('right.append(acts,hints,fb);\n  card.append(post,solHost);','''var bildb=h("div",{});
  /* sp.bild(V, roh): V sind die eingegebenen Zahlen, roh die Eingaben als Text */
  function zeigBild(roh,ok){ var r=null, V; if(sp.bild&&roh&&roh.length){ V=roh.map(zvZahl); try{ r=AB.el(AB.ehrlich(sp,V,roh,ok)); }catch(e){ if(window.console) console.error(cx.kind,e); } } clr(bildb); if(r){ AB.platz(bildb,left,right); bildb.append(r); } return !!r; }
  right.append(acts,hints,fb,bildb);
  card.append(post,solHost);''')
q.e('function zvOK(sp){','function dtKurz(t){ var p=/^(Eine der beiden Zahlen stimmt schon\\. |Nur eine Zahl stimmt noch nicht\\. )/.exec(t), r=p?t.slice(p[0].length):t; return (p?p[0]:"")+(/^(Beide Zahlen stimmen|Die Beträge stimmen|Der Betrag stimmt|Das ist genau)/.test(r)?r:""); }\nfunction zvOK(sp){')
q.e('if(!dt&&!tipN&&tips.length) tipB.click();','var mb=zeigBild(zv.v); if(mb) dt=dtKurz(dt); if(!dt&&!tipN&&tips.length&&!mb) tipB.click();')
q.e('(dt&&zm.indexOf("Eingaben")<0?"":zm)','(dt&&(zm.indexOf("Eingaben")<0||/^(Eine der beiden|Nur eine Zahl)/.test(dt))?"":zm)')
q.e('solved=res.ok; if(spaet) spaet.auf();','solved=res.ok; if(spaet) spaet.auf(); if(R.rows&&(!res.ok||bildb.firstChild)) zeigBild(R.rows.map(function(o){ return o.inp.value; }),res.ok);')
j=q.t.index('.fb.zv'); i=q.t.rindex('\n',0,j)+1; q.t=q.t[:i]+lies('antwortbild.css').replace('var(--ui','var(--ff-ui')+q.t[i:]; q.n+=1
q.e('margin-right:auto;white-space:nowrap}','margin-right:auto;white-space:nowrap;min-width:0;overflow:hidden;text-overflow:ellipsis}\n.topbar .zoom,.topbar .btn{flex:none}')   # am Handy war „Linien“ rechts abgeschnitten

# Rückmeldung und Bild liegen am iPad oft unter dem Fensterrand: hinscrollen, aber nur nach dem Tippen auf „Auswerten“
q.e('if(cx.onNext) cx.onNext(); } else evaluate(); },"prim")','if(cx.onNext) cx.onNext(); } else{ evaluate(); AB.sicht(fb,bildb); } },"prim")')
def setz(fn,js,nr=1):
    """fn: Name der Funktion (mkVab) oder der Aufgabenart (ex.param); nr: die wievielte Fassung darin"""
    a='function '+fn+'(' if 'function '+fn+'(' in q.t else 'G("'+fn+'",'; assert q.t.count(a)==1,(fn,q.t.count(a)); i=q.t.index(a); k=min(x for x in (q.t.find('\nfunction ',i+5),q.t.find('\nG("',i+5),len(q.t)) if x>0); j=i
    for _ in range(nr): j=q.t.index('fmt:"input",',j+1); assert j<k,(fn,nr)
    q.t=q.t[:j]+'bild:function(V,roh){ '+js+' },'+q.t[j:]; q.n+=1
def alle(fn,js,nr=1): setz(fn,'if(!V.every(isFinite)) return null; '+js,nr)      # nur mit vollständigen Eingaben
def falsch(fn,js,nr=1): setz(fn,'var i=AB.erste(V,this.fields); if(i<0) return null; '+js,nr)   # i: erstes falsches Feld

# Kleine Fehler in den Angaben
q.e('return k<0?num(Number(v.toFixed(-k+1))):num(Math.round(v)); }','return k<0?num(v,-k+1).replace(/0+$/,""):num(+v.toFixed(6)); }')   # 1,1 · 10⁻⁶ erschien als 0,000001
q.e('vergehen etwa 12,4 Stunden. Ein Modell ist ','vergehen etwa 12,4 Stunden, und bei "+M("t = 0")+" steigt das Wasser. Ein Modell ist ')   # sonst wäre auch ein negatives a richtig
q.e('q:"Die "+c.n+" betrug "','q:(/^Preis/.test(c.n)?"Der ":"Die ")+c.n+" betrug "')
q.e('q:"Die "+c.n+" änderte sich von "','q:(/^Preis/.test(c.n)?"Der ":"Die ")+c.n+" änderte sich von "'); q.e('Um wie viel Prozent hat sie sich geändert? Gib bei','Um wie viel Prozent ist das eine Änderung? Gib bei')
q.e('Ohne Karte kostet jeder "+K[1]','Ohne Karte kostet "+(K[1]==="Fahrt"?"jede ":"jeder ")+K[1]')
q.e('€ pro kg) mit "+K[1]+" (','€ pro kg) mit "+K[1].replace("Erdnüsse","Erdnüssen")+" (')

# Funktionen
alle('fu.nullb','return AB.nullkurve(function(x){ return a*x*x+b*x; },V,[lo,hi]);')
falsch('mkWert','return AB.quadrat(V[i],c[0],c[1],c[2],i?x2:x1);')
falsch('mkArg','var y=k*V[0]+d; return AB.satz(AB.nah(V[0],k*w+d)?"Du hast "+num(w)+" für x eingesetzt. "+num(w)+" ist aber schon der Funktionswert, gesucht ist das x dazu.":"Mach die Probe: f("+num(V[0])+") ist "+num(y)+". Herauskommen soll "+num(w)+".");')
VERK='if(AB.nah(V[0],g(f(n)))&&AB.nah(V[1],f(g(n)))&&f(g(n))!==g(f(n))) return AB.satz("Die beiden Ergebnisse sind vertauscht. Bei f(g("+num(n)+")) kommt "+num(n)+" zuerst in g, denn man rechnet von innen nach außen."); if(AB.nah(V[0],f(n)*g(n))&&f(n)*g(n)!==f(g(n))) return AB.satz("Du hast f("+num(n)+") und g("+num(n)+") multipliziert. Beim Verketten kommt das Ergebnis von g in f hinein."); var P=AB.lies(this.fields[2].r,["x"]), Q=AB.lies(roh[2]||"",["x"]); return P&&Q&&AB.nah(V[0],f(g(n)))&&AB.nah(V[1],g(f(n)))&&AB.term(P,Q)||null;'
setz('fu.verk',VERK)

# Änderungsmaße
ABSO='var d=b-a; return i===0?AB.satz(AB.nah(V[0],-d)?"Die Größe stimmt. Der Wert ist aber "+(d>0?"gestiegen":"gesunken")+", also gehört das andere Vorzeichen hin.":"Mach die Probe: "+num(a)+" "+(V[0]<0?"minus ":"plus ")+num(Math.abs(V[0]))+" ist "+num(a+V[0])+". Am Ende waren es aber "+num(b)+"."):i===1?AB.satz(AB.nah(V[1],d)?"Das ist die Änderung im ganzen Zeitraum. Gefragt ist die Änderung pro Jahr.":"Mach die Probe: "+n+" Jahre lang "+num(V[1])+" ergibt zusammen "+num(n*V[1])+". Die ganze Änderung ist aber "+num(d)+"."):AB.relativ(V[2],a,b,c.u);'
falsch('am.abs',ABSO)
falsch('am.rel','return AB.relativ(V[0],a,b,c.u);')
alle('am.mar','return AB.sekante(xs,ys,i1,i2,V[0]);')
alle('am.dq','return AB.dqpunkt(x1,y1,x2,r,V[0]);')
falsch('am.dq','var b=V[0], y=(b-m)*(b-m)+a, w=ys[s]; return AB.satz(b<=xs[s]?"b muss größer als "+num(xs[s])+" sein, das Intervall beginnt ja dort.":AB.nah(b,m)?"Bei "+num(m)+" ist der kleinste Wert. Die mittlere Änderungsrate ist aber null, wenn an beiden Rändern derselbe Wert steht.":"Mach die Probe: f("+num(b)+") ist "+num(y)+", f("+num(xs[s])+") ist "+num(w)+". Bei der Änderungsrate null müssen beide Werte gleich sein.");',2)

# Potenzen
SCI='return AB.satz("Rechne zurück: "+AB.D(num(f[i].a)+" · 10<sup>"+num(V[i])+"</sup>")+(Math.round(V[i])!==V[i]||Math.abs(V[i])>12?" ist keine glatte Kommaverschiebung.":" ist "+dec(f[i].a,V[i])+". Gegeben ist "+dec(f[i].a,f[i].k)+"."));'
falsch('po.sci',SCI)
MWF='var s=ps.reduce(function(x,y){ return x+y; },0)/n, w=Math.pow(1+V[0]/100,n); return AB.satz((AB.nah(V[0],s,.02)?"Das ist der Durchschnitt der Prozentzahlen. ":"")+"Mach die Probe: "+n+"-mal "+AB.D((V[0]<0?"−":"+")+num(Math.abs(V[0]))+" %")+" ergibt zusammen den Faktor "+num(w,4)+". Wirklich war er "+num(F,4)+".");'
falsch('po.mwf',MWF)

# Potenzfunktionen
alle('pf.param','return AB.parabel(V[0],V[1],a,b);')
setz('pf.indir','return AB.indir(AB.lies(roh[0]||"",[c.v]),c.v,c.c?1:a,c.c?C:b)||(isFinite(V[1])&&!AB.nah(V[1],C/x2)?AB.rechteck(c.c?1:a,c.c?C:b,x2,V[1]):null);')

# Exponentialfunktionen
alle('ex.param','return AB.expo(V[0],V[1],c,k,r4(c*Math.pow(a,k)));')
falsch('ex.wert','return AB.wachstum(c,a,i+2,V[i],{d:.0006});')
HWZ='return i?AB.zeitpunkt(m0,Math.pow(.5,1/T),m0/Math.pow(2,k),V[1],"Stunden"):AB.nah(V[0],m0/n)?AB.satz("Du hast durch "+n+" dividiert. In jeder Halbwertszeit halbiert sich aber, was gerade noch da ist: "+num(m0)+", "+num(m0/2)+", "+num(m0/4)+" …"):AB.nah(V[0],m0/(2*n))?AB.satz("Du hast durch "+(2*n)+" dividiert. Es wird aber "+n+"-mal hintereinander halbiert: "+num(m0)+", "+num(m0/2)+", "+num(m0/4)+" …"):AB.wachstum(m0,.5,n,V[0]);'
falsch('ex.hwz',HWZ)
VDZ='return i?AB.zeitpunkt(N0,Math.pow(2,1/D),N0*Math.pow(2,k2),V[1],"Minuten"):AB.nah(V[0],N0*2*n2)?AB.satz("Du hast mit "+(2*n2)+" multipliziert. Es wird aber "+n2+"-mal hintereinander verdoppelt: "+num(N0)+", "+num(2*N0)+", "+num(4*N0)+" …"):AB.wachstum(N0,2,n2,V[0]);'
falsch('ex.hwz',VDZ,2)
falsch('ex.anw','return i?AB.wachstum(c,a,n,V[1]):AB.faktor(V[0],p,!b.dn);')
falsch('ex.mod','return i?AB.wachstum(v0,q,n,V[1],{ein:"einer Woche"}):AB.expo(v0,V[0],v0,1,v1);')
falsch('mkEw','return AB.wachstum(b.c,Math.exp(b.l),i?b.x2:b.x1,V[i]);')
falsch('mkEla','return i?AB.nah(V[1],a*100,.02)?AB.satz("So viel ist am Ende noch da oder schon da. Gefragt ist nur die Änderung."):null:Math.abs(V[0]-1-b.l)<3e-5?AB.satz("1 "+(b.l<0?"− ":"+ ")+num(Math.abs(b.l))+" kommt nahe heran, der genaue Faktor ist aber e hoch "+num(b.l)+"."):Math.abs(V[0]-Math.exp(-b.l))<3e-5?AB.satz("Das ist e hoch "+num(-b.l)+". Schau auf das Vorzeichen in der Hochzahl."):null;')
alle('mkEwann','return AB.zeitpunkt(b.c,Math.exp(b.l),b.g,V[0],b.us);')
falsch('mkEinh','return AB.wachstum(b.c,b.a,i?b.q2[0]:q1,V[i],{d:tolOf(b.d)});')
falsch('mkHwa','return i?AB.nah(V[1],a*100,.02)?AB.satz(b.h?"Das ist, was pro "+b.u+" übrig bleibt. Gefragt ist die Abnahme.":"Das ist der Faktor in Prozent. Gefragt ist nur, was dazukommt."):null:Math.abs(V[0]-1-(g-1)/b.T)<3e-5?AB.satz("Du hast gleichmäßig aufgeteilt. Mach die Probe: "+AB.D(num(V[0]))+" hoch "+num(b.T)+" ist "+num(Math.pow(V[0],b.T),4)+", es müssen "+num(g)+" sein."):AB.teilfaktor(V[0],b.T,g);')
alle('mkWann','return AB.zeitpunkt(b.c,b.a,b.g,V[0],b.us);')
falsch('mkZeit','return i?null:AB.teilfaktor(V[0],b.k,b.a);')

# Logarithmus
LGW='var w=c[i], B=w[0]==="e"?Math.E:w[0], A=w[1]==="e^3"?Math.pow(Math.E,3):w[1]==="{1/e}"?1/Math.E:w[1], y=Math.pow(B,V[i]); return typeof w[0]==="string"||w[1]===Math.SQRT2?AB.satz("Frag dich: "+(w[0]==="e"?"e":num(w[0]))+" hoch wie viel ergibt das Argument?"):AB.satz("Mach die Probe: "+num(w[0])+AB.D("<sup>"+num(V[i])+"</sup>")+" ist "+AB.dez(y)+". Im Logarithmus steht aber "+AB.dez(A)+".");'
falsch('lg.wert',LGW)
LGG='var x=V[0], y=Math.pow(b,x+s); return AB.satz("Setz "+AB.D("x = "+num(x))+" ein: "+b+"<sup>"+num(x+s)+"</sup> ist "+AB.dez(y)+", rechts steht "+AB.dez(rhs)+".");'
falsch('lg.gl',LGG)
LGE='return AB.satz(AB.nah(V[0],Math.log(d/c)/Math.log(10)/q,.011)||AB.nah(V[0],k/q,.011)?"Durch die Basis dividieren reicht nicht, denn x steht in der Hochzahl. Logarithmiere beide Seiten.":"Setz "+AB.D("x = "+num(V[0]))+" ein: "+num(c)+" · "+num(q)+"<sup>"+num(V[0])+"</sup> ist "+num(c*Math.pow(q,V[0]),1)+", rechts steht "+num(d)+".");'
falsch('lg.gl',LGE,2)
LGPH='var x=i?m*Math.pow(10,-k):Math.pow(10,-k); return V[i]<0?AB.satz("Vor dem Logarithmus steht ein Minus, dadurch wird der pH-Wert hier positiv."):i&&V[1]>k?AB.satz("Mach die Probe: c = "+m+" · 10<sup>−"+k+"</sup> ist größer als 10<sup>−"+k+"</sup>. Mehr Säure heißt kleinerer pH-Wert, er muss also unter "+k+" liegen."):AB.satz("Mach die Probe: Zu pH "+AB.D(num(V[i]))+" gehört c = 10<sup>"+num(-V[i])+"</sup>.");'
falsch('lg.ph',LGPH)
LGDB='return i===0?AB.nah(V[0],k)?AB.satz("Das ist erst der Logarithmus. Er wird noch mit 10 multipliziert."):null:AB.nah(V[1],10*f)?AB.satz("Der Pegel wächst mit dem Logarithmus. Nimm lg("+num(f)+") und multipliziere dann mit 10."):AB.nah(V[1],Math.log(f)/Math.LN10,.006)?AB.satz("Das ist erst der Logarithmus. Er wird noch mit 10 multipliziert."):null;'
falsch('lg.db',LGDB)

# Vektoren
def raum(js2,js3): return 'if(this.fields.length===3){ '+js3+' } '+js2
alle('mkVab','if(d) return V.every(function(x,i){ return AB.nah(x,v[i]); })?null:AB.satz(V.every(function(x,i){ return AB.nah(x,-v[i]); })?"Alle Vorzeichen sind umgekehrt: Dieser Vektor führt von B nach A.":V.every(function(x,i){ return AB.nah(x,A[i]+B[i]); })?"Du hast die Koordinaten addiert. Der Weg von A nach B ist B minus A.":"Mach die Probe: A plus dein Vektor ergibt ("+V.map(function(x,i){ return num(A[i]+x); }).join(" | ")+"). Dort liegt B nicht."); return AB.vAB(A,B,V);')
alle('mkVend','return A.length>2?null:AB.vEnd(A,v,V);')
alle('mkVrech','return AB.vSumme(a,b,r,s,V);')
alle('mkVlen','return AB.vLang(v,V[0]);')
falsch('mkVskal','var q=a.map(function(x,i){ return x*b[i]; }), u=a.reduce(function(x,y){ return x+y; },0)*b.reduce(function(x,y){ return x+y; },0), t=q.map(function(x){ return x<0?"("+num(x)+")":num(x); }).join(" + "); return AB.satz(a.length===2&&AB.nah(V[0],a[0]*b[1]+a[1]*b[0])?"Du hast über Kreuz multipliziert. Beim Skalarprodukt gehören die ersten Koordinaten zusammen und die zweiten.":AB.nah(V[0],u)?"Du hast zuerst addiert und dann multipliziert. Zuerst kommen die Produkte: "+t+".":a.length===2&&AB.nah(V[0],q[0]-q[1])?"Die beiden Produkte werden addiert: "+t+".":q.some(function(x){ return x<0; })?"Schau auf die Vorzeichen der einzelnen Produkte: Minus mal plus ist minus, minus mal minus ist plus.":"Rechne jedes Produkt für sich und zähl sie dann zusammen: "+t+".");')
alle('mkVpar','return A.length>2?null:AB.vPar(A,B,C,V);')
falsch('mkVmitte','if(i===n){ var w=vsub(B,A), q=AB.vLang(w,V[n],1); return q&&q.b?AB.satz("Du hast die Koordinaten des Vektors von A nach B addiert. Gesucht ist die direkte Strecke, also Pythagoras."):q; } if(!V.slice(0,n).every(isFinite)) return null; return n===2?AB.vMitte(A,B,V.slice(0,2)):AB.satz(V.slice(0,3).every(function(x,j){ return AB.nah(x,A[j]+B[j]); })?"Du hast addiert. Für den Mittelwert fehlt noch das Halbieren.":V.slice(0,3).every(function(x,j){ return AB.nah(x,(B[j]-A[j])/2); })?"Das ist der halbe Weg von A nach B. Er muss noch in A beginnen.":"Rechne jede Koordinate für sich: Der Mittelpunkt liegt genau zwischen den beiden Werten.");')
alle('mkVeinh','if(v.length===2) return AB.vLaenge(v,1,V,"v"); var l=vlen(V); return AB.nah(l,1,.02)?null:AB.satz("Dein Vektor hat die Länge "+num(l,2)+". Ein Einheitsvektor muss die Länge 1 haben.");')
alle('mkVortho','return AB.vNormal([b1,b2],[V[0],q]);')
alle('mkVschnitt','return S.length>2?AB.r3(V,P,v,Q,w):AB.vSchnitt(P,v,Q,w,V,S);')
alle('mkVnvf','return AB.nvf(a,V[0],V[1],P,v);')
falsch('mkVwinkel','return a.length===2?AB.vWinkel(a,b,V[0]):AB.nah(V[0],180-ph,.02)?AB.satz("Das ist der Nebenwinkel, 180° minus φ. Schau dir das Vorzeichen des Skalarprodukts noch einmal an."):AB.nah(V[0],ph*Math.PI/180,.011)?AB.satz(AB.RAD):V[0]>=-1&&V[0]<=1&&AB.nah(V[0],c,.011)?AB.satz("Das ist erst der Cosinus. Der Winkel dazu fehlt noch."):null;')
falsch('mkRskal','var t=a[0]*b[0]+a[1]*b[1]+V[0]*b[2]; return AB.satz("Mach die Probe mit "+AB.D("k = "+num(V[0]))+": Das Skalarprodukt ist "+num(a[0]*b[0])+" + "+pz6(a[1]*b[1])+" + "+pz6(V[0]*b[2])+" = "+num(t)+". Normal heißt, es muss 0 sein.");')
falsch('mkRger','var u=t; return AB.satz(V.every(function(x,j){ return AB.nah(x,P[j]+v[j]); })&&u!==1?"Das ist der Punkt für t = 1. Der Richtungsvektor wird hier "+num(u)+"-mal genommen.":V.every(function(x,j){ return AB.nah(x,u*v[j]); })?"Das ist nur der Weg. Er beginnt in ("+P.map(function(x){ return num(x); }).join(" | ")+"), dieser Punkt kommt noch dazu.":V.every(function(x,j){ return AB.nah(x,P[j]-u*v[j]); })?"Du bist in die Gegenrichtung gegangen. Schau auf das Vorzeichen von t.":"Rechne jede Zeile für sich. Die "+["erste","zweite","dritte"][i]+" ist "+num(P[i])+" + "+pz6(u)+" · "+pz6(v[i])+".");')
falsch('mkRspur','return AB.satz(isFinite(V[2])&&!AB.nah(V[2],0)?"Der Boden liegt auf der Höhe z = 0. Dein Punkt hat die Höhe "+num(V[2])+".":AB.nah(V[0],P[0]-t*v[0])&&AB.nah(V[1],P[1]-t*v[1])?"Du hast t mit dem falschen Vorzeichen eingesetzt.":AB.nah(V[0],P[0])&&AB.nah(V[1],P[1])?"Das ist der Punkt senkrecht unter P. Die Gerade trifft den Boden aber woanders.":"Such zuerst das t, bei dem die dritte Koordinate 0 wird: "+num(P[2])+" + t · "+pz6(v[2])+" = 0.");')

# Statistik und Wahrscheinlichkeit
falsch('mkZrelh','return AB.satz(AB.nah(V[0],k/n,.0006)?"Das ist die relative Häufigkeit als Dezimalzahl. In Prozent wird sie noch mit 100 multipliziert.":"Mach die Probe: "+AB.D(num(V[0])+" %")+" von "+n+" sind "+num(n*V[0]/100,1)+", es sollen "+k+" sein.");')
falsch('mkZkreis','return AB.sektor(V[0],k/n);')
alle('mkZmw','return AB.wippe(a,V[0],zMed(a));')
alle('mkZmed','return AB.halbe(a,V[0],a);')
alle('mkZgew','var L=[]; h.forEach(function(v,i){ for(var j=0;j<v;j++) L.push(i+1); }); var r=AB.wippe(L,V[0]); if(AB.nah(V[0],3,.004)&&!AB.nah(m,3,.011)) r.s="Das ist die Mitte der fünf Noten. Jede Note zählt aber so oft, wie sie vorkommt. "+r.s; return r;')
falsch('mkZlap','return AB.satz(V[0]>1||V[0]<0?"Eine Wahrscheinlichkeit liegt immer zwischen 0 und 1.":AB.nah(V[0],o.g/(o.m-o.g),.0011)?"Du hast durch die ungünstigen Fälle dividiert. In den Nenner gehören alle möglichen, also "+o.m+".":AB.nah(V[0],1-o.g/o.m,.0011)?"Das ist die Wahrscheinlichkeit, dass es nicht eintritt.":"Mach die Probe: "+AB.D(num(V[0]))+" von "+o.m+" möglichen Fällen wären "+num(Math.round(o.m*V[0]*10)/10)+" günstige. Zähl sie noch einmal.");')
falsch('mkZhisto','return AB.saeule(w,n,V[0]);')
falsch('mkZvft','return AB.satz(i?"Mach die Probe: "+bb+" Burschen mit dem Bus und "+AB.D(num(V[1]))+" ohne sind zusammen "+num(bb+V[1])+". Es sind aber "+N+" − "+m+" = "+b+" Burschen.":"Mach die Probe: "+mb+" Mädchen mit dem Bus und "+AB.D(num(V[0]))+" ohne sind zusammen "+num(mb+V[0])+". Es sind aber "+m+".");')
falsch('mkZspann','return AB.satz(i?AB.nah(V[1],q.max-q.min)?"Das ist die Spannweite. Der Quartilsabstand geht nur vom unteren bis zum oberen Quartil.":"Ordne die Werte, teile sie in eine untere und eine obere Hälfte und nimm von beiden den Median. Gefragt ist der Abstand dazwischen.":AB.nah(V[0],Math.abs(a[a.length-1]-a[0]))?"Du hast den ersten und den letzten Wert der Liste genommen. Gemeint sind der kleinste und der größte.":"Spannweite heißt größter Wert minus kleinster Wert: Such beide noch einmal in der Liste.");')
falsch('mkZbaum','var x=(r/N)*(r/N), y=(r/N)*((r-1)/(N-1)); return AB.nah(V[0],zur?y:x,.0011)&&!AB.nah(x,y,.0011)?AB.satz(zur?"Du hast nach dem ersten Zug eine Kugel weniger gerechnet. Hier wird sie aber zurückgelegt.":"Du hast beide Male gleich gerechnet. Beim zweiten Zug fehlt aber schon eine rote Kugel."):AB.nah(V[0],r/N+(zur?r/N:(r-1)/(N-1)),.0011)?AB.satz("Du hast addiert. Entlang eines Weges im Baum wird multipliziert."):AB.nah(V[0],r/N,.0011)?AB.satz("Das ist erst der erste Zug."):V[0]>1?AB.satz("Mehr als 1 kann eine Wahrscheinlichkeit nicht sein."):V[0]>r/N?AB.satz("Schon die erste Kugel ist nur mit "+num(Math.round(r/N*100)/100)+" rot. Dass beide rot sind, muss seltener sein."):null;')
falsch('mkZmind','return AB.nah(V[0],n*p,.0011)?AB.satz("Du hast "+n+" · "+num(p)+" gerechnet. Bei genug Versuchen käme so mehr als 1 heraus, das kann nicht sein."):AB.nah(V[0],Math.pow(1-p,n),.0011)?AB.satz("Das ist die Wahrscheinlichkeit, dass es nie gelingt. Gefragt ist das Gegenteil davon."):AB.nah(V[0],Math.pow(p,n),.0011)?AB.satz("So wahrscheinlich ist es, dass es jedes Mal gelingt."):AB.nah(V[0],n*p*Math.pow(1-p,n-1),.0011)?AB.satz("Das ist die Wahrscheinlichkeit für genau einen Treffer. Mindestens einer heißt: einer oder mehr."):V[0]<p?AB.satz("Schon ein einziger Versuch gelingt mit "+num(p)+". Mit "+n+" Versuchen muss es wahrscheinlicher sein."):V[0]>1?AB.satz("Mehr als 1 kann eine Wahrscheinlichkeit nicht sein."):null;')
falsch('mkZpfade','return AB.nah(V[0],p/2,.0011)?AB.satz("Das ist erst ein Weg im Baum, zum Beispiel zuerst rot und dann blau. Es geht auch umgekehrt."):AB.nah(V[0],2*(r/N)*(b/N),.0011)?AB.satz("Du hast mit Zurücklegen gerechnet. Beim zweiten Zug ist aber eine Kugel weniger da."):V[0]>1?AB.satz("Mehr als 1 kann eine Wahrscheinlichkeit nicht sein."):null;')
falsch('mkZsd','var n=a.length; return i&&AB.nah(V[1],s*s,.011)?AB.satz("Das ist die Varianz. Die Wurzel fehlt noch."):i&&AB.nah(V[1],s*Math.sqrt(n/(n-1)),.011)?AB.satz("Dein Programm dividiert durch n − 1, das ist die Standardabweichung einer Stichprobe. Hier wird durch n = "+n+" dividiert, in GeoGebra mit dem Befehl StAbw."):!i&&AB.nah(V[0],zMed(a),.011)?AB.satz("Das ist der Median, gefragt ist der Mittelwert."):null;')

# Winkelfunktionen
falsch('mkWkreis','return AB.kreisWert(fn[i],A[i],V[i]);')
falsch('mkWbogen','return AB.bogenmass(V[i],i?d[i-1]:180);')
falsch('mkWper','return AB.periode(i?c[0]:b,V[i]);')
alle('mkWablesen','return AB.wellen(V[0],V[1],a,b);')
alle('mkWmod','return V[2]?AB.gezeiten(V[0],V[1],V[2],lo,hi,12.4):null;')

# Gleichungen, Kosten, Gewinn
falsch('mkGunglt','var u=(p2+d)*V[i], v=g+p2*V[i]; return i?Math.round(V[1])!==V[1]?AB.satz("Halbe gibt es hier nicht. Gefragt ist eine ganze Zahl."):AB.satz("Mach die Probe: Bei "+AB.D(num(V[1]))+" zahlt man ohne Karte "+num(u)+" € und mit Karte "+num(v)+" €. "+(u>v?"Die Karte ist also billiger, aber schon bei weniger.":"Da ist die Karte noch nicht billiger.")):AB.satz("Mach die Probe: Bei "+AB.D(num(V[0]))+" zahlt man ohne Karte "+num(u)+" € und mit Karte "+num(v)+" €. Beides muss gleich viel sein.");')
falsch('mkGparam','return isFinite(V[0])?AB.beruehren(h,V[0],V[1]):null;')
alle('mkGsys','if(AB.erste(V,this.fields)<0) return null; var N=V[0]+V[1], S=p*V[0]+q*V[1]; return AB.satz(AB.nah(V[0],y)&&AB.nah(V[1],x)?"Beide Zahlen passen, sie stehen aber bei der falschen Sorte.":"Mach die Probe: Zusammen sind es "+AB.D(num(N)+" kg")+(AB.nah(N,n)?", das stimmt.":", es sollen "+n+" kg sein.")+" Das kostet "+num(S)+" €"+(AB.nah(S,S0,.02)?", auch das stimmt.":", es sollen "+(AB.nah(N,n)?"aber ":"")+S0+" € sein."));')
falsch('mkGsysanz','return AB.satz(i===0?"Mit "+AB.D("t = "+num(V[0]))+" haben die beiden Geraden verschiedene Richtungen. Sie schneiden sich dann genau einmal.":"Mit "+AB.D("d = "+num(V[1]))+" sind die Geraden parallel, aber nicht gleich. Dann gibt es gar keine Lösung.");')
falsch('mkGbe','var u=p*V[0], w=F+v*V[0], T=d*(m-n); return i?AB.nah(V[1],d*m)?AB.satz("Die "+num(F)+" € für den Stand fehlen noch."):AB.nah(V[1],p*m)?AB.satz("Das ist der Erlös. Für den Gewinn gehen noch alle Kosten weg."):AB.nah(V[1],p*m-F)?AB.satz("Das Material für "+m+" Stück fehlt noch."):AB.satz("Rechne nach: Der Erlös bei "+m+" Verkäufen ist "+num(p*m)+" €, die Kosten sind "+num(F)+" € + "+m+" · "+eu(v)+" €."):AB.satz("Mach die Probe: Bei "+AB.D(num(V[0])+" Stück")+" ist der Erlös "+num(u)+" €, die Kosten sind "+num(w)+" €. "+(u<w?"Das ist noch ein Verlust.":"Das ist schon ein Gewinn. Gesucht ist die Stelle, an der beide gleich sind."));')
falsch('mkGmax','return AB.gipfel(function(x){ return -a*x*x+b*x-F; },u,Gm,u-w,V,i);')
falsch('mkGtab','return AB.rechteck(x[0],c/x[0],x[i+1],V[i]);')
falsch('mkGsteig','return AB.hang(p,a,i?"prozent":"grad",V[i]);')
falsch('mkGturm','return AB.hoehe(d,a,e,V[0]);')
alle('mkGzwei','if(AB.erste(V,this.fields)<0||!(V[0]>0&&V[1]>0)) return null; var u=Math.atan(V[0]/V[1])*180/Math.PI, w=Math.atan(V[0]/(V[1]+d))*180/Math.PI, f=Math.abs(u-b)>.6; return AB.satz("Mach die Probe: Bei "+AB.D(num(V[0])+" m")+" Höhe und "+AB.D(num(V[1])+" m")+" Entfernung wäre der "+(f?"zweite":"erste")+" Winkel "+num(f?u:w,1)+"°. Gemessen wurden "+(f?b:a)+"°.");')
# ---------- Die festen Aufgaben: die erste, die man in einer Station sieht ----------
def fest(id_,js,f=0):
    """js für die Aufgabe T("id", …); f: nur bei falschen Zahlen, i ist das erste falsche Feld"""
    a='T("'+id_+'",'; assert q.t.count(a)==1,id_; j=q.t.index('fmt:"input",',q.t.index(a)); assert q.t.find('T("',q.t.index(a)+3,j)<0,id_
    q.t=q.t[:j]+'bild:function(V,roh){ '+('var i=AB.erste(V,this.fields); if(i<0) return null; ' if f else '')+js+' },'+q.t[j:]; q.n+=1
TERM='var F=this.fields[0], P=AB.lies(F.r,F.vars), Q=AB.lies(roh[0]||"",F.vars); return P&&Q?AB.term(P,Q,F.vars[1],null,null,F.vars[0]):null;'
for x in ('po.vereinf','po.wurzel','po.teilw','lg.umf'): setz(x,TERM)
for x in ('p8','p9','p10','p23','g8'): fest(x,TERM)
# Varianten GV("art","input",…) und die zweite Fassung einer Art
def gv(id,js,f=0):
    a='GV("'+id+'","input",'; assert q.t.count(a)==1,id; i=q.t.index(a); j=q.t.index('fmt:"input",',i); assert not 0<q.t.find('\nG',i+5)<j,id
    q.t=q.t[:j]+'bild:function(V,roh){ '+('var i=AB.erste(V,this.fields); if(i<0) return null; ' if f else '')+js+' },'+q.t[j:]; q.n+=1
gv('fu.null','return i?AB.satz(AB.nah(V[1],-d)?"Der Betrag stimmt. Welches Vorzeichen hat die Zahl ohne x?":AB.nah(V[1],z)?"Das ist die Nullstelle, sie liegt auf der x-Achse.":"Auf der y-Achse ist x = 0. Setz 0 für x ein."):AB.nullst(k,d,V[0]);',1)
gv('fu.umk','var Q=AB.lies(roh[0]||"",["x"]), x, y, w; for(x=2;x>-2;x--){ y=f[0]*x+f[1]; w=Q?Q({x:y}):NaN; if(isFinite(w)&&!AB.nah(w,x,1e-6)) return AB.satz("Mach die Probe: f("+num(x)+") ist "+num(y)+". Die Umkehrfunktion muss aus "+num(y)+" wieder "+num(x)+" machen, "+AB.D("dein Term")+" ergibt "+AB.z(w)+"."); } return null;')
gv('ex.proz','return i===2?AB.satz(AB.nah(V[2],100*a3,.01)?num(100*a3)+" % sind noch da. Gefragt ist, wie viel wegkommt.":AB.nah(V[2],1-a3,1e-6)?"Das ist der Anteil als Dezimalzahl. In Prozent wird er noch mit 100 multipliziert.":"Fang mit 100 an: Nach einem Schritt sind es 100 · "+num(a3)+". Um wie viel ist das weniger?"):AB.faktor(V[i],i?p2:p1,!i);',1)
alle('pf.param','return AB.wurzelkurve(V[0],V[1],a2,b2);',2)
# Linie 1 und 2
fest('f6','return i?AB.satz(AB.nah(V[1],6)?"Der Betrag stimmt. Welches Vorzeichen hat die Zahl ohne x?":AB.nah(V[1],3)?"Das ist die Nullstelle, sie liegt auf der x-Achse.":"Auf der y-Achse ist x = 0. Setz 0 für x ein."):AB.nullst(2,-6,V[0]);',1)
fest('f9','var f=function(x){ return 2*x-1; }, g=function(x){ return x*x+1; }, n=2; '+VERK)
fest('f12','var Q=AB.lies(roh[0]||"",["x"]), L=[[4,5],[0,3],[-6,0]], j, w; for(j=0;j<3;j++){ w=Q?Q({x:L[j][0]}):NaN; if(isFinite(w)&&!AB.nah(w,L[j][1],1e-6)) return AB.satz("Mach die Probe: f("+num(L[j][1])+") ist "+num(L[j][0])+". Die Umkehrfunktion muss aus "+num(L[j][0])+" wieder "+num(L[j][1])+" machen, "+AB.D("dein Term")+" ergibt "+AB.z(w)+"."); } return null;')
fest('f20','if(!V.every(isFinite)) return null; return AB.nullkurve(function(x){ return x*x/2-2*x; },V,[0,4]);')
fest('a1','return i?AB.relativ(V[1],88,81,"kg"):AB.satz(AB.nah(V[0],7)?"Die Größe stimmt. Hannes hat aber abgenommen, also gehört das andere Vorzeichen hin.":"Lies im Bild nur den ersten und den letzten Punkt ab. Anfangswert plus Änderung muss den Endwert ergeben.");',1)
fest('a4','return isFinite(V[0])?AB.sekante([20,30],[62,73],0,1,V[0]):null;')
fest('a6','var a=4500, b=3970, n=20, c={u:"Personen"}; '+ABSO,1)
PROBE='["Die absolute Änderung ist dann 1","Die relative Änderung ist dann 0,25","Pro Jahr ist die Änderung dann 1 : %s, also rund %s"]'
fest('a8','return AB.termprobe(roh,{a:4,b:5},[1,.25,1/3],'+PROBE%('3','0,333')+');')
setz('am.terms','var W={}; W[A]=4; W[B]=5; return AB.termprobe(roh,W,[1,.25,1/d],'+PROBE%('"+d+"','"+AB.z(1/d,3)+"')+');')
fest('a13','return isFinite(V[0])?AB.dqpunkt(-1,2,3,1,V[0]):null;')
fest('a14','return AB.relativ(V[0],1.46,2);',1)
fest('a20','var p=T651.filter(function(x){ return x[0]===V[0]; })[0]; return AB.satz(!p||V[0]<0?"b ist eine der Zahlen 0 bis 6.":"Mach die Probe: f("+num(V[0])+") ist "+num(p[1])+", f(−1) ist 10. Bei der Änderungsrate null müssen beide Werte gleich sein.");',1)
fest('a23','for(var j=1;j<4;j++) if(AB.nah(V[0],(BTC[j+1][1]-BTC[j][1])/BTC[j][1]*100,.06)) return AB.satz("Diese Änderung gehört zu einem anderen Zeitintervall. Such zuerst das mit der größten absoluten Änderung."); return AB.relativ(V[0],BTC[0][1],BTC[1][1]);',1)
# Linie 3 und 4
setz('po.wert','var i=AB.erste(V,this.fields); return i<0?null:AB.potenz(c[i][0],V[i]);')
fest('p2','return AB.potenz(["2^(-3)","10^(-2)","({1/2})^(-2)","5^0"][i],V[i]);',1); fest('p14','return AB.potenz(["32^({3/5})","({1/9})^(-{1/2})","0,01^({1/2})"][i],V[i]);',1)
fest('p6','var f=[{a:3.4,k:-4},{a:5.2,k:7},{a:8,k:-2}], dec=function(a,k){ var v=a*Math.pow(10,k); return k<0?num(v,-k+1).replace(/0+$/,""):num(+v.toFixed(6)); }; '+SCI,1)
fest('p20','var ps=[10,20,-5], n=3, F=1.254; '+MWF,1)
falsch('bergInput','var h=V[2]/100, F; if(i===2){ if(AB.nah(V[2],B.gmax.y,.6)) return AB.satz("Auf der senkrechten Achse steht jede Einheit für 100 m."); F=AB.feld(-.6,12.6,B.ymin-1.5,Math.max(B.ymax,Math.min(h,B.ymax*1.5))+1.5,{leer:true,H:270}); F.kurve(B.f,"geg",B.a,B.b); if(h>F.y0&&h<F.y1) F.strecke([0,h],[12,h],"dein"); return {b:F.svg,s:h>B.gmax.y?"So hoch kommt der Weg nie.":"Der Weg kommt noch höher. Schau auch auf Start und Ziel."}; } return AB.satz(i?V[1]<nmn?"Geh die Kurve entlang: Jedes Mal, wenn es zuerst hinunter und dann hinauf geht, liegt dazwischen ein Tal.":"Das sind zu viele. Start und Ziel zählen nicht als Tal.":V[0]<nmx?"Geh die Kurve entlang: Jedes Mal, wenn es zuerst hinauf und dann hinunter geht, liegt dazwischen ein Gipfel.":"Das sind zu viele. Start und Ziel zählen nicht als Gipfel.");')
for x,k in (('y5','AB.parabel(V[0],V[1],.25,2)'),('y20','AB.parabel(V[0],V[1],3,-1)'),('y10','AB.wurzelkurve(V[0],V[1],1,2)')): fest(x,'return V.every(isFinite)?'+k+':null;')
fest('y6','return AB.indir(AB.lies(roh[0]||"",["n"]),"n",8,6);'); fest('y12','return AB.indir(AB.lies(roh[0]||"",["n"]),"n",4,24)||(isFinite(V[1])&&!AB.nah(V[1],16)?AB.rechteck(4,24,6,V[1]):null);')
# Linie 5: Exponentialfunktionen
fest('e1','return V.every(isFinite)?AB.expo(V[0],V[1],12,4,192):null;'); fest('e3','return AB.wachstum(400,1.5,i+2,V[i],{d:.0006});',1)
fest('e6','return i===2?AB.satz(AB.nah(V[2],97,.01)?"97 % sind noch da. Gefragt ist, wie viel wegkommt.":AB.nah(V[2],.03,1e-6)?"Das ist der Anteil als Dezimalzahl. In Prozent wird er noch mit 100 multipliziert.":"Fang mit 100 an: Nach einem Schritt sind es 100 · 0,97. Um wie viel ist das weniger?"):AB.faktor(V[i],i?12:3.5,!i);',1)
fest('e8','var m0=200, T=6, n=3, k=4; '+HWZ,1); fest('e9','var N0=500, D=20, n2=6, k2=4; '+VDZ,1); fest('e10','return i?AB.wachstum(30000,.85,3,V[1],{e:"Jahren",ein:"einem Jahr"}):AB.faktor(V[0],15,false);',1)
fest('e13','return i?AB.wachstum(12000,1.025,5,V[1],{d:1.1,e:"Jahren",ein:"einem Jahr"}):AB.expo(12000,V[0],12000,1,12300);',1)
q.e('M("f: ℝ → ℝ^+")','M("f: ℝ → ℝ⁺")')
fest('e14','var Q=AB.lies(roh[0]||"",["x"]), W=[3,4.5,6.75], j, w; for(j=0;j<3;j++){ w=Q?Q({x:j+1}):NaN; if(!isFinite(w)) return null; if(!AB.nah(w,W[j],1e-6)) return AB.satz(j?"f("+j+") = "+num(W[j-1])+" passt. f("+(j+1)+") soll um 50 % größer sein, also "+num(W[j])+". "+AB.D("Dein Term")+" ergibt "+AB.z(w)+".":"Mach die Probe: f(1) soll 3 sein, "+AB.D("dein Term")+" ergibt "+AB.z(w)+"."); } return null;')
fest('e20','return i?AB.wachstum(500,1.4,6,V[1],{d:1.2,e:"Stunden",ein:"einer Stunde"}):AB.relativ(V[0],500,700);',1)
fest('e23','if(i===1) return AB.zeitpunkt(80,Math.pow(.5,1/4),5,V[1],"Stunden"); if(i===2) return AB.satz(AB.nah(V[2],20)?"So viele Milligramm sind noch da. Gefragt sind Prozent der Anfangsmenge.":AB.nah(V[2],50)?"So viel ist nach einer Halbwertszeit noch da. 8 h sind aber länger.":AB.nah(V[2],75)?"So viel ist schon zerfallen. Gefragt ist, was noch da ist.":V[2]===0?"Ganz weg ist es nie: Es halbiert sich immer nur, was noch da ist.":"Zähl, wie viele Halbwertszeiten in 8 h passen, und halbiere 100 % so oft."); var m0=80, T=4, n=3, k=4; '+HWZ,1)
# Linie 8: Logarithmus
fest('g1','var c=[[2,8],[10,.001],[3,1/9],["e",Math.E*Math.E]]; '+LGW,1); fest('g4','var c=[[2,128],[2,Math.sqrt(8)],[2,1/256]]; '+LGW,1); falsch('lg.tab','var c=[[b,Math.pow(b,k1)],[b,Math.pow(b,k2/2)],[b,Math.pow(b,-k3)]]; '+LGW)
fest('g6','var m=2, k=i?4:3; '+LGPH,1); fest('g10','var b=[2,5,10][i], s=[0,1,0][i], rhs=[32,125,.01][i]; '+LGG.replace('V[0]','V[i]'),1); fest('g11','var c=3, q=1.05, d=6, k=2; '+LGE,1); fest('g13','var k=3, f=2; '+LGDB,1)
fest('g20','return AB.zeitpunkt(100,1.01,200,V[0],"Jahren");',1)
fest('g23','return i?AB.satz(AB.nah(V[1],2)?"Das ist der Unterschied der pH-Werte. Jede Stufe bedeutet aber einen Faktor 10.":AB.nah(V[1],20)?"Bei zwei Stufen wird zweimal hintereinander mit 10 multipliziert, nicht addiert.":AB.nah(V[1],.01,1e-4)?"Umgekehrt: Kleinerer pH-Wert heißt mehr Säure, der Faktor ist größer als 1.":"Jede pH-Stufe ist ein Faktor 10. Zähl die Stufen zwischen pH 4 und pH 6."):AB.satz(V[0]>0?"Mach die Probe: Zu c = "+AB.D(AB.z(V[0],6))+" gehört der pH-Wert "+AB.z(-Math.log(V[0])/Math.LN10)+". Es soll 2,5 sein.":"Eine Konzentration ist immer positiv. Das Minus steht in der Hochzahl.");',1)
# Linie 9 und 7
falsch('mkZgegen','return AB.satz(AB.nah(V[0],100*(1-p),.02)?"In Prozent stimmt es. Als Wahrscheinlichkeit schreibt man eine Zahl zwischen 0 und 1.":V[0]<0||V[0]>1?"Eine Wahrscheinlichkeit liegt immer zwischen 0 und 1.":AB.nah(V[0],p,1e-6)?"Das ist die Wahrscheinlichkeit, dass er pünktlich kommt.":"Mach die Probe: "+num(p)+" + "+AB.D(num(V[0]))+" ist "+num(p+V[0])+". Eines von beiden passiert sicher, zusammen muss es 1 sein.");')
falsch('mkRabl','return qBild(a,b,c,k,p,V,[0,0,0],i);'); falsch('mkRquad','return qBild(a,b,c,k,tgt,V,A,i);')
q.e('function mkRabl(',"""/* eigener Punkt im Quader: Weg entlang der Achsen von A aus; p ist die richtige Ecke k, i die erste falsche Koordinate */
function qBild(a,b,c,k,p,V,A,i){
  if(!V.every(isFinite)) return null; var r=V.map(function(x,j){ return x-A[j]; }), w=p.map(function(x,j){ return x-A[j]; }), R=["x","y","z"], g=Math.max(a,b,c)+2, so=function(L){ return L.slice().sort(function(x,y){ return x-y; }).join(";"); }, f="--ab-dein", P=null;
  if(r.every(function(x){ return x>=-2&&x<=g; })) P=fig3d({segs:boxSegs(a,b,c).concat([[[0,0,0],[r[0],0,0],f,0,3.4],[[r[0],0,0],[r[0],r[1],0],f,0,3.4],[[r[0],r[1],0],r,f,0,3.4]]),pts:boxPts(a,b,c).concat([["",r,f]]),ax:g})();
  return {b:P&&P.svg,s:so(V)===so(p)?"Die drei Zahlen stimmen, aber nicht die Reihenfolge: Zuerst kommt x, dann y, dann z.":A.some(Boolean)&&vEq(V,w)?"Das ist nur der Weg von A nach "+k+". A liegt hier nicht im Ursprung, seine Koordinaten kommen noch dazu.":w[i]===0?"Von A nach "+k+" geht es gar nicht in "+R[i]+"-Richtung. "+(P?AB.D("Dein Weg")+" endet an einer anderen Stelle.":""):Math.abs(r[i])<1e-9?"Von A nach "+k+" geht es auch in "+R[i]+"-Richtung, und zwar eine ganze Kante.":(P?AB.D("Dein Weg")+" geht":"Du gehst")+" in "+R[i]+"-Richtung zu "+(r[i]>w[i]?"weit":"kurz")+". Es muss genau eine Kante sein."};
}
function mkRabl(""")
q.e('var AB=(function(){','function pz6(v){ return v<0?"("+num(v)+")":num(v); }\nvar AB=(function(){')
b=base64.b64encode(gzip.compress(q.t.encode(),9,mtime=0)).decode(); p.t=p.t[:m.start(2)]+b+p.t[m.end(2):]; p.n+=q.n; print('lin',q.n,'Änderungen')
p.aus()
# Die Einzelseite klasse6.html ist dasselbe Liniennetz, nur mit Schriften und Impressum. Die QR-Codes auf dem Stoffblatt des Schularbeiten-Generators führen dorthin (?stoff=…)
k,e=q.t.rsplit('</body>',1); k=k.replace('</head>','<link rel="stylesheet" href="https://uwgymkni.github.io/schriften/schriften.css">\n</head>',1)
open(os.path.join(os.path.dirname(p.pfad),'klasse6.html'),'w',encoding='utf8').write(k+'<script src="https://uwgymkni.github.io/recht.js" defer></script>\n</body>'+e)
