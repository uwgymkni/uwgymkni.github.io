/* Deine Antwort im Bild, sechster Teil (28.12.2026): Sätze und Bilder für die festen Aufgaben im Übungsteil der 5. Klasse. Ergänzt AB aus antwortbild.js und antwortbild2.js. */
(function(AB){
  "use strict";
  var z=AB.z, D=AB.D, nah=AB.nah, feld=AB.feld, rand=AB.rand, abs=Math.abs, min=Math.min, max=Math.max;
  function S(s){ return {b:null,s:s}; }
  AB.satz=AB.satz||S;
  /* Term t mit den Zahlen W prüfen, herauskommen muss soll; text sagt, was mit diesen Zahlen passiert */
  AB.probe=function(t,W,soll,text){ var Q=AB.lies(t||"",Object.keys(W)), w=Q?Q(W):NaN; return !isFinite(w)||abs(w-soll)<=1e-6*(1+abs(soll))?null:S(text+", "+D("dein Term")+" ergibt "+z(w)+"."); };
  /* Formel aus dem Feld F mit den Zahlen Z prüfen, unbekannte Namen bekommen der Reihe nach 200, 10, 20 */
  AB.formel=function(t,F,Z){
    var al=F.vars||(F.r.match(/[a-z]/gi)||["x"]).filter(function(v,j,L){ return L.indexOf(v)===j; }), W={}, P=AB.lies(F.r,al), Q=AB.lies(t||"",al), a, w; al.forEach(function(v,j){ W[v]=Z&&Z[v]!=null?Z[v]:[200,10,20,5][j]; }); a=P?P(W):NaN; w=Q?Q(W):NaN; if(!isFinite(a)||!isFinite(w)||abs(w-a)<=1e-6*(1+abs(a))) return null;
    var T=al.map(function(v){ return v+" = "+z(W[v]); }), l=T.pop(); return S("Setz zur Probe "+D((T.length?T.join(", ")+" und ":"")+l)+" ein: Herauskommen müssen "+z(a)+", "+D("dein Term")+" ergibt "+z(w)+".");
  };
  /* mehrere Terme, jeder mit eigener Variablenliste (Feld vars): der erste falsche kommt auf die Waage */
  AB.terme=function(roh,F){
    for(var i=0;i<F.length;i++){ var al=F[i].vars||["x"], P=F[i].kind==="term"&&AB.lies(F[i].r,al), Q=P&&AB.lies(roh[i]||"",al), r=Q&&AB.term(P,Q,al[1],null,null,al[0]); if(r){ if(F.length>1) r.s="Zur "+(i+1)+". Zeile: "+r.s; return r; } } return null;
  };
  /* Graph der eingegebenen Funktion f und die Punkte P = [[x, y, "P"], …], durch die er gehen soll */
  AB.durch=function(f,P,wort){
    var w=P.map(function(p){ return f(p[0]); }), X=rand(P.map(function(p){ return p[0]; }).concat(0),.5), Y=P.map(function(p){ return p[1]; }).concat(0), lo=min.apply(0,Y), hi=max.apply(0,Y), sp=hi-lo||4;
    w.forEach(function(v){ if(v>lo-sp*.8&&v<hi+sp*.8) Y.push(v); }); var R=rand(Y,.22), F=feld(X[0],X[1],R[0],R[1]), L=P.map(function(p,i){ return nah(w[i],p[1],sp*.004); }), b=L.indexOf(false), g=L.indexOf(true);
    F.kurve(f,"dein"); P.forEach(function(p,i){ F.punkt(p,"ziel",p[2],16,w[i]>p[1]?26:-10,"start"); });
    return {b:F.svg,s:b<0?"Jetzt geht "+D("deine "+wort)+" durch alle Punkte.":D("Deine "+wort)+(g<0?" geht an den Punkten vorbei":" geht durch "+P[g][2]+", aber nicht durch "+P[b][2])+". Bei x = "+z(P[b][0])+" hat sie den Wert "+z(w[b])+", es soll "+z(P[b][1])+" sein."};
  };
  /* Seil unter dem Winkel al: Es soll bis auf die Höhe h reichen, v ist die eingegebene Länge */
  AB.seil=function(h,al,v){
    var G=Math.PI/180, sn=Math.sin(al*G), co=Math.cos(al*G), s=h/sn, q=v*sn, t=function(w){ return nah(v,w,1.1); }; if(!(v>0)) return S("Eine Länge ist immer größer als 0.");
    var m=min(v,1.45*s), F=feld(-.05*s,max(m,s)*co+.14*s,-.06*s,max(h,m*sn)+.12*s,{leer:true,nackt:true,gleich:true}); F.strecke([-.05*s,0],[max(m,s)*co+.14*s,0],"st",2.4); F.strecke([0,h],[max(m,s)*co+.14*s,h],"ziel"); F.text([0,h],z(h)+" m hoch","ziel",6,-10,"start");
    F.bogen([0,0],64,0,al,"geg",al+"°"); F.strecke([0,0],[m*co,m*sn],"dein"); F.text([m*co*.55,m*sn*.55],z(v)+" m","dein",12,26,"start");
    return {b:F.svg,s:abs(v-abs(h/Math.sin(al)))<1.6?AB.RAD:t(h/co)?"Der Höhenunterschied liegt dem Winkel gegenüber. Du hast ihn wie die anliegende Seite behandelt.":t(h/Math.tan(al*G))?"Das ist die waagrechte Entfernung. Das Seil ist die schräge Seite, also die längste im Dreieck.":v<=h?D("Dein Seil")+" ist kürzer als der Höhenunterschied. Im rechtwinkligen Dreieck ist das Seil aber die längste Seite.":D("Dein Seil")+" reicht unter "+al+"° "+(q<h?"nur ":"schon ")+"auf "+z(q,0)+" m hinauf. Es sollen "+z(h)+" m sein."};
  };
  /* Elemente zählen. n: richtig, o.alle: alle ganzen Zahlen im Bereich, o.mit/o.ohne: beide Grenzen dabei/keine dabei, o.nu: 0 gehört dazu */
  AB.zaehl=function(v,n,o){
    var t=function(w){ return w!=null&&v===w&&w!==n; };
    return S(v<0||v!==Math.round(v)?"Elemente zählt man einzeln, das Ergebnis ist eine natürliche Zahl.":t(o.alle)?"So viele ganze Zahlen sind es. In "+o.name+" gehören aber nicht alle davon.":t(o.mit)?"Bei &lt; gehört die Grenze nicht dazu.":t(o.ohne)?"Bei ≤ gehört die Grenze dazu.":o.nu&&v===n-1?"Hast du an die 0 gedacht?":"Schreib die Zahlen einzeln auf, von der kleinsten bis zur größten.");
  };
  /* natürliche Zahlen von a bis b zählen */
  AB.vonbis=function(v,a,b){ return S(v===b-a-1?"Bei ≤ gehören beide Grenzen dazu.":"Denk an ein kleines Beispiel: Von 5 bis 7 sind es drei Zahlen, obwohl 7 − 5 nur 2 ist."+(v===b-a?" Dir fehlt also eine.":"")); };
  /* Diagramm mit drei Kreisen: f sind die Zahlen in den Feldern, k die Art der Frage, sonst der Name des ersten Kreises */
  AB.feld3=function(v,f,k){
    var e=f["100"]+f["010"]+f["001"], p=f["110"]+f["101"]+f["011"], m=f["111"];
    return S(k==="eins"?v===e+p||v===e+p+m?"Dabei sind auch Felder, in denen sich Kreise überschneiden. Dort sind es zwei oder drei.":"„Genau eine“ heißt: nur die drei Felder, die zu einem einzigen Kreis gehören."
      :k==="zwei+"?v===p?"Die Mitte gehört auch dazu, dort sind es sogar drei.":"„Mindestens zwei“ heißt: alle Felder, in denen sich Kreise überschneiden, auch das in der Mitte."
      :k==="zwei"?v===p+m?"In der Mitte sind es drei, nicht genau zwei.":"„Genau zwei“ heißt: die Felder, in denen sich zwei Kreise überschneiden, aber ohne die Mitte."
      :k==="alle"?v===e+p+m?"Auch die "+f["000"]+" außerhalb der Kreise wurden befragt.":"Befragt wurden alle, auch die außerhalb der Kreise. Jedes Feld zählt genau einmal."
      :v===f["100"]?"Das ist nur das Feld, in dem "+k+" allein steht. Zum ganzen Kreis gehören vier Felder.":"Zum Kreis "+k+" gehören alle vier Felder, die in ihm liegen.");
  };
  /* a, b und c aus der Funktionsgleichung: je drei Felder für f und g */
  AB.abc=function(V,F,i){
    var j=i-i%3, k=i%3, n=j?"g":"f", r=[F[j].r,F[j+1].r,F[j+2].r], v=[V[j],V[j+1],V[j+2]], tausch=function(p,q){ return !nah(r[p],r[q])&&nah(v[p],r[q])&&nah(v[q],r[p]); };
    return S(tausch(1,2)?"Bei "+n+" sind b und c vertauscht: b steht bei x, c ganz allein.":tausch(0,1)?"Bei "+n+" sind a und b vertauscht: a steht bei x², b bei x.":tausch(0,2)?"Bei "+n+" sind a und c vertauscht: a steht bei x², c ganz allein."
      :!r[k]?"In "+n+" gibt es "+(k===1?"kein Glied mit x":"keine Zahl ohne x")+". Welcher Wert passt dann zu "+"abc".charAt(k)+"?":k===0&&abs(r[0])===1&&!nah(v[0],-r[0])?"Vor x² steht keine Zahl. x² ist dasselbe wie 1 · x².":nah(v[k],-r[k])?r[k]<0?"Das Minus davor gehört zu "+"abc".charAt(k)+" dazu.":"Davor steht kein Minus.":"a ist die Zahl bei x², b die Zahl bei x, c steht allein.");
  };
  /* Bremsweg 0,01 · v²: i = 0 fragt nach dem Weg bei v km/h, i = 1 nach dem Faktor bei k-facher Geschwindigkeit */
  AB.brems=function(i,w,v,k){ return S(i?"Probier es aus: Rechne s(20) und s("+20*k+") und vergleich die beiden Bremswege.":nah(w,v*v)?"Der Faktor 0,01 fehlt noch.":nah(w,.02*v)?z(v)+"² heißt "+z(v)+" · "+z(v)+". Du hast mit 2 multipliziert.":nah(w,.01*v)?"Hier fehlt das Quadrat.":nah(w,.0001*v*v)?"Das Quadrat gehört nur zu v, nicht zu 0,01.":"Zuerst "+z(v)+" quadrieren, dann mit 0,01 multiplizieren."); };
  /* fallender Stein, Höhe H − 5t²: i = 0 Höhe nach t Sekunden, i = 1 Strecke in der n-ten Sekunde */
  AB.fall=function(i,w,H,t,n){ return S(!i?nah(w,5*t*t)?"So weit ist der Stein schon gefallen. Gefragt ist, wie hoch er noch ist.":nah(w,H-25*t*t)&&t?"Das Quadrat gehört nur zu "+t+", nicht zu 5.":nah(w,H-10*t)&&t!==2?t+"² heißt "+t+" · "+t+". Du hast mit 2 multipliziert.":nah(w,H-5*t)&&t!==1?"Hier fehlt das Quadrat bei "+t+".":"Setz "+t+" für t ein: zuerst quadrieren, dann mit 5 multiplizieren und von "+H+" abziehen."
    :nah(w,5*n*n)&&n>1?"So weit fällt er in "+n+" Sekunden insgesamt. Gefragt ist nur die "+n+". Sekunde.":nah(w,H-5*n*n)?"Das ist die Höhe nach "+n+(n>1?" Sekunden":" Sekunde")+". Gefragt ist eine Strecke.":"Die "+n+". Sekunde läuft von t = "+(n-1)+" bis t = "+n+". Vergleich die beiden Höhen."); };
  /* Seite eines Quadrats, Radius eines Kreises, Fallzeit: am Ende steht x² = Zahl */
  AB.wurzelprobe=function(art,A,w,ziel){
    if(!(w>0)) return S(art==="fall"?"Gesucht ist eine Zeit nach dem Loslassen, sie ist positiv.":"Eine Länge ist immer positiv.");
    if(art==="seite") return S(nah(w,A/4)?"Durch 4 dividiert man beim Umfang. Beim Flächeninhalt gilt Seite mal Seite.":"Mach die Probe: "+D(z(w))+" · "+z(w)+" ist "+z(w*w)+", es sollen "+z(A)+" sein.");
    var P=Math.PI; if(art==="radius") return S(nah(w,A/P)?"Das ist r². Die Wurzel fehlt noch.":nah(w,Math.sqrt(A))?"Hier fehlt π: Der Flächeninhalt ist r² · π.":nah(w,A/2/P)?"Das wäre der Radius, wenn "+z(A)+" m der Umfang wären.":nah(w,2*Math.sqrt(A/P))?"Das ist der Durchmesser.":"Mach die Probe: Mit "+D("r = "+z(w)+" m")+" ist der Flächeninhalt "+z(w*w*P)+" m², es sollen "+z(A)+" m² sein.");
    return S(nah(w,(A-ziel)/5)?"Das ist t². Die Wurzel fehlt noch.":ziel&&nah(w,Math.sqrt(A/5)/2)?"Halbe Zeit heißt nicht halbe Höhe: Der Stein wird immer schneller.":"Setz "+D("t = "+z(w))+" ein: Die Höhe wäre dann "+z(A-5*w*w)+" m, es sollen "+z(ziel)+" m sein.");
  };
})(AB);
