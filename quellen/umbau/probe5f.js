/* ============ Probeschularbeit übersteht das Neuladen (28.12.2026) ============
   Gemerkt werden Startzahl, Einstellungen, Stoff, Antworten und verbrauchte Zeit. Aus der Startzahl entstehen dieselben Aufgaben mit denselben Zahlen.
   Die Uhr steht, solange die Seite zu ist. */
var PSK=KEY+"-ps", psT=0;
function psLies(){ try{ var o=JSON.parse(localStorage.getItem(PSK)||"null"); return o&&o.seed&&o.cfg?o:null; }catch(e){ return null; } }
function psWeg(){ try{ localStorage.removeItem(PSK); }catch(e){} }
function psSig(D){ var s=D.t1.map(function(q){ return q.sp.q; }).concat(D.t2.map(function(q){ return q.angabe; })).join("|"), z=0; for(var i=0;i<s.length;i++) z=(z*31+s.charCodeAt(i))>>>0; return z; }
function psBau(cfg,seed,kinds){ allKinds(); var alt=STOFF; try{ if(kinds) STOFF=kinds.length===allK().length?null:kinds.slice(); var c0=JSON.parse(JSON.stringify(cfg)), D=exSeeded(seed,function(){ return probeBuild(cfg); }); D.seed=seed; D.cfg0=c0; D.kinds=kinds||stoffK(); return D; } finally{ STOFF=alt; } }
/* Antwort einer Karte holen und zurücklegen */
function kStand(R,s){
  var ta=R.el.querySelector("textarea"), cb=R.el.querySelectorAll("input[type=checkbox]");
  if(!s) return {b:R.stand?null:zvSnap(R).b,v:(R.rows||[]).map(function(o){ return o.inp.value; }),s:R.stand?R.stand():null,t:ta?ta.value:null,c:[].map.call(cb,function(x){ return x.checked; })};
  if(R.stand){ if(s.s) R.stand(s.s); } else if(s.b){ var b=R.el.querySelectorAll("button[aria-pressed]"); s.b.forEach(function(on,i){ if(on&&b[i]) b[i].click(); }); }
  (R.rows||[]).forEach(function(o,i){ if(s.v&&s.v[i]) o.inp.value=s.v[i]; }); if(ta&&s.t) ta.value=s.t; [].forEach.call(cb,function(x,i){ x.checked=!!(s.c&&s.c[i]); });
}
function psLeer(s){ return !s||!((s.b||[]).some(Boolean)||(s.v||[]).some(Boolean)||s.t||(s.s&&(Array.isArray(s.s)?s.s[0]===0||s.s.some(function(x){ return x!=null&&x!==0&&x!==""; }):Object.keys(s.s).length))); }
function psMerk(){ clearTimeout(psT); if(!PS||!PS.D.seed||!PS.root) return; var D=PS.D;
  try{ localStorage.setItem(PSK,JSON.stringify({v:1,seed:D.seed,cfg:D.cfg0,kinds:D.kinds,sig:psSig(D),t:Date.now(),used:PS.done?PS.zeit:Date.now()-PS.t0,done:PS.done?1:0,p:PS.done?PS.punkte:null,pid:D.ikpid||0,ans:PS.items.map(function(it){ var o=kStand(it.card.api.R); o.a=it.card.api.res()?1:0; return o; })})); }catch(e){} }
function psHorch(){ var r=PS.root; ["input","change","click","pointerup"].forEach(function(t){ r.addEventListener(t,function(){ if(PS&&PS.root===r){ clearTimeout(psT); psT=setTimeout(psMerk,300); } }); }); psMerk(); }
window.addEventListener("pagehide",psMerk);
setInterval(function(){ if(PS&&!PS.done) psMerk(); },15000);
/* Angefangene oder fertige Arbeit wieder hinlegen; null, wenn sich die Aufgaben seither geändert haben */
function psHol(o){
  var D=psBau(o.cfg,o.seed,o.kinds); if(psSig(D)!==o.sig) return false; D.ikpid=o.pid||0; D.alt=1;
  scaleCuts(D); probeStart(D); PS.t0=Date.now()-o.used; psNurTeil1(D);
  PS.items.forEach(function(it,i){ var s=(o.ans||[])[i], R=it.card.api.R; if(!s) return; kStand(R,s); if(s.a&&!o.done){ if(R.twoStep) R.reveal(); it.card.api.evaluate(true); } });
  if(o.done) PS.finish(false,o.used); psMerk(); return true; }
function psKarte(){
  var o=psLies(); if(!o||PS) return null; var n=(o.ans||[]).length, g=(o.ans||[]).filter(function(s){ return !psLeer(s); }).length;
  function los(){ if(psHol(o)) route(); else { psWeg(); clr(k); k.append(h("b",{},"Diese Arbeit passt nicht mehr zur neuen Fassung der Seite."),h("span",{},"Stell bitte eine neue zusammen.")); } }
  var k=h("section",{class:"hmnext psk"},h("div",{class:"hn-t"}));
  k.firstChild.append(h("b",{},o.done?"Deine letzte Probeschularbeit":"Du hast eine angefangene Probeschularbeit"),
    h("span",{},o.done?(o.p?num(o.p[0])+" von "+num(o.p[1])+" Punkten, am ":"Abgegeben am ")+new Date(o.t).toLocaleDateString("de-AT",{day:"numeric",month:"long"}):g+" von "+n+" Aufgaben bearbeitet"+(o.cfg.min?", noch "+mmss(o.cfg.min*60000-o.used)+" Minuten":"")+"."),
    h("div",{class:"pacts"},btn(o.done?"Ergebnis ansehen":"Weitermachen",los,"prim"),o.done?null:btn("Neu beginnen",function(){ psWeg(); route(); },"")));
  k.offen=!o.done; return k; }
function psNurTeil1(D){ if(!D.t2.length&&PS&&PS.root) [].slice.call(PS.root.querySelectorAll(".t2h, .t2l")).forEach(function(e){ if(/Teil 2/.test(e.textContent)||/Teilaufgaben/.test(e.textContent)) e.remove(); }); }
/* Was nicht volle Punkte brachte: gleich üben. Die langen Aufgaben führen über ihren Ich-kann-Satz zu den passenden Aufgabenarten */
function psFalsch(items){ var K=[]; items.forEach(function(it){ if(it.p>=it.w-1e-9) return; (it.kind?[it.kind]:((IK5.byId[it.ik]||{}).k||[]).filter(function(k){ return GEN[k]; }).slice(0,1)).forEach(function(k){ if(GEN[k]&&K.indexOf(k)<0) K.push(k); }); }); return K; }
function genauLies(){ try{ var g=JSON.parse(localStorage.getItem(KEY+"-genau")||"null"); if(g){ g.k=g.k.filter(function(k){ return GEN[k]; }); return g; } }catch(e){} return null; }
function genauView(){
  var g=genauLies()||{k:[],r:[]}, host=h("div",{}), dots=h("div",{}); g.r=g.r||[];
  view.append(h("p",{class:"kicker"},"Nach der Probeschularbeit"),h("h1",{},"Genau das üben"),h("p",{class:"lead"},"Zu jeder Aufgabenart, die in der Probeschularbeit Punkte gekostet hat, kommt eine neue Aufgabe mit anderen Zahlen."),dots,host);
  function next(){ clr(dots); dots.append(exDots(g.k.length,g.r)); clr(host); var i=g.r.length;
    if(i>=g.k.length){ var ok=g.r.filter(Boolean).length; host.append(h("section",{class:"exend"},h("b",{},g.k.length?ok+" von "+g.k.length+" gelöst.":"Hier ist gerade nichts zu üben."),g.k.length&&ok<g.k.length?h("p",{},"Was noch nicht geklappt hat, kommt morgen als Baustelle wieder."):null,h("div",{class:"pacts"},h("a",{class:"btn prim",href:"#start"},"Zur Übersicht"),h("a",{class:"btn",href:"#probe"},"Zur Probeschularbeit")))); return; }
    var k=g.k[i]; host.append(taskCard(trainMake(k),{lv:GEN[k].lv,kind:k,title:GEN[k].name,count:"Aufgabe "+(i+1)+" von "+g.k.length,
      onDone:function(ok){ g.r.push(!!ok); try{ localStorage.setItem(KEY+"-genau",JSON.stringify(g)); }catch(e){} clr(dots); dots.append(exDots(g.k.length,g.r)); return ok?award(5):0; },onNext:function(){ next(); try{ host.scrollIntoView({block:"start"}); }catch(e){} },nextLabel:"Weiter"})); }
  next();
}
