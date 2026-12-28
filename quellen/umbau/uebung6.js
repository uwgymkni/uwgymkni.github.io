/* Übungsteil der 6. Klasse, siebter Umbau (28.12.2026). Jeder Abschnitt wird von p6g.py an seine Stelle gesetzt. */
/*@versuch*/
/* Antworten merken und wieder einsetzen: für den zweiten Versuch und für die Probeschularbeit nach dem Neuladen */
function zvOK(sp){ return sp.fmt!=="offen"&&!(sp.fmt==="mc"&&sp.pick===1&&sp.items.length<3)&&!(sp.fmt==="tf"&&sp.items.length<2); }
function zvSnap(R){ if(R.snap) return R.snap(); return {b:Array.prototype.map.call(R.el.querySelectorAll("button[aria-pressed]"),function(b){ return b.getAttribute("aria-pressed")==="true"; }),v:(R.rows||[]).map(function(o){ return o.inp.value; })}; }
function zvEin(R,s){ if(R.back){ R.back(s); return R; } var b=R.el.querySelectorAll("button[aria-pressed]"); (s.b||[]).forEach(function(on,i){ if(on&&b[i]) b[i].click(); }); (R.rows||[]).forEach(function(o,i){ if(s.v&&s.v[i]!=null) o.inp.value=s.v[i]; }); return R; }
function zvBack(sp,s){ return zvEin(FMT[sp.fmt](sp),s); }
/* Vektorlänge: Wer die Koordinaten addiert, statt die Wurzel aus den Quadraten zu nehmen, bekommt das gesagt */
function zvLaenge(old){ var rs=(old.rows||[]).filter(function(o){ return o.f&&typeof o.f.r==="number"; }), out="";
  rs.forEach(function(o,i){ if(out||!/Länge|Abstand|Entfernung|Strecke|Weg/i.test(String(o.f.l))) return; var v=zvZahl(o.inp.value), K=(o.f.koo||rs.slice(0,i).map(function(q){ return q.f.r; })).map(Math.abs); if(K.length<2||K.length>3||!isFinite(v)) return;
    var q=Math.sqrt(K.reduce(function(a,x){ return a+x*x; },0)), m=K.reduce(function(a,x){ return a+x; },0); if(!q||Math.abs(m-q)<1e-6*q) return; if(Math.abs(v/o.f.r-m/q)<.004*m/q) out="Bei der Länge hast du die Koordinaten addiert. Das wäre der Weg an den Achsen entlang. Der gerade Weg ist die Wurzel aus der Summe der Quadrate."; });
  return out; }
/*@thema*/
/* Gemischte Runden: Nur wo die Angabe offenlässt, worum es geht, wählt man das Thema selbst. Freiwillig, zählt nicht, kostet nichts.
   THEMA[Aufgabenart] = [richtig, zwei andere Themen, woran man es erkennt] */
var THEMA={
  "am.kontext":["Mittlere Änderungsrate","Absolute Änderung","Relative Änderung","Ein Unterschied der Werte wird durch die gefahrenen Kilometer dividiert."],
  "po.mwf":["Mittlerer Wachstumsfaktor","Mittlere Änderungsrate","Arithmetisches Mittel der Prozentsätze","Jedes Jahr wird mit einem Faktor multipliziert, nicht addiert."],
  "ex.offen":["Exponentielles Wachstum","Lineares Wachstum","Halbwertszeit","Die Prozente werden jedes Jahr vom neuen Wert genommen."],
  "ex.wann":["Exponentialgleichung","Werte einsetzen","Halbwertszeit","Der Funktionswert ist bekannt, gesucht ist die Zeit in der Hochzahl."],
  "ex.zeit":["Faktor für eine andere Zeiteinheit","Lineares Wachstum","Halbwertszeit","Zwölf Monate hintereinander ergeben zusammen den Faktor für ein Jahr."],
  "v2.begr":["Skalarprodukt","Länge eines Vektors","Parallele Vektoren","Womit prüft man, ob zwei Seiten normal aufeinander stehen?"],
  "v2.ortho":["Skalarprodukt","Länge eines Vektors","Parallele Vektoren","Womit prüft man, ob zwei Vektoren normal aufeinander stehen?"],
  "r.skal":["Skalarprodukt","Länge eines Vektors","Parallele Vektoren","Womit prüft man, ob zwei Vektoren normal aufeinander stehen?"],
  "r.offen":["Skalarprodukt","Länge eines Vektors","Parallele Vektoren","Womit prüft man, ob zwei Seiten normal aufeinander stehen?"],
  "r.spur":["Spurpunkt","Punktprobe","Schnittpunkt zweier Geraden","Eine Gerade trifft auf eine Ebene, eine zweite Gerade gibt es nicht."],
  "z.lap":["Laplace: günstige durch mögliche","Gegenereignis","Baumdiagramm","Es wird nur einmal gezogen oder geworfen, und alles ist gleich wahrscheinlich."],
  "z.gegen":["Gegenereignis","Laplace: günstige durch mögliche","Relative Häufigkeit","Achte auf das kleine Wort „nicht“."],
  "z.baum":["Baumdiagramm, ein Pfad","Baumdiagramm, mehrere Pfade","Gegenereignis","Zeichne den Baum. Auf wie vielen Wegen kommt man ans Ziel?"],
  "z.pfade":["Baumdiagramm, mehrere Pfade","Baumdiagramm, ein Pfad","Gegenereignis","Zeichne den Baum. Auf wie vielen Wegen kommt man ans Ziel?"],
  "z.mind":["Gegenereignis","Baumdiagramm, ein Pfad","Laplace: günstige durch mögliche","Überleg, was das Gegenteil von „mindestens einmal“ ist."],
  "z.gew":["Gewichteter Mittelwert","Median","Standardabweichung","Jede Note kommt verschieden oft vor, und gefragt ist der Schnitt."],
  "gl.unglt":["Lineare Terme vergleichen","Indirekte Proportionalität","Quadratische Gleichung","Beide Preise wachsen mit jedem Stück um gleich viel."],
  "gl.sys":["Gleichungssystem","Ungleichung","Quadratische Gleichung","Zwei Mengen sind unbekannt, und es gibt zwei Angaben dazu."],
  "gl.max":["Scheitel einer Parabel","Gewinnschwelle","Zwei Gleichungen mit zwei Unbekannten","Gesucht ist der höchste Punkt der Gewinnkurve."],
  "gl.param":["Diskriminante","Scheitel einer Parabel","Gleichungssystem","Die Zahl der Lösungen hängt davon ab, was unter der Wurzel steht."],
  "gl.mix":["Diskriminante","Scheitel einer Parabel","Gleichungssystem","Die Zahl der Lösungen hängt davon ab, was unter der Wurzel steht."],
  "gl.steig":["Tangens","Sinus","Bogenmaß","10 % heißt: 10 m hinauf auf 100 m waagrecht. Beides sind Katheten."],
  "gl.turm":["Tangens","Sinus","Satz des Pythagoras","Der waagrechte Weg liegt am Winkel, die Höhe liegt ihm gegenüber."],
  "gl.zwei":["Tangens in zwei Dreiecken","Satz des Pythagoras","Sinus am Einheitskreis","Zwei Standpunkte, zwei Winkel, eine gemeinsame Höhe."]
};
function themaWahl(kind){
  var T=THEMA[kind], fr=h("span",{class:"thw-f"},"Worum geht es?"), li=h("div",{class:"thw-l"}), hin=h("p",{class:"thw-h",role:"status",hidden:true}), el=h("div",{class:"thw",role:"group","aria-label":"Worum geht es?"},fr,li,hin), zu=false;
  function auf(){ if(zu) return; zu=true; fr.textContent="Thema:"; hin.hidden=true; clr(li); li.append(h("b",{class:"thw-r"},T[0])); }
  shuffle(T.slice(0,3)).forEach(function(t){ var b=h("button",{type:"button",class:"thw-b"},t);
    b.addEventListener("click",function(){ if(t===T[0]) return auf(); b.disabled=true; b.classList.add("weg"); hin.hidden=false; hin.textContent=T[3]; }); li.append(b); });
  return {el:el,auf:auf};
}
/*@erg*/
/* Was nach dem letzten Versuch über der Lösung steht */
function ergT(sp,res){
  if(sp.fmt==="mc") return "Unter jeder Antwort steht, warum sie zutrifft oder nicht."+(sp.pick===2?" Bei der Matura zählt hier nur die ganz richtige Auswahl.":"");
  if(sp.fmt==="luecke") return "Unter dem Satz steht, was in die Lücken gehört und warum. Der Punkt zählt nur, wenn beide stimmen.";
  if(sp.fmt==="zuord") return "In jeder Zeile steht der richtige Buchstabe und warum.";
  if(sp.fmt==="tf") return "Unter jeder Zeile steht die Begründung.";
  if(sp.fmt==="input") return sp.fields.length>1?"Bei jeder Eingabe steht jetzt, was richtig ist.":"Unter deiner Eingabe steht, was richtig ist.";
  if(sp.fmt==="sort") return "Unten steht zu jeder Karte, wohin sie gehört und warum.";
  if(sp.fmt==="punkte") return "Fehlende Punkte sind als leere Kreise eingezeichnet.";
  if(sp.fmt==="konstr") return "Gestrichelt siehst du die gesuchte "+(sp.curve==="exp"?"Kurve.":"Gerade.");
  if(sp.fmt==="zline") return "Der zweite Punkt zeigt, wo die Zahl liegt.";
  return res.msg||"";
}
/* Pfeile über Vektoren: Ein Name bekommt einen Pfeil, sobald die Aufgabe ihn als Vektor einführt */
function pfeile(root){
  var W=root.closest&&root.closest(".task")||root, K=root.closest&&root.closest("[data-vek],.tourv")||W; if(!W.querySelector) return;
  var V=K.__vek=K.__vek||{}, MS=[].slice.call(W.querySelectorAll(".m")); if(K!==W&&K.querySelector(".angabe")) MS=[].slice.call(K.querySelectorAll(".angabe .m")).concat(MS);
  function vor(m){ var p=m.previousSibling; return p&&p.nodeType===3?p.nodeValue:""; } function nach(m){ var p=m.nextSibling; return p&&p.nodeType===3?p.nodeValue:""; }
  MS.forEach(function(m){ var t=m.textContent.replace(/^([a-z]) = [a-z\d].*$/,function(x,b){ return /Vektor\s$/.test(vor(m))?b:x; }), n=m.nextSibling, vc=n&&n.nodeType===3&&/^\s*=\s*$/.test(n.nodeValue)&&n.nextSibling&&n.nextSibling.classList&&n.nextSibling.classList.contains("vc");
    if(/^([a-z]|[A-Z]{2})(_?[0-9]|₀)?$/.test(t)&&t.length<4&&(vc||/(Vektor|Vektors|Vektoren|Richtungsvektor|Normalvektor|Einheitsvektor|Kraft)\s$/.test(vor(m))||/^,? (?:der|den) /.test(nach(m))&&/Vektor\s*$/.test(vor(m)))) V[t.replace(/[0-9]/g,"")]=1; });
  var k; for(k in V){ (function(k){
    MS.forEach(function(m){ var I=[].filter.call(m.querySelectorAll("i,.fn"),function(e){ return e.textContent.length===1; }), i, j;
      for(i=0;i+k.length<=I.length;i++){ var ok=true, el=[]; for(j=0;j<k.length;j++){ if(I[i+j].textContent!==k[j]||j&&I[i+j].previousSibling!==I[i+j-1]||I[i+j].closest(".vek")) ok=false; el.push(I[i+j]); }
        if(!ok) continue; var a=el[0].previousSibling, z=el[el.length-1].nextSibling; if(a&&a.nodeName==="I"||z&&(z.nodeName==="I"||z.nodeName==="SUP"||z.nodeType===3&&/^\(/.test(z.nodeValue))||k.length===2&&/(Strecke|Kante|Seite|Weg|Gerade)n?\s$/.test(vor(m))) continue;
        var s=h("span",{class:"vek"+(k.length>1?" lang":"")}); el[0].before(s); el.forEach(function(e){ s.append(e); }); } }); })(k); }
}
/* Geldbeträge mit einer Nachkommastelle auf Cent ergänzen: 2 653,30 € */
function cent(root){
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null), n, L=[]; while((n=w.nextNode())) L.push(n);
  L.forEach(function(x,i){ if(/\d,\d\s?€/.test(x.nodeValue)) x.nodeValue=x.nodeValue.replace(/(\d,\d)(\s?€)/g,"$10$2"); if(/^\s?€/.test(x.nodeValue)&&i&&/\d,\d$/.test(L[i-1].nodeValue)) L[i-1].nodeValue+="0"; });
}
/*@ueben*/
/* Nach einer Lernstation: zuerst das leichteste Format dieser Aufgabenart, danach gemischt */
function trainLeicht(kind){ var R={input:1,tf:1,sort:1,bereich:1,graphpt:1,punkte:1,zline:1,zuord:2,luecke:2,felder:2,konstr:3,kurve:3,offen:4}, b=null, v=VAR[kind]||{}, a=[GEN[kind].make], s;
  for(s in v) a.push(v[s]); shuffle(a).forEach(function(f){ var x=f(), r=x.fmt==="mc"?(x.pick===1?1:3):R[x.fmt]||2; if(!b||r<b.r) b={r:r,s:x}; }); return b.s; }
/* „Genau das üben“: die Aufgabenarten, die in der Probeschularbeit danebengegangen sind, je eine neue Aufgabe */
function genauStart(q){ ST.genau={q:q.slice(),i:0,r:[]}; save(); if(location.hash==="#genau") route(); else location.hash="#genau"; }
function genauView(){
  var H=ST.genau; if(H) H.q=H.q.filter(function(k){ return !!GEN[k]; }); if(!H||!H.q.length){ location.hash="#fehler"; return; }
  view.append(h("p",{class:"kicker"},"Nach der Probeschularbeit"),h("h1",{class:"sh1"},"Genau das üben")); var track=h("div",{class:"tf-tr"}), host=h("div",{}); view.append(track,host);
  function step(){
    clr(host); clr(track); H.q.forEach(function(k,i){ var r=H.r[i]; track.append(h("i",{class:r===1?"ok":r===2?"zwei":r===0?"no":i===H.i?"cur":"",style:"--lc:"+(r==null?"#9FB0BC":lc(GEN[k].ch))},r===1?"✓":r===2?"2":r===0?"·":"")); });
    if(H.i>=H.q.length){ var g=H.r.filter(function(r){ return r===1; }).length, off=H.q.filter(function(k,i){ return H.r[i]!==1; });
      host.append(h("section",{class:"tf-end"},h("h2",{},g===H.q.length?"Alles auf Anhieb richtig.":g+" von "+H.q.length+" auf Anhieb richtig."),h("p",{},off.length?"Was noch nicht auf Anhieb geht, steht im Fehlerheft und kommt morgen in der Tagesfahrt wieder.":"Diese Aufgabenarten sind aus dem Fehlerheft gestrichen."),
        h("div",{class:"acts"},off.length?btn("Die "+(off.length===1?"eine":off.length)+" noch einmal",function(){ genauStart(off); },"prim"):null,h("a",{class:"btn",href:"#probe"},"Zur Probeschularbeit"),h("a",{class:"btn ghost",href:"#start"},"Zum Netzplan")))); return; }
    var k=H.q[H.i], g=GEN[k]; omCur({ch:g.ch,kind:k,top:KTOP[k]||""}); view.style.setProperty("--lc",lc(g.ch));
    host.append(taskCard(trainMake(k),{lv:g.lv,kind:k,title:g.name,badge:"Aufgabe "+(H.i+1)+" von "+H.q.length,
      onDone:function(ok){ H.r[H.i]=ok?(ZV2?2:1):0; kindLog(k,ok); save(); return ok?award(.5):0; },
      onNext:function(){ if(H.r[H.i]==null) return; H.i++; save(); step(); try{ window.scrollTo(0,0); }catch(e){} },nextLabel:H.i+1<H.q.length?"Nächste Aufgabe":"Fertig"}));
    if(H.r[H.i]!=null){ H.i++; save(); step(); }
  }
  step();
}
/*@periode*/
  AB.periode=function(b,v){
    var p=2*PI/b, x1=max(p*1.35,v<=12*p?v*1.1:p*2.3), F=feld(-x1*.05,x1,-1.35,1.75,{leer:true,H:250}), f=function(x){ return Math.sin(b*x); }; F.kurve(f,"geg",0); F.text([x1,0],"x","ink",-9,24,"end"); F.text([0,0],"0","ink",-9,22,"end");
    if(2*PI<x1&&!nah(p,2*PI,.02)){ F.strecke([2*PI,-.12],[2*PI,.12],"hilf"); if(abs(F.X(2*PI)-F.X(v))>38) F.text([2*PI,0],"2π","ink",0,24); }
    if(v>0&&v<=x1){ F.strecke([v,-1.1],[v,1.1],"dein"); F.text([v,1.1],z(v),"dein",0,-8); F.punkt([v,f(v)],"dein"); } F.punkt([0,0],"geg"); var w=v/p;
    return {b:v>0?F.svg:null,s:v<=0?"Eine Periode ist eine Länge, also immer positiv.":nah(v,p,.011)?"Hier ist genau eine Welle fertig.":nah(v,p/2,.011)?"Hier ist erst die halbe Welle fertig. Nach der Periode geht es wieder von vorne los.":nah(v,2*PI*b,.02)?"Du hast 2π mit "+z(b)+" multipliziert. Bis "+D(z(v))+" laufen schon viele Wellen durch. Je größer b, desto kürzer wird eine Welle.":nah(v,b,1e-6)?"Das ist die Zahl b. Sie sagt, wie viele Wellen auf die Länge 2π passen.":nah(v,2*PI,.011)?"2π ist die Periode von sin(x). Hier steht noch ein Faktor vor dem x.":w>12?D(z(v))+" liegt weit rechts außerhalb des Bildes. Eine Welle ist viel kürzer.":"An "+D("deiner Stelle "+z(v))+" "+(v<p?"ist die erste Welle noch nicht fertig.":"hat schon die nächste Welle begonnen.")};
  };
