/* ============ Lösungsformel, Diskriminante und Scheitelform (28.12.2026) ============
   Schreibweisen wie in den Lernstationen „klein“, „gross“, „disk“, „sform“ und „weg“: p und q mit Vorzeichen, D = b² − 4ac, Scheitel S(u | v).
   Neue Aufgabenarten: qf.scheitel, qf.sform, qf.auf, qf.sber (Route 9) und qg.pq, qg.klein, qg.gross, qg.disk, qg.diskc (Route 10), dazu qg.weg mit Rechnung. */
var LKF=M("x = -{p/2} ± sqrt(({p/2})^2 - q)"), LGF=M("x = {-b ± sqrt(D)/2a}")+" mit "+M("D = b^2 - 4ac");
/* a · (x − u)² + v als Formelquelltext */
function qsf(a,u,v){ var x=u?"(x "+(u<0?"+ ":"- ")+qn(u)+")^2":"x^2"; return (a===1?"":a===-1?"-":fk(a)+(u?" * ":""))+x+(v?(v<0?" - ":" + ")+qn(v):""); }
function qgl(a,b,c){ return qterm(a,b,c)+" = 0"; }
/* Fenster und Bild für den Lösungsweg */
function qviz(a,b,c,pts){
  var u=-b/2/a, v=c-b*b/4/a, D=b*b-4*a*c, d=D>0?Math.sqrt(D)/2/Math.abs(a):0, r=Math.max(d+1.5,3), x0=Math.min(Math.floor(u-r),-1), x1=Math.max(Math.ceil(u+r),1), h=Math.max(Math.abs(v)*1.2,3), lo=Math.min(v,0)-h*.25, hi=Math.max(v,0)+h*.25;
  if(a>0&&v>=0) hi=v+Math.max(h,4); if(a<0&&v<=0) lo=v-Math.max(h,4);
  var st=AB.schritt((hi-lo)/7)||1, sx=AB.schritt((x1-x0)/10)||1; if(sx<1) sx=1;
  return vQ([x0,x1],[Math.floor(lo/st)*st,Math.ceil(hi/st)*st],{W:520,H:420,sx:sx,sy:st}); }
function qnst(V,L){ L.forEach(function(x,i){ V.Pt(x,0,num(x),"--rise",.5+.2*i,{dx:i||L.length<2?8:-8,anchor:i||L.length<2?"start":"end",dy:-10}); }); }
/* Falsche Lösungsmenge: die eigenen Stellen an der Parabel, dazu der wahrscheinliche Denkfehler */
function qBild(a,b,c,roh,L,form){
  var V=parseMenge(roh,true), f=qf(a,b,c); if(!V||mEq(V,L)) return null; V=uniq(V);
  if(!V.length) return {b:null,s:"Du sagst: keine Lösung. Dann müsste unter der Wurzel etwas Negatives stehen. Rechne diese Zahl noch einmal nach und achte auf die Vorzeichen."};
  var F=V.filter(function(x){ return !L.some(function(r){ return AB.nah(x,r); }); }), u=-b/2/a, v=c-b*b/4/a, d=v/a<0?Math.sqrt(-v/a):1.5, X=V.filter(function(x){ return Math.abs(x-u)<3*d+6; }), B=null;
  if(X.length){ var xr=AB.rand([u-d,u+d].concat(X),.22), h=Math.max(Math.abs(v)*.7,2), P=AB.feld(xr[0],xr[1],Math.min(v,-h)-.6,Math.max(v,h)+.6,{leer:true,H:300}); P.kurve(f,"geg");
    X.forEach(function(x){ var y=f(x); if(Math.abs(y)>.02) P.strecke([x,0],[x,Math.max(P.y0,Math.min(P.y1,y))],"dein"); P.punkt([x,0],"dein",AB.z(x),0,y>0?30:-16); }); B=P.svg; }
  var um=L.length&&b&&V.length===L.length&&V.every(function(x){ return L.some(function(r){ return AB.nah(-x,r); }); }), s;
  if(um) s="Die Beträge passen, die Vorzeichen nicht. In der Formel steht "+(form==="gross"?"−b, und b ist hier "+(b<0?"schon negativ":"positiv"):"−p/2, und p ist hier "+(b/a<0?"schon negativ":"positiv"))+".";
  else if(F.length&&a!==1&&F.length===V.length&&L.length===2&&V.every(function(x){ return L.some(function(r){ return AB.nah(x,r*a)||AB.nah(x,-r*a); }); })) s="Der Zähler stimmt. Dividiert wird aber durch 2a, nicht nur durch 2.";
  else if(F.length) s="An "+AB.D("deiner Stelle "+AB.z(F[0]))+" kommt links "+AB.z(f(F[0]))+" heraus, nicht 0.";
  else s="Diese Lösung stimmt. Vor der Wurzel steht aber ±, das gibt zwei Fälle.";
  return {b:B,s:s}; }
function qpq(even){ var x,y,p,q; do{ x=ri(-7,6); y=x+ri(1,9); p=-(x+y); q=x*y; }while(!p||!q||p%2); return {p:p,q:q,L:[x,y]}; }
function qabc(){ var a,x,y,b,c,g=function(v){ return Math.abs(v-Math.round(v))<1e-9; }; do{ a=pick([2,3,4,5,-1,-2]); x=ri(-4,4); y=ri(-6,9)/Math.abs(a); b=-a*(x+y); c=a*x*y; }while(!g(b)||!g(c)||!Math.round(b)||!Math.round(c)||Math.abs(x-y)<1e-9||!g(y*100)); b=Math.round(b); c=Math.round(c);
  return {a:a,b:b,c:c,D:b*b-4*a*c,L:[x,y].sort(function(s,t){ return s-t; })}; }
function qpS(p,q,L){ var R=p*p/4-q, w=Math.sqrt(R); return [
  {t:"p und q mit Vorzeichen ablesen.",m:M("p = "+fk(p))+", "+M("q = "+fk(q))},
  {t:"Zuerst die Zahl unter der Wurzel.",m:M("({"+fk(p)+"/2})^2 - "+pz(q)+" = "+num(p*p/4)+" "+(q<0?"+ ":"- ")+qn(q)+" = "+fk(R)),a:function(V){ V.F(qf(1,p,q),"--dx"); }},
  {t:R<0?"Aus einer negativen Zahl gibt es keine Wurzel. Die Parabel trifft die x-Achse nicht.":R===0?"Plus und minus null ist dasselbe, also gibt es nur eine Lösung. Die Parabel berührt die x-Achse.":"Einsetzen und beide Fälle ausrechnen.",m:R<0?qL([]):M("x = "+fk(-p/2)+(R?" ± "+fk(w):""))+" &nbsp; "+qL(L),a:function(V){ qnst(V,L); }}]; }

/* ---- Route 9: Scheitelform ---- */
function qsPar(){ return {a:pick([1,1,2,-1,.5,-2,3]),u:nz(-5,5),v:nz(-5,6)}; }
G("qf.scheitel",9,"L","Scheitel aus der Scheitelform",function(){
  var p=qsPar(), a=p.a, u=p.u, v=p.v; if(u===v) v=v===6?5:v+1; if(!v) v=2;
  return {bild:function(V){ if(!V.every(isFinite)) return null; var r=AB.scheitel(a,u,v,V); if(AB.nah(V[0],v)&&AB.nah(V[1],u)) r.s="Stelle und Höhe sind vertauscht: Die Stelle steckt in der Klammer, die Höhe steht dahinter."; else if(AB.nah(V[0],-u)) r.s="Setz "+AB.D("x = "+AB.z(V[0]))+" in die Klammer ein: Sie wird "+num(V[0]-u)+", nicht 0. Am Scheitel ist das Quadrat null."; else if(AB.nah(V[0],u)&&AB.nah(V[1],-v)) r.s="Die Stelle stimmt. Hinter der Klammer bleibt das Vorzeichen, wie es dasteht."; else if(AB.nah(V[0],u)&&!AB.nah(V[1],v)) r.s="Die Stelle stimmt. Was bleibt übrig, wenn die Klammer null ist?"; return r; },
    fmt:"input",q:"Lies den Scheitel "+M("S = (u | v)")+" des Graphen von "+M("f(x) = "+qsf(a,u,v))+" ab.",
    fields:[{l:M("u ="),r:u,w:"Dort ist die Klammer null."},{l:M("v ="),r:v,w:"Das bleibt übrig, wenn die Klammer null ist."}],
    tips:["Bei welchem "+M("x")+" wird die Klammer null?","In der Klammer dreht sich das Vorzeichen um, dahinter nicht."],
    sol:{viz:vQ([Math.min(-1,u-4),Math.max(1,u+4)],[v-(a<0?6:1),v+(a>0?6:1)].map(function(y,i){ return i?Math.max(1,y):Math.min(-1,y); }),{W:480,H:420}),merk:M("f(x) = a * (x - u)^2 + v")+" hat den Scheitel "+M("S = (u | v)")+".",steps:[
      {t:"Die Klammer null setzen.",m:M("x "+(u<0?"+ ":"- ")+qn(u)+" = 0")+" &nbsp; "+M("x = "+fk(u)),a:function(V){ V.F(function(x){ return a*(x-u)*(x-u)+v; },"--dx"); }},
      {t:"Übrig bleibt die Zahl hinter der Klammer.",m:M("S = ("+fk(u)+" | "+fk(v)+")"),a:function(V){ V.Pt(u,v,"S","--right",.5,{dx:10,dy:a>0?20:-10}); }}]}};
});
GV("qf.scheitel","parab",function(){
  var a=pick([1,-1,2,.5,-.5]), u=nz(-3,3), v=a>0?ri(-4,1):ri(-1,4);
  return {fmt:"parab",q:"Zeichne den Graphen der Funktion "+M("f")+" mit "+M("f(x) = "+qsf(a,u,v))+".",xr:[-6,6],yr:[-5,5],W:520,H:450,a:a,u:u,v:v,
    tips:["Der Scheitel steht in der Funktionsgleichung. Bei welchem "+M("x")+" ist die Klammer null?","Vom Scheitel einen Schritt zur Seite geht es um "+fk(Math.abs(a))+(a>0?" hinauf":" hinunter")+", zwei Schritte zur Seite um das Vierfache."],
    sol:{viz:vQ([-6,6],[-5,5],{W:520,H:450}),merk:"Zuerst der Scheitel, dann ein Punkt daneben. Die andere Seite ist das Spiegelbild.",steps:[
      {t:"Scheitel.",m:M("S = ("+fk(u)+" | "+fk(v)+")"),a:function(V){ V.Pt(u,v,"S","--right",0,{dx:10,dy:a>0?20:-10}); }},
      {t:"Zwei Schritte zur Seite.",m:M("4 * "+pz(a)+" = "+fk(4*a)),a:function(V){ V.F(function(x){ return a*(x-u)*(x-u)+v; },"--dx",.4); }}]}};
});
GV("qf.scheitel","2zu4",function(){
  var P=sample([[1,1,-2],[1,-1,-2],[-1,1,2],[-1,-1,2],[1,-1,1],[1,1,-1],[-1,-1,1],[2,1,-2],[.5,1,-2],[2,-1,-1],[-2,1,2]],2), T=function(p){ return M("y = "+qsf(p[0],p[1],p[2])); }, W=P.slice();
  P.concat([[P[0][0],-P[0][1],P[0][2]],[P[1][0],-P[1][1],P[1][2]],[P[0][0],P[0][1],-P[0][2]],[P[1][0],P[1][1],-P[1][2]]]).forEach(function(p){ if(W.length<4&&!W.some(function(w){ return w.join()===p.join(); })) W.push(p); });
  return zuOf(P.map(function(p){ return {s:parMini(p[0],-2*p[0]*p[1],p[0]*p[1]*p[1]+p[2]),key:p.join(),w:"Scheitel "+M("("+fk(p[1])+" | "+fk(p[2])+")")+"."}; }),W.map(function(p){ return {key:p.join(),s:T(p)}; }),
    {serifOpts:true,q:"Gegeben sind die Graphen zweier quadratischer Funktionen. Ordne jedem Graphen die passende Funktionsgleichung aus A bis D zu.",
     tips:["Lies zuerst den Scheitel ab.","Liegt der Scheitel rechts von der y-Achse, steht in der Klammer ein Minus."],
     sol:{merk:"Scheitel rechts: "+M("(x - …)")+", Scheitel links: "+M("(x + …)")+".",steps:P.map(function(p,i){ return {t:(i?"Zweiter":"Erster")+" Graph: Scheitel "+M("("+fk(p[1])+" | "+fk(p[2])+")")+".",m:T(p)}; })}});
});
G("qf.sform",9,"M","In Scheitelform bringen",function(){
  var u=nz(-6,6), v=nz(-9,9), b=-2*u, c=u*u+v;
  return {bild:function(V){ if(!V.every(isFinite)||AB.nah(V[0],u)&&AB.nah(V[1],v)) return null; var r=AB.scheitel(1,u,v,V,b);
      r.s=AB.nah(V[0],-u)?"In der Zeile steht schon „x −“. Quadrier die Klammer mit "+AB.D("u = "+AB.z(V[0]))+": Das gemischte Glied hat dann das falsche Vorzeichen.":AB.nah(V[0],b)||AB.nah(V[0],-b)?"Das ist die ganze Zahl vor x. Das gemischte Glied entsteht beim Quadrieren zweimal.":!AB.nah(V[0],u)?"Quadrier die Klammer mit "+AB.D("u = "+AB.z(V[0]))+": Vor x steht dann "+num(-2*V[0])+", es soll "+num(b)+" sein.":AB.nah(V[1],c)?"Beim Quadrieren der Klammer kommt schon "+num(u*u)+" dazu. Das muss hinten wieder weg.":AB.nah(V[1],-v)?"Der Unterschied stimmt, das Vorzeichen nicht. Was muss man zu "+num(u*u)+" dazugeben, damit "+num(c)+" herauskommt?":"Die Klammer stimmt. Rechne sie aus und vergleiche die Zahl ohne x mit "+num(c)+"."; return r; },
    fmt:"input",q:"Bring "+M("f(x) = "+qterm(1,b,c))+" in die Scheitelform "+M("f(x) = (x - u)^2 + v")+".",
    fields:[{l:M("u ="),r:u,w:"Die Hälfte von "+num(b)+", mit umgekehrtem Vorzeichen."},{l:M("v ="),r:v,w:M(num(c)+" - "+num(u*u)+" = "+fk(v))+"."}],
    tips:["Welches Quadrat beginnt mit "+M(qterm(1,b,0))+"? Die Hälfte der Zahl vor "+M("x")+" gehört in die Klammer.","Rechne "+M("(x "+(u<0?"+ ":"- ")+qn(u)+")^2")+" aus. Wie weit ist das von "+M(qterm(1,b,c))+" weg?"],
    sol:{viz:vQ([Math.min(-1,u-4),Math.max(1,u+4)],[Math.min(-1,v-1),Math.max(1,v+7)],{W:480,H:420,sy:v+7-Math.min(-1,v-1)>11?2:1}),merk:"Halbe Zahl vor "+M("x")+" in die Klammer, ihr Quadrat hinten wieder abziehen.",steps:[
      {t:"Das passende Quadrat.",m:M("(x "+(u<0?"+ ":"- ")+qn(u)+")^2 = "+qterm(1,b,u*u))},
      {t:"Unterschied zur Angabe.",m:M(fk(c)+" - "+num(u*u)+" = "+fk(v))},
      {t:"Scheitelform und Scheitel.",m:M("f(x) = "+qsf(1,u,v))+" &nbsp; "+M("S = ("+fk(u)+" | "+fk(v)+")"),a:function(V){ V.F(qf(1,b,c),"--dx"); V.Pt(u,v,"S","--right",.5,{dx:10,dy:20}); }}]}};
});
G("qf.auf",9,"M","Parabel aus Scheitel und Punkt",function(){
  var a=pick([1,2,-1,.5,-2,-.5,3]), u=nz(-4,4), v=nz(-5,5), d=pick([1,-1,2,-2]); if(Math.abs(a)===3) d=d>0?1:-1; var px=u+d, py=v+a*d*d;
  return {bild:function(V){ if(!isFinite(V[0])||AB.nah(V[0],a)) return null; var r=AB.durch(function(x){ return V[0]*(x-u)*(x-u)+v; },[[u,v,"S"],[px,py,"P"]],"Parabel"); if(AB.nah(V[0],-a)) r.s="Der Betrag stimmt. Schau, ob es vom Scheitel zum Punkt P hinauf oder hinunter geht."; else if(d*d!==1&&AB.nah(V[0],a*d*d)) r.s="So viel geht es von S nach P "+(a>0?"hinauf":"hinunter")+". P liegt aber zwei Schritte neben dem Scheitel, und die 2 wird quadriert."; else if(d*d!==1&&AB.nah(V[0],a*2)) r.s="Die Klammer wird quadriert, nicht verdoppelt oder halbiert. "+r.s; return r; },
    fmt:"input",q:"Eine Parabel hat den Scheitel "+M("S = ("+fk(u)+" | "+fk(v)+")")+" und geht durch den Punkt "+M("P = ("+fk(px)+" | "+fk(py)+")")+". Bestimme "+M("a")+" in "+M("f(x) = a * (x "+(u<0?"+ ":"- ")+qn(u)+")^2 "+(v<0?"- ":"+ ")+qn(v))+".",
    fields:[{l:M("a ="),r:a,tol:1e-6,w:M(fk(d*d)+" * a = "+fk(py-v))+"."}],
    tips:["P liegt auf der Parabel. Setz seine Koordinaten für "+M("x")+" und "+M("f(x)")+" ein.","Rechne zuerst die Klammer aus und quadrier sie."],
    sol:{viz:vQ([Math.min(-1,u-4),Math.max(1,u+4)],[Math.min(-1,v-(a<0?7:1)),Math.max(1,v+(a>0?7:1))],{W:480,H:420}),merk:"Scheitel und ein weiterer Punkt legen die Parabel fest.",steps:[
      {t:"P einsetzen.",m:M(fk(py)+" = a * ("+fk(px)+" "+(u<0?"+ ":"- ")+qn(u)+")^2 "+(v<0?"- ":"+ ")+qn(v)),a:function(V){ V.Pt(u,v,"S","--right",0,{dx:10,dy:a>0?20:-10}); V.Pt(px,py,"P","--dy",.3); }},
      {t:"Ausrechnen.",m:M(fk(d*d)+"a = "+fk(py-v))+" &nbsp; "+M("a = "+fk(a)),a:function(V){ V.F(function(x){ return a*(x-u)*(x-u)+v; },"--dx"); }}]}};
});
G("qf.sber",9,"X","Scheitel berechnen",function(){
  if(Math.random()<.5){
    var t=pick([1,2,3]), h0=pick([1,1.5,2,3]), b=10*t, H=h0+5*t*t;
    return {bild:function(V){ if(!V.every(isFinite)) return null; var x=V[0]; if(AB.nah(x,t)&&AB.nah(V[1],H)) return null; if(AB.nah(x,t)) return {b:null,s:AB.nah(V[1],5*t*t)?"Die Abwurfhöhe fehlt noch.":"Der Zeitpunkt stimmt. Setz ihn in h ein. Achtung: Zuerst quadrieren, dann mal −5."};
        if(AB.nah(x,2*t)) return {b:null,s:"Nach dieser Zeit ist der Ball wieder auf der Abwurfhöhe. Der höchste Punkt liegt genau in der Mitte."}; var f=qf(-5,b,h0), s=x<t?x+.5:x-.5; if(x<=0) return {b:null,s:"Eine Zeit nach dem Abwurf ist positiv."};
        if(f(x)<0) return {b:null,s:"Zu dieser Zeit ist der Ball schon wieder am Boden."}; var zw=Math.round((x+(s-x)*.4)*100)/100; if(zw===x) return {b:null,s:"Du bist ganz nah dran. Rechne die Zeit mit −b/(2a) genau aus."};
        return {b:null,s:"Bei "+AB.D("t = "+AB.z(x))+" ist der Ball "+num(Math.round(f(x)*100)/100)+" m hoch, bei t = "+num(zw)+" schon "+num(Math.round(f(zw)*100)/100)+" m."+" Der höchste Punkt liegt woanders."}; },
      fmt:"input",q:"Ein Ball wird senkrecht nach oben geworfen. Seine Höhe nach "+M("t")+" Sekunden ist ungefähr "+M("h(t) = -5t^2 + "+b+"t + "+fk(h0))+" (in Metern). Wann ist der Ball am höchsten Punkt, und wie hoch ist er dort?",
      fields:[{l:M("t ="),r:t,u:"s",w:M("{-b/2a} = {-"+b+"/-10}")+"."},{l:M("h ="),r:H,u:"m",w:M("h("+t+")")+"."}],
      tips:["Der höchste Punkt ist der Scheitel. Er liegt bei "+M("{-b/2a}")+".","Setz diese Zeit in "+M("h(t)")+" ein."],
      sol:{viz:vQ([0,2*t+1],[0,Math.ceil((H+2)/5)*5],{W:520,H:400,sx:1,sy:H>20?10:H>8?5:2,xl:"t in s",yl:"h in m"}),merk:"Der größte Wert einer nach unten geöffneten Parabel ist die Höhe des Scheitels.",steps:[
        {t:"Stelle des Scheitels.",m:M("t = {-b/2a} = {-"+b+"/2 * (-5)} = "+t),a:function(V){ V.F(qf(-5,b,h0),"--dx",0,{from:0}); }},
        {t:"Einsetzen.",m:M("h("+t+") = -5 * "+(t*t)+" + "+(b*t)+" + "+fk(h0)+" = "+fk(H)),a:function(V){ V.Pt(t,H,"S","--right",.4); }}]}}; }
  var a=pick([2,3,-1,-2,.5]), u=nz(-4,4), v=nz(-6,6), B=-2*a*u, c=a*u*u+v;
  return {bild:function(V){ if(!V.every(isFinite)) return null; var r=AB.scheitel(a,u,v,V,B); if(AB.nah(V[0],u*2)&&!AB.nah(u*2,u)) r.s="Der Zweier im Nenner fehlt: Durch 2a dividieren."; else if(AB.nah(V[0],-B/2)&&!AB.nah(V[0],u)) r.s="Dividiert wird durch 2a, nicht nur durch 2."; return r; },
    fmt:"input",q:"Berechne den Scheitel "+M("S = (x_S | y_S)")+" des Graphen von "+M("f(x) = "+qterm(a,B,c))+".",
    fields:[{l:M("x_S ="),r:u,w:M("{-b/2a}")+"."},{l:M("y_S ="),r:v,w:M("f("+fk(u)+")")+"."}],
    tips:["Die Stelle des Scheitels ist "+M("{-b/2a}")+". Lies "+M("a")+" und "+M("b")+" mit Vorzeichen ab.","Setz die Stelle in "+M("f(x)")+" ein."],
    sol:{viz:qviz(a,B,c),merk:M("x_S = {-b/2a}")+", dann einsetzen.",steps:[
      {t:"Stelle des Scheitels.",m:M("x_S = {"+fk(-B)+"/"+fk(2*a)+"} = "+fk(u)),a:function(V){ V.F(qf(a,B,c),"--dx"); }},
      {t:"Einsetzen.",m:M("f("+fk(u)+") = "+pz(a)+" * "+num(u*u)+" "+(B*u<0?"- ":"+ ")+qn(B*u)+(c?(c<0?" - ":" + ")+qn(c):"")+" = "+fk(v)),a:function(V){ V.Pt(u,v,"S","--right",.4,{dx:10,dy:a>0?20:-10}); }}]}};
});

/* ---- Route 10: Lösungsformeln ---- */
G("qg.pq",10,"L","p, q und die Zahl unter der Wurzel",function(){
  var e=qpq(), p=e.p, q=e.q, R=p*p/4-q;
  return {bild:function(V){ var i=AB.erste(V,this.fields), v=V[i]; if(i<0||!isFinite(v)) return null; var s=i===0?(v===-p?"Nimm das Vorzeichen mit, das davor steht.":v===q?"Das ist die Zahl ohne x. p steht vor x.":"p steht vor x, mit seinem Vorzeichen."):i===1?(v===-q?"Nimm das Vorzeichen mit, das davor steht.":v===p?"Das steht vor x. q ist die Zahl ohne x.":"q ist die Zahl ohne x, mit ihrem Vorzeichen."):
        v===p*p/4+q?"q wird abgezogen. Achte auf das Vorzeichen von q.":v===p*p-q?"Zuerst p halbieren, dann quadrieren.":v===p*p-4*q?"Das ist die Diskriminante der großen Formel. Hier wird p zuerst halbiert.":v===-p*p/4-q?"Ein Quadrat ist nie negativ: Auch "+pz(p/2)+"² ist positiv.":v===Math.sqrt(R)&&R!==1?"Die Wurzel kommt erst im nächsten Schritt. Gefragt ist, was darunter steht.":"Rechne "+pz(p/2)+"² − "+pz(q)+"."; return {b:null,h:1,s:s}; },
    fmt:"input",q:"Die Gleichung "+M(qgl(1,p,q))+" soll mit der kleinen Lösungsformel gelöst werden: "+LKF+". Lies "+M("p")+" und "+M("q")+" ab und berechne die Zahl unter der Wurzel.",
    fields:[{l:M("p ="),r:p},{l:M("q ="),r:q},{l:"unter der Wurzel:",r:R,w:M("({p/2})^2 - q")+"."}],
    tips:[M("p")+" ist die Zahl vor "+M("x")+", "+M("q")+" die Zahl ohne "+M("x")+", beide mit Vorzeichen.",M("{p/2} = "+fk(p/2))+". Quadrieren und "+M("q")+" abziehen."],
    sol:{viz:qviz(1,p,q),merk:"Ist die Zahl unter der Wurzel positiv, gibt es zwei Lösungen, bei 0 eine, sonst keine.",steps:qpS(p,q,e.L)}};
});
G("qg.klein",10,"M","Kleine Lösungsformel",function(){
  var t=pick(["zwei","zwei","zwei","zwei","eine","keine"]), e=qpq(), p=e.p, q=e.q, L=e.L;
  if(t!=="zwei"){ var h=nz(-6,6); p=-2*h; q=h*h+(t==="eine"?0:ri(1,6)); L=t==="eine"?[h]:[]; }
  var um=Math.random()<.35, txt=um?"x^2 = "+qterm(0,-p,-q):qgl(1,p,q);
  return {bild:function(V,roh){ return qBild(1,p,q,roh[0],L); },fmt:"input",q:"Löse die Gleichung "+M(txt)+" über "+M("ℝ")+" mit der kleinen Lösungsformel. "+LSET,
    fields:[Lf(L,M("p = "+fk(p))+", "+M("q = "+fk(q))+", unter der Wurzel "+num(p*p/4-q)+".")],
    tips:[(um?"Bring zuerst alles auf eine Seite, damit rechts 0 steht. ":"")+LKF,"Rechne zuerst nur die Zahl unter der Wurzel aus. "+M("p")+" und "+M("q")+" nimmst du mit ihren Vorzeichen."],
    sol:{viz:qviz(1,p,q),merk:"Erst p und q ablesen, dann die Zahl unter der Wurzel, zum Schluss beide Fälle.",steps:(um?[{t:"Alles auf eine Seite.",m:M(qgl(1,p,q))}]:[]).concat(qpS(p,q,L))}};
});
GV("qg.klein","1aus5",function(){
  var h,q; do{ h=nz(-6,6); q=nz(-9,9); }while(Math.abs(h)<2||h*h-q<=0||q===h*h);
  var p=-2*h, T=function(a,b,c){ return M("x = "+fk(a)+" ± sqrt("+num(b)+" "+(c<0?"+ ":"- ")+qn(c)+")"); };
  var O=[[T(h,h*h,q),1,M("-{p/2} = "+fk(h))+", "+M("({p/2})^2 = "+h*h)+", und "+M("q")+" wird abgezogen."],[T(-h,h*h,q),0,"Vor "+M("{p/2}")+" steht ein Minus."],[T(h,h*h,-q),0,M("q")+" wird abgezogen, das Vorzeichen von "+M("q")+" zählt mit."],[T(-p,p*p,q),0,M("p")+" wird zuerst halbiert."],[T(h,Math.abs(p),q),0,M("{p/2}")+" muss quadriert werden, nicht verdoppelt."]];
  if(Math.abs(p)===h*h) O[4]=[T(-h,h*h,-q),0,"Hier stimmen beide Vorzeichen nicht."];
  return {fmt:"mc",pick:1,calc:true,q:"Die Gleichung "+M(qgl(1,p,q))+" wird mit der kleinen Lösungsformel gelöst. Kreuze an, wo richtig eingesetzt wurde.",items:shuffle(O.map(function(o){ return {s:o[0],r:o[1],w:o[2]}; })),
    tips:[LKF,"Bestimme zuerst "+M("-{p/2}")+". Damit fallen schon einige Zeilen weg."],sol:{merk:LKF,steps:[{t:"Ablesen.",m:M("p = "+fk(p))+", "+M("q = "+fk(q))},{t:"Einsetzen.",m:O[0][0]}]}};
});
G("qg.gross",10,"M","Große Lösungsformel",function(){
  var e=qabc(), a=e.a, b=e.b, c=e.c, D=e.D, L=e.L;
  return {bild:function(V,roh){ var v=V[0]; if(isFinite(v)&&!AB.nah(v,D)) return {b:null,h:1,s:"Zu D: "+(v===b*b+4*a*c?"Achte auf das Vorzeichen: b² minus 4 mal "+pz(a)+" mal "+pz(c)+".":v===-b*b-4*a*c?"b² ist nie negativ, auch wenn b negativ ist.":v===b*b-4*c?"Die Zahl vor x² fehlt: 4 mal a mal c.":AB.nah(v,Math.sqrt(D))&&D!==1?"Das ist schon die Wurzel. D ist die Zahl darunter.":v===2*b-4*a*c?"b² heißt b mal b, nicht 2 mal b.":"Rechne "+pz(b)+"² − 4 · "+pz(a)+" · "+pz(c)+".")}; return qBild(a,b,c,roh[1],L,"gross"); },
    fmt:"input",q:"Löse die Gleichung "+M(qgl(a,b,c))+" über "+M("ℝ")+" mit der großen Lösungsformel. Berechne zuerst die Diskriminante "+M("D")+". "+LSET,
    fields:[{l:M("D ="),r:D,w:M("b^2 - 4ac")+"."},Lf(L,"Der ganze Zähler wird durch "+M("2a = "+fk(2*a))+" dividiert.",true)],
    tips:[LGF,"Lies "+M("a")+", "+M("b")+" und "+M("c")+" mit ihren Vorzeichen ab. "+M("b^2")+" ist nie negativ."],
    sol:{viz:qviz(a,b,c),merk:LGF,steps:[{t:"Ablesen.",m:M("a = "+fk(a))+", "+M("b = "+fk(b))+", "+M("c = "+fk(c))},
      {t:"Zuerst die Diskriminante.",m:M("D = "+pz(b)+"^2 - 4 * "+pz(a)+" * "+pz(c)+" = "+D),a:function(V){ V.F(qf(a,b,c),"--dx"); }},
      {t:"Einsetzen und beide Fälle ausrechnen.",m:M("x = {"+fk(-b)+" ± "+num(Math.sqrt(D))+"/"+fk(2*a)+"}")+" &nbsp; "+qL(L),a:function(V){ qnst(V,L); }}]}};
});
GV("qg.gross","1aus5",function(){
  var e; do e=qabc(); while(Math.abs(e.a)<2); var a=e.a, b=e.b, c=e.c, E=-4*a*c, T=function(s,o,n){ return M("x = {"+fk(s)+" ± sqrt("+(b*b)+" "+(o<0?"- ":"+ ")+qn(o)+")/"+fk(n)+"}"); };
  var O=[[T(-b,E,2*a),1,M("-b = "+fk(-b))+", "+M("-4ac = "+fk(E))+", "+M("2a = "+fk(2*a))+"."],[T(b,E,2*a),0,"Vor "+M("b")+" steht in der Formel ein Minus."],[T(-b,-E,2*a),0,"Das Vorzeichen von "+M("-4ac")+" stimmt nicht."],[T(-b,E,2),0,"Dividiert wird durch "+M("2a")+", nicht nur durch 2."],[T(-b,E/a,2*a),0,"In "+M("-4ac")+" fehlt der Faktor "+M("a")+"."]];
  return {fmt:"mc",pick:1,calc:true,q:"Die Gleichung "+M(qgl(a,b,c))+" wird mit der großen Lösungsformel gelöst. Kreuze an, wo richtig eingesetzt wurde.",items:shuffle(O.map(function(o){ return {s:o[0],r:o[1],w:o[2]}; })),
    tips:[LGF,"Schreib zuerst "+M("a")+", "+M("b")+" und "+M("c")+" mit ihren Vorzeichen auf."],sol:{merk:LGF,steps:[{t:"Ablesen.",m:M("a = "+fk(a))+", "+M("b = "+fk(b))+", "+M("c = "+fk(c))},{t:"Einsetzen.",m:O[0][0]}]}};
});
/* Diskriminante: Anzahl zuerst wählen, damit alle drei Fälle oft genug vorkommen */
function qdk(n){ var a,b,c,D; n=n==null?pick([0,1,2,0,2]):n; for(;;){ a=pick([1,2,3,-1]); b=nz(-8,8); c=nz(-9,9); D=b*b-4*a*c; if(b*b+4*a*c!==D&&(D<0?0:D===0?1:2)===n) return {a:a,b:b,c:c,D:D,n:n}; } }
var QDN=["keine Lösung","genau eine Lösung","zwei Lösungen"];
G("qg.disk",10,"L","Diskriminante und Anzahl",function(){
  var e=qdk(), a=e.a, b=e.b, c=e.c, D=e.D, L=D<0?[]:D===0?[-b/2/a]:[(-b-Math.sqrt(D))/2/a,(-b+Math.sqrt(D))/2/a].sort(function(x,y){ return x-y; });
  return {bild:function(V){ var i=AB.erste(V,this.fields), v=V[i]; if(i<0||!isFinite(v)) return null; if(i){ return v<0||v>2||v%1?{b:null,h:1,s:"Eine quadratische Gleichung hat keine, eine oder zwei Lösungen."}:{b:null,h:1,s:"D stimmt. Was macht die Wurzel daraus, wenn D "+(v===0?"nicht negativ ist":"positiv, null oder negativ ist")+"?"}; }
      return {b:null,h:1,s:v===b*b+4*a*c?"Achte auf das Vorzeichen: b² minus 4ac.":v===-b*b-4*a*c?"b² ist nie negativ, auch wenn b negativ ist.":v===b*b-4*c?"Die Zahl vor x² fehlt: 4 mal a mal c.":v===2*b-4*a*c?"b² heißt b mal b, nicht 2 mal b.":"Rechne "+pz(b)+"² − 4 · "+pz(a)+" · "+pz(c)+"."}; },
    fmt:"input",q:"Wie viele Lösungen hat die Gleichung "+M(qgl(a,b,c))+" in "+M("ℝ")+"? Rechne dafür nur die Diskriminante aus.",
    fields:[{l:M("D ="),r:D,w:M("b^2 - 4ac")+"."},{l:"Anzahl der Lösungen:",r:e.n,w:D<0?"D ist negativ.":D===0?"D ist null.":"D ist positiv."}],
    tips:[M("D = b^2 - 4ac")+". Lies "+M("a")+", "+M("b")+" und "+M("c")+" mit ihren Vorzeichen ab.","Positiv: zwei. Null: eine. Negativ: keine."],
    sol:{viz:qviz(a,b,c),merk:M("D > 0")+": zwei Lösungen. "+M("D = 0")+": eine. "+M("D < 0")+": keine.",steps:[{t:"Einsetzen.",m:M("D = "+pz(b)+"^2 - 4 * "+pz(a)+" * "+pz(c)+" = "+fk(D))},
      {t:"D ist "+(D<0?"negativ":D===0?"null":"positiv")+": "+QDN[e.n]+". Die Parabel "+(D<0?"trifft die x-Achse nicht.":D===0?"berührt die x-Achse.":"schneidet die x-Achse zweimal."),a:function(V){ V.F(qf(a,b,c),"--dx"); L.forEach(function(x){ V.Pt(x,0,"","--rise",.5); }); }}]}};
});
GV("qg.disk","luecke",function(){
  var e=qdk(), o=e.b*e.b+4*e.a*e.c, d=[e.D,o,e.D===-e.D?4:-e.D].filter(function(v,i,A){ return A.indexOf(v)===i; }); if(d.length<3) d.push(e.D+4===o?e.D+8:e.D+4);
  var g1=shGap(d.map(function(v){ return M("D = "+fk(v)); }),0), g2={o:QDN.slice(),r:e.n}; g1.w=M("D = "+pz(e.b)+"^2 - 4 * "+pz(e.a)+" * "+pz(e.c)+" = "+fk(e.D))+"."; g2.w="D ist "+(e.D<0?"negativ":e.D===0?"null":"positiv")+".";
  return {fmt:"luecke",q:"Ergänze den Satz für die Gleichung "+M(qgl(e.a,e.b,e.c))+".",satz:"Die Diskriminante ist ___, also hat die Gleichung in "+M("ℝ")+" ___.",gaps:[g1,g2],
    tips:[M("D = b^2 - 4ac"),"Schau auf das Vorzeichen von "+M("D")+"."],sol:{merk:M("D > 0")+": zwei Lösungen. "+M("D = 0")+": eine. "+M("D < 0")+": keine.",steps:[{t:"Einsetzen.",m:g1.w},{t:"Vorzeichen anschauen.",m:QDN[e.n]}]}};
});
GV("qg.disk","2aus5",function(){
  var J=[["Ist "+M("D > 0")+", so hat die Gleichung zwei verschiedene Lösungen.","Die Wurzel kommt einmal dazu und einmal weg."],["Haben "+M("a")+" und "+M("c")+" verschiedene Vorzeichen, so hat die Gleichung zwei Lösungen.","Dann ist "+M("-4ac")+" positiv und "+M("D")+" sicher auch."],["Ist "+M("D = 0")+", so berührt der Graph von "+M("f(x) = a * x^2 + b * x + c")+" die x-Achse.","Es gibt genau eine Nullstelle, den Scheitel."],["Ist "+M("D < 0")+", so liegt der Graph von "+M("f(x) = a * x^2 + b * x + c")+" ganz über oder ganz unter der x-Achse.","Er hat keine Nullstelle."]],
      N=[["Ist "+M("D < 0")+", so hat die Gleichung zwei negative Lösungen.","Aus einer negativen Zahl gibt es keine Wurzel, also keine Lösung."],["Ist "+M("D = 0")+", so hat die Gleichung keine Lösung.","Es gibt genau eine Lösung."],["Ist "+M("b")+" negativ, so ist auch "+M("D")+" negativ.",M("b^2")+" ist nie negativ."],["Sind "+M("a")+", "+M("b")+" und "+M("c")+" positiv, so hat die Gleichung keine Lösung.","Gegenbeispiel: "+M("x^2 + 3x + 2 = 0")+" hat die Lösungen −1 und −2."],[M("D")+" ist die Summe der beiden Lösungen.",M("D")+" steht unter der Wurzel und verrät nur die Anzahl."]];
  return {fmt:"mc",pick:2,q:"Gegeben ist die Gleichung "+M("a * x^2 + b * x + c = 0")+" mit "+M("a ≠ 0")+" und der Diskriminante "+M("D = b^2 - 4ac")+". Kreuze die beiden zutreffenden Aussagen an.",
    items:shuffle(sample(J,2).map(function(s){ return {s:s[0],r:1,w:s[1]}; }).concat(sample(N,3).map(function(s){ return {s:s[0],r:0,w:s[1]}; }))),
    tips:[M("D")+" steht in der Lösungsformel unter der Wurzel.","Such zu jeder Aussage ein Gegenbeispiel."],sol:{merk:M("D > 0")+": zwei Lösungen. "+M("D = 0")+": eine. "+M("D < 0")+": keine.",steps:["Am Graphen: zwei Schnittpunkte mit der x-Achse, ein Berührpunkt oder kein gemeinsamer Punkt."]}};
});
GV("qg.disk","offen",function(){
  var e; do e=qdk(0); while(e.a<0); 
  return {fmt:"offen",q:"Begründe mit der Diskriminante, dass die Gleichung "+M(qgl(e.a,e.b,e.c))+" keine reelle Lösung hat. Beschreibe auch, was das für den Graphen von "+M("f(x) = "+qterm(e.a,e.b,e.c))+" bedeutet.",
    model:M("D = "+pz(e.b)+"^2 - 4 * "+e.a+" * "+e.c+" = "+fk(e.D))+". Unter der Wurzel steht eine negative Zahl, die Wurzel gibt es in "+M("ℝ")+" nicht. Also gibt es keine Lösung.<br>Der Graph hat keine Nullstelle. Er ist nach oben geöffnet und liegt ganz über der x-Achse.",
    points:["Die Diskriminante ist richtig berechnet und negativ.","Schluss: Die Wurzel gibt es nicht, also keine Lösung.","Am Graphen gedeutet: keine Nullstelle, der Graph liegt ganz über der x-Achse."],
    tips:[M("D = b^2 - 4ac"),"Die Lösungen von "+M("f(x) = 0")+" sind die Nullstellen."],sol:{viz:qviz(e.a,e.b,e.c),merk:M("D < 0")+": keine Lösung, keine Nullstelle.",steps:[{t:"Diskriminante.",m:M("D = "+fk(e.D))},{t:"Der Graph trifft die x-Achse nicht.",a:function(V){ V.F(qf(e.a,e.b,e.c),"--dx"); }}]}};
});
G("qg.diskc",10,"X","Genau eine Lösung",function(){
  var h=nz(-6,6), a=pick([1,1,2,4]), b=2*a*h, c=a*h*h;
  return {bild:function(V){ if(!V.every(isFinite)||AB.nah(V[0],c)&&AB.nah(V[1],-h)) return null; if(!AB.nah(V[0],c)){ var D=b*b-4*a*V[0]; return {b:null,h:1,s:AB.nah(V[0],b*b)?"D = 0 heißt b² − 4ac = 0. Es fehlt noch das Dividieren durch 4a.":a>1&&AB.nah(V[0],b*b/4)?"Dividier auch durch a: 4 mal a mal c.":"Mit "+AB.D("c = "+AB.z(V[0]))+" ist D = "+num(D)+". Für genau eine Lösung muss D null sein."}; }
      return {b:null,h:1,s:AB.nah(V[1],h)?"c stimmt. In der Formel steht vor b ein Minus.":AB.nah(V[1],-2*h)?"c stimmt. Der Zweier im Nenner fehlt: Durch 2a dividieren.":"c stimmt. Wenn D = 0 ist, fällt die Wurzel weg. Was bleibt von der Formel?"}; },
    fmt:"input",q:"Für welches "+M("c")+" hat die Gleichung "+M(qterm(a,b,0)+" + c = 0")+" genau eine Lösung? Gib auch diese Lösung an.",
    fields:[{l:M("c ="),r:c,w:M(b*b+" - "+(4*a)+"c = 0")+"."},{l:M("x ="),r:-h,w:M("{-b/2a}")+"."}],
    tips:["Genau eine Lösung heißt "+M("D = 0")+".","Ist "+M("D = 0")+", bleibt von der Formel "+M("x = {-b/2a}")+"."],
    sol:{viz:qviz(a,b,c),merk:"Genau eine Lösung: "+M("D = 0")+". Die Parabel berührt die x-Achse.",steps:[{t:"Diskriminante null setzen.",m:M(b*b+" - 4 * "+a+" * c = 0")+" &nbsp; "+M("c = "+c)},{t:"Die Wurzel fällt weg.",m:M("x = {"+fk(-b)+"/"+(2*a)+"} = "+fk(-h)),a:function(V){ V.F(qf(a,b,c),"--dx"); V.Pt(-h,0,num(-h),"--rise",.4,{dy:24}); }}]}};
});
/* Kürzester Weg, mit Rechnung: zwei Gleichungen, zwei verschiedene Wege */
var QWEG=[function(){ var n=ri(2,9), a=pick([2,3,5]); return {t:qgl(a,0,-a*n*n),a:a,b:0,c:-a*n*n,L:[-n,n],w:"Es kommt nur "+M("x^2")+" vor: Wurzel ziehen.",m:M("x^2 = "+n*n)}; },
  function(){ var n=ri(1,6), k=ri(2,7); return {t:"(x - "+n+")^2 = "+k*k,a:1,b:-2*n,c:n*n-k*k,L:[n-k,n+k],w:"Links steht schon ein Quadrat: Wurzel ziehen.",m:M("x - "+n+" = "+k)+" oder "+M("x - "+n+" = -"+k)}; },
  function(){ var a=pick([2,3,4]), s=nz(-8,8); return {t:qgl(a,-a*s,0),a:a,b:-a*s,c:0,L:[0,s].sort(function(x,y){ return x-y; }),w:"In beiden Teilen steckt "+M("x")+": herausheben.",m:M(a+"x * (x "+(s<0?"+ ":"- ")+qn(s)+") = 0")}; },
  function(){ var x=nz(-6,6), y; do y=nz(-6,6); while(y===x||y===-x); return {t:qgl(1,-(x+y),x*y),a:1,b:-(x+y),c:x*y,L:[x,y].sort(function(s,t){ return s-t; }),w:"Vieta: zwei Zahlen mit Summe "+num(x+y)+" und Produkt "+num(x*y)+".",m:M("(x "+(x<0?"+ ":"- ")+qn(x)+") * (x "+(y<0?"+ ":"- ")+qn(y)+") = 0")}; },
  function(){ var x=nz(-5,5), y=nz(-5,5), f=function(r){ return "(x "+(r<0?"+ ":"- ")+qn(r)+")"; }; if(x===y) y=x===5?4:x+1||2; return {t:f(x)+" * "+f(y)+" = 0",a:1,b:-(x+y),c:x*y,L:[x,y].sort(function(s,t){ return s-t; }),w:"Links steht schon ein Produkt: ablesen.",m:"Ein Faktor muss null sein."}; }];
GV("qg.weg","input",function(){
  var E=sample(QWEG,2).map(function(f){ return f(); });
  return {bild:function(V,roh){ for(var i=0;i<2;i++){ var r=qBild(E[i].a,E[i].b,E[i].c,roh[i],E[i].L); if(r){ if(/Wurzel steht aber/.test(r.s)) r.s=E[i].c===0?"Diese Lösung stimmt. Hast du durch x dividiert? Dabei geht eine verloren.":"Diese Lösung stimmt, es gibt aber noch eine zweite."; if(/In der Formel/.test(r.s)) r.s="Die Beträge passen, die Vorzeichen nicht. Setz zur Probe ein."; if(/keine Lösung/.test(r.s)) r.s="Die Lösungsmenge ist nicht leer."; r.s="Zur "+(i+1)+". Gleichung: "+r.s; return r; } } return null; },
    fmt:"input",q:"Löse die beiden Gleichungen über "+M("ℝ")+" jeweils auf dem kürzesten Weg. "+LSET,fields:E.map(function(e){ return LfL(M(e.t),e.L,e.w); }),
    tips:["Frag der Reihe nach: Steht schon ein Produkt oder ein Quadrat da? Fehlt "+M("x")+"? Fehlt die Zahl?","Keine der beiden Gleichungen braucht die Lösungsformel."],
    sol:{merk:"Erst schauen, dann rechnen: Die Formel geht immer, ist aber selten der kürzeste Weg.",steps:E.map(function(e){ return {t:M(e.t)+": "+e.w,m:e.m+" &nbsp; "+qL(e.L)}; })}};
});

["qg.pq","qg.klein","qg.gross","qg.disk","qg.diskc"].forEach(function(k){ HELP[k]=helpSchnitt; });
[["qf.scheitel|2zu4","Zwei Graphen, vier Scheitelformen"],["qf.scheitel|parab","Graph aus der Scheitelform"],["qg.klein|1aus5","Richtig eingesetzt?"],["qg.gross|1aus5","Richtig eingesetzt?"],["qg.disk|luecke","Diskriminante und Anzahl"],["qg.disk|2aus5","Aussagen über die Diskriminante"],["qg.disk|offen","Keine Lösung begründen"],["qg.weg|input","Auf dem kürzesten Weg lösen"]].forEach(function(p){ VT[p[0]]=p[1]; });
/* feste Aufgaben der drei Etappen */
["qs1|9|L|qf.scheitel","qs2|9|M|qf.sform","qs3|9|M|qf.scheitel|parab","qs4|9|M|qf.auf","qsx1|9|X|qf.scheitel|2zu4","qsx2|9|X|qf.sber",
 "ef1|10|L|qg.pq","ef2|10|L|qg.disk","ef3|10|M|qg.klein","ef4|10|M|qg.gross","ef5|10|M|qg.klein","ef6|10|M|qg.weg|input",
 "efx1|10|X|qg.gross","efx2|10|X|qg.disk|2aus5","efx3|10|X|qg.klein|1aus5","efx4|10|X|qg.diskc","efx5|10|X|qg.disk|offen"].forEach(function(s){ var p=s.split("|"), k=p[3], v=p[4];
  T(p[0],+p[1],p[2],k,v?VT[k+"|"+v]:GEN[k].name,SRC_O,SEED(p[0],v?VAR[k][v]:GEN[k].make)); });
