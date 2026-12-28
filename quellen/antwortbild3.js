/* Deine Antwort im Bild, dritter Teil (28.12.2026): Änderungsmaße, Wachstum, Statistik, Winkelfunktionen, Kosten. Ergänzt AB, eingesetzt im Liniennetz der 6. Klasse. */
(function(AB){
  "use strict";
  var z=AB.z, D=AB.D, nah=AB.nah, feld=AB.feld, rand=AB.rand, E=AB.E, abs=Math.abs, min=Math.min, max=Math.max, PI=Math.PI, G=PI/180, ue=function(a,b){ return a>b?"über":"unter"; }, mz=function(n){ return n<0?"("+z(n)+")":z(n); };
  function P2(p){ return "("+z(p[0])+" | "+z(p[1])+")"; }
  function S(s){ return {b:null,s:s}; }
  AB.satz=S;

  /* ---------- Funktionen und Änderungsmaße ---------- */
  /* f mit den Nullstellen L, V sind die eingegebenen Stellen */
  AB.nullkurve=function(f,V,L){
    var x=rand(L.concat(V.map(function(v){ return max(min.apply(0,L)-4,min(max.apply(0,L)+4,v)); })),.2), m=f((L[0]+L[1])/2), y=[0,m,-m*.7], F, bad=V.filter(function(v){ return !nah(f(v),0,1e-6); });
    V.forEach(function(v){ if(abs(f(v))<abs(m)*2.2) y.push(f(v)); }); y=rand(y,.12); F=feld(x[0],x[1],y[0],y[1],{leer:true}); F.kurve(f,"geg"); V.forEach(function(v){ var w=f(v), ok=nah(w,0,1e-6); if(!ok) F.strecke([v,0],[v,max(y[0]-1,min(y[1]+1,w))],"dein"); F.punkt([v,0],"dein",z(v),0,w>0?30:-16); });
    return {b:F.svg,s:!bad.length?V.length>1&&nah(V[0],V[1])&&L.length>1&&!nah(L[0],L[1])?"Das ist zweimal dieselbe Stelle. Der Graph trifft die Achse aber noch ein zweites Mal.":V.length>1&&L.length>1&&(V[1]-V[0])*(L[1]-L[0])<0?"Beide Stellen stimmen, sie sind nur vertauscht: Die kleinere kommt zuerst.":"An beiden Stellen trifft der Graph die Achse.":bad.length<V.length&&!V.some(function(v){ return nah(v,0,1e-9); })&&L.some(function(l){ return nah(l,0,1e-9); })&&bad.length?"An "+D("der Stelle "+z(bad[0]))+" ist f("+z(bad[0])+") = "+z(f(bad[0]))+". Heb x heraus: Wann ist der erste Faktor 0?":"An "+D("deiner Stelle x = "+z(bad[0]))+" ist f("+z(bad[0])+") = "+z(f(bad[0]))+". An einer Nullstelle müsste 0 herauskommen."};
  };
  /* mittlere Änderungsrate aus einer Tabelle: Gerade mit der eingegebenen Steigung durch den ersten Randpunkt */
  AB.sekante=function(xs,ys,i,j,v){
    var d=ys[j]-ys[i], l=xs[j]-xs[i], r=d/l, x=rand(xs,.1), e=ys[i]+v*l, sp=max.apply(0,ys)-min.apply(0,ys)||1, y=rand(ys.concat(abs(e-ys[j])<sp*1.5?[e]:[]),.16), F=feld(x[0],x[1],y[0],y[1]);
    F.strecke([x[0]-l,ys[i]+v*(x[0]-l-xs[i])],[x[1]+l,ys[i]+v*(x[1]+l-xs[i])],"dein"); xs.forEach(function(q,k){ F.punkt([q,ys[k]],k===i||k===j?"ziel":"geg"); });
    return {b:F.svg,s:nah(v,r,.011)?D("Deine Gerade")+" verbindet die beiden Randpunkte.":nah(v,d,1e-6)?"Das ist die absolute Änderung. Das Intervall ist aber "+z(l)+" lang, dadurch wird noch dividiert.":l!==j-i&&nah(v,d/(j-i),.011)?"Dividiert wird durch die Länge des Intervalls, also durch "+z(xs[j])+" − "+mz(xs[i])+" = "+z(l)+". Du hast die Spalten gezählt.":d&&nah(v,l/d,.011)?"Zähler und Nenner sind vertauscht. Oben steht die Änderung der Funktionswerte.":nah(v,ys[j]/xs[j],.011)||nah(v,(ys[i]+ys[j])/2,.011)?"Gefragt ist, um wie viel sich der Wert pro Schritt ändert. Dafür brauchst du die Differenz der beiden Randwerte.":D("Deine Gerade")+" startet im ersten Randpunkt und läuft "+ue(e,ys[j])+" dem zweiten vorbei."};
  };
  AB.dqpunkt=function(x1,y1,x2,r,v){
    var q=(v-y1)/(x2-x1), y=rand([y1,v,0,y1+r*(x2-x1)*.4],.2), x=rand([x1,x2,0],.18), F=feld(x[0],x[1],y[0],y[1]); F.strecke([x1,y1],[x2,v],"dein"); F.punkt([x1,y1],"geg","P",0,q>0?30:-16); F.punkt([x2,v],"dein","dein Q",0,q>0?-16:30);
    return {b:abs(v-y1)<60?F.svg:null,s:nah(q,r,1e-6)?"Der Differenzenquotient passt.":"Mach die Probe: Mit "+D("f("+z(x2)+") = "+z(v))+" ist der Differenzenquotient ("+z(v)+" − "+mz(y1)+") : "+z(x2-x1)+" "+(abs(q*100-Math.round(q*100))>1e-9?"≈":"=")+" "+z(q)+". Verlangt ist "+z(r)+"."};
  };
  /* relative Änderung von a auf b in Prozent */
  AB.relativ=function(v,a,b,u){
    var r=(b-a)/a*100, n=a*(1+v/100); if(nah(v,r,.06)) return null;
    return {b:n>0&&n<max(a,b)*2.5?AB.streifen([[a,"am Anfang","geg"],[n,"mit deinen "+z(v)+" %","dein"],[b,"am Ende","geg"]],u):null,s:nah(v,-r,.06)?"Die Größe stimmt. Der Wert ist aber "+(b>a?"gestiegen":"gesunken")+", schau auf das Vorzeichen.":nah(v,(b-a)/b*100,.06)||nah(v,(a-b)/b*100,.06)?"Du hast durch den neuen Wert dividiert. Relativ heißt: bezogen auf den Wert am Anfang.":nah(v,b/a*100,.06)?"So viel Prozent ist der neue Wert vom alten. Gefragt ist die Änderung.":nah(v,r/100,.0006)?"Das ist die relative Änderung als Dezimalzahl. In Prozent wird sie noch mit 100 multipliziert.":nah(v,b-a,1e-6)?"Das ist die absolute Änderung. Gefragt ist, wie viel Prozent vom Anfangswert das sind.":"Mach die Probe: "+z(a)+" "+(v<0?"minus ":"plus ")+z(abs(v))+" % sind "+z(n,1)+". Am Ende waren es aber "+z(b)+"."};
  };

  /* ---------- Wachstum und Abnahme ---------- */
  /* Kurve mit den eingegebenen Werten c und a, sie soll durch (0|c0) und (k|y) gehen */
  AB.expo=function(c,a,c0,k,y,wort){
    if(!(a>0)) return S("Die Basis muss positiv sein, sonst wechselt die Funktion bei jedem Schritt das Vorzeichen."); var f=function(x){ return c*Math.pow(a,x); }, w=f(k), Y=rand([0,c0,y,c<c0*2.5&&c>0?c:0,w<max(c0,y)*12?w:0],.14), F=feld(-k*.14,k*1.22,Y[0],Y[1]), s=nah(c,c0,1e-6), p=nah(w,y,abs(y)*.003), wt=wort||"Schritt";
    F.kurve(f,"dein",0); F.punkt([0,c0],"ziel",null); F.text([0,c0],z(c0),"ziel",14,y>c0?24:-10,"start"); F.punkt([k,y],"ziel",P2([k,y]),0,w>y?30:-16);
    return {b:F.svg,s:s&&p?D("Deine Kurve")+" geht durch beide Punkte.":!s?D("Deine Kurve")+" beginnt bei "+z(c)+". Bei x = 0 muss sie "+z(c0)+" haben, denn a⁰ ist 1.":nah(a,y/c0,1e-3)&&k>1?"Der Faktor "+z(y/c0)+" gilt für alle "+z(k)+" "+wt+(wt==="Schritt"?"e":"")+" zusammen. Gesucht ist der Faktor für einen einzigen.":nah(a,(y-c0)/k,1e-3)||nah(a,1+(y/c0-1)/k,1e-3)?"Du hast die Änderung gleichmäßig aufgeteilt, wie bei einer Geraden. Hier wird aber in jedem Schritt mit derselben Zahl multipliziert.":nah(a,y/c0-1,1e-3)?"Das ist nur die Änderung. Der Faktor sagt, was am Ende da ist.":nah(a,c0/y,1e-3)?"Du hast den alten Wert durch den neuen dividiert. Es gehört umgekehrt.":D("Deine Kurve")+" geht durch den Startwert, läuft aber "+ue(w,y)+" "+P2([k,y])+" vorbei."};
  };
  /* berechneter Wert v nach n Schritten; o: {e:"Jahren", ein:"einem Jahr", d: Rundung} */
  AB.wachstum=function(c,a,n,v,o){
    o=o||{}; var r=c*Math.pow(a,n), li=c+n*(c*a-c), t=o.d==null?.011:o.d, ok=nah(v,r,t), g=!ok&&nah(v,li,t)&&n!==1, y=[0,c,r]; if(!isFinite(v)) return null; if(v>-max(c,r)*.3&&v<max(c,r)*2) y.push(v); var Y=rand(y,.16), F=feld(-n*.16,n*1.3,min(Y[0],-max(c,r)*.06),Y[1],{leer:true}), nn=z(n), e=o.e||"Schritten";
    F.kurve(function(x){ return c*Math.pow(a,x); },"geg",0); if(g) F.strecke([0,c],[n*1.25,c+n*1.25*(c*a-c)],"dein"); F.strecke([n,0],[n,max(r,v<Y[1]?v:0)],"hilf"); F.punkt([0,c],"geg"); F.text([0,c],z(c),"geg",-12,6,"end"); F.text([n,0],nn,"ink",0,22); if(v>Y[0]&&v<Y[1]) F.punkt([n,v],"dein",z(v),12,v>r?-10:24,"start");
    return {b:F.svg,s:ok?D("Dein Punkt")+" liegt auf der Kurve.":g?"So käme man auf einer Geraden hin: jedes Mal um "+z(abs(c*a-c))+" "+(a>1?"mehr":"weniger")+". Hier wird aber jedes Mal mit "+z(a,5)+" multipliziert.":n!==1&&nah(v,c*a,t)?"Das ist erst der Wert nach "+(o.ein||"einem Schritt")+".":nah(v,c*a*n,t)?"Du hast mit "+nn+" multipliziert. Der Faktor kommt aber "+nn+"-mal vor, das ist eine Potenz.":n>1&&nah(v,c*Math.pow(a,n-1),t)?"Das ist der Wert einen Schritt früher.":nah(v,c*Math.pow(a,n+1),t)?"Das ist der Wert einen Schritt später.":nah(v,abs(r-c),t)?"Das ist nur die Änderung. Gefragt ist, wie viel am Ende da ist.":D("Dein Punkt")+" liegt "+ue(v,r)+" der Kurve."};
  };
  /* Zeitpunkt t, zu dem der Wert g erreicht sein soll */
  AB.zeitpunkt=function(c,a,g,t,e){
    var T=Math.log(g/c)/Math.log(a), w=c*Math.pow(a,t), x1=max(T,min(max(t,0),T*2.2))*1.25, Y=rand([0,c,g,c*Math.pow(a,x1)<max(c,g)*2?c*Math.pow(a,x1):0],.14), F=feld(-x1*.1,x1,min(Y[0],-max(c,g)*.06),Y[1],{leer:true}), drin=t>=0&&t<=x1&&w<Y[1];
    F.kurve(function(x){ return c*Math.pow(a,x); },"geg",0); F.strecke([0,g],[x1,g],"ziel"); F.text([x1,g],z(g),"ziel",-8,g>c?-10:24,"end"); if(drin){ F.strecke([t,0],[t,w],"hilf"); F.punkt([t,w],"dein"); F.text([t,0],z(t),"dein",0,22); }
    return {b:F.svg,s:nah(t,T,.011)?"Die Kurve trifft hier genau die Linie.":t<0?"Eine negative Zeit läge vor dem Beginn.":nah(t,(g-c)/(c*a-c),.011)?"So lange würde es dauern, wenn sich jedes Mal gleich viel ändert. Die Kurve ist aber keine Gerade.":"Mach die Probe: Nach "+D(z(t)+" "+e)+(a<1&&w<g/50?" ist fast nichts mehr da":" sind es "+(a>1?t<T?"erst ":"schon ":t<T?"noch ":"nur noch ")+(w>g*20?"viel mehr als "+z(g*20):z(w)))+". Gesucht ist der Zeitpunkt, an dem es "+z(g)+" sind."};
  };
  /* Faktor v für einen Teilschritt, n Teilschritte zusammen ergeben a */
  AB.teilfaktor=function(v,n,a){
    var w=Math.pow(v,n); return !(v>0)?S("Der Faktor muss positiv sein."):abs(w-a)<2e-4?null:abs(v-1-(a-1)/n)<3e-5?S("Du hast die Prozent gleichmäßig aufgeteilt. Mach die Probe: "+D(z(v,5))+" hoch "+z(n)+" ist "+(w>a*50?"riesig":z(w,4))+", es müssen "+z(a,4)+" sein."):abs(v-a/n)<3e-5?S("Du hast durch "+z(n)+" dividiert. Gesucht ist eine Zahl, die "+z(n)+"-mal mit sich selbst multipliziert "+z(a,4)+" ergibt."):S("Mach die Probe: "+D(z(v,5))+" hoch "+z(n)+" ist "+(w>a*50?"riesig":z(w,4))+", es müssen "+z(a,4)+" sein.");
  };

  /* ---------- Vektoren ---------- */
  AB.vEnd=function(A,v,V){
    var B=[A[0]+v[0],A[1]+v[1]], W=[V[0]-A[0],V[1]-A[1]], g=function(x,y){ return nah(V[0],x)&&nah(V[1],y); }; if(max(abs(W[0]),abs(W[1]))>30) return null; var F=AB.vfeld([A,B,V,[0,0]]); F.pfeil(A,B,"geg","v"); F.punkt(A,"geg","A",-12,-10,"end"); F.punkt(V,"dein","dein B",0,V[1]>A[1]?-16:30);
    return {b:F.svg,s:g(B[0],B[1])?D("Dein Punkt")+" liegt genau an der Spitze.":g(A[0]-v[0],A[1]-v[1])?"Du hast v abgezogen. "+D("Dein Punkt")+" liegt deshalb auf der anderen Seite von A.":g(v[0]-A[0],v[1]-A[1])?"Du hast A von v abgezogen. Hier geht man aber von A aus um v weiter, also wird addiert.":nah(V[0],B[0])||nah(V[1],B[1])?"Eine Koordinate stimmt. Der Pfeil endet aber woanders.":"Der Pfeil beginnt in A und endet nicht bei "+D("deinem Punkt")+"."};
  };
  /* Parallelogramm ABCD, V ist der eingegebene Punkt D */
  AB.vPar=function(A,B,C,V){
    var R=[A[0]+C[0]-B[0],A[1]+C[1]-B[1]], g=function(x,y){ return nah(V[0],x)&&nah(V[1],y); }; if(max(abs(V[0]-A[0]),abs(V[1]-A[1]))>30) return null; var F=AB.vfeld([A,B,C,V]), T=function(P,t,c){ var dx=P[0]-(A[0]+C[0])/2, dy=P[1]-(A[1]+C[1])/2, l=Math.hypot(dx,dy)||1; F.punkt(P,c,t,18*dx/l,-18*dy/l+6); };
    F.strecke(A,B,"geg"); F.strecke(B,C,"geg"); F.strecke(C,V,"dein"); F.strecke(V,A,"dein"); T(A,"A","geg"); T(B,"B","geg"); T(C,"C","geg"); T(V,"D","dein");
    return {b:F.svg,s:g(R[0],R[1])?"Das Viereck ist ein Parallelogramm.":g(A[0]+B[0]-C[0],A[1]+B[1]-C[1])||g(B[0]+C[0]-A[0],B[1]+C[1]-A[1])?"Mit "+D("deinem Punkt")+" entsteht zwar ein Parallelogramm, die Ecken stehen dann aber in einer anderen Reihenfolge. Nach C muss D kommen und dann wieder A.":D("Dein Viereck")+" ist kein Parallelogramm: Der Weg von A nach D muss derselbe sein wie der von B nach C."};
  };
  /* Gerade a·x + b·y = c, gegeben sind P und der Richtungsvektor v */
  AB.nvf=function(a,b,c,P,v){
    var r=a*P[0]+b*P[1], n=a*v[0]+b*v[1], F=feld(P[0]-6.2,P[0]+6.2,P[1]-3.7,P[1]+3.7,{gleich:true,H:310}), m=40/Math.hypot(v[0],v[1]); F.strecke([P[0]-m*v[0],P[1]-m*v[1]],[P[0]+m*v[0],P[1]+m*v[1]],"geg"); if(b) F.gerade(-a/b,c/b,"dein"); else if(a) F.strecke([c/a,F.y0],[c/a,F.y1],"dein"); F.punkt(P,"geg","P",0,-16);
    return {b:F.svg,s:nah(n,0)&&nah(c,r)?D("Deine Gerade")+" liegt genau auf g.":!nah(n,0)?D("Deine Gerade")+" hat eine andere Richtung. Der Vektor ("+z(a)+" | "+z(b)+") muss normal auf den Richtungsvektor stehen: "+z(a)+" · "+mz(v[0])+" + "+mz(b)+" · "+mz(v[1])+" ist "+z(n)+", es muss 0 sein.":"Die Richtung stimmt. "+D("Deine Gerade")+" geht aber nicht durch P: Setz P ein, links kommt "+z(r)+" heraus."};
  };
  /* Lage eines Punktes im Raum zu zwei Geraden */
  AB.r3=function(V,P,v,Q,w){
    var auf=function(A,a){ var d=[V[0]-A[0],V[1]-A[1],V[2]-A[2]]; return abs(d[1]*a[2]-d[2]*a[1])+abs(d[2]*a[0]-d[0]*a[2])+abs(d[0]*a[1]-d[1]*a[0])<.05; }, g=auf(P,v), k=auf(Q,w); return S(g&&k?D("Dein Punkt")+" liegt auf beiden Geraden.":g||k?D("Dein Punkt")+" liegt auf "+(g?"g, aber nicht auf h.":"h, aber nicht auf g."):D("Dein Punkt")+" liegt auf keiner der beiden Geraden. Setz ihn in eine Geradengleichung ein und such den Parameter.");
  };

  /* ---------- Statistik und Wahrscheinlichkeit ---------- */
  /* Werte als Gewichte auf einem Brett, die Stütze steht beim eingegebenen Mittelwert */
  AB.wippe=function(a,v,med){
    var m=a.reduce(function(s,x){ return s+x; },0)/a.length, lo=min.apply(0,a), hi=max.apply(0,a), sp=hi-lo||1, s=E("svg",{viewBox:"0 0 520 236",role:"img"}), X=function(x){ return 50+(x-lo)/sp*420; }, vx=X(max(lo-sp*.08,min(hi+sp*.08,v))), ok=nah(v,m,.011), w=ok?0:(m>v?1:-1)*min(7,2+abs(m-v)/sp*30), g=E("g",{transform:"rotate("+w.toFixed(2)+" "+vx.toFixed(1)+" 150)"},s), n={}, st=min(24,96/max.apply(0,a.map(function(x){ return a.filter(function(y){ return y===x; }).length; })));
    E("path",{class:"ab-l ab-st",d:"M"+(X(lo)-34)+" 150H"+(X(hi)+34)},g); a.forEach(function(x){ var k=n[x]=(n[x]||0)+1; E("circle",{class:"ab-p ab-geg",cx:X(x),cy:150-3-st/2-(k-1)*st,r:st/2-.5},g); }); Object.keys(n).forEach(function(x){ E("text",{class:"ab-t ab-geg",x:X(+x),y:172,"text-anchor":"middle","font-size":15},g,z(+x)); });
    E("path",{class:"ab-f ab-dein",d:"M"+vx+" 153l-20 40h40z"},s); E("text",{class:"ab-t ab-dein",x:vx,y:216,"text-anchor":"middle"},s,z(v));
    return {b:s,s:ok?"Das Brett ist im Gleichgewicht.":med!=null&&nah(v,med,.011)&&!nah(m,med,.011)?"Das ist der Median, also der Wert in der Mitte. Beim Mittelwert muss das Brett im Gleichgewicht sein, und hier kippt es nach "+(m>v?"rechts":"links")+".":"Stell dir die Werte als Gewichte vor. Steht die Stütze bei "+D(z(v))+", kippt das Brett nach "+(m>v?"rechts":"links")+". Beim Mittelwert ist es im Gleichgewicht."};
  };
  /* Median: Wie viele Werte liegen links und rechts? */
  AB.halbe=function(a,v,roh){
    var s=a.slice().sort(function(x,y){ return x-y; }), n=s.length, l=s.filter(function(x){ return x<v-1e-9; }).length, r=s.filter(function(x){ return x>v+1e-9; }).length, G2=E("svg",{viewBox:"0 0 520 150",role:"img"}), b=min(62,500/n), x0=260-n*b/2, i, u=l+(n-l-r)/2, vx=x0+u*b, med=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2, um=n%2?roh[(n-1)/2]:(roh[n/2-1]+roh[n/2])/2;
    for(i=0;i<n;i++){ E("rect",{class:"ab-r ab-geg",x:x0+i*b+3,y:42,width:b-6,height:44,rx:7},G2); E("text",{class:"ab-t ab-geg",x:x0+(i+.5)*b,y:70,"text-anchor":"middle","font-size":min(18,b*.42)},G2,z(s[i])); }
    E("path",{class:"ab-l ab-dein",d:"M"+vx+" 26V104"},G2); E("text",{class:"ab-t ab-dein",x:vx,y:18,"text-anchor":"middle"},G2,z(v)); if(l) E("text",{class:"ab-t ab-ink",x:(x0+vx)/2,y:130,"text-anchor":"middle"},G2,l+" links"); if(r) E("text",{class:"ab-t ab-ink",x:(vx+x0+n*b)/2,y:130,"text-anchor":"middle"},G2,r+" rechts");
    return {b:G2,s:nah(v,med,.011)?"Links und rechts liegen gleich viele Werte.":nah(v,um,.011)&&!nah(um,med,.011)?"Du hast die Mitte der unsortierten Liste genommen. Der Größe nach geordnet liegen "+l+" Werte links von "+D(z(v))+" und "+r+" rechts.":nah(v,a.reduce(function(t,x){ return t+x; },0)/n,.011)?"Das ist der Mittelwert. Beim Median müssen links und rechts gleich viele Werte liegen, hier sind es "+l+" und "+r+".":"Der Größe nach geordnet liegen "+l+" Werte links von "+D(z(v))+" und "+r+" rechts. Beim Median sind es gleich viele."};
  };
  /* Kreisdiagramm: Winkel v statt Anteil p */
  AB.sektor=function(v,p){
    if(!(v>0&&v<360)) return S("Der ganze Kreis hat nur 360°."); var s=E("svg",{viewBox:"0 0 520 210",role:"img"}), k=function(w,r){ return (260+r*Math.sin(w*G)).toFixed(1)+" "+(105-r*Math.cos(w*G)).toFixed(1); }; E("circle",{class:"ab-l ab-st","stroke-width":2.4,cx:260,cy:105,r:92},s); E("path",{class:"ab-r ab-dein",d:"M260 105L"+k(0,92)+"A92 92 0 "+(v>180?1:0)+" 1 "+k(v,92)+"Z"},s); E("text",{class:"ab-t ab-dein",x:260+56*Math.sin(v/2*G),y:111-56*Math.cos(v/2*G),"text-anchor":"middle"},s,z(v,1)+"°");
    return {b:s,s:nah(v,p*100,.06)?"Das ist der Anteil in Prozent. Der ganze Kreis hat aber 360°.":D("Dein Sektor")+" ist "+z(v/3.6,1)+" % vom Kreis. Es sollen "+z(p*100,1)+" % sein."};
  };
  /* indirekt proportional: Rechtecke mit gleicher Fläche */
  AB.rechteck=function(x0,y0,x1,v,nx,ny){
    var c=x0*y0; if(!(v>0)||v>y0*6) return S("Das Produkt bleibt immer gleich: "+z(x0)+" · "+z(y0)+" = "+z(c)+"."); var F=feld(-max(x0,x1)*(max(z(y0).length,z(v).length)>4?.3:.16),max(x0,x1)*1.14,-.14*max(y0,v),max(y0,v)*1.14,{leer:true}), k=function(x,y,cl){ E("rect",{class:"ab-r ab-"+cl,x:F.X(0),y:F.Y(y),width:F.X(x)-F.X(0),height:F.Y(0)-F.Y(y)},F.svg); }; k(x0,y0,"geg"); k(x1,v,"dein"); F.text([x0,0],z(x0),"geg",0,24); F.text([x1,0],z(x1),"dein",0,24); F.text([0,y0],z(y0),"geg",-8,6,"end"); F.text([0,v],z(v),"dein",-8,6,"end");
    return {b:F.svg,s:nah(x1*v,c,abs(c)*.003)?"Beide Rechtecke sind gleich groß.":nah(v,y0*x1/x0,.011)?"So wäre es bei direkter Proportionalität. Indirekt heißt: Das Produkt bleibt gleich, die Rechtecke müssen gleich groß sein.":"Das Produkt muss gleich bleiben: "+z(x0)+" · "+z(y0)+" = "+z(c)+". "+D("Dein Rechteck")+" hat aber "+z(x1)+" · "+z(v)+" = "+z(x1*v)+"."};
  };
  AB.saeule=function(w,n,v){
    if(!(v>0)) return null; var c=w*v, r=n/w, F=feld(-w*.35,w*1.35,-max(v,r)*.16,max(min(v,r*4),r)*1.2,{leer:true,nackt:true}); E("rect",{class:"ab-r ab-dein",x:F.X(0),y:F.Y(v),width:F.X(w)-F.X(0),height:F.Y(0)-F.Y(v)},F.svg); F.merk(F.Y(v),4); F.strecke([-w*.3,0],[w*1.3,0],"st",2.6); F.text([w/2,0],z(w)+" Minuten","ink",0,26); F.text([0,v/2],z(v),"dein",-10,6,"end"); F.text([w/2,v/2],"Fläche "+z(c),"dein",0,6);
    return {b:F.svg,s:nah(c,n,.06)?"Die Fläche passt.":nah(v,n)?"Das ist die Zahl der Personen. Sie steckt aber in der Fläche der Säule, denn die Klassen sind verschieden breit.":"Die Fläche der Säule muss "+z(n)+" Personen ergeben. "+D("Deine Säule")+" hat "+z(w)+" · "+z(v)+" = "+z(c)+"."};
  };

  /* ---------- Winkelfunktionen ---------- */
  function kreis(o){ var F=feld(-1.7,1.7,-1.25,1.25,{leer:true,gleich:true,H:310}); E("circle",{class:"ab-l ab-hilf ab-v",cx:F.X(0),cy:F.Y(0),r:F.X(1)-F.X(0)},F.svg); return F; }
  AB.kreisWert=function(f,a,v){
    var P=[Math.cos(a*G),Math.sin(a*G)], F=kreis(), r=f==="sin"?P[1]:P[0], an=f==="sin"?P[0]:P[1]; F.pfeil([0,0],P,"geg"); F.punkt(P,"geg",a+"°",P[0]?P[0]*30:0,P[1]?-P[1]*22+6:-14); if(abs(v)<=1.2){ if(f==="sin") F.strecke([-1.2,v],[1.2,v],"dein"); else F.strecke([v,-1.2],[v,1.2],"dein"); }
    return {b:F.svg,s:nah(v,r)?"Das passt zur Lage des Punktes.":abs(v)>1?"Mehr als 1 oder weniger als −1 geht nicht: Der Kreis hat den Radius 1.":(nah(v,an)?(f==="sin"?"Das ist der Cosinus. ":"Das ist der Sinus. "):"")+"Der "+(f==="sin"?"Sinus sagt, wie hoch":"Cosinus sagt, wie weit rechts")+" der Punkt bei "+a+"° steht. "+D("Deine Linie")+" geht nicht durch den Punkt."};
  };
  AB.bogenmass=function(v,g){
    var w=v/G, F=kreis(), P=[Math.cos(g*G),Math.sin(g*G)]; F.strecke([0,0],[P[0]*1.12,P[1]*1.12],"ziel"); F.text([P[0]*1.12,P[1]*1.12],g+"°","ziel",P[0]*24,-P[1]*18+6); F.strecke([0,0],[1,0],"hilf"); if(v>0&&w<=360){ F.bogen([0,0],F.X(1)-F.X(0),0,w,"dein"); F.punkt([Math.cos(v),Math.sin(v)],"dein"); }
    return {b:v>0&&w<=360?F.svg:null,s:nah(w,g,.7)?D("Dein Bogen")+" endet genau beim Winkel.":"Das Bogenmaß ist die Länge des Bogens am Einheitskreis. "+D(z(v))+" entspricht "+z(w,0)+"°, gesucht sind "+g+"°."};
  };
  /* Periode v von sin(b·x) */
  AB.periode=function(b,v){
    var p=2*PI/b, x1=max(p*1.35,min(v,p*2)*1.15), F=feld(-x1*.05,x1,-1.35,1.5,{leer:true,H:240}), f=function(x){ return Math.sin(b*x); }; F.kurve(f,"geg",0); if(v>0&&v<=x1){ F.strecke([v,-1.1],[v,1.1],"dein"); F.text([v,1.1],z(v),"dein",0,-8); F.punkt([v,f(v)],"dein"); } F.punkt([0,0],"geg");
    return {b:v>0?F.svg:null,s:v<=0?"Eine Periode ist eine Länge, also immer positiv.":nah(v,p,.011)?"Hier ist genau eine Welle fertig.":nah(v,p/2,.011)?"Hier ist erst die halbe Welle fertig. Nach der Periode geht es wieder von vorne los.":nah(v,b,1e-6)?"Das ist die Zahl b. Sie sagt, wie viele Wellen auf die Länge 2π passen.":nah(v,2*PI,.011)?"2π ist die Periode von sin(x). Hier steht noch ein Faktor vor dem x.":"An "+D("deiner Stelle "+z(v))+" "+(v<p?"ist die Welle noch nicht fertig.":"hat schon die nächste Welle begonnen.")};
  };
  /* Kurve a·sin(b·x) neben der gezeichneten */
  AB.wellen=function(a,b,ar,br){
    var x1=br<1?4*PI:2*PI, m=max(3,min(4,abs(a)))+.4, F=feld(-x1*.03,x1*1.02,-m,m,{leer:true,H:270}), A=nah(a,ar,.02), B=nah(b,br,.02); F.kurve(function(x){ return ar*Math.sin(br*x); },"geg",0); F.kurve(function(x){ return a*Math.sin(b*x); },"dein",0);
    return {b:F.svg,s:!b||!a?"Mit "+D((a?"b":"a")+" = 0")+" gibt es gar keine Welle.":A&&B?"Beide Kurven liegen aufeinander.":nah(a,-ar,.02)&&B?"Die Höhe stimmt. "+D("Deine Kurve")+" geht am Anfang aber "+(a>0?"hinauf":"hinunter")+", die blaue "+(ar>0?"hinauf":"hinunter")+".":B?"Die Wellenlänge stimmt. "+D("Deine Kurve")+" ist aber zu "+(abs(a)>abs(ar)?"hoch":"niedrig")+".":A?"Die Höhe stimmt. "+D("Deine Wellen")+" sind aber zu "+(abs(b)>br?"kurz":"lang")+(nah(b,1/br,.02)||nah(b,2*PI/br,.03)?". b ist 2π durch die Periode.":"."):D("Deine Kurve")+" hat noch eine andere Höhe und eine andere Wellenlänge."};
  };
  AB.gezeiten=function(d,a,b,lo,hi,T){
    var A=abs(a), u=d-A, o=d+A, y=rand([0,lo,hi,max(-3,u),min(hi*2.4,o)],.1), F=feld(-T*.06,T*2.1,y[0],y[1],{leer:true}), p=2*PI/abs(b), h=nah(u,lo,.03)&&nah(o,hi,.03); F.strecke([0,lo],[T*2.1,lo],"ziel"); F.strecke([0,hi],[T*2.1,hi],"ziel"); F.text([T*2.1,hi],"Flut "+z(hi)+" m","ziel",-6,-9,"end"); F.text([T*2.1,lo],"Ebbe "+z(lo)+" m","ziel",-6,24,"end"); F.kurve(function(t){ return d+a*Math.sin(b*t); },"dein",0);
    return {b:F.svg,s:!h?D("Deine Kurve")+" schwankt zwischen "+z(u)+" m und "+z(o)+" m. Sie soll zwischen "+z(lo)+" m und "+z(hi)+" m schwanken.":nah(p,T,.15)?a*b<0?"Höhen und Dauer passen. "+D("Deine Kurve")+" fällt am Anfang aber, bei t = 0 soll das Wasser steigen.":a<0?"Das ist dieselbe Kurve. Üblich sind aber positive Zahlen für a und b.":"Die Kurve passt zu Ebbe und Flut.":nah(abs(b),T,.05)||nah(abs(b),1/T,.003)?"d und a passen. Für b musst du 2π durch 12,4 rechnen, denn sin(x) hat die Periode 2π.":"d und a passen. Bei "+D("deinem b")+" dauert eine Welle aber "+z(p,1)+" Stunden, es sollen 12,4 sein."};
  };

  /* ---------- Gleichungen, Kosten, Gewinn ---------- */
  /* x² + 2h·x + q soll die Achse genau einmal berühren */
  AB.beruehren=function(h,q,x){
    var d=h*h-q, F=feld(-h-abs(h)*.9-3,-h+abs(h)*.9+3,min(-1,-d*1.3,-d-3),max(8,-d+12),{leer:true}); F.kurve(function(t){ return t*t+2*h*t+q; },"dein"); if(nah(d,0,1e-6)&&isFinite(x)) F.punkt([x,0],"dein",z(x),0,30);
    return {b:abs(d)<120?F.svg:null,s:nah(d,0,1e-6)?nah(x,-h)?"Die Parabel berührt die Achse in einem Punkt.":"q passt, die Parabel berührt die Achse. Setz deine Lösung ein: x² + px + q ergibt "+z(x*x+2*h*x+q)+" statt 0.":"Mit "+D("q = "+z(q))+" "+(d>0?"schneidet die Parabel die Achse zweimal, es gibt also zwei Lösungen.":"liegt die Parabel ganz über der Achse, es gibt also keine Lösung.")+" Bei genau einer Lösung berührt sie die Achse."};
  };
  /* Gewinnkurve g mit Maximum bei u: eingegeben sind Stückzahl, Gewinn oder Gewinnschwelle */
  AB.gipfel=function(g,u,Gm,s0,V,i){
    var x1=u*2-s0*.4, v=V[i], y=i===1?v:g(v), p, un=min(-Gm*.9,max(-3.2*Gm,isFinite(y)?y*1.15:0)), ob=max(Gm*1.35,min(3*Gm,i===1&&isFinite(v)?v*1.12:0)), F=feld(-x1*.05,x1,un,ob,{leer:true}); F.kurve(g,"geg",0);
    if(i===0){ if(y>un&&v>=0&&v<=x1) F.punkt([v,y],"dein",z(v),0,-16); return {b:F.svg,s:"Bei "+D(z(v)+" Stück")+" ist der Gewinn "+AB.geld(y)+" €. "+(v<u?"Ein Stück mehr bringt noch mehr, der Gipfel kommt erst.":"Ein Stück weniger bringt mehr, der Gipfel ist schon vorbei.")}; }
    if(i===1){ if(v>un&&v<ob) F.strecke([0,v],[x1,v],"dein"); return {b:F.svg,s:v>Gm?"So hoch kommt die Kurve nie.":"Die Kurve kommt noch höher. Setz die beste Stückzahl in G(x) ein."}; }
    p=y>un&&v>=0&&v<=x1; if(p) F.punkt([v,y],"dein",z(v),0,y<0?30:-16); return {b:F.svg,s:nah(v,2*u-s0)?"Hier endet der Gewinn wieder. Gefragt ist die kleinere der beiden Stellen.":"Bei "+D(z(v)+" Stück")+" ist der Gewinn "+AB.geld(y)+" €. "+(y<0?"Das ist noch ein Verlust.":"Es geht auch schon mit weniger Stück ohne Verlust.")};
  };
  /* Steigung in Grad oder Prozent: Dreieck mit 100 m waagrecht */
  AB.hang=function(prozent,grad,gefragt,v){
    var w=gefragt==="grad"?v:Math.atan(v/100)/G, F=feld(-6,116,-8,max(18,min(70,100*Math.tan(max(0,min(80,w))*G)))*1.25,{leer:true,nackt:true,gleich:true}), h=100*Math.tan(w*G); if(!(w>0&&w<80)) return null; F.strecke([0,0],[100,0],"st"); F.strecke([0,0],[100,h],"dein"); F.strecke([100,0],[100,h],"dein"); F.bogen([0,0],70,0,w,"dein",w>9?z(w,1)+"°":null); F.text([50,0],"100 m","ink",0,24); F.text([100,h/2],z(h,1)+" m","dein",10,6,"start");
    return {b:F.svg,s:gefragt==="grad"?nah(v,prozent,.02)?"Prozent und Grad sind verschiedene Maße. Bei "+D(z(v)+"°")+" steigt die Straße auf 100 m schon um "+z(h,1)+" m.":"Bei "+D(z(v)+"°")+" steigt die Straße auf 100 m um "+z(h,1)+" m. Es sollen "+z(prozent)+" m sein.":nah(v,grad,.02)?"Prozent und Grad sind verschiedene Maße. "+D(z(v)+" %")+" heißt "+z(v)+" m Höhe auf 100 m, das sind nur "+z(w,1)+"°.":D(z(v)+" %")+" heißt "+z(v)+" m Höhe auf 100 m. Das sind "+z(w,1)+"°, der Hang hat aber "+z(grad)+"°."};
  };

  /* ---------- Potenzen, Terme, Wurzelfunktion ---------- */
  /* s: Potenz im Formeltext wie "({1/9})^(-{1/2})", v ist die Antwort */
  AB.potenz=function(s,v){
    var m=/^(.+)\^(.+)$/.exec(s.replace(/[{}()]/g,"").replace(/−/g,"-")), zz=function(x){ var q=x.replace(",",".").split("/"); return [+q[0],+(q[1]||1)]; }, B=zz(m[1]), H=zz(m[2]), b=B[0]/B[1], p=abs(H[0]), q=H[1], t=/\//.test(m[1])?"("+m[1]+")":m[1], g=Math.pow(b,p/q), w=({2:"Quadratwurzel",3:"dritte Wurzel",4:"vierte Wurzel",5:"fünfte Wurzel"})[q], ho=q>1?p+"/"+q:""+p, neg=H[0]<0, fa=function(x,y){ return abs(x-y)<=.012*abs(y); };
    if(!p) return S(nah(v,0,1e-9)?"0 ist es nicht. Dividiere einmal "+t+"³ durch "+t+"³: So entsteht "+t+"⁰.":"Dividiere einmal "+t+"³ durch "+t+"³: So entsteht "+t+"⁰.");
    if(neg&&v<0) return S("Das Minus steht in der Hochzahl. Es macht aus der Potenz einen Kehrwert, keine negative Zahl."); if(neg&&fa(v,g)) return S("Das wäre "+t+" hoch "+ho+", also ohne das Minus. Der Kehrwert fehlt noch.");
    if(q>1&&fa(v,Math.pow(b,p))) return S("Das ist "+t+" hoch "+p+". Die "+w+" fehlt noch."); if(q>1&&p>1&&fa(v,Math.pow(b,1/q))) return S("Das ist erst die "+w+". Sie wird noch hoch "+p+" genommen.");
    if(fa(abs(v),b*p/q)) return S("Du hast mit der Hochzahl multipliziert. "+(q>1?"Ein Bruch in der Hochzahl heißt: Wurzel ziehen.":t+" hoch "+p+" heißt aber: "+p+"-mal der Faktor "+t+"."));
    return S(q>1?"Der erste Schritt ist die "+w+": Welche Zahl ergibt hoch "+q+" genommen "+m[1]+"?":neg?"Rechne zuerst "+t+" hoch "+p+", dann bilde den Kehrwert.":"Rechne "+p+"-mal den Faktor "+t+".");
  };
  /* mehrere Terme mit derselben Belegung W prüfen; L: richtige Werte, N: Sätze dazu */
  AB.termprobe=function(roh,W,L,N){
    var K=Object.keys(W), i, Q, w; for(i=0;i<L.length;i++){ Q=AB.lies(roh[i]||"",K); w=Q?Q(W):NaN; if(isFinite(w)&&!nah(w,L[i],.002)) return S("Setz zur Probe "+K.map(function(k){ return k+" = "+W[k]; }).join(" und ")+" ein. "+N[i]+", "+D("dein Term")+" ergibt "+z(w,3)+"."); } return null;
  };
  /* indirekt proportional: P(x0) = y0; Q ist der eingegebene Term in n */
  AB.indir=function(Q,n,x0,y0){
    var w=function(x){ var e={}; e[n]=x; return Q?Q(e):NaN; }, a=w(x0), b=w(2*x0); return !isFinite(a)?null:!nah(a,y0,.01)?S("Mach die Probe: Für "+n+" = "+z(x0)+" muss "+z(y0)+" herauskommen, "+D("dein Term")+" ergibt "+z(a)+"."):!nah(b,y0/2,.01)?S("Für "+n+" = "+z(x0)+" passt dein Term. Bei doppelt so viel, also "+n+" = "+z(2*x0)+", darf aber nur halb so viel herauskommen. "+D("Dein Term")+" ergibt "+z(b)+"."):null;
  };
  /* a·√x + b neben der gezeichneten Kurve */
  AB.wurzelkurve=function(a,b,ar,br){
    var f=function(p,q){ return function(x){ return x<0?NaN:p*Math.sqrt(x)+q; }; }, A=nah(a,ar), B=nah(b,br), y=rand([0,br,ar*2.7+br,max(-3,min(8,b)),max(-3,min(8,a*2.7+b))],.12), F=feld(-.7,7.6,y[0],y[1],{H:300}), ge=D("Deine Kurve"); F.kurve(f(ar,br),"geg",0); F.kurve(f(a,b),"dein",0);
    return {b:F.svg,s:A&&B?"Beide Kurven liegen aufeinander.":B?"Der Anfang bei x = 0 stimmt. "+ge+(a*ar<0?" geht aber in die falsche Richtung.":" ist aber zu "+(abs(a)>abs(ar)?"steil":"flach")+"."):A?"Die Form stimmt. "+ge+" liegt aber zu "+(b>br?"hoch":"tief")+".":ge+" beginnt bei x = 0 an der falschen Stelle, und die Form passt auch noch nicht."};
  };
})(AB);
