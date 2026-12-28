/* Gemischte Runde: Worum es ging, steht erst nach der Antwort auf dem Wegweiser. Von dort geht es zur Erklärung (28.12.2026) */
function wegSpaeter(name,kind,ch,frueh){
  var H=hub(), e=EXPL[kind], p=e&&e.split(":"), kap=(CH.filter(function(c){ return c.n===ch; })[0]||{t:""}).t,
      ziel=H&&p?function(){ H.go((p[0]==="t"?"trig":p[0]==="v"?"vek":p[0])+"/schueler/"+p[1]+"/"+(EXSTEP[kind]||1)); }:null,
      v=h("span",{class:"wsv"},"Worum geht es hier?"), a=h(ziel?"button":"div",ziel?{class:"wsh",type:"button",tabindex:"-1","aria-hidden":"true",onclick:ziel}:{class:"wsh","aria-hidden":"true"},h("b",{html:name}),h("small",{},kap+(ziel?", Erklärung ansehen":""))),
      d=h("div",{class:"wsd"},v,a), b=h("button",{type:"button",class:"wsb",onclick:function(){ auf(); frueh&&frueh(); }},"Gleich zeigen, zählt als Tipp"), el=h("div",{class:"ws"},d,b);
  function auf(){ if(el.classList.contains("auf")) return; el.classList.add("auf"); b.remove(); a.removeAttribute("tabindex"); a.removeAttribute("aria-hidden"); v.setAttribute("aria-hidden","true"); }
  return {el:el,auf:auf};
}
