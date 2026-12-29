'use strict';
/* LERNMODUL. Zwei Arten: „Selbst lernen“ (D.m='s') und „Vorführen“ (D.m='l').
   Jede Station ist eine Folge von Schritten: raten, handeln, auflösen. Beim Vorführen stimmt die Klasse ab, sonst rät das Kind allein. */
const ST=[];
const modus=()=>`<div class="sw" role="group" aria-label="Art"><button data-m="s" class="${lehr()?'':'on'}">Selbst lernen</button><button data-m="l" class="${lehr()?'on':''}">Vorführen</button></div>`;
const nav=n=>`<nav class="nav" aria-label="Stationen">${ST.map((s,i)=>`<button data-hin="lernen-${i+1}" class="${i+1==n?'on':''} ${D.f[i+1]?'o':''}" aria-label="Station ${i+1}: ${s.t}">${i+1}</button>`).join('')}</nav>`;
const kopfL=(n,x='')=>`<div class="top"><button class="btn ic" data-hin="lernen" aria-label="Zur Übersicht">${I.li}</button><h2 class="pa">${ST[n-1].t}</h2>${nav(n)}<span class="sp"></span>${x}${modus()}<button class="btn ic" data-voll aria-label="Vollbild">${I.voll}</button></div>`;
const MOD=['Immer','Manchmal','Nie'];
/* Fließtext in ein Element fassen, damit <b> die Zeile nicht zerreißt */

/* Abstimmung der Klasse: Schieber für die Handzeichen, Plus und Minus zum Nachbessern. Beim zweiten Mal steht die erste Runde darüber */
function stimmen(host,O,V1,V2,r=-1){host.closest('.fuss').classList.add('breit');const V=V2||V1;
 host.innerHTML=`<div class="wahl">${O.map((o,i)=>`<div class="stimm pa ${i==r?'r':''}"><b>${o}</b>${V2?`<small>vorher ${V1[i]}</small><div class="bk"><i style="width:${V1[i]/30*100}%"></i></div>`:''}<div class="zz"><button class="btn" data-d="-1" aria-label="weniger">−</button><span>${V[i]}</span><button class="btn" data-d="1" aria-label="mehr">+</button></div><input type="range" min="0" max="30" value="${V[i]}" aria-label="Stimmen für ${o}"></div>`).join('')}</div>`;
 /* nach dem Ziehen den Fokus abgeben, sonst schiebt die Pfeiltaste den Regler statt weiterzublättern */
 $$('.stimm',host).forEach((k,i)=>{const s=$('input',k),setz=n=>{V[i]=kl(n,0,30);s.value=V[i];$('span',k).textContent=V[i]};s.oninput=()=>setz(+s.value);s.onpointerup=()=>s.blur();$$('[data-d]',k).forEach(b=>b.onclick=()=>setz(V[i]+ +b.dataset.d))})}

/* Stift über der Bühne, nur beim Vorführen. Am Griff dürfen Finger und Maus weiterziehen; war einmal ein echter Stift da, zeichnet die Hand daneben nicht mit */
function stiftAuf(v){const w=$('.svgw',v),c=document.createElement('canvas');c.className='stifte';w.append(c);const k=c.getContext('2d');let p=null,pen=false;
 c.neu=()=>{const r=w.getBoundingClientRect(),d=devicePixelRatio||1;c.width=r.width*d;c.height=r.height*d;c.style.width=r.width+'px';c.style.height=r.height+'px';k.scale(d,d);k.lineCap='round';k.strokeStyle='#d93a30'};
 const xy=e=>{const r=c.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 c.onpointerdown=e=>{e.preventDefault();if(e.pointerType=='pen')pen=true;else{c.style.pointerEvents='none';const h=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-h]');c.style.pointerEvents='';if(h&&w.contains(h))return h.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,clientX:e.clientX,clientY:e.clientY,pointerId:e.pointerId,pointerType:e.pointerType}));if(pen)return}
  p=xy(e);try{c.setPointerCapture(e.pointerId)}catch(_){}};
 c.onpointermove=e=>{if(!p)return;const q=xy(e);k.lineWidth=e.pointerType=='pen'?2+6*(e.pressure||.4):5;k.beginPath();k.moveTo(...p);k.lineTo(...q);k.stroke();p=q};c.onpointerup=c.onpointercancel=()=>p=null;
 const b=$('[data-stift]',v);b.onclick=()=>{const an=c.classList.toggle('an');b.classList.toggle('on',an);b.setAttribute('aria-pressed',an);c.neu()}}

function vStation(n){
 const S=ST[n-1],l=lehr();document.body.classList.toggle('beamer',l);
 if(S.ganz)return S.ganz(n,l);
 const v=sicht('st '+(S.k||''),`${kopfL(n,l?`<button class="btn ic" data-stift aria-label="Auf der Bühne zeichnen">${I.stift}</button>`:'')}<div class="kopfz"><h1>${S.lf}</h1></div><div class="mitte"><div class="svgw"></div><aside class="seite"></aside></div><div class="fuss"><div class="auf">${elster()}<div class="bla pa" aria-live="polite"></div></div><div class="bar"></div><div class="we"></div></div>`);
 const bw=$('.svgw',v),B=buehne(bw,{...S,st:S.st()});beimGehen(()=>B.ende());if(l)stiftAuf(v);
 const L={n:0,B,l,v,nr:n,S,seite:$('.seite',v),bar:$('.bar',v),we:$('.we',v),bla:$('.bla',v),V1:null,V2:null,
  P:S.schritte(l),
  pips:()=>`<div class="z" aria-label="Schritt ${L.n+1} von ${L.P.length}">${L.P.map((_,i)=>`<i class="${i<L.n?'o':i==L.n?'on':''}"></i>`).join('')}</div>`,
  sag(t,m=''){L.bla.className='bla pa '+(m=='ja'||m=='nein'?m:'');L.bla.innerHTML=L.pips()+huell(t);$('.auf .vog',v)?.replaceWith(Object.assign(document.createElement('div'),{innerHTML:elster(m=='ja'?'ja':m=='nein'||m=='denk'?'denk':'')}).firstChild)},
  weiterKn(t='Weiter',f=()=>L.weiter()){L.we.innerHTML=`<button class="btn v gr">${t} ${I.re}</button>`;L.we.firstChild.onclick=f},
  ui(){L.bar.onclick=null;L.bar.innerHTML=S.ui?S.ui(B.s,L):'';if(S.ui)L.bar.onclick=e=>{const b=e.target.closest('[data-u]');if(b&&!b.disabled)S.tun(b.dataset.u,B,L)}},
  weiter(){if(L.n<L.P.length-1){L.n++;L.zeig()}else hin(n<ST.length?'lernen-'+(n+1):'lernen')},
  zurueck(){if(L.n){L.n--;L.zeig()}},
  zeig(){const p=L.P[L.n];$('.stifte',v)?.neu();B.meld=null;B.frei=p.typ!='rate';L.bar.onclick=null;L.bar.innerHTML='';L.we.innerHTML='';$('.fuss',v).classList.toggle('breit',l&&p.typ=='wahl'||p.typ=='rate'&&p.o.join('').length>40);p.vor&&p.vor(B,L);B.neu();TYP[p.typ](p,L)}};
 TASTE=e=>{if(e.target.closest?.('button')&&(e.key==' '||e.key=='Enter'))return;if(e.key=='ArrowRight'||e.key=='PageDown'||e.key==' '){e.preventDefault();$('.we .btn:last-child',v)?.click()}else if(e.key=='ArrowLeft'||e.key=='PageUp'){e.preventDefault();L.zurueck()}};
 L.zeig();window.LAUF=L}

const TYP={
 /* Zuerst festlegen, dann ausprobieren */
 rate(p,L){L.sag(`<span class="gross">${p.q}</span>`);
  if(L.l){L.V1=L.V1||p.o.map(()=>0);stimmen(L.bar,p.o,L.V1);L.weiterKn('Ausprobieren')}
  else{L.bar.innerHTML=`<div class="wahl raten">${p.o.map((o,i)=>`<button class="kart pa" data-i="${i}">${o}</button>`).join('')}</div>`;L.bar.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;D.t[L.nr]=+b.dataset.i;sichern();L.weiter()}}},
 /* Auftrag an ein Kind: Die Bühne erkennt selbst, wann er erfüllt ist. Nach dem Tipp hilft „Zeig es mir“ (p.loes) weiter */
 auftrag(p,L){const{B}=L;L.sag(`<span>${p.t}</span>${p.tipp?'<button class="btn hell" data-tipp>Tipp</button>':''}`);L.ui();const tk=$('[data-tipp]',L.bla);if(tk)tk.onclick=()=>{tk.outerHTML=`<span style="color:var(--t2)">${p.tipp}</span><button class="btn hell" data-loes>Zeig es mir</button>`;$('[data-loes]',L.bla).onclick=async e=>{e.target.disabled=true;B.frei=false;await p.loes(B,L);B.frei=true;B.meld&&B.meld()}};
  B.meld=()=>{const r=p.ok(B.s,L);if(r===true){B.meld=null;p.fertig&&p.fertig(B.s,L);const g=typeof p.gut=='function'?p.gut(B.s):p.gut;L.sag(g,'ja');B.neu();L.weiterKn()}else if(typeof r=='string')L.sag(`<span>${r}</span>`,'nein');else if(r&&r.h)L.sag(`<span>${r.h}</span>`,'')}},
 /* Auswahl, während die Bühne frei bleibt */
 wahl(p,L){L.sag(`<span class="${L.l?'gross':''}">${p.q}</span>`,'denk');const zu=async(i,b)=>{$$('.kart',L.bar).forEach(x=>x.classList.remove('f'));if(i==p.r){$$('.kart',L.bar).forEach((x,j)=>{x.disabled=true;x.classList.add(j==p.r?'r':'w')});if(p.go)await p.go(L.B,L);L.sag(p.gut,'ja');L.weiterKn()}else{b.classList.add('f');L.sag(`<span>${p.q}</span><span>${p.nach[i]}</span>`,'nein')}};
  L.bar.innerHTML=`<div class="wahl">${p.o.map((o,i)=>`<button class="kart pa" data-i="${i}">${o}</button>`).join('')}</div>`;L.bar.onclick=e=>{const b=e.target.closest('[data-i]');if(b&&!b.disabled)zu(+b.dataset.i,b)};
  if(L.l){L.weiterKn('Auflösen',()=>zu(p.r))}},
 /* Frage an die Klasse */
 frage(p,L){L.sag(`<span class="gross">${p.q}</span>`,'denk');L.ui();L.weiterKn('Auflösen',async()=>{L.we.innerHTML='';L.sag(`<span>${p.q}</span><span class="gross">${p.a}</span>`,'ja');if(p.go)await p.go(L.B,L);L.ui();L.weiterKn()})},
 eigen(p,L){p.start(L.B,L)},
 /* Auflösung: eigener Tipp oder zweite Abstimmung, danach der Kernsatz */
 aufl(p,L){const R=L.P.find(x=>x.typ=='rate'),fertig=()=>{D.f[L.nr]=1;sichern();const b=$$('.nav button',L.v)[L.nr-1];b&&b.classList.add('o')},kern=`<div class="kern pa">${L.S.kern}</div>`;
  if(L.l){L.V2=L.V2||R.o.map(()=>0);L.sag(`<span class="gross">Noch einmal abstimmen: ${R.q}</span>`);stimmen(L.bar,R.o,L.V1||R.o.map(()=>0),L.V2);L.weiterKn('Auflösen',()=>{stimmen(L.bar,R.o,L.V1||R.o.map(()=>0),L.V2,R.r);L.sag(kern,'ja');fertig();L.weiterKn(L.nr<ST.length?'Nächste Station':'Zur Übersicht')})}
  else{const t=D.t[L.nr];L.sag(`${t==null?'':`<span class="z">Dein Tipp am Anfang: ${R.o[t]}</span>`}<span>${t==null?R.nach[R.r]:R.nach[t]}</span>${kern}`,'ja');fertig();L.bar.innerHTML='';L.weiterKn(L.nr<ST.length?'Nächste Station':'Zur Übersicht')}}};

/* ===== 1 · Der schiefe Rahmen: Gelenkviereck mit Honig ===== */
const honig=w=>50*Math.sin(w*PI/180),fest=A=>Math.abs(A-Math.round(A))<.06?Z(Math.round(A)):Z(A,1);
/* auf ganze dm² einrasten */
const rast=w=>{const A=Math.round(honig(w)),x=Math.asin(kl(A/50,0,1))*180/PI;return w>90?180-x:x};
function rahmen(s,{u,X0,Y0,klein}){
 const f=s.w*PI/180,a=10*u,b=5*u,dx=b*Math.cos(f),dy=b*Math.sin(f),P=[X0,Y0],C=[X0+a,Y0],Dk=[X0+a+dx,Y0-dy],E=[X0+dx,Y0-dy],hx=dx>=0?E[0]+30:Dk[0]-30,A=honig(s.w),br=klein?12:20;let o='';
 o+=X.p([P,C,Dk,E],'fwabe');
 if(!klein){const r=54;if(s.w>3&&s.w<177)o+=X.w(`M${X0+r} ${Y0}A${r} ${r} 0 0 0 ${rd(X0+r*Math.cos(f),1)} ${rd(Y0-r*Math.sin(f),1)}`,'f0 si w2')}
 if(s.zh>.01)o+=`<g opacity="${s.zh}">${X.l(hx,Y0,hx,Y0-dy,'sr w6')}${dy>60?X.z(hx+(dx<0?-66:66),Y0-dy/2+8,`h = ${Z(dy/u,1)} dm`,22,'tr'):''}</g>`;
 for(const[p,q]of[[E,P],[C,Dk],[P,C],[E,Dk]])o+=X.latte(...p,...q,'h',br);
 for(const p of[P,C,Dk,E])o+=klein?X.c(...p,4,'fw si w1'):X.schraube(...p,f+p[0]);
 return{o,P,C,Dk,E,A,dy}}
ST.push({t:'Der schiefe Rahmen',kurz:'Gleiche Latten, gleich viel Platz?',lf:'Vier Latten, vier Schrauben. Was passiert, wenn der Rahmen kippt?',w:1100,h:480,
 st:()=>({w:90,zh:0,zm:0}),
 draw(s){const Y0=386,R=rahmen(s,{u:42,X0:262,Y0}),weg=50-R.A;let o=X.r(10,Y0+13,1080,11,'fa');
  /* Schlauch und Glas: Was der Rahmen verliert, steht im Glas */
  const sl='M682 386C742 402 772 330 842 344S914 372 950 372';o+=X.w(sl,'f0 si','stroke-width="19" stroke-linecap="round"')+X.w(sl,'f0','stroke="#e8edf0" stroke-width="13" stroke-linecap="round"')+X.w(sl,'f0',`stroke="#eda01c" stroke-width="8" stroke-linecap="round" stroke-dasharray="30 12" stroke-dashoffset="${rd(-weg*7,1)}" opacity="${weg>.4?1:.25}"`);
  const g0=Y0+8,hh=weg*5.800;o+=X.r(944,84,130,g0-84,'fw','rx="12" opacity=".55"');if(hh>.5)o+=X.r(948,g0-hh,122,hh,'','rx="7" fill="#f2a922"')+X.r(948,g0-hh,122,Math.min(8,hh),'','rx="4" fill="#ffd468"');
  for(let i=1;i<=5;i++)o+=X.l(1050,g0-i*58,1072,g0-i*58,'si w2')+X.t(1042,g0-i*58+7,i*10,19,'ts','end');
  o+=X.r(944,84,130,g0-84,'si','rx="12" fill="url(#glas)" stroke-width="4"')+X.t(1009,innerWidth<700?28:40,'ausgepresst',21,'ts')+X.t(1009,72,fest(weg)+' dm²',26);
  const f=s.w*PI/180;o+=R.o+X.t(472,Y0+58,'10 dm',23)+X.t(262,Y0+58,Math.round(s.w)+'°',24,'ta')+X.t((R.P[0]+R.E[0])/2-48*Math.sin(f),(R.P[1]+R.E[1])/2-34*Math.cos(f)+8,'5 dm',23);
  const dx=210*Math.cos(f),xm=s.zh<.5?472+dx/2:s.w>90?(262+dx/2+262+420+dx-151)/2:(262+dx+151+682+dx/2)/2;if(R.dy>70)o+=X.z(xm,Y0-R.dy/2+(s.w<30||s.w>150?18:9),fest(R.A)+' dm²',30);else o+=X.z(472,Y0-R.dy-44,fest(R.A)+' dm²',30);
  if(s.zm)[['Umfang','30 dm'],['Winkel',Math.round(s.w)+'°'],['Höhe',Z(honig(s.w)/10,1)+' dm'],['Fläche',fest(honig(s.w))+' dm²']].forEach(([n,w],i)=>o+=X.t(110+i*215,40,n,21,'ts')+X.t(110+i*215,74,w,30));
  return o+X.g(...R.Dk,'k','Rahmen kippen')},
 drag(s,n,x,y){let w=Math.atan2(386-y,x-682)*180/PI;if(w<-90)w=180;w=kl(w,0,180);for(const q of[0,30,36.870,53.130,90,126.870,143.130,150,180])if(Math.abs(w-q)<1.700)w=q;s.w=w},
 los(s,n,B){B.go({w:rast(s.w)},120)},
 taste(s,n,dx,dy){let w=s.w;do w=kl(w-(dx+dy)*2,0,180);while(Math.abs(rast(w)-s.w)<.01&&w>0&&w<180);s.w=rast(w)},
 kern:'Gleiche Seiten heißt nicht gleiche Fläche. Es zählt, wie hoch die Figur steht.',
 schritte(l){const halb=s=>Math.abs(honig(s.w)-25)<.3,R={typ:'rate',q:'Ferdl hat für die Goldene Wabe einen Rahmen gebaut. Er wackelt. Wie viel Platz ist drin, wenn er schief steht?',o:['weniger','gleich viel','mehr'],r:0,vor:B=>Object.assign(B.s,{w:90,zh:0,zm:0}),
   nach:['Gut geschaut. Die Latten bleiben gleich lang, und trotzdem wird der Honig hinausgedrückt.','Das sagen die meisten, weil ja keine Latte kürzer wird. Aber der Rahmen wird niedriger, und dabei geht Fläche verloren.','Mehr als ganz gerade geht nicht. Sobald der Rahmen kippt, wird er niedriger und verliert Fläche.']};
  return l?[R,
   {typ:'frage',q:'Nur noch halb so viel Honig: Wie schief muss er stehen? Zeigt es mit dem Unterarm.',a:'30°. Bei 45° sind noch gut 35 dm² drin.',go:async B=>{await B.go({w:45},900);await warte(900);await B.go({w:30},900);await B.go({zh:1},400)}},
   {typ:'frage',q:'Was bleibt beim Kippen gleich, was ändert sich?',a:'Gleich bleiben die Latten und der Umfang. Winkel, Höhe und Fläche ändern sich.',go:async B=>{B.s.zm=1;B.s.zh=1;await B.go({w:90},900);await B.go({w:180-36.870},1600)}},
   {typ:'frage',q:'Kann die Fläche null werden, obwohl der Umfang 30 dm bleibt?',a:'Ja. Ganz flach liegt Latte auf Latte.',go:async B=>{B.s.zm=1;await B.go({w:0},1500)}},
   {typ:'aufl',vor:B=>B.go({w:90},700)}]
  :[R,
   {typ:'auftrag',t:'Zieh am gelben Griff und kipp den Rahmen, bis nur noch <b>halb so viel</b> Honig drin ist.',tipp:'Die Hälfte von 50 dm² sind 25 dm². Bei 45° ist noch zu viel drin.',loes:B=>B.go({w:30},1400),ok:halb,fertig:s=>{s.re=s.w<90},gut:'25 dm², die Hälfte. Das passiert erst, wenn die schräge Latte nur noch 30° mit dem Boden einschließt, nicht schon bei 45°.'},
   {typ:'auftrag',t:'Es gibt <b>noch eine</b> Stellung mit genau 25 dm². Finde sie.',tipp:'Zieh einmal über die Mitte hinüber.',loes:B=>B.go({w:B.s.re?150:30},1800),ok:s=>halb(s)&&(s.w<90)!=s.re,fertig:(s,L)=>{L.B.go({zh:1},500)},gut:'Links wie rechts gleich viel. Schau auf die rote Linie: Beide Male steht der Rahmen gleich hoch.'},
   {typ:'eigen',start(B,L){B.s.zm=1;B.s.zh=1;B.neu();const K=[['Latten','g'],['Umfang','g'],['Winkel','n'],['Höhe','n'],['Fläche','n']],W=K.map(()=>'');const mal=(f=[])=>{L.bar.innerHTML=`<div class="sort">${K.map((k,i)=>`<button class="pa ${W[i]} ${f.includes(i)?'falsch':''}" data-i="${i}">${k[0]}<small>${W[i]=='g'?'bleibt gleich':W[i]=='n'?'ändert sich':'antippen'}</small></button>`).join('')}</div>`};
     L.sag('Kipp noch einmal und schau auf die Werte oben. Tipp dann an: Was bleibt gleich, was ändert sich?');mal();
     L.bar.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=+b.dataset.i;W[i]=W[i]=='g'?'n':'g';mal();if(W.every(x=>x))L.weiterKn('Prüfen',()=>{const f=K.map((k,j)=>W[j]!=k[1]?j:-1).filter(j=>j>=0);if(f.length){mal(f);L.sag(`${f.length==1?'Eines stimmt':f.length+' stimmen'} noch nicht. Kipp den Rahmen und schau dabei nur auf ${f.length==1?'diesen Wert':'diese Werte'}.`,'nein');L.we.innerHTML=''}else{L.bar.onclick=null;L.sag('Genau. Die Latten und der Umfang wissen nichts davon, dass der Rahmen schief hängt.','ja');L.weiterKn()}})}}},
   {typ:'aufl',vor:B=>B.go({w:90},700)}]}});

/* ===== 2 · Die Kurve ohne Namen: langsam aufgedecktes Diagramm ===== */
const GESCH=[{t:'Temperatur an einem Sommertag',ab:1,w:'180 Stunden? Ein Tag hat 24.'},{t:'Temperatur im Backrohr',ab:2,w:'Höchstens 50 Grad? Da geht kein Kuchen auf.'},{t:'Sprung eines Springfroschs',ab:3,w:'An den Achsen stehen Winkel und Honig. Kein Frosch.'},{t:'Honig im Rahmen beim Kippen',ab:9,w:''}];
const NOCH=[['Ohne Zahlen kann das alles sein.','Ohne Zahlen kann das alles sein.','Ohne Zahlen kann das alles sein.','Ohne Zahlen kann das alles sein.'],['','180 Minuten im Rohr, warum nicht. Noch möglich.','180 cm weit springt so ein Frosch leicht. Noch möglich.','Von 0° bis 180° kann der Rahmen kippen. Noch möglich.'],['','','50 cm hoch schafft er auch. Noch möglich.','Ganz gerade waren es 50 dm². Noch möglich.'],['','','','Das passt zu beiden Achsen.']];
const D2={x:98,y:404,f:3,k:6.700,X:w=>98+w*3,Y:A=>404-A*6.700};
ST.push({t:'Die Kurve ohne Namen',kurz:'Ein Diagramm, das nach und nach verrät, worum es geht',lf:'Was erzählt eine Kurve, an der nichts dransteht?',w:690,h:480,k:'kurve',
 st:()=>({a1:0,a2:0,a3:0,w:60,pt:0,weg:[],lv:0}),
 draw(s){let o='',k='';for(let w=0;w<=180;w+=3)k+=(w?'L':'M')+rd(D2.X(w),1)+' '+rd(D2.Y(honig(w)),1);
  o+=X.w(k+`L${D2.X(180)} 404Z`,'',`fill="${s.a3>.5?'url(#wabe)':'#fbd666'}" opacity="${s.a3>.5?.55:.5}"`);
  if(s.a1>0){o+=`<g opacity="${s.a1}">`;for(let w=30;w<=180;w+=30)o+=X.l(D2.X(w),404,D2.X(w),62,'ne w1')+X.l(D2.X(w),404,D2.X(w),412,'si w2')+(s.pt>.5&&Math.abs(w-s.w)<17?'':X.t(D2.X(w),434,w,22));o+=X.t(D2.x-4,434,'0',22)+'</g>'}
  if(s.a2>0){o+=`<g opacity="${s.a2}">`;for(let A=10;A<=50;A+=10)o+=X.l(98,D2.Y(A),D2.X(180),D2.Y(A),'ne w1')+X.l(90,D2.Y(A),98,D2.Y(A),'si w2')+(s.pt>.5&&Math.abs(A-honig(s.w))<4.500?'':X.t(82,D2.Y(A)+8,A,22,'','end'));o+='</g>'}
  o+=X.w(k,'f0 lc','stroke="#94580a" stroke-width="7"')+X.w('M98 420V24M98 24l-8 15M98 24l8 15M84 404H668M668 404l-15-8M668 404l-15 8','f0 si w4 lc');
  if(s.a3>0)o+=`<g opacity="${s.a3}">${X.t(D2.X(90),470,'Winkel in Grad',24,'ta')}${X.t(118,30,'Honig im Rahmen in dm²',24,'ta','start')}</g>`;
  if(s.pt>.01){const A=honig(s.w),x=D2.X(s.w),y=D2.Y(A);o+=`<g opacity="${s.pt}">${X.l(x,404,x,y,'sr w2 da')}${X.l(98,y,x,y,'sr w2 da')}${X.z(x,434,Math.round(s.w)+'°',23,'tr')}${X.z(60,y+8,fest(A),23,'tr')}`;
   const R=rahmen({w:s.w,zh:0},{u:23,X0:792,Y0:320,klein:1});o+=X.r(676,331,464,8,'fa')+R.o+X.z(907,R.dy>40?320-R.dy/2+9:320-R.dy-20,fest(A)+' dm²',25)+X.g(x,y,'p','Punkt auf der Kurve')+'</g>'}
  return o},
 drag(s,n,x){let w=kl(rd((x-98)/3/5)*5,0,180);s.w=w},taste(s,n,dx){s.w=kl(s.w+dx*5,0,180)},
 kern:'Zuerst die Achsen lesen, dann die Kurve. Wo sie steil ist, ändert sich viel auf einmal.',
 schritte(l){
  const karten=(L,B,neu)=>{const s=B.s;L.seite.innerHTML=`<div class="gesch">${GESCH.map((g,i)=>{const w=s.weg.includes(i);return`<button class="pa ${w?'weg':''} ${!l&&D.t[2]==i?'mein':''} ${s.weg.length==3&&!w?'r':''}" data-g="${i}" ${w?'disabled':''}><span>${g.t}</span>${w?`<small>${g.w}</small>`:!l&&D.t[2]==i?'<small style="color:var(--t2)">dein Tipp</small>':''}</button>`}).join('')}</div>`;if(neu)L.seite.onclick=neu};
  const aufdecken=(n,k,t,gut)=>({typ:'eigen',vor(B){B.s.lv=n;B.s.pt=0;B.s.weg=GESCH.map((g,i)=>g.ab<n?i:-1).filter(i=>i>=0);for(let i=1;i<=3;i++)B.s['a'+i]=i<n?1:0;B.o.w=690;B.svg.setAttribute('viewBox','0 0 690 480')},
   start(B,L){const ziel=GESCH.findIndex(g=>g.ab==n);let zu=false;const treff=()=>{if(zu)return;zu=true;B.s.weg.push(ziel);karten(L,B);L.seite.onclick=null;L.sag(gut,'ja');L.weiterKn()};
    karten(L,B,e=>{const b=e.target.closest('[data-g]');if(!b||zu)return;const i=+b.dataset.g;if(i==ziel)treff();else{b.classList.remove('wackel');void b.offsetWidth;b.classList.add('wackel');L.sag(`${t}<span>„${GESCH[i].t}“: ${NOCH[n][i]}</span>`,'nein')}});
    B.go({['a'+n]:1},900);L.sag(t,'denk');if(l)L.weiterKn('Auflösen',treff)}});
  const R={typ:'rate',q:'Welche Geschichte könnte diese Kurve erzählen?',o:GESCH.map(g=>g.t),r:3,nach:GESCH.map((g,i)=>i==3?'Richtiger Riecher. Sicher sein konntest du aber erst, als die Namen an den Achsen standen.':`„${g.t}“ war anfangs genauso möglich wie die anderen. Erst die Angaben an den Achsen haben entschieden.`),
   vor:(B,L)=>{Object.assign(B.s,{a1:0,a2:0,a3:0,pt:0,weg:[],lv:0});B.o.w=690;B.svg.setAttribute('viewBox','0 0 690 480');L.seite.innerHTML=''}};
  const frei=B=>{Object.assign(B.s,{a1:1,a2:1,a3:1,weg:[0,1,2]});B.o.w=1140;B.svg.setAttribute('viewBox','0 0 1140 480')},auf=(B,L)=>{frei(B);L.seite.innerHTML='';L.seite.onclick=null;B.go({pt:1},500)};
  const A=[R,aufdecken(1,'a1','Unten steht jetzt 0 bis 180. <b>Welche Geschichte geht sich nicht mehr aus?</b> Tipp sie an.','Weg damit. Eine einzige Zahlenreihe, und schon fällt eine Geschichte aus.'),aufdecken(2,'a2','Auf der Seite steht 0 bis 50. <b>Welche fällt jetzt weg?</b>','Richtig. Frosch und Rahmen sind noch im Rennen, und kein Mensch könnte sie unterscheiden.'),aufdecken(3,'a3','Jetzt stehen die Namen an den Achsen. <b>Welche muss gehen?</b>','Es war die ganze Zeit unser Rahmen.')];
  return l?[...A,
   {typ:'frage',vor:auf,q:'Bei 30° sind 25 dm² drin. Bei welchem Winkel noch?',a:'Bei 150°. Die Kurve ist auf beiden Seiten gleich.',go:async B=>{await B.go({w:30},900);await warte(500);await B.go({w:150},1600)}},
   {typ:'frage',q:'Wo geht mehr Honig verloren: von 90° auf 80° oder von 10° auf 0°?',a:'Oben sind es 0,8 dm², unten 8,7 dm². Dort ist die Kurve steil.',go:async B=>{await B.go({w:90},700);await B.go({w:80},1200);await warte(800);await B.go({w:10},900);await B.go({w:0},1200)}},
   {typ:'aufl'}]
  :[...A,
   {typ:'auftrag',vor:auf,t:'Zieh den Punkt an die <b>höchste Stelle</b> der Kurve und schau, wie der Rahmen dann steht.',ok:s=>s.w==90,gut:'90°: Der Rahmen steht gerade. Mehr als 50 dm² gehen nicht hinein.'},
   {typ:'auftrag',t:'Der Rahmen hängt nur <b>10° schief</b>. Zieh den Punkt dorthin.',tipp:'Von 90° zehn Grad weg, also 80° oder 100°.',loes:B=>B.go({w:80},1000),ok:s=>s.w==80||s.w==100,gut:'49,2 dm². Es fehlt nicht einmal ein ganzer dm². Darum fällt ein schiefes Bild zuerst dem Auge auf und erst viel später dem Honig.'},
   {typ:'wahl',vor(B){frei(B);B.s.pt=1},q:'Zieh weiter und lies ab: Wo verliert der Rahmen auf 10° <b>am meisten</b> Honig?',o:['von 90° auf 80°','von 50° auf 40°','von 10° auf 0°'],r:2,nach:['Dort sind es nur 0,8 dm². Oben ist die Kurve fast flach.','Von 38,3 auf 32,1 dm², das sind 6,2. Es geht noch mehr.',''],gut:'Von 8,7 dm² auf null. Dort ist die Kurve am steilsten.'},
   {typ:'aufl'}]}});

/* ===== 3 · Latten ohne Zahlen: Welche Längen bestimmen die Fläche? ===== */
const G3={a:300,h:170,O:[46,286],R:[668,286],y:404},l3=(s,k)=>k=='a'?300:k=='h'?170:Math.hypot(s.v,170);
ST.push({t:'Latten ohne Zahlen',kurz:'Aus zwei Latten wird ein Rechteck, das genau passt',lf:'Welche Längen bestimmen die Fläche?',w:1100,h:480,
 st:()=>({v:110,L:[],mx:0,my:0,lag:0,t:0,dr:null,sch:0,f:'p',tw:0,vmin:110,vmax:110}),
 draw(s){const{a,h,O,R,y}=G3,v=s.v,NAM={a:'a',b:'b',h:'h'},FA={a:'a',b:'b',h:'r'},T=(Q,P)=>P.map(([p,q])=>[Q[0]+p,Q[1]-q]);let o='';
  /* Werkbank */
  const LL=[...s.L].sort((p,q)=>l3(s,q)-l3(s,p)),W=LL[0]?l3(s,LL[0]):300,H=LL[1]?l3(s,LL[1]):170,E=ergebnis3(s);
  o+=X.r(626,8,466,318,'','fill="#e9d3a4"')+X.w('M626 326h466v10H626z','fa');
  if(LL.length<2)o+=X.t(860,LL.length?70:150,LL.length?'Noch eine Latte':'Zieh zwei Latten hierher',25,'ta');
  if(LL.length==2)o+=X.r(R[0],R[1]-H,W,H,'fw si w2',E=='ok'?'':'stroke-dasharray="9 8"');
  /* gelegte Teile */
  const Q=s.lag?R:[O[0]+s.mx,O[1]+s.my];
  if(s.f=='p'&&(s.lag||s.mx||s.my)){o+=X.p(T(Q,[[0,0],[a,0],[a,h],[v,h]]),'fb2 si w2')+X.p(T([Q[0]-a*s.t,Q[1]],[[a,0],[a+v,h],[a,h]]),`fy si w2`,s.lag&&s.t<1?'data-h="dre"':'');
   if(s.lag&&s.t<1&&v>6)o+=X.g(Q[0]+a+v*.72-a*s.t,Q[1]-h*.72,'dre','Überstehendes Dreieck')}
  if(s.f=='d'&&s.lag){const mid=[(a+v)/2,h/2],dr=P=>P.map(([p,q])=>{const w=PI*Math.min(1,s.tw),dx=p-mid[0],dy=q-mid[1];return[mid[0]+dx*Math.cos(w)-dy*Math.sin(w),mid[1]+dx*Math.sin(w)+dy*Math.cos(w)]});
   o+=X.p(T(Q,[[0,0],[a,0],[v,h]]),'fb2 si w2');if(s.tw>.001&&s.t<.001)o+=X.p(T(Q,dr([[0,0],[a,0],[v,h]])),'fy si w2');if(s.t>=.001)o+=X.p(T(Q,[[a,0],[a,h],[v,h]]),'fy si w2')+X.p(T([Q[0]-a*s.t,Q[1]],[[a,0],[a+v,h],[a,h]]),'fy si w2')}
  if(E=='gross')o+=X.r(R[0]+3,R[1]-H+3,W-6,H-h-3,'fr2 sr w2','stroke-dasharray="7 6"')+X.z(R[0]+W/2,R[1]-h-(H-h)/2+8,'leer',22,'tr');
  if(E=='klein')o+=X.r(R[0]+W+2,R[1]-h,a-W,h,'fr2 sr w2','opacity=".75"')+X.z(R[0]+W+(a-W)/2,R[1]-h/2+8,'steht über',20,'tr');
  LL.forEach((k,i)=>{o+=i==0?X.latte(R[0],R[1]+13,R[0]+W,R[1]+13,FA[k],15)+X.z(R[0]+W/2,R[1]+22,NAM[k],24):X.latte(R[0]-13,R[1],R[0]-13,R[1]-H,FA[k],15)+X.z(R[0]-13,R[1]-H/2+8,NAM[k],24)});
  if(E=='ok')o+=X.r(R[0]-2,R[1]-H-2,W+4,H+4,'f0 sg w6');
  /* Figur links mit ihren Latten */
  const F=s.f=='p'?[[0,0],[a,0],[a+v,h],[v,h]]:[[0,0],[a,0],[v,h]];if(s.f=='d')o+=X.p(T(O,[[a,0],[a+v,h],[v,h]]),'f0 ss w2 da');
  o+=X.p(T(O,F),'fb2 si w2',s.f=='p'&&LL.length==2&&!s.lag?'data-h="par"':'');
  o+=X.l(O[0]+v,O[1],O[0]+v,O[1]-h,'sr','stroke-width="9"')+X.rw(O[0]+v,O[1]-3,0,PI/2,17)+X.latte(O[0],O[1]+10,O[0]+a,O[1]+10,'a',13)+X.latte(O[0]-6,O[1],O[0]+v-6,O[1]-h,'b',13)+X.z(O[0]+a/2,O[1]+19,'a',24)+X.z(O[0]+v/2-10,O[1]-h/2+4,'b',24)+X.z(O[0]+v+24,O[1]-h/2+22,'h',24,'tr');
  if(s.f=='p'&&LL.length==2&&!s.lag&&!s.auto)o+=X.g(Q[0]+(a+v)/2+40,Q[1]-h/2,'par','Parallelogramm in das Rechteck');
  if(s.sch)o+=X.g(O[0]+v+(s.f=='p'?a:0),O[1]-h,'v','Obere Kante schieben');
  /* Lattenlager */
  let x=46;for(const k of['a','b','h']){const L=l3(s,k),d=s.dr&&s.dr.k==k,da=s.L.includes(k);if(!d)o+=`<g data-h="l${k}" tabindex="0" role="button" aria-label="Latte ${k} auf die Werkbank" opacity="${da?.28:1}">${X.r(x-14,y-24,L+28,54,'','fill="transparent"')}${X.latte(x,y,x+L,y,FA[k],21)}${X.z(x+L/2,y+8,NAM[k],25)}</g>`;x+=(k=='b'?290:L)+64}
  if(s.dr){const L=l3(s,s.dr.k);o+=X.latte(s.dr.x-L/2,s.dr.y,s.dr.x+L/2,s.dr.y,FA[s.dr.k],21)+X.z(s.dr.x,s.dr.y+8,NAM[s.dr.k],25)}
  return o},
 fass(s,n,x,y){if(n[0]=='l')s.dr={k:n[1],x,y};if(n=='dre')s.t0=s.t},
 drag(s,n,x,y,B,dx,dy){if(n[0]=='l'){s.dr.x=x;s.dr.y=y}else if(n=='par'){s.mx=dx;s.my=dy}else if(n=='dre')s.t=kl(s.t0-dx/300,0,1);else if(n=='v'){s.v=rd(kl(x-G3.O[0]-(s.f=='p'?300:0),8,226));s.vmin=Math.min(s.vmin,s.v);s.vmax=Math.max(s.vmax,s.v)}},
 los(s,n,B){if(n[0]=='l'){const d=s.dr;s.dr=null;if(d&&d.x>600&&d.y<345)latte3(s,d.k)}else if(n=='par'){if(s.mx>330){B.go({mx:G3.R[0]-G3.O[0],my:0},260).then(()=>{s.lag=1;s.mx=s.my=0;if(s.v<8)s.t=1;B.neu();B.meld&&B.meld()})}else B.go({mx:0,my:0},220)}else if(n=='dre')B.go({t:s.t>.4?1:0},220).then(()=>B.meld&&B.meld())},
 tap(s,n){if(n[0]=='l'){s.dr=null;latte3(s,n[1])}},
 taste(s,n,dx,dy,B){if(n=='par'&&dx>0)s.mx=400;else if(n=='v'){s.v=kl(s.v+dx*18,8,226);s.vmin=Math.min(s.vmin,s.v);s.vmax=Math.max(s.vmax,s.v)}else if(n=='dre'&&dx<0)s.t=1;else if(n[0]=='l'&&dy<0)latte3(s,n[1])},
 ui:s=>s.L.length&&s.f=='p'&&!s.sch?`<button class="btn" data-u="leer">${I.neu} Andere Latten</button>`:'',
 tun(u,B,L){Object.assign(B.s,{L:[],lag:0,t:0,mx:0,my:0});B.neu();L.ui()},
 kern:'Parallelogramm: A = a · h. Dreieck: die Hälfte davon.',
 schritte(l){const R={typ:'rate',q:'Weit und breit kein Maßband. Welche Längen legen fest, wie groß das Parallelogramm ist?',o:['die Seiten a und b','die Seite a und die Höhe\u00a0h','da braucht man alle drei'],r:1,vor:B=>Object.assign(B.s,ST[2].st()),
   nach:['Fast alle greifen zuerst zu a und b, weil man das vom Rechteck kennt. Aber b steht schräg, und das Rechteck wird zu hoch.','Genau. Die schräge Seite b darf sich ändern, wie sie will. Auf a und h kommt es an.','Zwei genügen. b ändert sich beim Schieben dauernd, und die Fläche bleibt trotzdem gleich.']};
  const zeig=async(B,LL)=>{Object.assign(B.s,{auto:1,L:[],lag:0,t:0,mx:0,my:0});for(const k of LL){B.s.L.push(k);B.neu();await warte(450)}await B.go({mx:G3.R[0]-G3.O[0]},900);B.s.lag=1;B.s.mx=0;await B.go({t:1},900)};
  const fertig=B=>Object.assign(B.s,{f:'p',L:['a','h'],lag:1,t:1,mx:0,my:0,tw:0});
  return l?[R,
   {typ:'frage',q:'Zwei Latten werden zum Rechteck. Mit welchen passt das Parallelogramm genau hinein?',a:'Mit a und b bleibt oben etwas leer. Mit a und h passt es.',go:async B=>{await zeig(B,['a','b']);await warte(1100);await zeig(B,['a','h'])}},
   {typ:'frage',vor:B=>{fertig(B);B.s.sch=1},q:'Ich schiebe jetzt die obere Kante. Was müssen wir am Rechteck ändern?',a:'Gar nichts. b wird länger und kürzer, a und h bleiben.',go:async B=>{await B.go({v:220},1100);await B.go({v:12},1500);await B.go({v:110},800)}},
   {typ:'frage',vor:fertig,q:'Ferdl schneidet das Parallelogramm schräg durch. Wie oft passt das Dreieck ins Rechteck?',a:'Zweimal. Also ist A = a · h : 2.',go:halb3},
   {typ:'aufl'}]
  :[R,
   {typ:'auftrag',t:'Zieh <b>zwei Latten</b> auf die Werkbank. Aus ihnen wird ein Rechteck.',ok:(s,L)=>{L.ui();const E=ergebnis3(s);return E=='ok'?true:E=='gross'?'Oben bleibt ein Streifen leer. Das Rechteck aus a und b ist zu groß. Probier andere Latten.':E=='klein'?'Da steht rechts etwas über. Das Rechteck aus b und h ist zu klein. Probier andere Latten.':s.L.length<2?{h:s.L.length?'Eine liegt. Welche kommt dazu?':'Zieh <b>zwei Latten</b> auf die Werkbank.'}:!s.lag?{h:'Zieh jetzt das <b>Parallelogramm</b> in das Rechteck.'}:{h:'Rechts steht ein Dreieck über. <b>Schieb es nach links</b> in die Lücke.'}},fertig:(s,L)=>{L.bar.innerHTML=''},gut:'Passt genau. Das Parallelogramm ist so groß wie das Rechteck aus a und h.'},
   {typ:'auftrag',vor(B){fertig(B);B.s.sch=1;B.s.vmin=B.s.vmax=B.s.v},t:'Schieb am gelben Griff die obere Kante <b>weit nach links und nach rechts</b>. Welche Latte ändert sich? Passt es noch?',ok:s=>s.vmax-s.vmin>130,gut:'Nur b wird länger und kürzer. Das Rechteck aus a und h bleibt immer genau voll.'},
   {typ:'wahl',vor(B){fertig(B);B.s.sch=0;B.s.f='d';B.s.lag=0;B.s.t=0;B.s.v=110},q:'Ferdl hat das Parallelogramm schräg durchgeschnitten. <b>Wie oft</b> passt das Dreieck ins Rechteck aus a und h?',o:['einmal','zweimal','dreimal'],r:1,nach:['Leg es in Gedanken hinein: Links und rechts oben bleibt viel frei.','','So klein ist es nicht. Aus dem Parallelogramm sind ja nur zwei gleiche Dreiecke geworden.'],go:halb3,gut:'Zweimal. Ein Dreieck ist also die Hälfte: A = a · h : 2.'},
   {typ:'aufl'}]}});
const latte3=(s,k)=>{if(s.L.includes(k))s.L=s.L.filter(x=>x!=k);else s.L=[...s.L,k].slice(-2);s.lag=0;s.t=0;s.mx=s.my=0},
 ergebnis3=s=>{if(s.f!='p'||s.L.length<2||!s.lag||s.t<1)return'';const k=[...s.L].sort().join('');return k=='ah'?'ok':k=='ab'?(s.v<9?'ok':'gross'):'klein'};
async function halb3(B){Object.assign(B.s,{f:'d',L:['a','h'],lag:1,t:0,tw:0,sch:0,v:110});B.neu();await warte(500);await B.go({tw:1},1300);await warte(250);await B.go({t:1},1000)}

/* ===== 4 · Immer, manchmal, nie: Fälle suchen statt glauben ===== */
const para=(x,y,a,h,v,u,k)=>X.p([[x,y],[x+a*u,y],[x+(a+v)*u,y-h*u],[x+v*u,y-h*u]],k);
const IMN=[
 {satz:'„Zwei Parallelogramme mit gleicher Grundseite und gleicher Höhe sind gleich groß.“',r:0,
  st:()=>({a:5,h:4,v1:0,v2:3}),auftrag:'Schieb die oberen Kanten, ändere Höhe und Grundseite. Findest du zwei, die <b>verschieden groß</b> sind?',
  draw(s,m){const u=36,Y=372,A=s.a*s.h;let o=X.netz(20,Y+36,20,10,u);[[56,s.v1,'fb2','v1'],[416,s.v2,'fy','v2']].forEach(([x,v,f,n])=>{o+=para(x,Y,s.a,s.h,v,u,f+' si w4')+X.z(x+(s.a+v)/2*u,Y-s.h*u/2+9,A,m?44:28)+(m?'':X.g(x+(s.a+v)*u,Y-s.h*u,n,'Obere Kante'))});return o+(m?'':X.l(56,Y,56+s.a*u,Y,'sr w6')+X.g(56+s.a*u,Y,'a','Grundseite')+X.t(56+s.a*u/2-10,Y+30,'a',24,'tr')+X.l(56+s.v1*u,Y,56+s.v1*u,Y-s.h*u,'sr w4 da')+X.t(72+s.v1*u,Y-s.h*u/2-22,'h',24,'tr'))},
  drag(s,n,x,y){const u=36;if(n=='a')s.a=kl(rd((x-56)/u),2,6);else{const b=n=='v1'?56:416;s[n]=kl(rd((x-b)/u)-s.a,-1,n=='v1'?4:3);s.h=kl(rd((372-y)/u),1,8)}s.v1=Math.min(s.v1,9-s.a)},
  taste(s,n,dx,dy){if(n=='a')s.a=kl(s.a+dx,2,6);else{s[n]=kl(s[n]+dx,-1,3);s.h=kl(s.h-dy,1,8)}},
  wahr:()=>true,key:s=>[s.a,s.h,s.v1,s.v2].join(),
  grund:{q:'Warum kann das nie schiefgehen?',o:['Beide lassen sich zum selben Rechteck umlegen.','Ich habe genug Beispiele probiert.','Sie schauen einander ähnlich.'],r:0,nach:['','Hundert passende Beispiele sind schön, aber das hundertunderste kennst du nicht. Es braucht einen Grund.','Zieh eine Kante ganz weit weg: Ähnlich schauen die nicht mehr aus.']},
  fertig:'Gleiche Grundseite, gleiche Höhe: immer gleich groß. Beide werden zum Rechteck a · h.'},
 {satz:'„Zwei Rahmen aus den gleichen Latten sind gleich groß.“',r:1,
  st:()=>({w1:90,w2:90}),auftrag:'Kipp die beiden Rahmen verschieden. Sammle Fälle, die passen, und Fälle, die nicht passen.',
  draw(s,m){const u=29,Y=330;let o=X.r(6,Y+11,748,10,'fa');[[122,s.w1,'w1'],[493,s.w2,'w2']].forEach(([x,w,n])=>{const f=w*PI/180,b=4*u,a=5*u,dx=b*Math.cos(f),dy=b*Math.sin(f),P=[[x,Y],[x+a,Y],[x+a+dx,Y-dy],[x+dx,Y-dy]];o+=X.p(P,'fwabe');[[3,0],[1,2],[0,1],[3,2]].forEach(([i,j])=>o+=X.latte(...P[i],...P[j],'h',14));P.forEach(p=>o+=X.schraube(...p,p[0]));o+=X.z(x+(a+dx)/2,Y-(dy>54?dy/2-9:dy+26),Z(20*Math.sin(f),1),m?44:26);if(!m)o+=X.g(...P[2],n,'Rahmen kippen')+X.t(x+a/2,Y+50,rd(w)+'°',24,'ts')});return o},
  drag(s,n,x,y){const X0=n=='w1'?122:493;s[n]=kl(rd(Math.atan2(330-y,x-X0-145)*180/PI/10)*10,10,170)},taste(s,n,dx,dy){s[n]=kl(s[n]-dx*10-dy*10,10,170)},
  wahr:s=>Math.abs(Math.sin(s.w1*PI/180)-Math.sin(s.w2*PI/180))<.004,key:s=>[s.w1,s.w2].join(),
  grund:{q:'Wann stimmt es genau?',o:['wenn beide gleich hoch stehen','wenn beide denselben Umfang haben','wenn beide nach rechts kippen'],r:0,nach:['','Denselben Umfang haben sie immer. Trotzdem liegen rechts Fälle, die nicht passen.','Kipp einen nach links auf 120° und einen nach rechts auf 60°.']},
  hilf:'Lass einen stehen und kipp nur den anderen.',
  fertig:'Zwei Rahmen aus den gleichen Latten sind gleich groß, wenn sie gleich hoch stehen.'},
 {satz:'„Sind alle Seiten doppelt so lang, ist auch die Fläche doppelt so groß.“',r:2,
  st:()=>({a:4,h:2,v:1}),auftrag:'Links die kleine Figur, rechts dieselbe mit doppelt so langen Seiten. Verändere die kleine: Wird die große je <b>doppelt</b> so groß?',
  draw(s,m){const u=26,Y=372;let o=X.netz(12,Y+26,28,14,u);o+=para(38,Y,s.a,s.h,s.v,u,'fb2 si w4')+X.z(38+(s.a+s.v)/2*u,Y+(m?-s.h*u-24:52),s.a*s.h,m?44:27);const x=300;o+=para(x,Y,2*s.a,2*s.h,2*s.v,u,'fy si w4')+X.w(`M${x+s.a*u} ${Y}l${2*s.v*u} ${-2*s.h*u}M${x+s.v*u} ${Y-s.h*u}h${2*s.a*u}`,'f0 si w2 da')+X.z(x+(s.a+s.v)*u,Y+(m?-2*s.h*u-24:52),4*s.a*s.h,m?44:27);return o+(m?'':X.g(38+(s.a+s.v)*u,Y-s.h*u,'k','Kleine Figur'))},
  drag(s,n,x,y){const u=26;s.h=kl(rd((372-y)/u),1,6);const q=kl(rd((x-38)/u),2,8);s.v=kl(q-s.a,0,3);if(q-s.v!=s.a)s.a=kl(q-s.v,2,5)},taste(s,n,dx,dy){s.v=kl(s.v+dx,0,3);s.h=kl(s.h-dy,1,6)},
  wahr:()=>false,key:s=>[s.a,s.h,s.v].join(),
  grund:{q:'Schau auf die gestrichelten Linien: Wie oft passt die kleine Figur in die große?',o:['zweimal','viermal','achtmal'],r:1,nach:['Zwei nebeneinander, das ist erst die untere Reihe.','','Zähl die Stücke: zwei unten, zwei oben.']},
  fertig:'Sind alle Seiten doppelt so lang, ist die Fläche viermal so groß.'},
 {satz:'„Ein Dreieck ist genau halb so groß wie das Rechteck rundherum.“',r:1,
  st:()=>({A:[1,1],B:[9,1],C:[4,6]}),auftrag:'Zieh die Ecken. Das Rechteck passt sich an. Sammle Fälle, die passen, und Fälle, die nicht passen.',
  draw(s,m){const u=46,x0=60,y0=402,P=[s.A,s.B,s.C],q=p=>[x0+p[0]*u,y0-p[1]*u],a=Math.min(...P.map(p=>p[0])),b=Math.max(...P.map(p=>p[0])),c=Math.min(...P.map(p=>p[1])),d=Math.max(...P.map(p=>p[1])),R=(b-a)*(d-c),F=fl4(s);let o=X.netz(x0,y0,14,8,u);o+=X.r(...q([a,d]),(b-a)*u,(d-c)*u,'','fill="#ffffffb0" stroke="#d93a30" stroke-width="4" stroke-dasharray="10 8"')+X.p(P.map(q),'fy si w4');const M=q([(s.A[0]+s.B[0]+s.C[0])/3,(s.A[1]+s.B[1]+s.C[1])/3]);if(F)o+=X.z(M[0],M[1]+9,Z(F),m?46:27);o+=X.z(...q([(a+b)/2,d]).map((t,i)=>i?t-(m?18:14):t),R,m?46:27,'tr');return o+(m?'':['A','B','C'].map(k=>X.g(...q(s[k]),k,'Ecke '+k)).join(''))},
  drag(s,n,x,y){s[n]=[kl(rd((x-60)/46),0,14),kl(rd((402-y)/46),0,8)]},taste(s,n,dx,dy){s[n]=[kl(s[n][0]+dx,0,14),kl(s[n][1]-dy,0,8)]},
  wahr(s){const P=[s.A,s.B,s.C],x=P.map(p=>p[0]),y=P.map(p=>p[1]),F=fl4(s);if(!F)return null;return 2*F==(Math.max(...x)-Math.min(...x))*(Math.max(...y)-Math.min(...y))},key:s=>[s.A,s.B,s.C].map(p=>p.join('.')).sort().join(),
  grund:{q:'Wann stimmt es genau?',o:['wenn eine Dreieckseite eine ganze Rechteckseite ausfüllt','wenn das Dreieck einen rechten Winkel hat','wenn die Spitze genau in der Mitte steht'],r:0,nach:['','Dreh ein rechtwinkeliges Dreieck schräg ins Gitter. Dann ist es zu klein.','Schieb die Spitze nach links oder rechts. Es stimmt trotzdem noch.']},
  hilf:'Stell das Dreieck schräg, sodass es mit keiner Seite am Rand liegt.',
  fertig:'Ein Dreieck ist halb so groß wie das Rechteck rundherum, wenn eine Dreieckseite eine ganze Rechteckseite ausfüllt.'}];
const fl4=s=>Math.abs((s.B[0]-s.A[0])*(s.C[1]-s.A[1])-(s.C[0]-s.A[0])*(s.B[1]-s.A[1]))/2;
let imnN=0;
ST.push({t:'Immer, manchmal, nie',kurz:'Behauptungen prüfen: Ein einziges Gegenbeispiel genügt',ganz(n,l){
 const A=IMN[imnN],F={j:[],n:[]};let ph='erst',erst=null,V1=[0,0,0],V2=[0,0,0];
 const v=sicht('st imn',`${kopfL(n,l?`<button class="btn ic" data-stift aria-label="Auf der Bühne zeichnen">${I.stift}</button>`:'')}<div class="kopfz"><nav class="nav" aria-label="Behauptungen">${IMN.map((_,i)=>`<button data-s="${i}" class="${i==imnN?'on':''} ${D.f['4.'+i]?'o':''}" aria-label="Behauptung ${i+1}">${'ABCD'[i]}</button>`).join('')}</nav><div class="satz pa lo" style="font-family:inherit">${A.satz}</div></div><div class="mitte"><div class="svgw"></div><aside class="seite"><div class="faelle"><div class="pa"><h3>${I.ok} passt</h3><p>noch kein Fall</p><ul></ul></div><div class="pa"><h3>${I.x} passt nicht</h3><p>noch kein Fall</p><ul></ul></div></div></aside></div><div class="fuss"><div class="auf">${elster()}<div class="bla pa" aria-live="polite"></div></div><div class="bar"></div><div class="we"></div></div>`);
 const bla=$('.bla',v),bar=$('.bar',v),we=$('.we',v),sag=(t,m='')=>{bla.className='bla pa '+(m=='ja'||m=='nein'?m:'');bla.innerHTML=huell(t);$('.auf .vog',v).outerHTML=elster(m=='ja'?'ja':m?'denk':'')},wk=(t,f)=>{we.innerHTML=`<button class="btn v gr">${t} ${I.re}</button>`;we.firstChild.onclick=f};
 const B=buehne($('.svgw',v),{w:760,h:440,st:A.st(),draw:s=>A.draw(s,0),drag:A.drag,taste:A.taste});beimGehen(()=>B.ende());if(l)stiftAuf(v);
 $$('[data-s]',v).forEach(b=>b.onclick=()=>{imnN=+b.dataset.s;vStation(n)});
 const urt=(f,kl='')=>{$('.fuss',v).classList.remove('breit');bar.innerHTML=`<div class="urt">${MOD.map((m,i)=>`<button class="btn ${kl===i?'r':''}" data-i="${i}">${m}</button>`).join('')}</div>`;bar.onclick=e=>{const b=e.target.closest('[data-i]');b&&f(+b.dataset.i,b)}};
 const lage=()=>{const U=$$('.faelle>div',v);['j','n'].forEach((k,i)=>{$('p',U[i]).hidden=F[k].length>0;$('ul',U[i]).innerHTML=F[k].slice(0,l?3:3).map((q,j)=>`<li class="${j==0&&q.neu?'neu':''}"><svg viewBox="0 0 760 440"><defs>${DEFS}</defs>${A.draw(q.s,1)}</svg></li>`).join('');F[k].forEach(q=>q.neu=0)})};
 const sammle=()=>{const w=A.wahr(B.s);if(w===null)return sag('Das ist kein Dreieck mehr. Zieh eine Ecke weg von der Linie.','nein');const k=w?'j':'n',key=A.key(B.s);if([...F.j,...F.n].some(q=>q.key==key))return;TF=1;F[k].unshift({s:JSON.parse(JSON.stringify(B.s)),key,neu:1});lage();
  if(ph=='test')sag(`${A.auftrag}<span>${w?'Hier passt es.':A.r==2?'Hier passt es nicht.':'Hier passt es nicht: ein Gegenbeispiel!'}</span>`)};
 const grund=()=>{ph='grund';const g=A.grund,ganz=()=>{ph='fertig';sag(`<div class="kern pa">${A.fertig}</div>`,'ja');bar.innerHTML='';$('.fuss',v).classList.remove('breit');D.f['4.'+imnN]=1;if(IMN.every((_,i)=>D.f['4.'+i]))D.f[4]=1;sichern();$$('[data-s]',v)[imnN].classList.add('o');imnN<3?wk('Nächste Behauptung',()=>{imnN++;vStation(n)}):wk('Nächste Station',()=>{imnN=0;D.f[4]=1;sichern();hin('lernen-5')})};
  sag(`<span class="${l?'gross':''}">${MOD[A.r]}. ${g.q}</span>`,'denk');$('.fuss',v).classList.add('breit');bar.innerHTML=`<div class="wahl">${g.o.map((o,i)=>`<button class="kart pa" data-i="${i}">${o}</button>`).join('')}</div>`;
  const zu=i=>{const K=$$('.kart',bar);K.forEach(k=>k.classList.remove('f'));if(i==g.r){K.forEach((k,j)=>{k.disabled=true;k.classList.add(j==g.r?'r':'w')});bar.onclick=null;setTimeout(ganz,l?1200:900)}else{K[i].classList.add('f');sag(`<span>${g.q}</span><span>${g.nach[i]}</span>`,'nein')}};
  bar.onclick=e=>{const b=e.target.closest('[data-i]');b&&!b.disabled&&zu(+b.dataset.i)};we.innerHTML='';if(l)wk('Auflösen',()=>zu(g.r))};
 const urteil=i=>{const j=F.j.length,x=F.n.length;if(i==A.r){if(i==1&&(!j||!x))return sag(`„Manchmal“ heißt: Es gibt beides. Dir fehlt noch ein Fall, der ${j?'nicht passt':'passt'}. ${A.hilf||''}`,'nein');if(j+x<3)return sag('Nach so wenigen Fällen schon sicher? Such noch ein paar, am besten ganz ausgefallene.','nein');return grund()}
   sag(i==0?(x?'Rechts liegt ein Gegenbeispiel. Ein einziges genügt, und „immer“ ist erledigt.':`Bist du sicher? Such nach einem Fall, der nicht passt. ${A.hilf||''}`):i==2?(j?'Links liegt ein Fall, der passt. Dann kann es nicht „nie“ sein.':'Hast du schon einen gesucht, der passt?'):A.r==0?'Dann zeig mir einen Fall, der nicht passt. Einer genügt.':'Dann zeig mir einen Fall, der passt. Einer genügt.','nein')};
 const test=()=>{ph='test';B.frei=true;B.meld=sammle;sammle();if(!l)sag(`${erst==null?'':`<span class="z">Dein erster Eindruck: ${MOD[erst].toLowerCase()}</span>`}<span>${A.auftrag}</span>`);
  if(l){sag(`<span class="gross">${A.auftrag}</span>`);bar.innerHTML='';$('.fuss',v).classList.remove('breit');wk('Noch einmal abstimmen',()=>{sag('<span class="gross">Und jetzt? Immer, manchmal oder nie?</span>','denk');stimmen(bar,MOD,V1,V2);wk('Auflösen',()=>{stimmen(bar,MOD,V1,V2,A.r);sag(`<span class="gross">${MOD[A.r]}.</span>`,'ja');wk('Warum?',grund)})})}
  else{urt(urteil);we.innerHTML=''}};
 B.frei=false;
 if(l){sag('<span class="gross">Erster Eindruck: Stimmt das immer, manchmal oder nie?</span>','denk');stimmen(bar,MOD,V1);wk('Ausprobieren',test)}
 else{sag('Lies die Behauptung. Was sagt dein <b>erster Eindruck</b>?','denk');urt(i=>{erst=i;D.t['4.'+imnN]=i;sichern();test()})}
 TASTE=e=>{if(e.target.closest?.('button')&&(e.key==' '||e.key=='Enter'))return;if(['ArrowRight',' ','PageDown'].includes(e.key)){e.preventDefault();$('.we .btn',v)?.click()}}}});

/* ===== 5 · Die Punktemaschine: Bei Flächen springt sie erst bei 100 um ===== */
const zelle=(x,y,m,u=14,al=1)=>{let o='';const r=Math.floor(m/10),q=m-r*10;if(r)o+=X.r(x,y-r*u,10*u,r*u,'','fill="#f2a63a"');if(q>0)o+=X.r(x,y-(r+1)*u,q*u,u,'','fill="#f2a63a"');if(m>0&&al>.02){let d='';for(let i=0;i<=10;i++)d+=`M${rd(x+i*u,1)} ${y}v${-10*u}M${x} ${rd(y-i*u,1)}h${10*u}`;o+=X.w(d,'f0',`stroke="#fff" stroke-width="1.500" opacity="${al}"`)}return o};
ST.push({t:'Die Punktemaschine',kurz:'Warum es bei Flächen 100 sein müssen',lf:'Wann wird aus lauter kleinen Quadraten ein großes?',w:1100,h:480,
 st:()=>({c:0,d:0,fu:0,auto:1,sp:0,m:0,g1:0,g2:0}),
 draw(s){const u=14,b=140,pr=(i)=>[572+(i%3)*166,226+Math.floor(i/3)*178],pl=i=>[44+(i%3)*152,226+Math.floor(i/3)*178];let o='';
  o+=X.r(22,54,478,372,'','fill="#ffffffc0"')+X.r(550,54,528,372,'','fill="#ffffffc0"')+X.t(38,42,'große Quadrate: dm²',25,'ta','start')+X.t(566,42,'kleine Quadrate: cm²',25,'ta','start');
  o+=X.w('M546 240H508M508 240l13-10M508 240l13 10','f0 si w4 lc')+X.z(526,218,s.raet?'?':'100',21);
  const n=Math.floor(s.c+1e-6),bl=Math.max(1,Math.ceil(n/100));for(let i=0;i<Math.min(bl,6);i++){const m=kl(n-i*100,0,100);let[x,y]=pr(i);const f=s.fu;if(f>0){const z=i==0?pl(Math.min(s.d,5)):pr(i-1);x+=(z[0]-x)*f;y+=(z[1]-y)*f}
   if(m<100)o+=X.r(x,y-b,b,b,'f0 ss w2 da');o+=zelle(x,y,m,u,i==0?1-f*.96:1);if(m==100)o+=X.r(x,y-b,b,b,'f0 si w2')}
  for(let i=0;i<s.d;i++){const[x,y]=pl(i);o+=`<g data-t="d" tabindex="0" role="button" aria-label="1 dm² zerlegen">${X.r(x,y-b,b,b,'si w2','fill="#f2a63a"')}${X.t(x+b/2,y-b/2+9,'1 dm²',25)}</g>`}
  const g=s.d*100+n;if(g)o+=X.t(550,470,`${Z(g)} cm²${s.d?` = ${s.d} dm²${n?` ${n} cm²`:''}`:''}${s.komma&&s.d?` = ${s.d},${String(n%100).padStart(2,'0')} dm²`:''}`,32);
  if(s.m>0){const q=430,x=335,y=24;let d1='',d2='';for(let i=0;i<=10;i++)d1+=`M${x+i*43} ${y}v${q}M${x} ${y+i*43}h${q}`;if(s.g2>0)for(let i=0;i<=100;i++)d2+=`M${rd(x+i*4.300,1)} ${y}v${q}M${x} ${rd(y+i*4.300,1)}h${q}`;
   o+=`<g opacity="${s.m}">${X.r(0,0,1100,480,'','fill="#fff5d3" opacity=".96"')}${X.r(x,y,q,q,'si w4','fill="#f2a63a"')}${d2?X.w(d2,'f0',`stroke="#fff" stroke-width=".9" opacity="${s.g2*.85}"`):''}${X.w(d1,'f0',`stroke="${s.g2>.5?'#94580a':'#fff'}" stroke-width="2.500" opacity="${s.g1}"`)}${X.r(x,y,q,q,'f0 si w4')}${X.t(168,110,'1 m²',44)}${s.g1>.6?X.t(168,220,'100 dm²',44):''}${s.g2>.6?X.t(168,330,'10\u2009000 cm²',44,'tr'):''}</g>`}
  return o},
 tap(s,n,B){if(n!='d'||s.fu||!s.d||s.c+100>600)return;s.d--;s.c+=100;s.fu=1;s.auto=0;s.sp++;B.go({fu:0},650).then(()=>B.meld&&B.meld())},
 ui:s=>`<button class="btn" data-u="1">+1</button><button class="btn" data-u="10">+10</button><button class="btn" data-u="100">+100</button>${s.c>=100&&!s.auto?'<button class="btn gelb" data-u="zu">Zusammenlegen</button>':''}<button class="btn hell" data-u="0">${I.neu} Leeren</button>`,
 async tun(u,B,L){const s=B.s;if(s.lauf){/* rasch getippt: höchstens fünf merken */if(u=='0')s.vor=[u];else if((s.vor=s.vor||[]).length<5)s.vor.push(u);return}s.lauf=1;s.zehn=u=='0'?0:(s.zehn||0)+(u=='10'?1:u=='1'?.1:0);if(u=='0')Object.assign(s,{c:0,d:0,fu:0,auto:1});else{if(u=='zu')s.auto=1;else if(s.d*100+s.c+ +u<=600)await B.go({c:Math.round(s.c)+ +u},u=='1'?60:u=='10'?260:520);while(s.auto&&s.c>=99.990&&s.d<6){await warte(200);await B.go({fu:1},720);s.fu=0;s.d++;s.c=Math.round(s.c)-100}}s.lauf=0;B.neu();L.ui();if(s.vor&&s.vor.length)return this.tun(s.vor.shift(),B,L);B.meld&&B.meld()},
 kern:'Zehn in einer Reihe, zehn Reihen: Bei Flächen springt die Maschine erst bei 100 um.',
 schritte(l){const leer=B=>{B.halt();Object.assign(B.s,ST[4].st(),{raet:0})},R={typ:'rate',q:'Wie viele Quadratzentimeter passen in einen Quadratdezimeter?',o:['10','100','1000'],r:1,vor:B=>{leer(B);B.s.raet=1;B.neu()},nach:['10 cm sind 1 dm, das stimmt für Längen. Zehn Quadrate ergeben aber erst eine Reihe.','Genau. Zehn Reihen zu je zehn.','1000 wären es bei Würfeln: 10 · 10 · 10. Bei Quadraten sind es 10 · 10.']};
  return l?[R,
   {typ:'frage',vor:leer,q:'Ich lege zehn. Ist der Quadratdezimeter voll?',a:'Nein, erst eine Reihe. Es braucht zehn davon.',go:async(B,L)=>{await L.S.tun('10',B,L);await warte(1200);await B.go({c:90},1600);await warte(500);await L.S.tun('10',B,L)}},
   {typ:'frage',vor:leer,q:'Gleich legen wir 505 cm² auf. Sind das 5,5 dm² oder 5,05 dm²?',a:'5,05 dm². Fünf einzelne sind noch lange keine halbe Platte.',go:async(B,L)=>{B.s.komma=1;for(let i=0;i<5;i++)await L.S.tun('100',B,L);await B.go({c:5},400);L.B.neu()}},
   {typ:'frage',q:'Und wie viele cm² hat ein ganzer Quadratmeter?',a:'100 mal 100, also 10\u2009000.',go:async B=>{await B.go({m:1},600);await warte(500);await B.go({g1:1},1100);await warte(900);await B.go({g2:1},1700)}},
   {typ:'aufl',vor:leer}]
  :[R,
   {typ:'auftrag',vor:leer,t:'Leg <b>Zehnerreihen</b> in das leere große Quadrat und zähl mit. <b>Wann springt es um?</b>',ok:s=>s.d>=1&&(s.zehn>=10||s.d>1),gut:'Bei 100. Zehn Stück waren erst die unterste Reihe.'},
   {typ:'auftrag',vor:leer,t:'Leg so viele cm² hin, dass die Maschine <b>3 dm² und 40 cm²</b> zeigt.',tipp:'Drei volle Platten und noch vier Zehnerreihen.',loes:async(B,L)=>{while(B.s.lauf)await warte(60);leer(B);for(const u of['100','100','100','10','10','10','10'])await L.S.tun(u,B,L)},ok:s=>s.d==3&&Math.round(s.c)==40,gut:'340 cm². Drei Hunderter und 40 einzelne.'},
   {typ:'auftrag',t:'Und jetzt rückwärts: <b>Tipp auf eine dm²-Platte.</b>',ok:s=>s.sp>0,gut:'Sie zerfällt wieder in 100 kleine Quadrate. Größer oder kleiner ist dadurch nichts geworden.'},
   {typ:'wahl',vor(B){leer(B);Object.assign(B.s,{d:5,c:5})},q:'Auf der Bühne liegen 505 cm². Wie viele dm² sind das?',o:['5,5 dm²','5,05 dm²','50,5 dm²'],r:1,nach:['5,5 dm² wären fünf Platten und noch eine halbe. Hier liegen nur fünf kleine Quadrate dabei.','','So viele Platten liegen da nicht. Zähl nach.'],go:async B=>{B.s.komma=1;B.neu()},gut:'5,05 dm². Die Null hält den Platz für die Zehnerreihen frei.'},
   {typ:'aufl'}]}});

/* ===== 6 · Fürs Heft ===== */
const HEFT=[['Kippt man einen Rahmen, bleibt der ',['Umfang','Winkel','Flächeninhalt'],' gleich. Der Flächeninhalt wird ',['kleiner','größer','doppelt so groß'],'.'],['Parallelogramm:  A = a · ',['h','b','2'],''],['Dreieck:  A = a · h ',[': 2','· 2',': 3'],''],['Die Höhe steht ',['normal','schräg','irgendwie'],' auf die Grundseite.'],['1 dm² = ',['100','10','1000'],' cm²']];
ST.push({t:'Fürs Heft',kurz:'Fünf Sätze zum Ausfüllen und Abschreiben',ganz(n,l){
 const L=HEFT.flatMap((z,i)=>z.map((t,j)=>Array.isArray(t)?{i,j,o:t}:null).filter(Boolean));let offen=L.length;
 const v=sicht('st heftv',`${kopfL(n)}<div class="mitte"><div class="heft"><h2>Flächeninhalt</h2>${HEFT.map((z,i)=>`<p>${z.map((t,j)=>Array.isArray(t)?`<button class="lk" data-l="${i}.${j}" aria-label="Lücke">&nbsp;</button>`:t).join('')}</p>`).join('')}</div><ul class="tipps">${l?'':ST.slice(0,5).map((s,i)=>{if(!s.schritte||D.t[i+1]==null)return'';const R=s.schritte(false)[0],ok=D.t[i+1]==R.r;return`<li class="pa" style="--pf:${ok?'#c6efdf':'#fff'}">${s.t}<b>${ok?'gleich richtig getippt':'dazugelernt'}</b></li>`}).join('')}</ul></div><div class="fuss"><div class="auf">${elster()}<div class="bla pa"></div></div><div class="bar"></div><div class="we"><button class="btn v gr" data-hin="ueben">Zum Üben ${I.re}</button></div></div>`);
 const bla=$('.bla',v),bar=$('.bar',v);bla.innerHTML=l?'<span>Lückentext für das Heft. Tippen deckt auf, was die Klasse vorschlägt.</span>':'<span>Tipp auf eine Lücke und füll sie. Danach schreib die Seite in dein Heft.</span>';
 const auf=(b,t)=>{b.textContent=t;b.classList.add('r');b.classList.remove('on');b.disabled=true;if(!--offen){D.f[6]=1;sichern();bla.className='bla pa ja';bla.innerHTML=l?'<span>Vollständig. Jetzt abschreiben lassen.</span>':'<span>Fertig. Ins Heft damit, und dann geht es in die Nachtschicht: sechs Lampen warten.</span>'}};
 v.addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(!b)return;const[i,j]=b.dataset.l.split('.').map(Number),o=HEFT[i][j];if(l)return auf(b,o[0]);$$('.lk.on',v).forEach(x=>x.classList.remove('on'));b.classList.add('on');const M=misch(o);bar.innerHTML=`<div class="wahl">${M.map(t=>`<button class="kart pa">${t}</button>`).join('')}</div>`;$$('.kart',bar).forEach((k,q)=>k.onclick=()=>{if(M[q]==o[0]){bar.innerHTML='';auf(b,o[0])}else{k.classList.add('f');bla.className='bla pa nein';bla.innerHTML=`<span>Noch nicht. Schau zurück in ${i==0?'Station 1':i==4?'Station 5':'Station 3'}.</span>`}})})}});

/* Übersicht */
function vLernen(){const l=lehr();document.body.classList.remove('beamer');sicht('ueb_',`<div class="wand"><img src="bilder/tag.webp" alt=""></div><div class="top"><button class="btn ic" data-hin="start" aria-label="Zum Anfang">${I.haus}</button><h2 class="pa">Lernen</h2><span class="sp"></span>${modus()}<button class="btn ic" data-voll aria-label="Vollbild">${I.voll}</button></div><div class="pan pa"><h1>Flächeninhalt</h1><p>${l?'Für den Unterricht am Beamer: Die Klasse stimmt ab, Sie probieren aus, danach wird noch einmal abgestimmt.':'Zuerst raten, dann selber ausprobieren. Dein Tipp bleibt bis zum Schluss stehen.'}</p><div class="ls">${ST.map((s,i)=>`<button class="pa ${D.f[i+1]?'da':''}" data-hin="lernen-${i+1}"><b>${i+1}</b><span>${s.t}<small>${s.kurz}</small></span><i class="${D.f[i+1]?'o':''}">${D.f[i+1]?I.ok:''}</i></button>`).join('')}</div><div class="reihe">${l?'<button class="btn gelb" data-dreh>Ablauf für 50 Minuten</button>':'<button class="btn gelb" data-hin="ueben">Zum Üben</button>'}</div></div>`);
 const d=$('[data-dreh]');if(d)d.onclick=()=>ueber(`<h1>Ablauf für 50 Minuten</h1><p>Weiter geht es mit der Pfeiltaste nach rechts, zurück nach links. Der Stift oben zeichnet über die Bühne, am gelben Griff ziehen Sie dabei einfach weiter. Beim nächsten Schritt ist die Zeichnung weg.</p><table class="dreh">${[['12 min','1 Der schiefe Rahmen','Zuerst abstimmen lassen, ohne etwas zu zeigen. Die Mehrheit sagt meistens „gleich viel“. Wer sagt „weniger“, soll begründen, bevor Sie kippen.'],['8 min','2 Die Kurve ohne Namen','Vor jeder neuen Angabe fragen: Was wäre noch möglich? Spannend wird es bei Frosch und Rahmen, weil die Zahlen für beide passen.'],['12 min','3 Latten ohne Zahlen','Mit a und b beginnen, auch wenn jemand gleich h ruft. Der leere Streifen erklärt mehr als die Formel.'],['12 min','4 Immer, manchmal, nie','A und D genügen. Ein Kind sagt an, wohin Sie ziehen sollen. Erst begründen lassen, dann auflösen.'],['6 min','6 Fürs Heft','Lücken von der Klasse ansagen lassen und abschreiben.'],['Nächste Stunde','5 Die Punktemaschine','Passt gut als Einstieg vor dem Umrechnen. Am Ende der Quadratmeter mit seinen 10\u2009000 Kästchen.']].map(r=>`<tr><th>${r[0]}</th><td><b>${r[1]}</b></td><td>${r[2]}</td></tr>`).join('')}</table>`)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b||b.dataset.m==D.m)return;D.m=b.dataset.m;sichern();weg()});
