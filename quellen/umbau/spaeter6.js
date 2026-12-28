/* Gemischte Fahrt: Die Fallblattanzeige nennt die Station erst nach der Antwort */
function ansageSpaeter(name,ch,ziel,frueh){
  var VOR="Ansage nach der Antwort", n=Math.max(26,name.length), tafel=h("div",{class:"fb-t",role:"img","aria-label":VOR}), zellen=[], i,
      linie=h("span",{class:"fb-l"},h("i",{}),h("b",{},"Nächster Halt")), b=h("button",{type:"button",class:"fb-b",onclick:function(){ auf(); frueh&&frueh(); }},"Gleich ansagen, zählt als Tipp"), e=h("div",{class:"fbl"},linie,tafel,b), offen=false;
  function setz(z,c){ z.textContent=c===" "?"\u00a0":c; z.classList.remove("f"); void z.offsetWidth; z.classList.add("f"); }
  for(i=0;i<n;i++){ var z=h("span",{},(VOR[i]||" ")===" "?"\u00a0":VOR[i]); tafel.append(z); zellen.push(z); }
  function auf(){
    if(offen) return; offen=true; b.remove(); var AZ="ABCDEFGHIKLMNOPRSTUVWZabdeghiklmnorstu", ruhig=matchMedia("(prefers-reduced-motion: reduce)").matches;
    zellen.forEach(function(z,k){ var ziel1=name[k]||" ", r=ruhig?0:3+Math.floor(Math.random()*4)+Math.floor(k/5); if(!r){ setz(z,ziel1); return; }
      var t=setInterval(function(){ if(--r<=0){ clearInterval(t); setz(z,ziel1); } else setz(z,AZ[Math.floor(Math.random()*AZ.length)]); },62); });
    setTimeout(function(){ e.classList.add("auf"); e.style.setProperty("--lc",lc(ch)); linie.querySelector("b").textContent="Linie "+ch+", "+chOf(ch).t; tafel.setAttribute("aria-label",name); e.append(h("a",{class:"btn sm",href:"#art/"+ziel},"Mehr davon")); },ruhig?0:900);
  }
  return {el:e,auf:auf};
}
