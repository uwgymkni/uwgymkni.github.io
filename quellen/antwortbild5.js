/* Deine Antwort im Bild, fünfter Teil (28.12.2026): für die Lernstationen der 5. Klasse. Ergänzt AB aus antwortbild.js und antwortbild2.js. */
(function(AB){
  "use strict";
  var z=AB.z, D=AB.D, nah=AB.nah, feld=AB.feld, rand=AB.rand, G=Math.PI/180, abs=Math.abs, min=Math.min, max=Math.max, NN={g:"Gegenkathete",a:"Ankathete",h:"Hypotenuse"};
  function S(s){ return {b:null,s:s}; }
  /* die drei Seiten aus zweien; null, wenn es das Dreieck nicht gibt */
  function seiten(s){ var g=s.g, a=s.a, h=s.h; if(h!=null&&(g!=null?g:a)>=h-1e-9) return null; if(h==null) h=Math.hypot(g,a); else if(a==null) a=Math.sqrt(h*h-g*g); else g=Math.sqrt(h*h-a*a); return {g:g,a:a,h:h,w:Math.atan2(g,a)/G}; }
  function dreieck(F,t,c,txt){ var A=[0,0], C=[t.a,0], B=[t.a,t.g], q=min(t.a,t.g)*.13; F.strecke(A,C,c.a); F.strecke(C,B,c.g); F.strecke(A,B,c.h); F.strecke([t.a-q,0],[t.a-q,q],"st",2); F.strecke([t.a-q,q],[t.a,q],"st",2); if(txt.a) F.text([t.a*.5,0],txt.a,c.a,0,26); if(txt.g) F.text([t.a,t.g/2],txt.g,c.g,12,6,"start"); if(txt.h) F.text([t.a*.46,t.g*.46],txt.h,c.h,-12,-8,"end"); }
  /* Eine Seite berechnet: Aus der gegebenen Seite und der Antwort v entsteht ein Dreieck. Stimmt der Winkel? kn, wa: "g", "a" oder "h"; n: Name der gesuchten Seite */
  AB.dreieckprobe=function(kn,wa,al,K,v,u,n){
    var num=kn==="h"||wa==="h"?(kn==="a"||wa==="a"?"a":"g"):"g", f=num==="a"?Math.cos:kn==="h"||wa==="h"?Math.sin:Math.tan, soll=function(w){ return wa===num?K*f(w):K/f(w); }, s={}, t; u=u||"cm"; n=(n==null?"x = ":n&&n+" = ")+z(v)+" "+u;
    if(nah(abs(v),abs(soll(al)),.011)&&!nah(v,soll(al*G),.02)) return S(AB.RAD); if(!(v>0)) return S("Eine Länge ist immer positiv."); s[kn]=K; s[wa]=v; t=seiten(s);
    if(!t) return S(wa==="h"?"Die Hypotenuse wäre mit "+D(z(v)+" "+u)+" nicht länger als die "+NN[kn]+" mit "+z(K)+" "+u+". Sie ist aber immer die längste Seite.":"Eine Kathete mit "+D(z(v)+" "+u)+" ist zu lang: Die Hypotenuse hat nur "+z(K)+" "+u+", und sie ist immer die längste Seite.");
    var c={g:"hilf",a:"hilf",h:"hilf"}, x={}, m=max(t.a,t.g), F=feld(-t.a*.16-m*.05,t.a*1.02+m*.3,-m*.2,t.g+m*.12,{leer:true,nackt:true,gleich:true,H:270}); c[kn]="geg"; c[wa]="dein"; x[kn]=z(K)+" "+u; x[wa]=n;
    dreieck(F,t,c,x); F.bogen([0,0],54,0,t.w,"dein",z(t.w,0)+"°"); F.merk(F.Y(t.g),12); F.merk(F.Y(0),30);
    return {b:F.svg,s:abs(t.w-al)<.3?"Damit kommt genau der Winkel von "+al+"° heraus.":"Mit "+D(n)+" wäre der Winkel im Dreieck "+z(t.w,abs(t.w-al)<1||t.w<10?1:0)+"°. Es sollen aber "+al+"° sein."};
  };
  /* Winkel aus zwei Seiten r1 = v1, r2 = v2: Die Antwort v als Strahl */
  AB.strahl=function(r1,r2,v1,v2,v,u){
    var s={}, t; s[r1]=v1; s[r2]=v2; t=seiten(s); if(!t) return null; u=u||"cm"; var c={g:"hilf",a:"hilf",h:"hilf"}, x={}, m=max(t.a,t.g); c[r1]=c[r2]="geg"; x[r1]=z(v1)+" "+u; x[r2]=z(v2)+" "+u;
    var F=feld(-t.a*.16-m*.05,t.a*1.02+m*.3,-m*.2,t.g+m*.22,{leer:true,nackt:true,gleich:true,H:280}); dreieck(F,t,c,x); if(v>0&&v<90){ var l=1.25*t.h; F.strecke([0,0],[l*Math.cos(v*G),l*Math.sin(v*G)],"dein"); if(v>6) F.bogen([0,0],58,0,v,"dein",z(v,1)+"°"); } F.merk(F.Y(0),30); F.merk(F.Y(t.g+m*.1),4);
    return {b:F.svg,s:nah(v,t.w,.06)?"Der Strahl geht genau durch die Ecke.":nah(v,t.w*G,.004)?AB.RAD:!(v>0)||v>=90?"Neben dem rechten Winkel bleiben für α weniger als 90°, und mehr als 0° müssen es auch sein.":nah(v,90-t.w,.15)?"Das ist der andere spitze Winkel. Schau, welche Seite α gegenüberliegt.":D("Dein Strahl")+" mit "+z(v,1)+"° läuft "+(v>t.w?"über":"unter")+" der Ecke vorbei."};
  };
  /* Scheitel von y = a(x − xs)² + ys */
  AB.scheitel=function(a,xs,ys,V,b){
    var gx=nah(V[0],xs), gy=nah(V[1],ys), p=function(u,w){ return function(x){ return a*(x-u)*(x-u)+w; }; }, si=a>0?1:-1, y=[ys,V[1],ys+si*5.5,V[1]+si*3], xx=[xs,V[0]], weit=abs(V[0]-xs)>9||abs(V[1]-ys)>14, F=weit?null:feld(min.apply(0,xx)-2.6,max.apply(0,xx)+2.6,min.apply(0,y)-.8,max.apply(0,y)+.8,{leer:true,H:320}); if(F){ F.kurve(p(xs,ys),"geg"); F.kurve(p(V[0],V[1]),"dein"); F.punkt([V[0],V[1]],"dein"); }
    return {b:F&&F.svg,s:gx&&gy?"Beide Parabeln liegen aufeinander.":gx?"Die Achse stimmt. "+D("Dein Scheitel")+" liegt aber zu "+(V[1]>ys?"hoch":"tief")+": Setz "+z(xs)+" noch einmal in f ein.":nah(V[0],-xs)&&xs?b==null?"Schau auf die Vorzeichen in den Klammern: Wann wird jede von ihnen null?":"Schau auf das Vorzeichen: In der Formel steht −b, und b ist hier "+(b<0?"selbst schon negativ":"positiv")+".":D("Deine Parabel")+" liegt zu weit "+(V[0]>xs?"rechts":"links")+(gy?".":", und in der Höhe passt sie auch noch nicht.")};
  };
  /* Von A aus um den Vektor w verschoben, V ist der angegebene Endpunkt */
  AB.weg=function(A,w,V,n){
    var d=[V[0]-A[0],V[1]-A[1]], P=function(p){ return "("+z(p[0])+" | "+z(p[1])+")"; }, l=Math.hypot(w[0],w[1]), W=AB.kurz(d,2.4*l+3), Z=[A[0]+W[0],A[1]+W[1]], F=AB.vfeld([A,Z,[0,0],w],{leer:true}); if(nah(d[0],w[0])&&nah(d[1],w[1])) return {b:null,s:"Der Weg passt."}; n=n||"A";
    F.pfeil([0,0],w,"geg","verlangt"); F.punkt(A,"geg",n); if(l&&(W[0]||W[1])) F.pfeil(A,Z,"dein");
    return {b:F.svg,s:nah(V[0],w[0]-A[0])&&nah(V[1],w[1]-A[1])||nah(V[0],A[0]-w[0])&&nah(V[1],A[1]-w[1])?"Du hast abgezogen. Punkt plus Vektor ergibt den neuen Punkt.":nah(V[0],w[0])&&nah(V[1],w[1])?"Das ist nur der Vektor. Er muss noch in "+n+" beginnen.":"Von "+n+" zu "+D("deinem Punkt")+" führt der Weg "+P(d)+". Verlangt ist "+P(w)+"."};
  };
  /* T(x) berechnen: a·x + b */
  AB.linear=function(v,a,b,x){
    var t=function(w){ return nah(v,w,1e-6)&&!nah(v,a*x+b,1e-6); }, k=function(n){ return n<0?"("+z(n)+")":z(n); };
    return t(-a*x+b)?S(k(a)+" · "+k(x)+" ist "+z(a*x)+". Dort ist das Vorzeichen verloren gegangen."):t(a*x-b)?S("Der erste Teil stimmt. Schau auf das Vorzeichen bei "+z(abs(b))+"."):t(a*(x+b))?S("Zuerst wird multipliziert, dann "+(b<0?"abgezogen":"addiert")+". Eine Klammer steht nicht da."):t(a+x+b)?S("Zwischen "+k(a)+" und x steht ein Malpunkt, auch wenn man ihn nicht schreibt."):null;
  };
  /* γ aus drei Seiten: Welche Seite c gehört zum eigenen Winkel? */
  AB.gamma=function(a,b,c,v){
    var ri=Math.acos((a*a+b*b-c*c)/2/a/b)/G, w=Math.sqrt(a*a+b*b-2*a*b*Math.cos(v*G)); return S(nah(v,ri,.06)?"Der Winkel passt zu den drei Seiten.":nah(v,ri*G,.004)?AB.RAD:!(v>0&&v<180)?"Ein Winkel im Dreieck liegt immer zwischen 0° und 180°.":nah(v,180-ri,.06)?"Der Cosinus hat das falsche Vorzeichen: Oben im Bruch steht a² + b² − c², nicht umgekehrt.":"Mach die Probe: Mit "+D("γ = "+z(v,1)+"°")+" wäre c = "+z(w,1)+" cm lang. Laut Angabe sind es "+z(c)+" cm.");
  };
  /* blau: verlangter Winkel, rosa: der Winkel, der zur Antwort gehört */
  AB.strahlen=function(al,be,s){
    var w=be<-3||be>90, F=feld(w?-1.6:-.1,1.6,w?-1.2:-.16,w?1.2:1.12,{leer:true,nackt:true,gleich:true,H:w?330:270}), q=be<al?1:-1, P=function(a){ return [Math.cos(a*G)*1.15,Math.sin(a*G)*1.15]; };
    F.strecke([w?-1.4:0,0],[1.4,0],"st",2.4); [[al,"geg",-q],[be,"dein",q]].forEach(function(r){ var p=P(r[0]); F.pfeil([0,0],p,r[1]); if(abs(r[0])>5) F.bogen([0,0],r[1]==="geg"?52:74,0,r[0],r[1]); F.text(p,z(r[0],1)+"°",r[1],p[0]<0?-10:12,r[2]*(abs(al-be)<14?13:0)+6,p[0]<0?"end":"start"); });
    return {b:F.svg,s:nah(al,be,.06)?"Beide Strahlen liegen aufeinander.":s};
  };
  /* Zeigt der Strahl unter dem Winkel v zum Punkt P mit dem Namen n? */
  AB.richtung=function(P,v,n){
    var w=((v%360)+360)%360, a=Math.atan2(P[1],P[0])/G, ri=(a+360)%360, wo=function(a){ return ["rechts oben","links oben","links unten","rechts unten"][Math.floor(a/90)%4]; }, r=Math.hypot(P[0],P[1])*1.3, m=max(-360,min(360,v)), F=feld(-r,r,-r*.62,r*.62,{gleich:true,H:320});
    F.punkt(P,"geg",n); F.pfeil([0,0],[r*.85*Math.cos(v*G),r*.85*Math.sin(v*G)],"dein"); if(abs(m)>4) F.bogen([0,0],44,0,m,"dein");
    return {b:F.svg,s:nah(w,ri,.06)?v>=0&&v<360?"Der Strahl geht genau durch "+n+".":"Die Richtung stimmt. Gefragt ist aber ein Winkel zwischen 0° und 360°.":nah(v,Math.atan(P[1]/P[0]),.01)||nah(v,ri*G,.01)||nah(v,180+Math.atan(P[1]/P[0]),.02)?AB.RAD:nah(abs(w-ri),180,.06)?D("Dein Strahl")+" zeigt genau in die Gegenrichtung.":wo(w)!==wo(ri)?D("Dein Strahl")+" zeigt nach "+wo(w)+". "+n+" liegt aber "+wo(ri)+".":"Der Quadrant stimmt. "+D("Dein Strahl")+" geht aber noch an "+n+" vorbei."};
  };
  /* Vektor mit der Länge L unter dem Winkel w */
  AB.vPolar=function(L,w,V,u){
    var R=[L*Math.cos(w*G),L*Math.sin(w*G)], l=Math.hypot(V[0],V[1]), W=AB.kurz(V,L*1.7), F=AB.vfeld([[0,0],R,W],{leer:true}); if(!l) return S("Der Nullvektor hat keine Richtung."); var re=W[0]*R[1]-W[1]*R[0]<0; F.pfeil([0,0],R,"geg"); F.text([R[0]*.6,R[1]*.6],z(L)+" "+u+", "+w+"°","geg",re?14:-14,re?20:-10,re?"start":"end"); F.pfeil([0,0],W,"dein");
    return {b:F.svg,s:nah(V[0],R[1],.02)&&nah(V[1],R[0],.02)?"Die beiden Komponenten sind vertauscht. Zur x-Achse gehört der Cosinus.":nah(V[0],L*Math.cos(w),.05)&&nah(V[1],L*Math.sin(w),.05)?AB.RAD:nah(V[0],R[0],.03)&&nah(V[1],R[1],.03)?"Betrag und Richtung stimmen.":D("Dein Vektor")+" hat den Betrag "+z(l,1)+" "+u+" und den Winkel "+z(Math.atan2(V[1],V[0])/G,1)+"° zur x-Achse. Verlangt sind "+z(L)+" "+u+" und "+w+"°."};
  };
  /* Parallelogramm ABCD, V ist das angegebene D */
  AB.viereck=function(A,B,C,V){
    var d=[C[0]-B[0],C[1]-B[1]], e=[V[0]-A[0],V[1]-A[1]], P=function(p){ return "("+z(p[0])+" | "+z(p[1])+")"; }, W=AB.kurz(e,2.4*(Math.hypot(d[0],d[1])+Math.hypot(B[0]-A[0],B[1]-A[1]))), X=[A[0]+W[0],A[1]+W[1]], F=AB.vfeld([A,B,C,X]), ok=nah(e[0],d[0])&&nah(e[1],d[1]);
    F.strecke(A,B,"geg"); F.strecke(B,C,"geg"); F.strecke(C,X,"dein"); F.strecke(X,A,"dein"); F.punkt(A,"geg","A",-14,22,"end"); F.punkt(B,"geg","B",14,22,"start"); F.punkt(C,"geg","C",14,-8,"start"); if(W[0]===e[0]&&W[1]===e[1]) F.punkt(X,"dein","D",X[0]>A[0]&&X[0]>C[0]?16:-14,-10,X[0]>A[0]&&X[0]>C[0]?"start":"end");
    return {b:F.svg,s:ok?"Gegenüberliegende Seiten sind parallel und gleich lang.":nah(e[0],-d[0])&&nah(e[1],-d[1])?"Von A aus bist du genau in die Gegenrichtung gegangen.":nah(V[0],B[0]+C[0]-A[0])&&nah(V[1],B[1]+C[1]-A[1])?"Auch damit entsteht ein Parallelogramm, die Ecken heißen der Reihe nach aber A, B, D, C.":"Von B nach C führt der Weg "+P(d)+", von A zu "+D("deinem D")+" aber "+P(e)+". Im Parallelogramm müssten beide gleich sein."};
  };
  /* Nullstellen einer Parabel, kleinere zuerst */
  AB.nullst2=function(a,xs,ys,V){
    var f=function(x){ return a*(x-xs)*(x-xs)+ys; }, d=Math.sqrt(-ys/a), R=[xs-d,xs+d], fa=V.filter(function(v){ return abs(f(v))>.02*abs(a); }), X=V.filter(function(v){ return abs(v-xs)<d+4; }), x=rand([xs-d,xs+d].concat(X),.22), h=max(abs(ys)*.7,2), F=feld(x[0],x[1],min(ys,-h)-.6,max(ys,h)+.6,{leer:true,H:300});
    F.kurve(f,"geg"); X.forEach(function(v){ var y=f(v); if(abs(y)>.02) F.strecke([v,0],[v,max(F.y0,min(F.y1,y))],"dein"); F.punkt([v,0],"dein",z(v),0,y>0?30:-16); });
    return {b:F.svg,s:fa.length?fa.map(function(v){ return "An "+D("deiner Stelle "+z(v))+" ist f("+z(v)+") = "+z(f(v))+"."; }).join(" ")+" An einer Nullstelle kommt 0 heraus.":nah(V[0],V[1])?"Beide Male dieselbe Stelle. Die Parabel schneidet die Achse aber zweimal.":V[0]>V[1]?"Beide Stellen stimmen. Die kleinere gehört nach vorne.":"An beiden Stellen trifft die Parabel die Achse."};
  };
  /* Quadrat ergänzen: x² + p·x = q; gefragt sind das Eckchen, (x + p/2)² und die positive Lösung */
  AB.eckchen=function(p,q,V){
    var h=p/2, e=h*h, w=Math.sqrt(q+e); return !nah(V[0],e)?nah(V[0],p*p)?S(z(p)+"² ist das Quadrat der ganzen Zahl. Zuerst halbieren, dann quadrieren."):nah(V[0],h)?S(z(h)+" ist die Seite des Eckchens. Gefragt ist seine Fläche."):nah(V[0],p)?S(z(h)+"² heißt "+z(h)+" · "+z(h)+", nicht "+z(h)+" · 2."):null:!nah(V[1],q+e)?nah(V[1],q)?S("Links ist das Eckchen dazugekommen. Dann gehört es auch rechts dazu."):nah(V[1],w)?S("Das ist x + "+z(h)+" ohne Quadrat."):null:nah(V[2],w)?S("Das ist x + "+z(h)+". Für x musst du noch "+z(h)+" abziehen."):nah(V[2],-w-h)?S("Auch diese Zahl löst die Gleichung. Hier ist x aber eine Seitenlänge, also positiv."):AB.einsetzen("x² + "+p+"x = "+q,V[2]);
  };

  /* Rundungsintervall [q − e/2; q + e/2[ */
  AB.runden=function(q,e,V){
    if(!(V[0]<V[1])) return S("Links steht die kleinere Grenze, rechts die größere."); var st=e<1?1:0, n=st+2, W={a:V[0],b:V[1],bo:true}, R={a:+(q-e/2).toFixed(4),b:+(q+e/2).toFixed(4),bo:true};
    return AB.intervall(W,R,{mitte:[q,z(q)],satz:function(t,w){ return z(t,n)+" wird auf "+z(Math.floor(t/e+.5+1e-9)*e,st)+" gerundet, "+(w?"liegt aber in deinem Intervall.":"fehlt aber in deinem Intervall."); }});
  };

  /* ---------- Gleichungen in x: die Probe ---------- */
  /* „3x² + 6x − 9 = 0“ aus der Anzeige lesen: Koeffizienten links und rechts, sonst null */
  function seite(s){ var c=[0,0,0], ok=true; (s.match(/[+-]?[^+-]+/g)||[]).forEach(function(t){ var m=/^([+-]?)(\d*\.?\d*)(x²|x)?$/.exec(t); if(!m||!(m[2]||m[3])){ ok=false; return; } c[m[3]==="x²"?2:m[3]?1:0]+=(m[1]==="-"?-1:1)*(m[2]===""?1:+m[2]); }); return ok?c:null; }
  function lesen(l){ var t=String(l).replace(/<[^>]+>/g,"").replace(/&nbsp;|\s/g,"").replace(/−/g,"-").replace(/,/g,".").split("="), a, b; if(t.length!==2) return null; a=seite(t[0]); b=seite(t[1]); return a&&b?[a,b]:null; }
  function wert(c,x){ return c[2]*x*x+c[1]*x+c[0]; }
  AB.einsetzen=function(l,v){ var g=lesen(l); return g&&S("Setz "+D("x = "+z(v,4))+" ein: Links kommt "+z(wert(g[0],v))+" heraus, rechts "+(g[1][1]||g[1][2]?"":"steht ")+z(wert(g[1],v))+"."); };
  /* Lösungsmenge V, richtig ist R: Was ist zu viel, was fehlt? */
  AB.loesung=function(l,R,V){
    var g=lesen(l), c, fa, fe, in_=function(L){ return function(v){ return !L.some(function(r){ return abs(v-r)<=.012; }); }; }; if(!g) return null; c=[0,1,2].map(function(i){ return g[0][i]-g[1][i]; }); fa=V.filter(in_(R)); fe=R.filter(in_(V));
    return S(fa.length?fa.slice(0,2).map(function(v){ return AB.einsetzen(l,v).s; }).join(" ")+(R.length||c[1]?"":" Kann ein Quadrat negativ sein?"):!fe.length?"Alle Lösungen sind dabei.":!V.length?"Die Lösungsmenge ist nicht leer. "+(!c[1]?"Form so um, dass x² allein steht.":c[0]?"Rechne die Diskriminante noch einmal nach.":"Setz einmal 0 ein."):"Diese Lösung stimmt, "+(fe.some(function(r){ return abs(r)<1e-9; })?"eine ist aber verloren gegangen. Hast du durch x dividiert?":"es gibt aber noch eine zweite. "+(!c[1]?"Welche andere Zahl hat dasselbe Quadrat?":c[0]?"Vor der Wurzel steht ±.":"Auch der andere Faktor kann null werden.")));
  };
})(AB);
