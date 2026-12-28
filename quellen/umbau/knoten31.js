/* ══════════ Knoten 31 · Exponentialfunktionen und Vektoren in Ebene und Raum (28.12.2026) ══════════
   Eine Aufgabe in drei Fassungen (Drohne, Tauchroboter, Wetterballon) mit je drei Zahlensätzen.
   Ohne e, ohne Logarithmus, ohne Lage von Geraden, ohne Kreuzprodukt. FASS[id] liefert Titel, Angabe und Teile;
   dieselben Fassungen zieht auch die Probeschularbeit (PKN). */
var FASS={};
(function(){
function I(title,marks,note,sp){ return {title:title,marks:marks,note:note,mk:function(){ var s=sp(); if(!s.fmt) s.fmt="input"; if(s.fmt==="input"&&s.calc==null) s.calc=true; return s; }}; }
function lt(n,P,v){ return M(n+": X")+" = "+vc(P)+" + "+M("t *")+" "+vc(v); }
function f2(x){ return num(r2(x),2); }
function up(v){ return num(Math.round(v*1000)/1000); }
function nl(a,q){ return Math.log(q)/Math.log(a); }
function par(x){ return x<0?"("+fk(x)+")":fk(x); }
/* Bilder zur Angabe: eigene Farben, damit sie im hellen und im dunklen Schema gleich aussehen */
function bild(inn,txt,alt){ return "<figure class='afig fszene'><svg viewBox='0 0 760 270' role='img' aria-label='"+alt+"'>"+inn+"</svg><figcaption>"+txt+"</figcaption></figure>"; }
function mark(x,y,n,c){ return "<circle cx='"+x+"' cy='"+y+"' r='6' fill='#fff' stroke='"+(c||"#16283a")+"' stroke-width='3'/><text x='"+x+"' y='"+(y-14)+"' text-anchor='middle' class='fsm'>"+n+"</text>"; }
function verlauf(id,st){ return "<linearGradient id='"+id+"' x1='0' y1='0' x2='0' y2='1'>"+st.map(function(q){ return "<stop offset='"+q[0]+"' stop-color='"+q[1]+"'/>"; }).join("")+"</linearGradient>"; }
function szDrohne(){ var sch="";
  [[60,30],[190,52],[300,26],[430,60],[560,34],[690,22],[720,96],[120,92],[380,104]].forEach(function(p){ sch+="<circle cx='"+p[0]+"' cy='"+p[1]+"' r='2.6' fill='#fff' opacity='.85'/>"; });
  var haus=function(x,y,w,c,d){ return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+w*.52+"' fill='"+c+"'/><path d='M"+(x-w*.14)+","+y+" L"+(x+w/2)+","+(y-w*.46)+" L"+(x+w*1.14)+","+y+" Z' fill='"+d+"'/><path d='M"+(x-w*.14)+","+y+" L"+(x+w/2)+","+(y-w*.46)+" L"+(x+w*1.14)+","+y+"' fill='none' stroke='#fff' stroke-width='5' stroke-linejoin='round'/><rect x='"+(x+w*.16)+"' y='"+(y+w*.14)+"' width='"+w*.2+"' height='"+w*.18+"' fill='#FFD37A'/><rect x='"+(x+w*.6)+"' y='"+(y+w*.14)+"' width='"+w*.2+"' height='"+w*.38+"' fill='#5a3820'/>"; };
  return bild("<defs>"+verlauf("fsA1",[[0,"#6fa3cc"],[.7,"#d5e6f1"],[1,"#f3ead9"]])+verlauf("fsA2",[[0,"#ffffff"],[1,"#b9cddd"]])+"</defs><rect width='760' height='270' fill='url(#fsA1)'/>"
    +"<path d='M0,190 L90,110 L150,150 L250,70 L340,150 L420,104 L520,170 L620,60 L700,110 L760,80 V270 H0 Z' fill='#9db9ce'/><path d='M250,70 L276,94 L258,100 L246,92 L228,92 Z M620,60 L650,80 L628,90 L612,82 L596,86 Z' fill='#fff'/>"
    +"<path d='M0,236 C140,226 260,232 380,206 C500,180 570,128 660,122 C710,119 740,124 760,128 V270 H0 Z' fill='url(#fsA2)'/>"
    +[[210,226],[236,230],[430,192],[456,182],[486,176],[540,150]].map(function(p){ return "<path d='M"+p[0]+","+(p[1]-40)+" l13,40 h-26 Z' fill='#2f5d50'/><path d='M"+p[0]+","+(p[1]-40)+" l6,18 q-6,4 -12,0 Z' fill='#fff'/>"; }).join("")
    +haus(70,198,64,"#c98b52","#7a4a2a")+haus(640,94,52,"#a8683a","#6b3f23")+sch
    +"<path d='M102,150 L666,54' stroke='#C2410C' stroke-width='3' stroke-dasharray='9 7'/><g transform='translate(372,104) rotate(-9)'><path d='M-34,-10 H34' stroke='#16283a' stroke-width='5' stroke-linecap='round'/><ellipse cx='-34' cy='-15' rx='19' ry='3.4' fill='#16283a' opacity='.55'/><ellipse cx='34' cy='-15' rx='19' ry='3.4' fill='#16283a' opacity='.55'/><rect x='-15' y='-17' width='30' height='15' rx='6' fill='#16283a'/><path d='M-9,-2 V10 M9,-2 V10' stroke='#16283a' stroke-width='2.5'/><rect x='-20' y='9' width='40' height='24' rx='4' fill='#E8A33D' stroke='#9c5c12' stroke-width='2'/><path d='M-9,2 q4,-6 0,-12 M9,2 q4,-6 0,-12' stroke='#fff' stroke-width='2.4' fill='none' opacity='0'/></g>"
    +mark(102,150,"S")+mark(666,54,"H"),"Vom Gasthaus S zur Hütte H, nicht maßstabsgetreu","Eine Drohne trägt eine Warmhaltebox vom Gasthaus S im Tal zur Hütte H am Berg"); }
function szSee(){ var fi=function(x,y,s,c){ return "<g transform='translate("+x+","+y+") scale("+s+",1)'><path d='M-20,0 q18,-14 34,0 q-16,14 -34,0 Z M-18,0 l-13,-8 v16 Z' fill='"+c+"'/><circle cx='8' cy='-2' r='1.8' fill='#0b2530'/></g>"; };
  return bild("<defs>"+verlauf("fsB1",[[0,"#5fb7c4"],[.25,"#2c8397"],[.55,"#12495f"],[1,"#04141f"]])+verlauf("fsB2",[[0,"#bfe0ee"],[1,"#eef6f4"]])+"</defs><rect width='760' height='64' fill='url(#fsB2)'/><path d='M0,58 L110,22 L210,50 L330,10 L450,48 L590,20 L760,54 V64 H0 Z' fill='#7fa694'/><rect y='62' width='760' height='208' fill='url(#fsB1)'/>"
    +"<path d='M0,62 q19,5 38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0' fill='none' stroke='#fff' stroke-width='2' opacity='.7'/>"
    +"<path d='M0,244 C120,232 260,256 400,246 C540,236 660,252 760,240 V270 H0 Z' fill='#0d1d1c'/>"
    +"<path d='M70,50 h84 l-12,17 h-60 Z' fill='#8a4b24'/><path d='M108,50 V26 h20' stroke='#5a3118' stroke-width='3' fill='none'/><path d='M128,20 l14,6 l-14,6 Z' fill='#C2410C'/>"
    +"<path d='M560,236 l100,-9 l-10,18 h-78 Z' fill='#6b4a33'/><path d='M584,234 v-14 M612,231 v-14 M640,229 v-12' stroke='#6b4a33' stroke-width='4'/>"
    +"<path d='M112,66 L610,226' stroke='#FFD37A' stroke-width='3' stroke-dasharray='9 7'/><path d='M352,146 L470,150 L446,208 Z' fill='#FFE9A8' opacity='.28'/><g transform='translate(332,138) rotate(18)'><rect x='-34' y='-13' width='60' height='26' rx='13' fill='#E8A33D' stroke='#9c5c12' stroke-width='2'/><circle cx='15' cy='0' r='8' fill='#dff3f7' stroke='#16283a' stroke-width='3'/><path d='M-34,0 l-13,-10 v20 Z' fill='#16283a'/><path d='M-14,-13 v-9 h12' stroke='#16283a' stroke-width='3' fill='none'/></g>"
    +fi(230,190,1,"#d9845a")+fi(520,120,-1,"#8fb3a0")+fi(668,168,-1,"#5f8a86")+mark(112,66,"K").replace("x='112' y='52'","x='88' y='92'")+mark(610,226,"Z","#FFD37A").replace("class='fsm'","class='fsm hell'"),"Vom Boot K zur versunkenen Plätte Z, nicht maßstabsgetreu","Ein Tauchroboter taucht vom Boot K schräg hinunter zu einer versunkenen Plätte Z, das Wasser wird nach unten dunkler"); }
function szBallon(){ var bl=function(x,y,r){ return "<path d='M"+(x-r*.35)+","+(y+r*.94)+" L"+x+","+(y+r*1.55)+" L"+(x+r*.35)+","+(y+r*.94)+"' fill='#e9ded0'/><circle cx='"+x+"' cy='"+y+"' r='"+r+"' fill='url(#fsC2)' stroke='#b9a48e' stroke-width='1.6'/><path d='M"+x+","+(y+r*1.55)+" v16' stroke='#16283a' stroke-width='1.6'/><rect x='"+(x-5)+"' y='"+(y+r*1.55+16)+"' width='10' height='9' rx='2' fill='#C2410C'/>"; };
  return bild("<defs>"+verlauf("fsC1",[[0,"#0d2145"],[.45,"#2f6ba3"],[.85,"#a9d3e8"],[1,"#e8f2ec"]])+"<radialGradient id='fsC2' cx='.35' cy='.3' r='.9'><stop offset='0' stop-color='#fff'/><stop offset='.6' stop-color='#f4e9da'/><stop offset='1' stop-color='#cdb9a2'/></radialGradient></defs><rect width='760' height='270' fill='url(#fsC1)'/>"
    +[[40,24],[130,50],[250,18],[360,40],[470,16],[600,60],[730,24]].map(function(p){ return "<circle cx='"+p[0]+"' cy='"+p[1]+"' r='1.8' fill='#fff' opacity='.8'/>"; }).join("")
    +"<g fill='#fff' opacity='.85'><path d='M250,176 q4,-18 22,-14 q10,-16 28,-4 q20,-2 18,18 Z'/><path d='M560,196 q4,-14 18,-11 q9,-13 23,-3 q16,-1 14,14 Z'/></g>"
    +"<path d='M0,238 C130,222 250,240 390,232 C540,222 650,238 760,226 V270 H0 Z' fill='#6f9a5c'/><path d='M0,254 C200,240 460,262 760,246' stroke='#d8cfae' stroke-width='7' fill='none'/>"
    +"<g transform='translate(300,236)'><path d='M-26,8 v-9 h10 l8,-10 h20 l9,10 h8 v9 Z' fill='#C2410C'/><circle cx='-14' cy='9' r='5.5' fill='#16283a'/><circle cx='16' cy='9' r='5.5' fill='#16283a'/><path d='M2,-11 v-10' stroke='#16283a' stroke-width='2'/><circle cx='2' cy='-23' r='3' fill='#FFD37A'/></g>"
    +"<path d='M92,212 L690,26' stroke='#FFD37A' stroke-width='3' stroke-dasharray='9 7'/>"+bl(92,176,11)+bl(340,99,21)+bl(610,18+34,34)
    +mark(92,212,"K").replace("x='92' y='198' text-anchor='middle'","x='106' y='220' text-anchor='start'")+mark(340,135,"Q").replace("x='340' y='121' text-anchor='middle'","x='352' y='154' text-anchor='start'"),"Der Ballon wird beim Steigen größer, nicht maßstabsgetreu","Ein Wetterballon steigt schräg auf und wird dabei immer größer, am Boden fährt ein Suchauto"); }
/* Seitenansicht der Bahn: waagrechte Entfernung und Höhe, für die Lösungswege */
function seite(A,B,u){ var dx=Math.hypot(B[0]-A[0],B[1]-A[1]), dz=B[2]-A[2], z0=Math.min(A[2],B[2],0<=Math.min(A[2],B[2])&&A[2]<dz*3?0:Infinity), z1=Math.max(A[2],B[2]), sz=niceStep((z1-z0)*1.15), sx=niceStep(dx*1.1);
  return function(host){ var V=vPlane([0,Math.ceil(dx*1.08/sx)*sx],[Math.floor((z0-(z0?dz*.05:0))/sz)*sz,Math.ceil((z1+Math.abs(dz)*.12)/sz)*sz],{W:560,H:340,xl:"waagrecht in "+u,yl:"z in "+u,sx:sx,sy:sz,pad:{pl:66},pre:function(P){ P.seg(0,A[2],dx,B[2],"--ink-3",1.6,{dash:"5 5"}); P.pt(0,A[2],"--dx","",{r:5}); P.pt(dx,B[2],"--rise","",{r:5}); }})(host);
    V.weg=function(q,lab){ arr(V,0,A[2],q*dx,A[2]+q*dz,"--l5",lab||"",{w:5}); }; return V; }; }
/* Exponentialkurve mit Werten, für die Lösungswege */
function kurve(c,a,xm,ym,xl,yl){ return vPlane([0,xm],[0,ym],{W:560,H:380,xl:xl,yl:yl,sx:niceStep(xm),sy:niceStep(ym),pad:{pl:62},pre:function(P){ P.fn(function(x){ return c*Math.pow(a,x); },"--l5",3.4); }}); }
function schau(x,y,o){ return function(V){ V.Sg(x,0,x,y,"--dx",0,{dash:"6 5"}); V.Sg(0,y,x,y,"--dy",200,{dash:"6 5"}); V.Pt(x,y,"("+f2(x)+" | "+f2(y)+")","--rise",400,o); }; }
function karte(pts,vek){ var xs=pts.map(function(p){ return p[1][0]; }), ys=pts.map(function(p){ return p[1][1]; }), x0=Math.min.apply(null,xs), x1=Math.max.apply(null,xs), y0=Math.min.apply(null,ys), y1=Math.max.apply(null,ys), d=Math.max(x1-x0,y1-y0)*.62, mx=(x0+x1)/2, my=(y0+y1)/2, st=niceStep(2*d);
  return vPlane([Math.floor((mx-d)/st)*st,Math.ceil((mx+d)/st)*st],[Math.floor((my-d)/st)*st,Math.ceil((my+d)/st)*st],{W:480,H:480,xl:"x",yl:"y",sx:st,sy:st,pre:function(P){ pts.forEach(function(p){ P.pt(p[1][0],p[1][1],p[2]||"--ink",p[0],{r:5,dx:8,dy:-8}); }); (vek||[]).forEach(function(v){ arr(P,v[0][0],v[0][1],v[1][0],v[1][1],v[2],""); }); }}); }
function xy(v){ return [v[0],v[1]]; }

/* ---------- Fassung 1: Der Kaiserschmarrn fliegt aus ---------- */
var DR=[{S:[100,200,800],w:[600,200,150],n:4,c:80,a:.95,L1:[1800,300],L2:[1400,1500],u:[-300,400,50]},
        {S:[500,300,700],w:[400,800,100],n:5,c:75,a:.96,L1:[2400,1700],L2:[1200,2300],u:[200,-500,100]},
        {S:[200,900,900],w:[700,250,100],n:6,c:90,a:.94,L1:[2600,900],L2:[2100,2300],u:[-400,300,50]},
        {S:[300,100,600],w:[300,600,200],n:4,c:75,a:.95,L1:[1500,900],L2:[500,1400],u:[-200,500,50]},
        {S:[400,200,1000],w:[600,300,200],n:4,c:70,a:.97,L1:[1900,300],L2:[1300,1500],u:[300,-400,100]}];
function drohne(d){
  var S=d.S, w=d.w, n=d.n, c=d.c, a=d.a, v=vmul(n,w), H=vadd(S,v), sp=vlen(w), G=60, tG=nl(a,G/c), hG=S[2]+tG*w[2], p=Math.round((1-a)*100), Tn=c*Math.pow(a,n), lift=vsub(d.L2,d.L1), Q=vsub(H,vmul(n,d.u));
  var T3=c*Math.pow(a,3), Tlin=c-3*(c-c*a), T2=c*Math.pow(a,2), half=c*Math.pow(a,n/2), P2=vadd(S,vmul(2,w)), P3=vadd(S,vmul(3,w)), Pf=vadd(P2,[0,0,50]);
  return {title:"Der Kaiserschmarrn fliegt aus",
  angabe:"<p>Die Hütte am Zirbenkogel hat keinen Koch mehr, aber eine Drohne. "+amk("s","Sie fliegt geradlinig und mit konstanter Geschwindigkeit vom Gasthaus "+PT("S",S)+" zur Hütte "+PT("H",H)+".")+" "+amk("n","Der Flug dauert "+n+" Minuten.")+" Die Koordinaten sind in Metern angegeben, "+M("z")+" ist die Seehöhe.</p><p>"+amk("T","Im Freien hat es genau 0 °C. Beim Start hat der Kaiserschmarrn "+c+" °C, nach einer Minute noch "+up(c*a)+" °C.")+" Seine Temperatur wird durch "+M("T(t) = c * a^t")+" beschrieben ("+M("t")+" in Minuten nach dem Start, "+M("T(t)")+" in °C).</p>"+szDrohne(),
  parts:[
  I("Wie weit ist es?",["s"],M("SH")+" = "+vc(v)+", Flugstrecke "+num(vlen(v))+" m",function(){ return {q:"Berechne den Vektor "+M("SH")+" und die Länge der Flugstrecke.",
    fields:vfld(v,"SH",{w:"Spitze minus Schaft: "+M("H - S")+"."}).concat([{l:"Flugstrecke:",r:vlen(v),tol:.51,u:"m"}]),
    tips:["Spitze minus Schaft: "+M("SH = H - S")+".","Länge: alle drei Koordinaten quadrieren, addieren, Wurzel ziehen."],
    sol:{viz:seite(S,H,"m"),merk:"Der Vektor von S nach H enthält Richtung und Entfernung zugleich.",steps:[{t:"Vektor.",m:vc(H)+" − "+vc(S)+" = "+vc(v),a:function(V){ V.weg(1); }},{t:"Länge.",m:M("|SH| = sqrt("+fk(v[0])+"^2 + "+fk(v[1])+"^2 + "+fk(v[2])+"^2) = "+fk(vlen(v)))+" m",a:function(V){ V.weg(1); }}]}}; }),
  I("Die Flugbahn",["s","n"],lt("g",S,w)+", "+M("t")+" in Minuten",function(){ return {q:"Die Flugbahn ist "+M("g: X")+" = "+vc(S)+" + "+M("t * v")+" mit "+M("t")+" in Minuten. Berechne den Vektor "+M("v")+" für eine Minute und die Geschwindigkeit in km/h.",
    fields:vfld(w,"v").concat([{l:"Geschwindigkeit:",r:sp*60/1000,tol:.051,u:"km/h",w:M("|v| = "+fk(sp))+" m pro Minute."}]),
    tips:["In "+n+" Minuten schafft die Drohne den ganzen Vektor "+M("SH")+".","Meter pro Minute mal 60 sind Meter pro Stunde."],
    sol:{viz:seite(S,H,"m"),merk:"Ist "+M("t")+" die Zeit, dann ist der Betrag des Richtungsvektors die Geschwindigkeit.",steps:[{t:"Eine Minute.",m:M("v = {1/"+n+"} *")+" "+vc(v)+" = "+vc(w),a:function(V){ V.weg(1/n,"v"); }},{t:"Betrag.",m:M("|v| = "+fk(sp))+" m/min"},{t:"Umrechnen.",m:M(fk(sp)+" * 60 : 1000 = "+fk(sp*.06))+" km/h"}]}}; }),
  I("Wie heiß kommt er an?",["n","T"],M("T(t) = "+c+" * "+num(a)+"^t")+", bei der Ankunft etwa "+f2(Tn)+" °C",function(){ return {q:"Bestimme "+M("a")+", gib die Abnahme pro Minute in Prozent an und berechne die Temperatur bei der Ankunft (zwei Nachkommastellen).",
    fields:[{l:M("a ="),r:a,tol:.0001},{l:"Abnahme pro Minute:",r:p,u:"%"},{l:"Temperatur bei der Ankunft ≈",r:r2(Tn),tol:.011,u:"°C",w:"Der Flug dauert "+n+" Minuten."}],
    tips:["Änderungsfaktor: neuer Wert durch alter Wert.","Ankunft heißt "+M("t = "+n)+"."],
    sol:{viz:kurve(c,a,12,c*1.15,"t in min","T(t) in °C"),merk:"Faktor "+M("a")+" unter 1 heißt Abnahme um "+M("1 - a")+".",steps:[{t:"Faktor.",m:M("a = {"+fk(c*a)+"/"+c+"} = "+num(a)),a:schau(1,c*a)},{t:"Prozent.",m:M("1 - "+num(a)+" = "+num(1-a))+", also "+p+" %"},{t:"Ankunft.",m:M("T("+n+") = "+c+" * "+num(a)+"^"+n+" ≈ "+f2(Tn)),a:schau(n,Tn)}]}}; }),
  I("Unterwegs",["s","T"],null,function(){ return {fmt:"tf",yes:"stimmt",no:"stimmt nicht",q:"Entscheide mit "+lt("g",S,w)+" und dem Temperaturmodell.",
    items:shuffle([{s:"Nach 2 Minuten ist die Drohne im Punkt "+PT("",P2)+" und der Kaiserschmarrn hat etwa "+f2(T2)+" °C.",r:1,w:M("t = 2")+" in beide Modelle einsetzen."},
      {s:"Nach 3 Minuten hat der Kaiserschmarrn genau "+up(Tlin)+" °C.",r:0,w:"Das wäre eine lineare Abnahme. Exponentiell sind es etwa "+f2(T3)+" °C."},
      {s:"Der Punkt "+PT("",Pf)+" liegt auf der Flugbahn.",r:0,w:"x und y passen zu "+M("t = 2")+", z nicht."},
      {s:"In jeder Minute steigt die Drohne um "+w[2]+" m, und die Temperatur sinkt um "+p+" %.",r:1,w:"Die z-Koordinate von "+M("v")+" und der Faktor "+M("a")+"."}]),
    tips:["Punktprobe: Alle drei Zeilen müssen dasselbe "+M("t")+" liefern.","Prozent beziehen sich immer auf den aktuellen Wert."],
    sol:{merk:"Dasselbe "+M("t")+" verbindet beide Modelle: Es sagt, wo die Drohne ist und wie warm das Essen noch ist.",steps:[{t:"Für "+M("t = 2")+".",m:PT("",P2)+" und "+M("T(2) ≈ "+f2(T2))},{t:"Für "+M("t = 3")+".",m:M("T(3) ≈ "+f2(T3))}]}}; }),
  I("Der Lift auf der Karte",["s"],"Flugbahn und Lift stehen auf der Karte normal aufeinander",function(){ return {calc:false,q:"Auf der Wanderkarte zählen nur "+M("x")+" und "+M("y")+". Dort fliegt die Drohne in Richtung "+M("r")+" = "+vc(xy(w))+". Ein Sessellift führt von "+PT("A",d.L1)+" nach "+PT("B",d.L2)+". Berechne den Vektor "+M("AB")+" und das Skalarprodukt "+M("r * AB")+".",
    fields:vfld(lift,"AB").concat([{l:M("r * AB ="),r:0,w:"Koordinatenweise multiplizieren, dann addieren."}]),
    tips:[M("AB = B - A")+".","Ist das Skalarprodukt 0, stehen die Richtungen normal aufeinander."],
    sol:{viz:karte([["A",d.L1],["B",d.L2],["S",xy(S)],["H",xy(H)]],[[xy(S),xy(H),"--dy"]]),merk:"Skalarprodukt 0 heißt rechter Winkel.",steps:[{t:"Lift.",m:vc(d.L2)+" − "+vc(d.L1)+" = "+vc(lift),a:function(V){ arr(V,d.L1[0],d.L1[1],d.L2[0],d.L2[1],"--l5","AB"); }},{t:"Skalarprodukt.",m:M(fk(w[0])+" * "+par(lift[0])+" + "+fk(w[1])+" * "+par(lift[1])+" = 0")},"Auf der Karte kreuzt die Drohne den Lift im rechten Winkel."]}}; }),
  I("Das Navi spinnt",["s","T"],G+" °C nach etwa "+f2(tG)+" min in "+num(Math.round(hG))+" m Seehöhe",function(){ return {q:"Beim nächsten Flug hängt das Navi: Die Drohne fliegt an der Hütte vorbei und auf "+M("g")+" immer weiter. Unter "+G+" °C verweigern die Gäste die Annahme. Berechne, nach wie vielen Minuten der Kaiserschmarrn genau "+G+" °C hat (zwei Nachkommastellen) und in welcher Seehöhe die Drohne dann ist (auf ganze Meter).",
    fields:[{l:M("t ≈"),r:r2(tG),tol:.011,u:"min",w:M(c+" * "+num(a)+"^t = "+G)+"."},{l:"Seehöhe ≈",r:Math.round(hG),tol:2.1,u:"m",w:"z-Zeile der Geraden."}],
    tips:["Gleichung: "+M(c+" * "+num(a)+"^t = "+G)+". "+CAS_TIP,"Die Seehöhe steht in der z-Zeile: "+M(S[2]+" + "+w[2]+" * t")+"."],
    sol:{viz:kurve(c,a,12,c*1.15,"t in min","T(t) in °C"),merk:"Zuerst den Zeitpunkt aus dem Temperaturmodell, dann damit in die Gerade.",steps:[{t:"Gleichung.",m:M(c+" * "+num(a)+"^t = "+G),a:function(V){ V.Sg(0,G,12,G,"--dy",0,{dash:"6 5"}); }},{t:"NLöse.",m:M("t ≈ "+num(tG,5)),a:schau(tG,G)},{t:"Seehöhe.",m:M(S[2]+" + "+w[2]+" * "+num(tG,5)+" ≈ "+num(hG,1))+" m"}]}}; }),
  I("Zwetschkenröster im Anflug",["s","n"],null,function(){ return {calc:false,q:"Eine zweite Drohne bringt den Zwetschkenröster. Sie startet gleichzeitig, fliegt pro Minute um "+M("u")+" = "+vc(d.u)+" weiter und kommt ebenfalls nach "+n+" Minuten bei der Hütte "+PT("H",H)+" an. Berechne ihren Startpunkt "+M("Q")+".",
    fields:vfld(Q,"Q",{w:"Von H aus rückwärts gehen."}),
    tips:["Vorwärts: "+M("Q + "+n+" * u = H")+".","Nach "+M("Q")+" umformen."],
    sol:{merk:"Rückwärts rechnen heißt: Vektor abziehen.",steps:[{t:"Bahn.",m:M("H = Q + "+n+" * u")},{t:"Umformen.",m:M("Q = H - "+n+" * u")+" = "+vc(H)+" − "+vc(vmul(n,d.u))+" = "+vc(Q)}]}}; }),
  I("Doppelt so schnell",["n","T"],null,function(){ return {fmt:"offen",q:"Der Hüttenwirt meint: „Fliegt die Drohne doppelt so schnell, dann verliert der Kaiserschmarrn genau halb so viele Grad.“ Nimm mit einer Rechnung Stellung.",
    model:"Mit doppelter Geschwindigkeit dauert der Flug "+num(n/2)+" Minuten. Dann hat der Kaiserschmarrn bei der Ankunft "+M("T("+num(n/2)+") ≈ "+f2(half))+" °C, er verliert also etwa "+f2(c-half)+" °C. Beim normalen Flug verliert er etwa "+f2(c-Tn)+" °C, die Hälfte davon wären "+f2((c-Tn)/2)+" °C. Die Behauptung stimmt also nicht genau: Am Anfang kühlt er schneller ab, weil "+p+" % von einem größeren Wert mehr sind.",
    points:["Flugzeit "+num(n/2)+" min und Temperatur ≈ "+f2(half)+" °C berechnet","mit der Hälfte des normalen Verlusts verglichen","begründet: gleiche Prozent, aber am Anfang mehr Grad"],
    tips:["Wie lang dauert der Flug dann?","Vergleiche die Verluste in Grad."],
    sol:{viz:kurve(c,a,n+2,c*1.15,"t in min","T(t) in °C"),merk:"Exponentielle Abnahme: gleiche relative, aber immer kleinere absolute Änderung.",steps:[{t:"Halbe Flugzeit.",m:M("T("+num(n/2)+") ≈ "+f2(half)),a:schau(n/2,half)},{t:"Ganze Flugzeit.",m:M("T("+n+") ≈ "+f2(Tn)),a:schau(n,Tn)},{t:"Verluste.",m:f2(c-half)+" °C und "+f2(c-Tn)+" °C"}]}}; })
  ]};
}

/* ---------- Fassung 2: Licht aus im Grundlsee ---------- */
var TR=[{K:[10,5,0],w:[6,2,-3],n:4,a:.8,G:10,q:9,m:5},{K:[4,12,0],w:[9,6,-2],n:6,a:.9,G:40,q:6,m:10},{K:[20,0,0],w:[3,6,-2],n:5,a:.7,G:10,q:2,m:4},
        {K:[12,8,0],w:[6,3,-2],n:6,a:.9,G:30,q:4,m:10},{K:[5,20,0],w:[2,6,-3],n:3,a:.7,G:20,q:3,m:4}];
function taucher(d){
  var K=d.K, w=d.w, n=d.n, a=d.a, v=vmul(n,w), Z=vadd(K,v), sp=vlen(w), k=-w[2], D=-Z[2], p=Math.round((1-a)*100), L2=100*a*a, LZ=100*Math.pow(a,D), am=Math.pow(a,k), dh=nl(a,.5), dG=nl(a,d.G/100), tG=dG/k, PG=vadd(K,vmul(tG,w)), sx=-w[1]*d.q/w[0];
  var P2=vadd(K,vmul(2,w)), P3=vadd(K,vmul(3,w)), Pf=vadd(P3,[0,0,1]), rest=100*Math.pow(a,d.m);
  return {title:"Licht aus im Grundlsee",
  angabe:"<p>Tauchroboter Nepomuk sucht am Grundlsee eine versunkene Plätte. "+amk("k","Er startet am Boot "+PT("K",K)+" an der Wasseroberfläche und taucht geradlinig zur Plätte "+PT("Z",Z)+".")+" "+amk("v","Dabei legt er "+sp+" m pro Minute zurück.")+" Die Koordinaten sind in Metern angegeben, die Wasseroberfläche liegt bei "+M("z = 0")+", unter Wasser ist "+M("z")+" negativ.</p><p>"+amk("L","Je tiefer, desto dunkler: "+M("L(d) = 100 * a^d")+" gibt an, wie viel Prozent des Tageslichts in der Tiefe "+M("d")+" (in Metern) noch ankommen. In 2 m Tiefe sind es "+up(L2)+" %.")+"</p>"+szSee(),
  parts:[
  I("Wie lange taucht er?",["k","v"],M("KZ")+" = "+vc(v)+", Tauchzeit "+n+" min",function(){ return {q:"Berechne den Vektor "+M("KZ")+", die Entfernung zur Plätte und die Dauer der Tauchfahrt.",
    fields:vfld(v,"KZ",{w:"Er taucht nach unten."}).concat([{l:"Entfernung:",r:sp*n,u:"m"},{l:"Dauer:",r:n,u:"min"}]),
    tips:[M("KZ = Z - K")+".","Dauer = Weg durch Geschwindigkeit."],
    sol:{viz:seite(K,Z,"m"),merk:"Der Betrag des Verbindungsvektors ist die Entfernung.",steps:[{t:"Vektor.",m:vc(Z)+" − "+vc(K)+" = "+vc(v),a:function(V){ V.weg(1); }},{t:"Entfernung.",m:M("|KZ| = sqrt("+v.map(function(x){ return x<0?"("+fk(x)+")^2":fk(x)+"^2"; }).join(" + ")+") = "+fk(sp*n))+" m"},{t:"Dauer.",m:M(fk(sp*n)+" : "+fk(sp)+" = "+n)+" min"}]}}; }),
  I("Die Tauchbahn",["k","v"],lt("g",K,w)+", "+M("t")+" in Minuten",function(){ return {calc:false,q:"Die Tauchbahn ist "+M("g: X")+" = "+vc(K)+" + "+M("t * v")+" mit "+M("t")+" in Minuten. Berechne "+M("v")+" und die Tiefe nach 2 Minuten.",
    fields:vfld(w,"v").concat([{l:"Tiefe nach 2 min:",r:2*k,u:"m",w:"Die Tiefe ist positiv, z ist negativ."}]),
    tips:["Der Vektor "+M("KZ")+" gehört zu "+n+" Minuten.","Die Tiefe steht in der z-Zeile."],
    sol:{viz:seite(K,Z,"m"),merk:"Richtungsvektor pro Minute: Dann ist "+M("t")+" die Zeit in Minuten.",steps:[{t:"Eine Minute.",m:M("v = {1/"+n+"} *")+" "+vc(v)+" = "+vc(w),a:function(V){ V.weg(1/n,"v"); }},{t:"Nach 2 Minuten.",m:M("z = 2 * ("+fk(w[2])+") = "+fk(2*w[2]))+", also "+2*k+" m tief",a:function(V){ V.weg(2/n); }}]}}; }),
  I("Wie schnell wird es dunkel?",["L"],M("L(d) = 100 * "+num(a)+"^d")+", an der Plätte etwa "+f2(LZ)+" %",function(){ return {q:"Bestimme den Änderungsfaktor "+M("a")+" pro Meter, die Abnahme pro Meter in Prozent und die Helligkeit an der Plätte in "+D+" m Tiefe (zwei Nachkommastellen).",
    fields:[{l:M("a ="),r:a,tol:.0001,w:"Zwei Meter bedeuten zweimal mal "+M("a")+"."},{l:"Abnahme pro Meter:",r:p,u:"%"},{l:M("L("+D+") ≈"),r:r2(LZ),tol:.011,u:"%"}],
    tips:["Zwei Meter: "+M("100 * a^2 = "+fk(L2))+".","Wurzel ziehen, dann einsetzen."],
    sol:{viz:kurve(100,a,D+2,112,"d in m","L(d) in %"),merk:"Liegen zwei Schritte zwischen den Werten, ist der Faktor die Quadratwurzel des Quotienten.",steps:[{t:"Zwei Meter.",m:M("a^2 = "+num(L2/100)),a:schau(2,L2)},{t:"Wurzel.",m:M("a = sqrt("+num(L2/100)+") = "+num(a))+", also minus "+p+" % pro Meter"},{t:"An der Plätte.",m:M("L("+D+") = 100 * "+num(a)+"^"+D+" ≈ "+f2(LZ)),a:schau(D,LZ)}]}}; }),
  I("Pro Meter, pro Minute",["v","L"],"pro Minute sinkt die Helligkeit auf "+num(am*100)+" %",function(){ return {q:"Nepomuk taucht pro Minute "+k+" m tiefer. Berechne den Faktor "+M("b")+", mit dem sich die Helligkeit um ihn herum pro Minute ändert (drei Nachkommastellen), und um wie viel Prozent sie pro Minute abnimmt.",
    fields:[{l:M("b ="),r:Math.round(am*1000)/1000,tol:.0006,w:k+" Meter tiefer: "+k+"-mal mit "+M("a")+" multiplizieren."},{l:"Abnahme pro Minute:",r:Math.round((1-am)*1000)/10,tol:.051,u:"%"}],
    tips:["Eine Minute sind "+k+" m.",M("b = a^"+k)+"."],
    sol:{merk:"Faktor für mehrere Schritte: "+M("f(x + n) = a^n * f(x)")+". Prozentsätze darf man nicht addieren.",steps:[{t:"Faktor.",m:M("b = "+num(a)+"^"+k+" = "+num(am))},{t:"Abnahme.",m:M("1 - "+num(am)+" = "+num(1-am))},"Denkfalle: "+k+" · "+p+" % = "+k*p+" % ist falsch."]}}; }),
  I("Begegnungen",["k","L"],null,function(){ return {fmt:"tf",yes:"stimmt",no:"stimmt nicht",q:"Entscheide mit "+lt("g",K,w)+" und "+M("L(d) = 100 * "+num(a)+"^d")+".",
    items:shuffle([{s:"Der Saibling bei "+PT("",P2)+" schwimmt genau auf der Tauchbahn.",r:1,w:"Alle drei Zeilen ergeben "+M("t = 2")+"."},{s:"Der Hecht bei "+PT("",Pf)+" schwimmt genau auf der Tauchbahn.",r:0,w:"x und y passen zu "+M("t = 3")+", z nicht."},
      {s:"In der Tiefe des Punktes "+PT("",P2)+" kommen noch etwa "+f2(100*Math.pow(a,2*k))+" % des Lichts an.",r:1,w:"Tiefe "+2*k+" m einsetzen."},{s:"In doppelter Tiefe ist es immer halb so hell.",r:0,w:"Halb so hell ist es jeweils nach etwa "+f2(dh)+" m mehr, egal wo man beginnt."}]),
    tips:["Punktprobe mit allen drei Zeilen.","Die Tiefe ist "+M("d = -z")+"."],
    sol:{merk:"Aus dem Punkt bekommt man die Tiefe, aus der Tiefe die Helligkeit.",steps:[{t:"Für "+M("t = 2")+".",m:PT("",P2)+", Tiefe "+2*k+" m"},{t:"Helligkeit.",m:M("100 * "+num(a)+"^"+2*k+" ≈ "+f2(100*Math.pow(a,2*k)))+" %"}]}}; }),
  I("Lampe an!",["L","v"],"Lampe an nach etwa "+f2(tG)+" min in "+f2(dG)+" m Tiefe",function(){ return {q:"Nepomuks Stirnlampe schaltet sich ein, sobald nur noch "+d.G+" % des Tageslichts ankommen. Berechne die Tiefe (zwei Nachkommastellen), den Zeitpunkt (zwei Nachkommastellen) und die x-Koordinate des Roboters in diesem Moment (eine Nachkommastelle).",
    fields:[{l:"Tiefe ≈",r:r2(dG),tol:.011,u:"m",w:M("100 * "+num(a)+"^d = "+d.G)+"."},{l:M("t ≈"),r:r2(tG),tol:.011,u:"min"},{l:M("x ≈"),r:Math.round(PG[0]*10)/10,tol:.11,u:"m"}],
    tips:[M("100 * "+num(a)+"^d = "+d.G)+". "+CAS_TIP,"Pro Minute geht es "+k+" m tiefer. Mit "+M("t")+" dann in die x-Zeile."],
    sol:{viz:kurve(100,a,Math.max(D,dG)*1.3,112,"d in m","L(d) in %"),merk:"Helligkeit gibt die Tiefe, Tiefe gibt die Zeit, Zeit gibt den Ort.",steps:[{t:"Tiefe mit NLöse.",m:M("d ≈ "+num(dG,5)),a:schau(dG,d.G)},{t:"Zeit.",m:M(num(dG,5)+" : "+k+" ≈ "+f2(tG))+" min"},{t:"Ort.",m:M("x = "+K[0]+" + "+w[0]+" * "+f2(tG)+" ≈ "+num(PG[0],1))}]}}; }),
  I("Das Schlauchboot fährt mit",["k","v"],null,function(){ return {q:"Ein Schlauchboot fährt an der Oberfläche immer genau über Nepomuk. Von oben gesehen zählt nur "+M("r")+" = "+vc(xy(w))+". Berechne, wie viele Meter das Schlauchboot pro Minute zurücklegt (zwei Nachkommastellen). Eine Schwimmerin schwimmt normal zu diesem Kurs in Richtung "+vc(["s",d.q])+". Berechne "+M("s")+".",
    fields:[{l:M("|r| ≈"),r:r2(vlen(xy(w))),tol:.011,u:"m",w:"Nur zwei Koordinaten."},{l:M("s ="),r:sx,w:"Skalarprodukt 0 setzen."}],
    tips:["Länge in der Ebene: Pythagoras mit zwei Koordinaten.","Normal: "+M(w[0]+" * s + "+w[1]+" * "+d.q+" = 0")+"."],
    sol:{viz:karte([["",[0,0]],["",xy(w)],["",[sx,d.q]]]),merk:"Normal heißt Skalarprodukt 0, in der Ebene wie im Raum.",steps:[{t:"Länge.",m:M("|r| = sqrt("+w[0]+"^2 + "+w[1]+"^2) ≈ "+f2(vlen(xy(w)))),a:function(V){ arr(V,0,0,w[0],w[1],"--dy","r"); }},{t:"Skalarprodukt.",m:M(w[0]+" * s + "+w[1]*d.q+" = 0")+" ⇒ "+M("s = "+fk(sx)),a:function(V){ arr(V,0,0,w[0],w[1],"--dy","r"); arr(V,0,0,sx,d.q,"--l5",""); }},"Das Schlauchboot ist langsamer als Nepomuk, weil er zusätzlich in die Tiefe muss."]}}; }),
  I("Stockfinster?",["L"],null,function(){ return {fmt:"offen",q:"Im Boot sagt jemand: „Pro Meter gehen "+p+" % des Lichts verloren. Nach "+d.m+" Metern ist es also stockfinster.“ Nimm mit einer Rechnung Stellung.",
    model:"Die Behauptung stimmt nicht. Die "+p+" % beziehen sich auf das Licht, das jeweils noch da ist. In "+d.m+" m Tiefe sind es "+M("100 * "+num(a)+"^"+d.m+" ≈ "+f2(rest))+" %. Ganz auf 0 sinkt die Helligkeit im Modell nie, weil man immer mit "+num(a)+" multipliziert.",
    points:["Helligkeit in "+d.m+" m Tiefe ≈ "+f2(rest)+" % berechnet","erklärt, dass sich die "+p+" % auf den jeweils vorhandenen Wert beziehen","erwähnt, dass das Modell nie 0 erreicht"],
    tips:["Berechne "+M("L("+d.m+")")+".","Worauf beziehen sich die "+p+" %?"],
    sol:{viz:kurve(100,a,D+2,112,"d in m","L(d) in %"),merk:"Prozentsätze mehrerer Schritte darf man nicht addieren.",steps:[{t:"Einsetzen.",m:M("L("+d.m+") = 100 * "+num(a)+"^"+d.m+" ≈ "+f2(rest)),a:schau(d.m,rest)},"Der Graph nähert sich der Achse, erreicht sie aber nie."]}}; })
  ]};
}

/* ---------- Fassung 3: Wetterballon mit Platzangst ---------- */
var WB=[{K:[2,1,.5],w:[.6,.2,.3],n:20,V:2,a:1.13,f:8,A:[14,6],C:[26,-3],L:[38,13]},{K:[1,4,.7],w:[.4,.4,.2],n:30,V:3,a:1.12,f:6,A:[20,10],C:[36,22],L:[27,34]},{K:[3,2,.6],w:[.1,.8,.4],n:15,V:2.5,a:1.14,f:8,A:[4,10],C:[16,19],L:[4,35]},
        {K:[4,1,.4],w:[.2,.6,.3],n:15,V:2,a:1.11,f:7,A:[5,12],C:[14,24],L:[30,12]},{K:[2,3,.6],w:[.3,.6,.2],n:20,V:4,a:1.12,f:5,A:[6,5],C:[22,17],L:[13,29]}];
function ballon(d){
  function rd(v){ return v.map(function(x){ return Math.round(x*1000)/1000; }); }
  var K=d.K, w=d.w, n=d.n, Q=rd(vadd(K,vmul(10,w))), Xn=rd(vadd(K,vmul(n,w))), sp=Math.round(vlen(w)*1000)/1000, k=w[2], hn=Math.round(n*k*1000)/1000, V=d.V, a=d.a, p=Math.round((a-1)*100), Vn=V*Math.pow(a,hn), h2=nl(a,2), hP=nl(a,d.f), tP=hP/k;
  var AC=vsub(d.C,d.A), CL=vsub(d.L,d.C), AL=vsub(d.L,d.A), um=vlen(AC)+vlen(CL)-vlen(AL), V10=V*Math.pow(a,10), Vl=V*(1+10*p/100), P5=rd(vadd(K,vmul(5,w))), Pf=rd(vadd(P5,[0,1,0]));
  return {title:"Wetterballon mit Platzangst",
  angabe:"<p>Ein Wetterballon steigt geradlinig und mit konstanter Geschwindigkeit. "+amk("k","Um 12:00 Uhr startet er im Punkt "+PT("K",K)+", um 12:10 Uhr ist er bei "+PT("Q",Q)+".")+" Die Koordinaten sind in Kilometern angegeben, "+M("z")+" ist die Seehöhe.</p><p>"+amk("V","Oben ist die Luft dünner, also dehnt sich der Ballon aus: "+M("V(h) = c * a^h")+" ist sein Volumen in m³, wenn er "+M("h")+" Kilometer über dem Startort schwebt. Beim Start sind es "+num(V)+" m³, pro Kilometer kommen "+p+" % dazu.")+" "+amk("p","Bei "+num(V*d.f)+" m³ platzt er.")+"</p>"+szBallon(),
  parts:[
  I("Die Bahn aufstellen",["k"],lt("g",K,w)+", "+M("t")+" in Minuten",function(){ return {q:"Die Bahn ist "+M("g: X")+" = "+vc(K)+" + "+M("t * v")+" mit "+M("t")+" in Minuten ab 12:00 Uhr. Berechne "+M("v")+" und die Geschwindigkeit in km/h.",
    fields:vfld(w,"v",{w:"Zwischen K und Q liegen 10 Minuten."}).concat([{l:"Geschwindigkeit:",r:Math.round(sp*60*100)/100,tol:.051,u:"km/h"}]),
    tips:[M("KQ = Q - K")+" gehört zu 10 Minuten.","Betrag von "+M("v")+" in km pro Minute, mal 60."],
    sol:{viz:seite(K,Xn,"km"),merk:"Zwei Punkte und die Zeit dazwischen legen die Bahn fest.",steps:[{t:"Zehn Minuten.",m:M("KQ")+" = "+vc(rd(vsub(Q,K))),a:function(V_){ V_.weg(10/n); }},{t:"Eine Minute.",m:M("v")+" = "+vc(w)},{t:"Betrag.",m:M("|v| = "+num(sp))+" km/min = "+num(Math.round(sp*600)/10)+" km/h"}]}}; }),
  I("Wo ist er nach "+n+" Minuten?",["k"],"nach "+n+" min bei "+PT("P",Xn)+", "+num(hn)+" km über dem Start",function(){ return {calc:false,q:"Berechne den Punkt "+M("P")+", in dem der Ballon nach "+n+" Minuten ist, und wie viele Kilometer er seit dem Start gestiegen ist.",
    fields:vfld(Xn,"P").concat([{l:"gestiegen um:",r:hn,tol:.0051,u:"km",w:"Nicht die Seehöhe, sondern der Unterschied zum Start."}]),
    tips:[M("P = K + "+n+" * v")+".","Gestiegen: Unterschied der z-Koordinaten."],
    sol:{viz:seite(K,Xn,"km"),merk:"Punkt der Geraden: Zeit für "+M("t")+" einsetzen.",steps:[{t:"Einsetzen.",m:vc(K)+" + "+n+" · "+vc(w)+" = "+vc(Xn),a:function(V_){ V_.weg(1); }},{t:"Gestiegen.",m:M(num(Xn[2])+" - "+num(K[2])+" = "+num(hn))+" km"}]}}; }),
  I("Er wird dicker",["V","k"],M("V(h) = "+num(V)+" * "+num(a)+"^h")+", nach "+n+" min etwa "+f2(Vn)+" m³",function(){ return {q:"Gib "+M("a")+" an und berechne das Volumen nach "+n+" Minuten Flug (zwei Nachkommastellen).",
    fields:[{l:M("a ="),r:a,tol:.0001},{l:"Volumen ≈",r:r2(Vn),tol:.011,u:"m³",w:"Für h die Höhe über dem Start einsetzen, nicht die Minuten."}],
    tips:["Zunahme um "+p+" %: Faktor größer als 1.","Der Ballon ist nach "+n+" Minuten "+num(hn)+" km über dem Start."],
    sol:{viz:kurve(V,a,hP*1.35,V*d.f*1.15,"h in km","V(h) in m³"),merk:"Achte darauf, was in der Hochzahl steht. Hier ist es die Höhe, nicht die Zeit.",steps:[{t:"Faktor.",m:M("a = 1 + "+num(p/100)+" = "+num(a))},{t:"Volumen.",m:M("V("+num(hn)+") = "+num(V)+" * "+num(a)+"^"+num(hn)+" ≈ "+f2(Vn)),a:schau(hn,Vn)}]}}; }),
  I("Zwei Aussagen stimmen",["k","V"],null,function(){ var T=[{s:"Der Punkt "+PT("",P5)+" liegt auf der Bahn des Ballons.",r:1,w:"Für "+M("t = 5")+" passen alle drei Zeilen."},{s:"In jedem Kilometer Aufstieg wächst das Volumen um denselben Prozentsatz.",r:1,w:"Immer um "+p+" %."}],
      F=[{s:"In jedem Kilometer Aufstieg wächst das Volumen um gleich viele Kubikmeter.",r:0,w:"Das wäre linear."},{s:"Der Punkt "+PT("",Pf)+" liegt auf der Bahn des Ballons.",r:0,w:"y passt nicht."},{s:"Nach 10 km Aufstieg ist das Volumen um "+10*p+" % größer als beim Start.",r:0,w:"Es ist "+M(num(a)+"^{10} ≈ "+f2(Math.pow(a,10)))+"-mal so groß."}];
    return {fmt:"mc",pick:2,q:"Kreuze die beiden zutreffenden Aussagen an.",items:shuffle(T.concat(F)),tips:["Punktprobe mit allen drei Zeilen.","Gleicher Faktor je Schritt heißt gleicher Prozentsatz."],
    sol:{merk:"Bahn linear, Volumen exponentiell: Pro Minute kommt derselbe Vektor dazu, pro Kilometer derselbe Faktor.",steps:[{t:"Punktprobe.",m:vc(K)+" + 5 · "+vc(w)+" = "+vc(P5)},{t:"Zehn Kilometer.",m:M(num(a)+"^{10} ≈ "+f2(Math.pow(a,10)))}]}}; }),
  I("Doppelt so groß",["V","k"],"Verdopplung alle "+f2(h2)+" km, das sind "+f2(h2/k)+" min",function(){ return {q:"Berechne, wie viele Kilometer der Ballon steigen muss, bis sich sein Volumen verdoppelt hat, und wie viele Minuten das dauert (jeweils zwei Nachkommastellen).",
    fields:[{l:M("h ≈"),r:r2(h2),tol:.011,u:"km",w:M(num(a)+"^h = 2")+"."},{l:"Dauer ≈",r:r2(h2/k),tol:.06,u:"min",w:"Pro Minute steigt er "+num(k)+" km."}],
    tips:[M(num(a)+"^h = 2")+". "+CAS_TIP,"Pro Minute steigt er "+num(k)+" km."],
    sol:{viz:kurve(V,a,hP*1.35,V*d.f*1.15,"h in km","V(h) in m³"),merk:"Der Startwert spielt für die Verdopplung keine Rolle.",steps:[{t:"NLöse.",m:M(num(a)+"^h = 2")+" ⇒ "+M("h ≈ "+num(h2,5)),a:schau(h2,2*V)},{t:"Zeit.",m:M(num(h2,5)+" : "+num(k)+" ≈ "+f2(h2/k))+" min"}]}}; }),
  I("Peng!",["p","k","V"],"platzt nach etwa "+f2(tP)+" min in "+f2(K[2]+hP)+" km Seehöhe",function(){ return {q:"Berechne, wie viele Kilometer über dem Startort der Ballon platzt, in welcher Seehöhe das ist und nach wie vielen Minuten (jeweils zwei Nachkommastellen).",
    fields:[{l:"über dem Start ≈",r:r2(hP),tol:.011,u:"km",w:M(num(V)+" * "+num(a)+"^h = "+num(V*d.f))+"."},{l:"Seehöhe ≈",r:r2(K[2]+hP),tol:.011,u:"km",w:"Der Start liegt schon auf "+num(K[2])+" km."},{l:M("t ≈"),r:r2(tP),tol:.06,u:"min"}],
    tips:[M(num(V)+" * "+num(a)+"^h = "+num(V*d.f))+". "+CAS_TIP,"z-Zeile der Bahn: "+M(num(K[2])+" + "+num(k)+" * t")+"."],
    sol:{viz:kurve(V,a,hP*1.35,V*d.f*1.15,"h in km","V(h) in m³"),merk:"Volumen gibt die Höhe, die Höhe gibt mit der z-Zeile die Zeit.",steps:[{t:"NLöse.",m:M("h ≈ "+num(hP,5)),a:schau(hP,V*d.f)},{t:"Seehöhe.",m:M(num(K[2])+" + "+f2(hP)+" ≈ "+f2(K[2]+hP))+" km"},{t:"Zeit.",m:M(num(hP,5)+" : "+num(k)+" ≈ "+f2(tP))+" min"}]}}; }),
  I("Die Verfolgungsjagd",[],null,function(){ return {calc:false,q:"Die Messsonde landet am Fallschirm. Auf der Karte (Angaben in km) liegt sie bei "+PT("L",d.L)+", das Suchauto steht bei "+PT("A",d.A)+". Die Straße führt geradlinig über "+PT("C",d.C)+". Berechne das Skalarprodukt "+M("CA * CL")+" und um wie viele Kilometer die Straße länger ist als die Luftlinie.",
    fields:[{l:M("CA * CL ="),r:0,w:"Beide Vektoren beginnen in C."},{l:"Umweg:",r:Math.round(um*100)/100,tol:.011,u:"km"}],
    tips:[M("CA = A - C")+" und "+M("CL = L - C")+".","Umweg: "+M("|AC| + |CL| - |AL|")+"."],
    sol:{viz:karte([["A",d.A],["C",d.C],["L",d.L]]),merk:"Skalarprodukt 0: Die Straße biegt in C im rechten Winkel ab.",steps:[{t:"Vektoren.",m:M("CA")+" = "+vc(vmul(-1,AC))+", "+M("CL")+" = "+vc(CL),a:function(V_){ arr(V_,d.C[0],d.C[1],d.A[0],d.A[1],"--dx",""); arr(V_,d.C[0],d.C[1],d.L[0],d.L[1],"--l5",""); }},{t:"Skalarprodukt.",m:M(par(-AC[0])+" * "+par(CL[0])+" + "+par(-AC[1])+" * "+par(CL[1])+" = 0")},{t:"Längen.",m:M(fk(vlen(AC))+" + "+fk(vlen(CL))+" - "+fk(vlen(AL))+" = "+fk(um))+" km",a:function(V_){ arr(V_,d.A[0],d.A[1],d.L[0],d.L[1],"--dy",""); }}]}}; }),
  I("Linear gedacht",["V"],null,function(){ return {fmt:"offen",q:"Jemand rechnet: „"+p+" % pro Kilometer, also "+10*p+" % für 10 km. Der Ballon hat dann "+f2(Vl)+" m³.“ Nimm Stellung und berechne das Volumen, das das Modell für 10 km über dem Startort liefert.",
    model:"Die Rechnung ist falsch, weil sie jedes Mal "+p+" % vom Startvolumen dazuzählt. Im Modell kommen aber "+p+" % vom jeweils aktuellen Volumen dazu: "+M("V(10) = "+num(V)+" * "+num(a)+"^{10} ≈ "+f2(V10))+" m³. Das sind etwa "+f2(V10-Vl)+" m³ mehr als linear gerechnet.",
    points:["Fehler erkannt: Prozentsätze addiert, lineares Modell","richtiges Volumen ≈ "+f2(V10)+" m³ berechnet","begründet: "+p+" % vom jeweils aktuellen Wert"],
    tips:["Welches Wachstum steckt hinter der Rechnung?",M("V(10)")+" mit dem Modell berechnen."],
    sol:{viz:vPlane([0,12],[0,Math.ceil(V*Math.pow(a,12))],{W:560,H:380,xl:"h in km",yl:"V in m³",sx:2,sy:niceStep(V*Math.pow(a,12)),pad:{pl:54},pre:function(P){ P.fn(function(x){ return V*Math.pow(a,x); },"--l5",3.4); P.fn(function(x){ return V*(1+x*p/100); },"--dx",2.6,{dash:"7 5"}); }}),merk:"Linear: gleiche Differenz. Exponentiell: gleicher Faktor.",steps:[{t:"Linear gerechnet (strichliert).",m:f2(Vl)+" m³",a:schau(10,Vl,{dx:-8,dy:26,anchor:"end"})},{t:"Mit dem Modell.",m:M(num(V)+" * "+num(a)+"^{10} ≈ "+f2(V10))+" m³",a:schau(10,V10)}]}}; })
  ]};
}

var F31=[{t:"Drohne",z:DR,mk:drohne},{t:"Tauchroboter",z:TR,mk:taucher},{t:"Wetterballon",z:WB,mk:ballon}], CORE=["e.grund","e.hwz","e.cas","v.rech","v.betrag","v.skalar","r.vek","r.gerade"];
FASS.n31={namen:F31.map(function(f){ return f.t; }),zahl:3,make:function(v,z){ var f=F31[v]; return f.mk(f.z[z]); }};
var K0=FASS.n31.make(0,0);
KNOTEN.push({id:"n31",title:"Unterwegs in drei Welten",sub:"Drohne, Tauchroboter oder Wetterballon: Bahn im Raum, exponentielle Abnahme und Zunahme",lines:[5,6,7],angabe:K0.angabe,parts:K0.parts});
KCORE.n31=CORE;
/* Zahlensätze 4 und 5 sind für die Probeschularbeit reserviert */
F31.forEach(function(f,i){ var T=f.mk(f.z[0]); PKN.push({id:"pk31"+"abc"[i],title:T.title,sub:"Bahn im Raum, exponentielles Modell, Karte",lines:[5,6,7],core:CORE,make:function(){ return f.mk(pick(f.z.slice(3))); }}); });
})();

