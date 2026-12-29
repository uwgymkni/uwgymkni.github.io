/* Zwei weitere Labyrinthe zum Flächenlabyrinth aus ../wabensaal/raetsel.js: Winkel (ab der 2. Klasse) und rechtwinklige Dreiecke (4. Klasse).
   Aufgebaut sind beide gleich. V: Größen { w Wert, m Ort des Kästchens, da bekannt }, R: Regeln { u beteiligte Größen, gut, falsch }, ziel: gesuchte Größe.
   Eintragen darf man nur, was aus einer Regel folgt. Eine falsche Zahl wird eingezeichnet. Prüfung: ../../quellen/methoden_test.py */
'use strict';
const STU={winkel:1,pyth:1};
const richt=(p,w,r)=>[p[0]+r*Math.cos(w),p[1]-r*Math.sin(w)],bogen=(p,a,b,r,k,e='')=>{const q=richt(p,a,r),t=richt(p,b,r);return X.w(`M${rd(p[0],1)} ${rd(p[1],1)}L${rd(q[0],1)} ${rd(q[1],1)}A${r} ${r} 0 ${b-a>PI?1:0} 0 ${rd(t[0],1)} ${rd(t[1],1)}Z`,k,e)};

/* ===== Winkel: ein Zickzack zwischen zwei Parallelen ===== */
/* L, S, R sind die Winkel im Dreieck, G der Winkel dazwischen, T die Wechselwinkel oben */
function winkelNeu(st){const n=st;for(;;){const sch=st<3?5:1,w=(a,b)=>ri(Math.ceil(a/sch),Math.floor(b/sch))*sch,A=[];let ok=true;
  for(let i=0;i<n;i++){const L=w(42,78),R=w(42,78);A.push({L,R,S:180-L-R})}if(A.some(q=>q.S<34||q.S>92))continue;
  const G=[];for(let i=0;i<n;i++){const L2=i<n-1?A[i+1].L:w(38,80);G.push({w:180-A[i].R-L2,L2});if(G[i].w<34||G[i].w>98)ok=false}if(!ok)continue;
  const cot=g=>1/Math.tan(g*PI/180);let x=0;const P=[0],O=[];A.forEach(q=>{x+=cot(q.L);O.push(x);x+=cot(q.R);P.push(x)});const ende=n==1?cot(G[0].L2):0,B=x+ende,h=Math.min(290,650/B);if(h<(n>2?176:210))continue;
  const X0=(760-B*h)/2,y0=n==1?376:380,yo=y0-h,pu=i=>[X0+P[i]*h,y0],po=i=>[X0+O[i]*h,yo],r=PI/180,V={},Rg=[];
  /* jede Größe: Scheitel, Anfangsrichtung, Wert */
  const neu=(k,p,a,g,da)=>{const m=a+g*r/2,d=kl(40/Math.sin(g*r/2),62,104);V[k]={w:g,p,a:a,da,m:richt(p,m,d)}};
  const dreh=(a,b)=>Math.atan2(a[1]-b[1],b[0]-a[0]);
  A.forEach((q,i)=>{const Q=pu(i),M=po(i),N=pu(i+1);neu('L'+i,Q,0,q.L);neu('S'+i,M,-(PI-q.R*r)+0,0);V['S'+i]=null;const a=dreh(M,Q);neu('S'+i,M,a<0?a:a-2*PI,q.S);neu('R'+i,N,PI-q.R*r,q.R);Rg.push({art:'d',u:['L'+i,'S'+i,'R'+i]});
   const g=G[i];if(i<n-1||n==1){neu('G'+i,N,g.L2*r,g.w);if(n==1)neu('L1',N,0,g.L2);Rg.push({art:'g',u:['R'+i,'G'+i,'L'+(i+1)]})}
   if(st>2){neu('T'+i,M,-PI,q.L);Rg.push({art:'z',u:['L'+i,'T'+i]})}});
  /* Was gegeben ist. In Stufe 3 steht der erste Winkel oben an der Parallelen */
  const geg=['S0',...(n==1?['G0']:[])];for(let i=0;i<n-1;i++)geg.push('G'+i,'S'+(i+1));geg.push(st>2?'T0':'L0');geg.forEach(k=>V[k].da=1);const ziel=n==1?'L1':'R'+(n-1),weg=[];if(st>2)weg.push('L0');for(let i=0;i<n;i++){weg.push('R'+i);if(i<n-1||n==1)weg.push('L'+(i+1))}for(const k in V)if(!geg.includes(k)&&!weg.includes(k))delete V[k];
  /* Keine zwei Kästchen übereinander */
  const M_=Object.values(V).map(q=>q.m);if(M_.some((a,i)=>M_.some((b,j)=>j>i&&Math.abs(a[0]-b[0])<62&&Math.abs(a[1]-b[1])<42)))continue;
  const Rr=Rg.filter(q=>q.u.every(k=>V[k])).map(q=>({u:q.u,gut:(k,W)=>q.art=='z'?`Wechselwinkel an Parallelen sind gleich groß: ${W[0]}°`:`180° − ${W[0]}° − ${W[1]}° = ${180-W[0]-W[1]}°. ${q.art=='d'?'Winkelsumme im Dreieck':'Zusammen ist es ein gestreckter Winkel'}`,falsch:(k,m,W)=>q.art=='z'?'Schau auf die Parallelen: Welcher Winkel liegt gegenüber, wie bei einem Z?':m==W[0]+W[1]?`Das ist erst die Summe der beiden anderen. ${q.art=='d'?'Im Dreieck':'Am gestreckten Winkel'} fehlt noch etwas auf 180°.`:`${W[0]}° + ${W[1]}° + ${m}° = ${W[0]+W[1]+m}°. ${q.art=='d'?'In jedem Dreieck':'Auf einer Geraden'} sind es zusammen 180°.`}));
  const zick=[];A.forEach((q,i)=>zick.push(pu(i),po(i)));zick.push(pu(n));
  return{V,R:Rr,ziel,weg,einh:'°',max:3,
   grund:()=>{let o=X.l(14,y0,746,y0,'si w4 lc');if(st>2)o+=X.l(14,yo,746,yo,'si w4 lc')+[[700,y0],[700,yo]].map(([a,b])=>X.w(`M${a} ${b-9}l12 9l-12 9`,'f0 sb w4 lc')).join('')+X.t(40,y0+34,'g',24,'tb')+X.t(40,yo-14,'h',24,'tb');A.forEach((q,i)=>o+=X.p([pu(i),po(i),pu(i+1)],i%2?'fg2 si w2':'fb2 si w2'));if(n==1){const N=pu(1),e=richt(N,G[0].L2*r,h/Math.sin(G[0].L2*r)*1.02);o+=X.l(...N,...e,'si w4 lc')}return o+X.w('M'+zick.map(p=>p.map(v=>rd(v,1)).join(' ')).join('L'),'f0 si w4 lc')},
   teil:(k,an,z)=>{const q=V[k];return bogen(q.p,q.a,q.a+q.w*r,44,(q.da?'fg2':an?'fb2':z?'fy':'fw')+' si w2',q.da||an||z?'':'stroke-dasharray="6 5"')},
   daneben:(k,m)=>{const q=V[k],b=richt(q.p,k[0]=='R'?PI-Math.min(m,350)*r:q.a+Math.min(m,350)*r,150);return X.l(...q.p,...b,'sr w4 da')}}}}

/* ===== Rechtwinklige Dreiecke: jede gefundene Seite gehört auch zum nächsten Dreieck ===== */
const TRI=[[3,4,5],[6,8,10],[9,12,15],[12,16,20],[15,20,25],[18,24,30],[5,12,13],[10,24,26],[8,15,17],[7,24,25],[20,21,29]];
function pythNeu(st){const n=st+1;aussen:for(;;){const kette=[];let x=null;
  for(let i=0;i<n;i++){const T=misch(TRI.flatMap(t=>[[t[0],t[1],t[2]],[t[1],t[0],t[2]]])).find(t=>x==null||t.includes(x)&&!kette.some(q=>[...q.t].sort().join()==[...t].sort().join()));if(!T)continue aussen;
   /* von: Platz der schon bekannten Seite, zu: gesuchter Platz (0, 1 Katheten, 2 Hypotenuse) */
   const von=x==null?wahl([0,2]):T.indexOf(x),zu=von==2?wahl([0,1]):i==0||st<3?2:wahl([2,von==0?1:0]);kette.push({t:T,von,zu});x=T[zu]}
  if(new Set(kette.map(q=>q.t[q.zu])).size<n||!kette.some(q=>q.zu<2)&&st>1)continue;
  /* auslegen: a liegt auf der x-Achse, der rechte Winkel im Ursprung. Danach wird außen an die gefundene Seite angelegt */
  const F=[],V={},lg=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);let an=null;
  kette.forEach((q,i)=>{const[a,b,c]=q.t;let O,A,B;/* A am Ende von a, B am Ende von b */
   if(!an){O=[0,0];A=[a,0];B=[0,b]}else{const[p,s,M]=an,L=lg(p,s),e=[(s[0]-p[0])/L,(s[1]-p[1])/L];let nn=[-e[1],e[0]];if((M[0]-p[0])*nn[0]+(M[1]-p[1])*nn[1]>0)nn=[-nn[0],-nn[1]];const ab=(k,l)=>[p[0]+e[0]*k+nn[0]*l,p[1]+e[1]*k+nn[1]*l],dr=Math.random()<.5;
     if(q.von==2){const k=a*a/c,l=a*b/c;O=dr?ab(k,l):ab(c-k,l);A=dr?p:s;B=dr?s:p}else{const and=q.von==0?b:a,o=dr?ab(0,0):ab(L,0),z=dr?ab(L,0):ab(0,0),w=dr?ab(0,and):ab(L,and);O=o;if(q.von==0){A=z;B=w}else{B=z;A=w}}}
   const S=[[O,A],[O,B],[A,B]],mi=[(O[0]+A[0]+B[0])/3,(O[1]+A[1]+B[1])/3],u=S.map((_,j)=>i&&j==q.von?F[i-1].u[kette[i-1].zu]:'s'+i+j);u.forEach((k,j)=>{if(!V[k])V[k]={w:q.t[j],p:S[j][0],q:S[j][1],da:j!=q.zu}});F.push({P:[O,A,B],u,mi});an=[...S[q.zu],mi]});
  /* passt es auf die Tafel, ohne dass sich etwas überdeckt? */
  const al=F.flatMap(f=>f.P),x0=Math.min(...al.map(p=>p[0])),x1=Math.max(...al.map(p=>p[0])),yy0=Math.min(...al.map(p=>p[1])),y1=Math.max(...al.map(p=>p[1])),u=Math.min(660/(x1-x0),360/(y1-yy0),26),g=p=>[(760-(x1-x0)*u)/2+(p[0]-x0)*u,(456+(y1-yy0)*u)/2-(p[1]-yy0)*u];
  const drin=(p,T)=>{const c=(a,b)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]),s=[c(T[0],T[1]),c(T[1],T[2]),c(T[2],T[0])];return s.every(q=>q>.05)||s.every(q=>q<-.05)},gemischt=(T,W)=>{for(let i=1;i<8;i++)for(let j=1;j<8-i;j++){const a=i/8,b=j/8;if(drin([0,1].map(k=>T[0][k]*a+T[1][k]*b+T[2][k]*(1-a-b)),W))return true}return false};
  if(F.some((f,i)=>F.some((h,j)=>j>i&&(gemischt(f.P,h.P)||gemischt(h.P,f.P)))))continue;
  F.forEach(f=>{f.P=f.P.map(g);f.mi=g(f.mi)});for(const k in V){const q=V[k];q.p=g(q.p);q.q=g(q.q);q.m=[0,1].map(i=>(q.p[i]+q.q[i])/2)}
  if(Object.values(V).some(q=>lg(q.p,q.q)<74))continue;const M=Object.values(V).map(q=>q.m);if(M.some((a,i)=>M.some((b,j)=>j>i&&Math.abs(a[0]-b[0])<56&&Math.abs(a[1]-b[1])<44)))continue;
  return{V,ziel:F[n-1].u[kette[n-1].zu],weg:kette.map((q,i)=>F[i].u[q.zu]),einh:'',max:2,
   R:F.map((f,i)=>({u:f.u,gut:(k,W)=>f.u[2]==k?`${W[0]}² + ${W[1]}² = ${W[0]**2+W[1]**2}, die Wurzel daraus ist ${V[k].w}`:`${W[1]}² − ${W[0]}² = ${W[1]**2-W[0]**2}, die Wurzel daraus ist ${V[k].w}`,
     falsch:(k,m,W)=>f.u[2]==k?m==W[0]+W[1]?`${W[0]} + ${W[1]} wäre der Umweg über die Ecke. Die Abkürzung ist kürzer.`:m<Math.max(...W)?'Die Hypotenuse ist die längste Seite. Deine Zahl ist kleiner als eine Kathete.':`${W[0]}² + ${W[1]}² = ${W[0]**2+W[1]**2}, aber ${m}² = ${m*m}.`:m>=W[1]?'Gesucht ist eine Kathete. Sie ist kürzer als die Hypotenuse.':`${W[0]}² + ${m}² = ${W[0]**2+m*m}. Es müsste ${W[1]}² = ${W[1]**2} sein.`})),
   grund:()=>F.map((f,i)=>{const[O,A,B]=f.P,e=(p,d)=>{const L=lg(O,p);return[(p[0]-O[0])/L*d,(p[1]-O[1])/L*d]},a=e(A,17),b=e(B,17);return X.p(f.P,['fb2','fy2','fg2','fv2'][i]+' si w4')+X.w(`M${rd(O[0]+a[0],1)} ${rd(O[1]+a[1],1)}l${rd(b[0],1)} ${rd(b[1],1)}l${rd(-a[0],1)} ${rd(-a[1],1)}`,'f0 si w2')}).join(''),
   teil:(k,an,z)=>{const q=V[k];return X.l(...q.p,...q.q,q.da?'sg w6':an?'sb w9':z?'sy w9':'si w4')},
   daneben:(k,m)=>{const q=V[k],f=Math.min(3,m/q.w);return X.l(...q.p,q.p[0]+(q.q[0]-q.p[0])*f,q.p[1]+(q.q[1]-q.p[1])*f,'sr w9 da')}}}}

/* ===== Eine Ansicht für beide ===== */
function vKette(art){const neu=art=='winkel'?winkelNeu:pythNeu,v=uSicht('labyrinth',`<div class="q">${art=='winkel'?'Wie groß ist der Winkel mit dem <b>Fragezeichen</b>?':'Wie lang ist die Seite mit dem <b>Fragezeichen</b>?'}</div><div class="svgw"></div><div class="eing"></div><div class="tast_"></div>`,stufen(STU[art])),M=neu(STU[art]);let ak=null,fertig=false;
 const regel=k=>M.R.find(r=>r.u.includes(k)&&r.u.every(q=>q==k||M.V[q].da)),werte=(r,k)=>r.u.filter(q=>q!=k).map(q=>M.V[q].w);
 const B=buehne($('.svgw',v),{w:760,h:456,st:{t:'',f:null},draw(s){let o=M.grund();for(const k in M.V)if(M.V[k].da||!fertig)o+=M.teil(k,ak==k,k==M.ziel);if(s.f!=null)o+=M.daneben(ak,s.f);
   for(const k in M.V){const q=M.V[k],an=ak==k,z=k==M.ziel,t=an&&s.t?s.t+M.einh:q.da?q.w+M.einh:z?'?':'',br=Math.max(48,t.length*15+16),kn=!q.da;o+=`<g ${kn?`data-t="${k}" tabindex="0" role="button" aria-label="${z?'Gesuchte Größe':'Größe'}"`:''}>${kn?`<circle cx="${rd(q.m[0],1)}" cy="${rd(q.m[1],1)}" r="34" fill="transparent"/>`:''}<rect x="${rd(q.m[0]-br/2,1)}" y="${rd(q.m[1]-19,1)}" width="${br}" height="38" rx="10" fill="${q.neu?'#BFE8CF':an?'#B9DCF7':z&&!q.da?'#FFD23F':'#fff'}" stroke="${an?'#2F6FD6':'#17222E'}" stroke-width="${an?4:q.da&&!q.neu?1.5:2.5}" ${q.da||an||z?'':'stroke-dasharray="6 5"'}/>${X.t(q.m[0],q.m[1]+9,t,25,q.neu?'tg':'')}</g>`}return o},
  tap(s,n){if(fertig||M.V[n].da)return;ak=n;s.t='';s.f=null;feld()}});beimGehen(()=>B.ende());
 const feld=()=>{const e=$('.eing',v),t=$('.tast_',v);if(!ak){e.innerHTML=`<span class="ein">Tipp auf ${art=='winkel'?'einen Winkel, den':'eine Seite, die'} du schon ausrechnen kannst.</span>`;t.innerHTML='';TASTE=null;return}
  e.innerHTML='<button class="btn gelb gr" data-ok>Eintragen</button>';const T=tasten(t,{komma:0,max:M.max,ein:w=>{B.s.t=w;B.s.f=null;B.neu()},ok:()=>pruef()});$('[data-ok]',e).onclick=()=>pruef();
  const pruef=()=>{const n=T.wert();if(n==null)return;const r=regel(ak),q=M.V[ak];if(!r){T.leer();return sprich(v,`Das geht noch nicht. Such zuerst ${art=='winkel'?'ein Dreieck oder eine Gerade, wo nur noch ein Winkel fehlt':'ein Dreieck, von dem du schon zwei Seiten kennst'}.`,'nein')}
   const W=werte(r,ak);if(n==q.w){q.da=q.neu=1;const war=ak;ak=null;B.s.t='';B.s.f=null;sprich(v,`${r.gut(war,W)}.${war!=M.ziel?' Und weiter.':''}`,'ja');if(war==M.ziel)return ende(r.gut(war,W));feld();B.neu()}else{B.s.f=n;B.neu();T.falsch();sprich(v,r.falsch(ak,n,W),'nein')}}};
 const ende=r=>{fertig=true;$('.eing',v).innerHTML='';$('.tast_',v).innerHTML='';TASTE=null;B.neu();sprich(v,`<span>${r}. <b>Gefunden!</b></span>`,'ja',STU[art]<3?[['Schwerer',()=>{STU[art]++;vKette(art)}],['Noch eines',()=>vKette(art)]]:[['Noch eines',()=>vKette(art)]])};
 $$('[data-st]',v).forEach(b=>b.onclick=()=>{STU[art]=+b.dataset.st;vKette(art)});sprich(v,art=='winkel'?`Fang dort an, wo nur noch <b>ein</b> Winkel fehlt.${STU.winkel>2?' Die Geraden g und h sind parallel.':''}`:'Alle Dreiecke haben einen rechten Winkel, und jede Länge geht sich genau aus. Fang dort an, wo du schon <b>zwei</b> Seiten kennst.');feld();window.KETTE={M,regel}}
