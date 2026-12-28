/* Probeschularbeit der 6. Klasse, neu seit 28.12.2026: übersteht Neuladen, nennt leere Aufgaben, schickt Falsches ins Fehlerheft.
   Gemerkt werden Startwert, Stoff und Antworten. Aus dem Startwert entstehen dieselben Aufgaben mit denselben Zahlen wieder. */
/*@start*/
function pZufall(a){ a=a>>>0; return function(){ a=(a+0x6D2B79F5)|0; var t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function pMitStart(seed,f){ var alt=Math.random; Math.random=pZufall(seed); try{ return f(); } finally{ Math.random=alt; } }
/* Die Aufgaben hängen am gewählten Stoff: beim Wiederherstellen gilt der Stoff von damals */
function pMitStoff(on,f){ var alt=STF, gleich=JSON.stringify(Object.keys(on).sort())===JSON.stringify(Object.keys(alt.on).sort()); if(gleich) return f(); STF={on:on,name:""}; applyStoff(); try{ return f(); } finally{ STF=alt; applyStoff(); } }
function pStart(S,seed,stoff){
  S=JSON.parse(JSON.stringify(S)); seed=seed||1+Math.floor(Math.random()*4e9); stoff=stoff||JSON.parse(JSON.stringify(STF.on));
  PX={S:S,seed:seed,stoff:stoff,items:[],pages:[],cur:0,vor:0,ab:0,done:false,offen:true};
  PX.go=function(i){ if(PX.done) return; PX.cur=Math.max(0,Math.min(PX.pages.length-1,i)); PX.redraw&&PX.redraw(); };
  pMitStoff(stoff,function(){ pMitStart(seed,function(){ pKarten(pBuild(S)); }); });
  var z=0; PX.items.forEach(function(it){ var t=it.card.textContent; for(var i=0;i<t.length;i++) z=(z*31+t.charCodeAt(i))|0; }); PX.sig=z;
}
function pKarten(B){
  var X=PX, S=X.S, go=X.go, defer=S.mode==="end", total=B.t1.length;
  B.t1.forEach(function(it,i){
    it.pos=i; X.items.push(it);
    it.card=taskCard(it.sp,{lv:it.lv,kind:it.kind,title:it.title,count:"Aufgabe "+(i+1)+" von "+total+" · "+pP(it.w)+" P",
      badge:"Teil 1 · "+pP(it.w)+" P",exam:{defer:defer,help:S.help},onDone:function(){ if(X.redraw) X.redraw(true); return 0; },
      onNext:function(){ go(it.pos+1); },nextLabel:i+1<total?"Weiter":B.t2.length?"Weiter zu Teil 2":"Zur Abgabe"});
    X.pages.push({type:"t1",item:it});
  });
  B.t2.forEach(function(list,ki){
    var K=list[0].K, np=list.length, pos=X.pages.length;
    list.forEach(function(it,i){
      X.items.push(it); it.kn=ki;
      it.card=taskCard(it.sp,{lv:"X",title:it.title,count:"Teilaufgabe "+(i+1)+" von "+np+" · "+pP(it.w)+" P",
        badge:"Teil 2 · Knoten "+(ki+1)+" · "+pP(it.w)+" P",exam:{defer:defer,help:S.help},onDone:function(){ if(X.redraw) X.redraw(true); return 0; },
        onNext:function(){ if(i+1<np){ try{ list[i+1].card.scrollIntoView({behavior:"smooth",block:"start"}); }catch(x){} } else go(pos+1); },
        nextLabel:i+1<np?"Weiter zu "+PL[i+1]+")":(ki+1<B.t2.length?"Weiter zum nächsten Knoten":"Zur Abgabe")});
    });
    X.pages.push({type:"kn",K:K,items:list,ki:ki});
  });
}
/* ---- Merken und Wiederherstellen ---- */
var PLK=PK+"-lauf";
function pZeit(X){ return X.vor+(X.ab?Date.now()-X.ab:0); }
function pMerk(){ var X=PX; if(!X||!X.items.length) return; try{ localStorage.setItem(PLK,JSON.stringify({v:1,seed:X.seed,sig:X.sig,S:X.S,stoff:X.stoff,zeit:pZeit(X),t:Date.now(),cur:X.cur,done:X.done?1:0,end:X.end||0,auto:X.auto?1:0,
    n:X.items.length,b:X.done?0:X.items.filter(pAnswered).length,a:X.items.map(function(it){ var a=it.card.api; return {s:zvSnap(a.R),e:a.res&&!X.done?1:0}; })})); }catch(e){} }
function pGemerkt(){ try{ var o=JSON.parse(localStorage.getItem(PLK)||"null"); return o&&o.v===1&&o.a?o:null; }catch(e){ return null; } }
function pWeg(){ PX=null; try{ localStorage.removeItem(PLK); }catch(e){} }
/* Baut die gemerkte Probeschularbeit wieder auf; false, wenn es die Aufgaben so nicht mehr gibt */
function pHol(o){
  try{ pStart(o.S,o.seed,o.stoff); if(PX.sig!==o.sig||PX.items.length!==o.a.length){ PX=null; return false; }
    PX.vor=o.zeit||0; PX.cur=Math.min(o.cur||0,PX.pages.length-1);
    PX.items.forEach(function(it,i){ var q=o.a[i], a=it.card.api; zvEin(a.R,q.s); if(q.e){ if(a.R.twoStep){ a.evaluate(); zvEin(a.R,q.s); } a.evaluate(true); } });
    if(o.done){ pFertig(PX); PX.done=true; PX.show=true; PX.end=o.end; PX.auto=!!o.auto; }
    return true;
  }catch(e){ if(window.console) console.error(e); PX=null; return false; }
}
window.addEventListener("pagehide",function(){ if(PX&&!PX.done&&PX.offen) pMerk(); });
/*@punkte*/
function pGrade(it){
  var a=it.card.api; if(a.res) return;
  if(a.R.twoStep){ a.R.reveal(); a.lock(); a.res={ok:false,self:true,empty:it.leer}; return; }
  a.grade();
}
/* Wertet alles und merkt sich, welche Aufgabenarten noch Übung brauchen */
function pFertig(X){ X.items.forEach(function(it){ it.leer=!pAnswered(it); }); X.items.forEach(pGrade);
  X.items.forEach(function(it){ if(it.teil!==1) return; it.uk=it.kind&&GEN[it.kind]?it.kind:(function(){ var ks=TOP[it.top].k.filter(function(k){ return GEN[k]; }); return ks.filter(function(k){ return GEN[k].lv===it.lv; })[0]||ks[0]; })(); }); }
function pFalsch(X){ var a=[]; X.items.forEach(function(it){ if(it.teil===1&&it.uk&&pPts(it)<it.w&&a.indexOf(it.uk)<0) a.push(it.uk); }); return a; }
/*@ansicht*/
function probeView(){
  view.style.setProperty("--lc","var(--ink)");
  if(PX&&!PX.done&&PX.offen) return probeRun();
  if(PX&&PX.done&&PX.show) return probeResult();
  var o=pGemerkt();
  if(o&&!o.done) return probeWeiter(o);
  return probeSetup(o);
}
function probeWeiter(o){
  var rest=o.S.time?o.S.time*60-o.zeit/1000:null, msg=h("p",{class:"small",hidden:true});
  view.append(h("p",{class:"kicker"},"OpenMath · 6. Klasse AHS · Übungsmodul"),h("h1",{},"Probeschularbeit"),
    h("section",{class:"pr-res pr-wd"},h("h2",{},"Du hast eine angefangene Probeschularbeit."),
      h("p",{},"Vom "+new Date(o.t).toLocaleDateString("de-AT",{day:"numeric",month:"long"})+", "+o.b+" von "+o.n+" Aufgaben beantwortet"+(rest!=null?", noch "+Math.max(0,Math.round(rest/60))+" Minuten":"")+". Die Uhr steht, solange du weg bist."),
      h("div",{class:"pr-go"},btn("Weitermachen",function(){ if(PX&&!PX.done){ PX.offen=true; return route(); } if(pHol(o)) return route(); msg.hidden=false; msg.textContent="Diese Aufgaben gibt es nach einer Änderung der Seite nicht mehr. Beginn bitte neu."; },"prim"),btn("Neu beginnen",function(){ pWeg(); route(); },"")),msg));
}
/*@lauf*/
function probeRun(){
  var X=PX, S=X.S, defer=S.mode==="end", iv=0, takt=0;
  var timer=h("span",{class:"pr-time"}), prog=h("span",{class:"pr-prog"});
  var pills=h("div",{class:"pr-pills",role:"list"}), host=h("div",{class:"pr-host"}), nav=h("div",{class:"pr-nav"});
  var pillEls=[], curNotes=null, dlg=null;
  X.ab=Date.now();
  function tick(){
    if(++takt%5===0) pMerk();
    if(!S.time){ timer.textContent="Zeit: "+pMin(pZeit(X)/1000); return; }
    var l=S.time*60-pZeit(X)/1000; timer.textContent="Noch "+pMin(l); timer.classList.toggle("low",l<300);
    if(l<=0) finish(true);
  }
  function answeredN(pg){ var a=pg.type==="t1"?[pg.item]:pg.items; return a.filter(pAnswered).length; }
  function drawPills(){
    pillEls.forEach(function(p,i){ var pg=X.pages[i], n=answeredN(pg), tot=pg.type==="t1"?1:pg.items.length;
      p.className="pr-pill"+(i===X.cur?" cur":"")+(n===tot?" full":n?" part":"");
      p.setAttribute("aria-label",(pg.type==="t1"?"Aufgabe "+(i+1):"Knoten "+(pg.ki+1))+(n===tot?", beantwortet":n?", teilweise beantwortet":", offen"));
      if(i===X.cur) p.setAttribute("aria-current","step"); else p.removeAttribute("aria-current"); });
    prog.textContent=X.items.filter(pAnswered).length+" von "+X.items.length+" beantwortet";
  }
  function noteBox(pg){
    var items=pg.items.filter(function(it){ return it.note&&(defer||it.card.api.res); });
    var box=h("div",{class:"notesbox",hidden:true},h("b",{},"Zwischenergebnisse"));
    if(S.notes&&items.length){ var ul=h("ul",{class:"notes"}); items.forEach(function(it){ ul.append(h("li",{html:"<b>"+PL[it.part]+")</b> "+it.note})); }); box.append(ul); tidy(ul); box.hidden=false; }
    return box;
  }
  function page(){
    var pg=X.pages[X.cur]; clr(host);
    if(pg.type==="t1") host.append(pg.item.card);
    else{
      var box=h("section",{class:"angabe"},h("h3",{},"Teil 2 · Knoten "+(pg.ki+1)+" · "+pP(P_W2)+" Punkte"),h("b",{class:"ktitle"},pg.K.title),h("div",{class:"atext",html:pg.K.angabe}));
      curNotes=noteBox(pg); box.append(curNotes);
      var list=h("div",{class:"tparts"}); pg.items.forEach(function(it){ list.append(h("div",{class:"tpart"},it.card)); });
      host.append(h("div",{class:"pr-kn","data-vek":"1"},box,list)); tidy(box); pg.items.forEach(function(it){ pfeile(it.card); });
    }
    clr(nav);
    nav.append(btn("Zurück",function(){ X.go(X.cur-1); },"ghost"+(X.cur===0?" off":"")),h("span",{class:"sp"}),
      X.cur+1<X.pages.length?btn("<span>Weiter</span>"+IC.next,function(){ X.go(X.cur+1); },"") :
      btn("Abgeben",function(){ askFinish(); },"prim"));
    if(X.cur===0) nav.firstChild.disabled=true;
    drawPills(); pills.scrollLeft=pillEls[X.cur].offsetLeft-pills.offsetLeft-120; pMerk(); try{ window.scrollTo(0,0); }catch(e){}
  }
  X.redraw=function(soft){
    if(soft){ drawPills(); pMerk(); var pg=X.pages[X.cur];
      if(pg.type==="kn"&&curNotes&&!defer){ var nb=noteBox(pg); curNotes.replaceWith(nb); curNotes=nb; }
      return; }
    page(); };
  /* Rückfrage als Fenster über der Seite, die leeren Aufgaben sind antippbar */
  function zu(){ if(dlg){ dlg.remove(); dlg=null; document.removeEventListener("keydown",esc); } }
  function esc(e){ if(e.key==="Escape") zu(); }
  function askFinish(){
    zu(); var L=h("div",{class:"pr-leer"}), n=0;
    X.pages.forEach(function(pg,i){ (pg.type==="t1"?[pg.item]:pg.items).forEach(function(it){ if(pAnswered(it)) return; n++;
      L.append(h("button",{type:"button",class:"btn sm",onclick:function(){ zu(); X.go(i); if(pg.type==="kn") setTimeout(function(){ try{ it.card.scrollIntoView({block:"start"}); }catch(e){} },60); }},pg.type==="t1"?"Aufgabe "+(i+1):"Knoten "+(pg.ki+1)+" "+PL[it.part]+")")); }); });
    var ja=btn("Ja, abgeben",function(){ finish(false); },n?"":"prim"), nein=btn("Weiterarbeiten",zu,n?"prim":"");
    dlg=h("div",{class:"pr-dlg",role:"dialog","aria-modal":"true","aria-label":"Abgeben?"},h("div",{class:"in"},h("h2",{},"Abgeben?"),
      h("p",{},n===X.items.length?"Du hast noch keine Aufgabe beantwortet.":n?(n===1?"Eine Aufgabe ist noch leer. Tipp sie an, dann kommst du hin.":n+" Aufgaben sind noch leer. Tipp eine an, dann kommst du hin."):"Alle Aufgaben sind beantwortet. Nach dem Abgeben kannst du nichts mehr ändern."),
      n?L:null,h("div",{class:"pr-go"},nein,ja)));
    dlg.addEventListener("click",function(e){ if(e.target===dlg) zu(); }); document.addEventListener("keydown",esc);
    document.body.append(dlg); try{ (n?nein:ja).focus(); }catch(e){}
  }
  function finish(auto){
    zu(); clearInterval(iv); X.vor=pZeit(X); X.ab=0; onLeave=null;
    pFertig(X); X.done=true; X.show=true; X.end=Date.now(); X.auto=!!auto; X.redraw=null;
    /* Beantwortet und falsch: ab ins Fehlerheft, morgen in der Tagesfahrt wieder */
    var weg={}; X.items.forEach(function(it){ if(it.teil===1&&it.uk&&!it.leer&&pPts(it)<it.w&&!weg[it.uk]){ weg[it.uk]=1; kindLog(it.uk,false); } });
    var s=pSum(); pHistAdd({t:X.end,p:s.p,m:s.m,n:pNote(S,s.p)}); pMerk();
    route();
  }
  X.pages.forEach(function(pg,i){
    var b=h("button",{type:"button",class:"pr-pill",role:"listitem"},pg.type==="t1"?String(i+1):"K"+(pg.ki+1));
    b.addEventListener("click",function(){ X.go(i); }); pillEls.push(b); pills.append(b); });
  view.append(h("div",{class:"pr-bar"},h("div",{class:"pr-t"},h("b",{},"Probeschularbeit"),prog),h("span",{class:"sp"}),timer,
      btn("Abgeben",function(){ askFinish(); },"sm")),pills,host,nav);
  var spaet=0; function merkBald(){ drawPills(); clearTimeout(spaet); spaet=setTimeout(function(){ if(PX===X&&!X.done) pMerk(); },250); }
  ["input","click","pointerup"].forEach(function(n){ host.addEventListener(n,function(){ setTimeout(merkBald,0); }); });
  tick(); iv=setInterval(tick,1000);
  onLeave=function(){ clearInterval(iv); clearTimeout(spaet); zu(); X.vor=pZeit(X); X.ab=0; X.offen=false; pMerk(); };
  page();
}
/*@ergebnis*/
function probeResult(){
  var X=PX, S=X.S, rows=[], sumHost=h("div",{}), uebHost=h("div",{}), F=pFalsch(X);
  function drawSum(){
    var s=pSum(), n=pNote(S,s.p), pc=s.m?Math.round(s.p/s.m*1000)/10:0;
    clr(sumHost).append(
      h("section",{class:"pr-res n"+n},
        h("div",{class:"big"},h("b",{},pP(s.p)),h("span",{}," von "+s.m+" Punkten")),
        h("div",{class:"nt"},h("b",{},NOTEN[n]),h("span",{}," · "+num(pc)+" %")),
        h("div",{class:"small"},"Teil 1: "+pP(s.t1)+" von "+s.m1+" P · Teil 2: "+pP(s.t2)+" von "+s.m2+" P · Arbeitszeit "+pMin(X.vor/1000)+" Minuten"+(X.auto?" (Zeit abgelaufen)":"")),
        h("div",{class:"small"},"Notenschlüssel: "+NOTEN.slice(0,4).map(function(nm,i){ return nm+" ab "+pP(Math.ceil(s.m*S.cut[i]/100*2-1e-9)/2); }).join(" · "))));
    rows.forEach(function(r){ var p=pPts(r.it); r.pts.textContent=(r.it.leer&&!p?"leer · ":"")+pP(p)+" / "+pP(r.it.w)+" P"; r.pts.className="pt"+(p>=r.it.w?" ok":p>0?" half":" no"); });
    drawTops(); X.items.some(function(it){ return it.card.api.R.twoStep; })&&pMerk();
  }
  /* Auswertung nach Unterkapiteln, dazu die Knoten */
  var topHost=h("div",{class:"pr-bylines"});
  function drawTops(){
    clr(topHost); var by={}, ks=[];
    X.items.forEach(function(it){ if(it.teil!==1) return; var o=by[it.top]; if(!o){ o=by[it.top]={p:0,m:0,k:null}; ks.push(it.top); } var p=pPts(it); o.p+=p; o.m+=it.w; if(p<it.w&&!o.k) o.k=it.uk; });
    ks.sort(function(a,b){ return TOP[a].ch-TOP[b].ch||TOPICS.indexOf(TOP[a])-TOPICS.indexOf(TOP[b]); });
    var g=h("div",{class:"pr-lg"});
    function zeile(ch,t,p,m,k){ g.append(h("div",{class:"pr-l",style:"--lc:"+(ch?lc(ch):"var(--ink)")},ch?badge(ch,"sm"):h("span",{class:"lbadge sm",style:"--lc:var(--ink)"},"K"),h("b",{},t),h("span",{class:"bar"},h("i",{style:"width:"+Math.round(100*p/m)+"%"})),h("span",{class:"small"},pP(p)+" von "+pP(m)+" P"),k?h("a",{class:"btn sm",href:"#art/"+k},"Üben"):h("span",{}))); }
    ks.forEach(function(id){ var o=by[id]; zeile(TOP[id].ch,TOP[id].t,o.p,o.m,o.k); });
    X.pages.forEach(function(pg){ if(pg.type!=="kn") return; var p=0; pg.items.forEach(function(it){ p+=pPts(it); }); zeile(0,"Knoten "+(pg.ki+1)+": "+pg.K.title,Math.round(p*100)/100,P_W2,null); });
    topHost.append(h("h2",{class:"t2h"},"Nach Unterkapiteln"),g);
  }
  function rowFor(it,label){
    var pts=h("span",{class:"pt"}), host=h("div",{class:"pr-card",hidden:true});
    var b=h("button",{type:"button",class:"btn sm ghost","aria-expanded":"false"},"Ansehen");
    b.addEventListener("click",function(){ var open=host.hidden; host.hidden=!open; b.setAttribute("aria-expanded",String(open)); b.textContent=open?"Zuklappen":"Ansehen";
      if(open&&!host.firstChild){ host.append(it.card); tidy(host); } });
    it.card.addEventListener("change",function(){ drawSum(); });
    rows.push({it:it,pts:pts});
    return h("div",{class:"pr-item"},h("div",{class:"pr-r"},h("span",{class:"nr"},label),(it.ch?badge(it.ch,"sm"):null),h("span",{class:"ti"},it.teil===2?it.title.replace(/^[a-l]\)\s*/,""):it.title),pts,b),host);
  }
  if(F.length) uebHost.append(h("section",{class:"pr-ueb"},h("div",{},h("b",{},F.length===1?"Eine Aufgabenart hat noch nicht geklappt.":F.length+" Aufgabenarten haben noch nicht geklappt."),h("span",{},"Was falsch war, steht jetzt im Fehlerheft. Hier bekommst du zu jeder eine neue Aufgabe.")),btn("Genau das üben",function(){ genauStart(F); },"prim")));
  var list=h("div",{class:"pr-list"}), li=0;
  list.append(h("h2",{class:"t2h"},"Aufgaben ansehen"));
  X.pages.forEach(function(pg){
    if(pg.type==="t1"){ li++; if(li===1) list.append(h("h3",{class:"pr-sub"},"Teil 1")); list.append(rowFor(pg.item,String(li))); }
    else{ list.append(h("h3",{class:"pr-sub"},"Teil 2 · Knoten "+(pg.ki+1)+": "+pg.K.title)); pg.items.forEach(function(it){ list.append(rowFor(it,PL[it.part]+")")); }); }
  });
  view.append(h("p",{class:"kicker"},"Probeschularbeit · Auswertung"),h("h1",{},"Ergebnis"),sumHost,uebHost,
    h("div",{class:"pr-go"},btn("Neue Probeschularbeit",function(){ pWeg(); route(); },F.length?"":"prim"),
      btn("Dieselben Aufgaben nochmal",function(){ pStart(X.S,X.seed,X.stoff); route(); },""),
      h("a",{class:"btn ghost",href:"#start"},"Zum Netzplan")),
    topHost,list);
  drawSum();
}
