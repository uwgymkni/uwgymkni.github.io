'use strict';
/* ÜBUNGSMODUL. Hier wird nichts Neues erklärt: Jede Übung stellt Aufgaben, und jede Antwort wird ausgespielt.
   Wer eine Übung schafft, knipst im Wabensaal eine Lampe an. */
const UEB=[
 {id:'runde',t:'Gemischte Runde',k:'Acht Aufgaben, ein paar davon von früher',f:()=>vRunde()},
 {id:'blick',t:'Blickschule',k:'Nicht rechnen, nur schauen',f:()=>vBlick(BLICK[3].slice(0,4),'<button class="btn hell gr" data-hin="ueben">Zu den Übungen</button>')},
 {id:'reihe',t:'Eins ändert sich',k:'Sieben Aufgaben, die zusammenhängen',f:()=>vReihe()},
 {id:'labyrinth',t:'Flächenlabyrinth',k:'Von Feld zu Feld bis zur gesuchten Länge',f:()=>vLab()},
 {id:'gitter',t:'Punktgitter',k:'Zwischen den Punkten steckt eine Figur',f:()=>vGitter()},
 {id:'foto',t:'Foto-Aufgabe',k:'Selbst eine Aufgabe bauen, jemand anderer löst sie',f:()=>vFoto()}];
const lampen=()=>UEB.filter(u=>D.l[u.id]).length;
function lampeAn(id){const neu=!D.l[id];D.l[id]=1;sichern();if(neu){const w=$('.wand'),i=new Image();i.alt='';i.onload=()=>w.append(i);i.src=`bilder/nacht${lampen()}.webp`}return neu}
const kopfU=(t,zur,x='')=>`<div class="wand"><img src="bilder/nacht${lampen()}.webp" alt=""></div><div class="top"><button class="btn ic" data-hin="${zur}" aria-label="Zurück">${zur=='start'?I.haus:I.li}</button><h2 class="pa">${t}</h2>${x}<span class="sp"></span><button class="btn ic" data-voll aria-label="Vollbild">${I.voll}</button></div>`;
function uSicht(id,tafel,x='',links=''){const u=UEB.find(q=>q.id==id);return sicht('ueb nachtv u-'+id,`${kopfU(u.t,'ueben',x)}<div class="rah"><div class="links"><div class="spr pa" aria-live="polite"></div>${links}</div><section class="tafel pa">${tafel}</section></div>`)}
/* ===== Gemischte Runde: die Aufgaben samt Bild, Ausspielen und Lösungsweg ===== */
/* h, v, b mit v² + h² = b²: So stimmen die schrägen Seiten genau */
const SCHR=[[4,3,5],[3,4,5],[6,2.500,6.500],[4,4.200,5.800],[6,3.200,6.800],[3,1.600,3.400]];
function aPar(){const[h,v,b]=wahl(SCHR),a=ri(5,9),A=a*h,u=Math.min(50,600/(a+v),300/h),x0=(s=>Math.max(60,s-(a+v)*u/2))(360),y0=410,mR=Math.floor(396/u);
 return{art:'Parallelogramm',q:'Wie groß ist das Parallelogramm?',vor:'A =',einh:'cm²',loes:A,w:760,h:460,st:()=>({z:0,k:0,n:0,e:0}),
  draw(s){const T=(P,dx=0)=>P.map(([p,q])=>[x0+(p+dx)*u,y0-q*u]);let o='';if(s.k<=0)o+=X.p(T([[0,0],[a,0],[a,h],[v,h]]),'fb2 si w2')+X.p(T([[a,0],[a+v,h],[a,h]],-a*s.z),(s.z>0?'fy':'fb2')+' si w2');
   if(s.z<=0)o+=X.p(T([[0,0],[a,0],[a+v,h],[v,h]]),'fb2 si w4')+X.l(x0+v*u,y0,x0+v*u,y0-h*u,'si w2 da')+X.rw(x0+v*u,y0,0,PI/2,13)+X.z(x0+v*u+30,y0-h*u/2+8,`${Z(h)} cm`,22)+X.z(x0+(a+v/2)*u+36,y0-h*u/2+8,`${Z(b)} cm`,22);
   if(s.k>0)o+=X.r(x0,y0-h*u,a*u,h*u,'fw')+kasten(Math.min(s.k,A),a,x0,y0,u)+kasten(s.k-A,a,x0,y0-h*u,u,1,mR-h)+X.r(x0,y0-h*u,a*u,h*u,'f0 si w4');
   o+=X.t(x0+a*u/2,y0+32,`${a} cm`,22);if(s.e&&s.n!=A)o+=zaehl(Math.min(668,x0+a*u+92),y0-h*u/2+9,s.n<A?`${Z(A-s.n)} fehlen`:`${Z(s.n-A)} zu viel`,'tr');return o},
  async spiel(B,n){B.s.n=n;await B.go({z:1},800);await B.go({k:n},kl(n*15,500,1500));B.s.e=1;B.neu()},
  nein:n=>n==rd(a*b,2)?`Das war ${mal(a,b)}, also Seite mal Seite. Die ${Z(b)} steht aber schräg. Wie hoch ist die Figur?`:n==A/2?'Halbiert wird beim Dreieck. Hier ist die ganze Figur gesucht.':n==rd(2*(a+b),2)?'Das ist der Weg außen herum, der Umfang. Gesucht ist, was hineinpasst.':`In eine Reihe passen ${a} Kästchen. Wie viele Reihen haben Platz?`,
  gut:`${mal(a,h)} = ${A}. Die ${Z(b)} hast du zu Recht nicht gebraucht.`,
  weg:[[`Drei Längen sind angegeben, zwei genügen: die Seite ${a} und die Höhe ${Z(h)}. Die ${Z(b)} steht schräg.`,B=>Object.assign(B.s,{z:0,k:0,e:0})],['Rechts abschneiden, links anlegen: Jetzt ist es ein Rechteck.',B=>B.go({z:1},1100)],[`${Z(h)} Reihen zu je ${a} Kästchen: ${mal(a,h)} = ${A}.`,B=>{B.s.n=A;return B.go({k:A},1300)}]]}}
function aDrei(){const[h,v,c]=wahl(SCHR.filter(q=>q[0]%2==0)),a=ri(Math.ceil(v)+2,9),A=a*h/2,u=Math.min(56,500/a,310/h),x0=360-a*u/2,y0=410,mR=Math.floor(396/u);
 return{art:'Dreieck',q:'Wie groß ist das Dreieck?',vor:'A =',einh:'cm²',loes:A,w:760,h:460,st:()=>({z:0,k:0,n:0,e:0}),
  draw(s){const T=P=>P.map(([p,q])=>[x0+p*u,y0-q*u]),dr=(P,M,w)=>P.map(([p,q])=>{const x=p-M[0],y=q-M[1];return[M[0]+x*Math.cos(w)-y*Math.sin(w),M[1]+x*Math.sin(w)+y*Math.cos(w)]});let o='';
   if(s.k<=0){const L=[v/2,h/2],R=[(a+v)/2,h/2],F=[v,h/2],S=[v,h];o+=X.p(T([[0,0],[a,0],R,L]),'fb2 si w2')+X.p(T(dr([L,F,S],L,PI*s.z)),(s.z>0?'fy':'fb2')+' si w2')+X.p(T(dr([F,R,S],R,-PI*s.z)),(s.z>0?'fy':'fb2')+' si w2');if(s.z<=0)o+=X.p(T([[0,0],[a,0],[v,h]]),'fb2 si w4')+X.l(x0+v*u,y0,x0+v*u,y0-h*u,'si w2 da')+X.rw(x0+v*u,y0,0,PI/2,13)+X.z(x0+v*u+32,y0-h*u*.34+8,`${h} cm`,22)+X.z(x0+v/2*u-36,y0-h*u/2,`${Z(c)} cm`,22)}
   else{const H=h/2;o+=X.r(x0,y0-H*u,a*u,H*u,'fw')+kasten(Math.min(s.k,A),a,x0,y0,u)+kasten(s.k-A,a,x0,y0-H*u,u,1,mR-H)+X.r(x0,y0-H*u,a*u,H*u,'f0 si w4')}
   o+=X.t(x0+a*u/2,y0+32,`${a} cm`,22);if(s.e&&s.n!=A)o+=zaehl(Math.min(668,x0+a*u+92),y0-h*u/4+9,s.n<A?`${Z(A-s.n)} fehlen`:`${Z(s.n-A)} zu viel`,'tr');return o},
  async spiel(B,n){B.s.n=n;await B.go({z:1},900);await B.go({k:n},kl(n*18,500,1500));B.s.e=1;B.neu()},
  nein:n=>n==a*h?'Genau doppelt so viel, wie hineinpasst. So groß wäre das ganze Parallelogramm.':n==rd(a*c/2,2)||n==rd(a*c,2)?`Da steckt die ${Z(c)} drin. Sie steht schräg. Welche Länge steht normal auf die Grundseite?`:'Stell dir zuerst das Rechteck aus Grundseite und Höhe vor. Welcher Teil davon ist das Dreieck?',
  gut:`${mal(a,h)} : 2 = ${A}. Halbieren nicht vergessen, sauber.`,
  weg:[[`Grundseite ${a}, Höhe ${h}. Die ${Z(c)} brauchst du nicht.`,B=>Object.assign(B.s,{z:0,k:0,e:0})],['Die Spitze in halber Höhe abschneiden und links und rechts hinunterklappen.',B=>B.go({z:1},1300)],[`Übrig bleiben ${h/2} Reihen zu je ${a}, das ist ${mal(a,h)} : 2 = ${A}.`,B=>{B.s.n=A;return B.go({k:A},1300)}]]}}
function aLang(){const h=ri(3,6);let a;do a=ri(4,9);while(a==h);const A=a*h;
 return{art:'Seite gesucht',q:`Ein Parallelogramm hat <b>${A} cm²</b> und ist <b>${h} cm</b> hoch. Wie lang ist die Grundseite?`,vor:'a =',einh:'cm',loes:a,w:760,h:460,st:()=>({z:0,k:0,n:a,e:0}),
  draw(s){const n=s.e||s.k>0?s.n:a,v=1.300,u=Math.min(54,600/(n+(s.k>0||s.e?0:v)),290/h),x0=380-(n+(s.k>0||s.e?0:v))*u/2,y0=400;let o='';
   if(s.k<=0&&!s.e)o+=X.p([[x0,y0],[x0+a*u,y0],[x0+(a+v)*u,y0-h*u],[x0+v*u,y0-h*u]],'fb2 si w4')+X.l(x0+v*u,y0,x0+v*u,y0-h*u,'si w2 da')+X.rw(x0+v*u,y0,0,PI/2,13)+X.z(x0+v*u+34,y0-h*u/2+8,`${h} cm`,22)+X.z(x0+(a+v*.5)/2*u+44,y0-h*u*.2+8,`${A} cm²`,28)+X.t(x0+a*u/2,y0+34,'a = ?',24,'tr');
   else{const p=n*h;o+=X.r(x0,y0-h*u,n*u,h*u,'fw')+kasten(Math.min(s.k,p),n,x0,y0,u)+X.r(x0,y0-h*u,n*u,h*u,'f0 si w4')+X.t(x0+n*u/2,y0+34,`${Z(n)} cm`,24)+X.t(x0-14,y0-h*u/2+8,`${h}`,24,'','end');if(s.e&&p!=A)o+=zaehl(380,y0-h*u-24,p>A?`${Z(p-A)} Plätze bleiben leer`:`${Z(A-p)} Kästchen bleiben übrig`,'tr')}return o},
  async spiel(B,n){n=Math.min(n,300);Object.assign(B.s,{n,k:.001});await B.go({k:Math.min(A,n*h)},900);B.s.e=1;B.neu()},
  nein:n=>`${h} Reihen zu je ${Z(n)}, das sind ${Z(n*h)}. ${n*h>A?'So viele Kästchen gibt es gar nicht.':'Es sind aber '+A+'.'}${n==A-h?' Abziehen hilft hier nicht.':n==A*h?' Mal genommen statt geteilt.':''}`,
  gut:`${A} : ${h} = ${a}. Rückwärts gerechnet, denn ${mal(a,h)} = ${A}.`,
  weg:[[`Die Formel ist dieselbe: a · ${h} = ${A}.`,B=>Object.assign(B.s,{k:0,e:0,n:a})],[`${h} Reihen, zusammen ${A} Kästchen. In jede Reihe kommen ${A} : ${h} = ${a}.`,B=>{B.s.n=a;return B.go({k:A},1300)}]]}}
function aMass(){const d=wahl([2,3,4,2.500,1.500,3.500,5]),A=d*100;
 return{art:'Flächenmaße',q:`<b>${Z(d)} dm²</b> sind wie viele Quadratzentimeter?`,einh:'cm²',loes:A,w:760,h:460,st:()=>({k:0,n:0,e:0}),
  draw(s){const pl=Math.ceil(d),g=Math.min(270,(700-(pl-1)*16)/pl),x0=380-(pl*g+(pl-1)*16)/2,y0=230+g/2+40;let o='';for(let i=0;i<pl;i++){const m=Math.min(1,d-i),x=x0+i*(g+16);o+=X.r(x,y0-g*m,g,g*m,'fw')+kasten(kl(s.k-i*100,0,100*m),10,x,y0,g/10)+X.r(x,y0-g*m,g,g*m,'f0 si w4')+X.t(x+g/2,y0+30,m<1?'½ dm²':'1 dm²',21)}if(s.e&&s.n!=A)o+=zaehl(380,y0-g-26,s.n<A?`${Z(A-s.n)} fehlen`:`${Z(s.n-A)} zu viel, das wären noch ${Z((s.n-A)/100)} Platten`,'tr');return o},
  async spiel(B,n){B.s.n=n;await B.go({k:Math.min(n,A)},1300);B.s.e=1;B.neu()},
  nein:n=>n==d*10?'Mal 10 gilt für Längen. So füllst du höchstens eine halbe Platte.':n==d*1000?'Mal 1000 wäre es bei Würfeln.':'Auf eine Platte passen zehn Reihen zu je zehn.',
  gut:`${Z(d)} · 100 = ${Z(A)}. Bei Flächen immer mal 100.`,
  weg:[['Eine Platte ist 10 cm lang und 10 cm breit.',B=>Object.assign(B.s,{k:0,e:0})],['Zehn Reihen zu je zehn: 1 dm² = 100 cm².',B=>B.go({k:100},1100)],[`Bei ${Z(d)} Platten sind das ${Z(d)} · 100 = ${Z(A)}.`,B=>{B.s.n=A;return B.go({k:A},1100)}]]}}
function aTemp(){const w=Math.random()<.5,s0=w?-ri(3,9):ri(2,7),p=w?ri(-s0+2,-s0+9):-ri(s0+3,s0+9),z=s0+p,u=17,X0=380,xx=n=>X0+n*u;
 return{alt:1,her:'Saal 1, Ganze Zahlen',art:'Ganze Zahlen',q:w?`Um sechs Uhr früh hat es <b>${Z(s0)} °C</b>. Bis Mittag wird es um <b>${p} °C</b> wärmer. Wie viel Grad hat es dann?`:`Am Abend hat es <b>${s0} °C</b>. In der Nacht wird es um <b>${-p} °C</b> kälter. Wie viel Grad hat es dann?`,einh:'°C',minus:1,loes:z,w:760,h:460,st:()=>({p:0,n:null,e:0}),
  draw(s){const y=300;let o=X.w(`M22 ${y}H738M738 ${y}l-13-8M738 ${y}l-13 8M22 ${y}l13-8M22 ${y}l13 8`,'f0 si w4 lc');for(let i=-20;i<=20;i++)o+=X.l(xx(i),y-(i%5?6:11),xx(i),y+(i%5?6:11),'si w2')+(i%5?'':X.t(xx(i),y+38,Z(i),22,i?'':'tr'));
   const e=s0+s.p,sch=Math.sign(p);let d='';for(let i=0;i<Math.abs(s.p)-1e-6;i++){const m=Math.min(1,Math.abs(s.p)-i),a=xx(s0+sch*i),c=xx(s0+sch*(i+m));d+=`M${rd(a,1)} ${y-8}Q${rd((a+c)/2,1)} ${y-42} ${rd(c,1)} ${y-8}`}o+=X.w(d,'f0 sb w4 lc');
   if(s.n!=null){const q=kl(s.n,-21,21);o+=X.l(xx(q),y,xx(q),y-128,'sr w4')+X.w(`M${xx(q)} ${y-128}h${q>14?-74:74}v34h${q>14?74:-74}z`,'fr2 sr w2')+X.t(xx(q)+(q>14?-37:37),y-104,Z(s.n),23,'tr')+X.t(xx(q)+(q>14?-37:37),y-140,'deine Antwort',16,'tr')}
   const huepf=Math.abs((s.p%1))*4*(1-Math.abs(s.p%1))*16;return o+X.c(xx(s0),y,8,'fi')+`<svg x="${rd(xx(e)-36,1)}" y="${rd(y-70-huepf,1)}" width="74" height="64" viewBox="0 0 150 130">${elster('').replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`},
  async spiel(B,n){B.s.n=n;B.neu();await warte(300);await B.go({p},kl(Math.abs(p)*130,700,1900));B.s.e=1;B.neu()},
  nein:n=>n==-z?'Die Zahl stimmt, das Vorzeichen nicht. Schau, auf welcher Seite der Null ich gelandet bin.':n==s0-p?`In die falsche Richtung. ${w?'Wärmer heißt nach rechts.':'Kälter heißt nach links.'}`:`Ich bin von ${Z(s0)} aus ${Math.abs(p)} Schritte nach ${w?'rechts':'links'} gehüpft. Zähl mit.`,
  gut:`${Z(s0)} ${p>0?'+':'−'} ${Math.abs(p)} = ${Z(z)}. Gelandet, wo du gesagt hast.`,
  weg:[[`Start bei ${Z(s0)}. ${w?'Wärmer: nach rechts.':'Kälter: nach links.'}`,B=>Object.assign(B.s,{p:0,n:null})],[`Bis zur Null sind es ${Math.abs(s0)} Schritte.`,B=>B.go({p:-s0},900)],[`Bleiben noch ${Math.abs(p)-Math.abs(s0)}. Also ${Z(z)} °C.`,B=>B.go({p},900)]]}}
function aProz(){const p=wahl([50,25,20,10]),k=100/p,W=ri(3,12),G=W*k;
 return{alt:1,her:'Prozent, 2. Klasse',art:'Prozent',q:`Ferdl hat <b>${G} €</b> gespart. <b>${p} %</b> davon gibt er für Honig aus. Wie viel Euro sind das?`,einh:'€',loes:W,w:760,h:460,st:()=>({i:0,n:W,e:0}),
  draw(s){const x=50,B=660,u=B/G,y=130;let o=X.r(x,y,B,64,'fw si w4')+X.t(x+B/2,y+42,`${G} €`,30)+X.t(x+B/2,y-16,'100 %',22,'ts');const m=Math.min(s.n,G*1.500);for(let i=0;i<Math.floor(s.i+1e-6);i++){const a=x+i*m*u,b=Math.min(m*u,738-a);if(b<=0)break;const ueb=a+b-(x+B);o+=X.r(a,y+96,b,58,'si w2',`fill="${i%2?'#fbd666':'#f2a63a'}"`);if(ueb>1)o+=X.r(Math.max(a,x+B),y+96,Math.min(ueb,b),58,'','fill="#e8695f" opacity=".85"');if(b>44)o+=X.t(a+b/2,y+134,Z(s.n),22)}
   o+=X.l(x+B,y-6,x+B,y+168,'sr w2 da');if(s.e&&s.n!=W)o+=zaehl(380,y+206,s.n*k<G?`${k} Stücke reichen nur bis ${Z(s.n*k)} €`:`${k} Stücke sind ${Z(s.n*k)} €, zu viel`,'tr');return o},
  async spiel(B,n){B.s.n=n;B.s.i=0;await B.go({i:k},1500);B.s.e=1;B.neu()},
  nein:n=>n==p?`${p} % sind nicht ${p} €. Prozent sagt, welcher Teil gemeint ist.`:n==G-W?'Das bleibt ihm übrig. Gefragt ist, was er ausgibt.':`${p} % sind der ${k}. Teil. ${k} gleiche Stücke müssen genau ${G} € ergeben.`,
  gut:`${G} : ${k} = ${W}. Die ${k} Stücke gehen sich genau aus.`,
  weg:[[`${p} % passen ${k}-mal in 100 %.`,B=>Object.assign(B.s,{i:0,e:0,n:W})],[`Also teilen: ${G} : ${k} = ${W} €.`,B=>{B.s.n=W;return B.go({i:k},1300)}]]}}
function aGl(){const x=ri(3,9),a=ri(2,4),b=ri(2,9),c=a*x+b;
 return{alt:1,her:'Saal 5, Gleichungen',art:'Gleichung',q:`Die Waage ist im Gleichgewicht: <b>${a} · x + ${b} = ${c}</b>. Wie groß ist x?`,vor:'x =',loes:x,w:760,h:460,st:()=>({w:0,n:null}),
  draw(s){const f=s.w*PI/180,L=236,px=380,py=138,l=[px-L*Math.cos(f),py+L*Math.sin(f)],r=[px+L*Math.cos(f),py-L*Math.sin(f)];let o=X.w('M348 420h64l-20-28V138h-24v254z','fa si w2')+X.l(...l,...r,'si','stroke-width="13" stroke-linecap="round"')+X.l(...l,...r,'sy','stroke-width="7" stroke-linecap="round"')+X.c(px,py,13,'fy si w4');
   const sch=([x0,y0],br)=>X.w(`M${rd(x0,1)} ${rd(y0,1)}L${rd(x0-br/2,1)} ${rd(y0+140,1)}M${rd(x0,1)} ${rd(y0,1)}L${rd(x0+br/2,1)} ${rd(y0+140,1)}`,'f0 ss w2')+X.w(`M${rd(x0-br/2-10,1)} ${rd(y0+140,1)}h${br+20}q-10 24-34 24h${-br+48}q-24 0-34-24z`,'fm si w2');
   const br=a*48+58;o+=sch(l,br)+sch(r,120);for(let i=0;i<a;i++)o+=X.r(l[0]-br/2+i*48+3,l[1]+97,43,43,'fb2 si w2')+X.t(l[0]-br/2+i*48+24.500,l[1]+127,s.n==null?'x':Z(s.n),s.n!=null&&String(s.n).length>2?16:24,s.n==null?'':'tr');
   o+=X.w(`M${rd(l[0]+br/2-50,1)} ${rd(l[1]+140,1)}l7-40h34l7 40z`,'fg2 si w2')+X.t(l[0]+br/2-26,l[1]+130,b,21)+X.w(`M${rd(r[0]-46,1)} ${rd(r[1]+140,1)}l12-62h68l12 62z`,'fg2 si w2')+X.t(r[0],r[1]+122,c,28);if(s.n!=null)o+=X.z(l[0],l[1]+198,Z(a*s.n+b),26,a*s.n+b==c?'tg':'tr')+X.z(r[0],r[1]+198,c,26);return o},
  async spiel(B,n){B.s.n=n;const d=a*n+b-c;await B.go({w:0},200);await B.go({w:kl(d*1.700,-15,15)},900);if(d){await B.go({w:kl(d*1.700,-15,15)*.8},220);await B.go({w:kl(d*1.700,-15,15)},220)}},
  nein:n=>n==c-b?`Das sind alle ${a} x zusammen. Wie groß ist eines?`:Math.abs(n-(c+b)/a)<.01?`Die ${b} müssen weg, nicht dazu.`:`${mal(a,n)} + ${b} = ${Z(a*n+b)}. Rechts liegen aber ${c}.`,
  gut:`Die Waage bleibt stehen: ${mal(a,x)} + ${b} = ${c}.`,
  weg:[[`Auf beiden Seiten ${b} wegnehmen: ${a} · x = ${c-b}.`,B=>Object.assign(B.s,{w:0,n:null})],[`${c-b} auf ${a} Kisten aufteilen: x = ${x}.`,B=>{B.s.n=x;return B.go({w:0},300)}]]}}

let RU=null;
const ART_={Parallelogramm:aPar,Dreieck:aDrei,'Seite gesucht':aLang,'Flächenmaße':aMass,'Ganze Zahlen':aTemp,Prozent:aProz,Gleichung:aGl};
function neueRunde(){let L;const N=[aPar(),aDrei(),aLang(),aMass(),wahl([aPar,aDrei])()],A=[aTemp(),aProz(),aGl()];do L=misch([...N,...A]);while(L[0].alt||L.some((t,i)=>i&&(t.art==L[i-1].art||t.alt&&L[i-1].alt)));return{L,n:0,erg:[]}}
function vRunde(){if(!RU||RU.n>=RU.L.length)RU=neueRunde();
 const kett=()=>`<div class="kett" aria-label="Aufgabe ${RU.n+1} von ${RU.L.length}">${RU.L.map((_,i)=>`<i class="${RU.erg[i]==0?'an':RU.erg[i]?'halb':''} ${i==RU.n?'on':''}"></i>`).join('')}</div>`;
 const v=uSicht('runde','<div class="q"></div><div class="svgw"></div><div class="eing"></div><div class="tast_"></div>',kett());let B=null;beimGehen(()=>B&&B.ende());
 const auf=()=>{const T=RU.L[RU.n];let vers=0;$('.kett',v).outerHTML=kett();$('.q',v).innerHTML=T.q;B&&B.ende();B=buehne($('.svgw',v),{...T,st:T.st()});
  const A=antwort(v,{...T,komma:T.minus?0:1,ok:pruef});
  sprich(v,RU.n==0&&RU.basis!=null?'Dieselben Arten wie die, die gehakt haben, mit neuen Zahlen.':RU.n==0?'Acht Aufgaben, bunt gemischt: Ein paar sind von früher. <b>Welche, verrate ich nicht.</b> Überleg jedes Mal zuerst, was zu tun ist. Das ist mühsamer, und genau darum bleibt es hängen.':RU.n==4&&RU.L.length==8?'Halbzeit. Ich spiele jede Antwort aus, auch die falschen.':wahl(['Und jetzt? Was ist hier zu tun?','Lies genau. Welche Angaben brauchst du?','Schau zuerst, dann rechne.']));
  async function pruef(n){A.sperr(true);Object.assign(B.s,T.st());B.neu();await T.spiel(B,n);if(!v.isConnected)return;const ok=Math.abs(n-T.loes)<.005;A.mark(ok?'r':'f');
   if(ok)return fertig(vers,T.gut,'ja');vers++;
   A.knopf('Noch einmal',()=>{Object.assign(B.s,T.st());B.neu();A.leer();sprich(v,'Neuer Versuch. Was änderst du?')});sprich(v,T.nein(n),'nein',[['Lösungsweg',()=>loesung(0)]])}
  function fertig(e,t,m){RU.erg[RU.n]=e;$('.kett',v).outerHTML=kett();sprich(v,`<span>${t}</span>${T.alt?`<small>Das war von früher: ${T.her}</small>`:''}`,m);A.knopf(RU.n<RU.L.length-1?'Nächste Aufgabe':'Zur Auswertung',weiter)}
  async function loesung(i){A.sperr(true);const[t,f]=T.weg[i];if(i==0)Object.assign(B.s,T.st());sprich(v,`<small>Lösungsweg, Schritt ${i+1} von ${T.weg.length}</small><span>${t}</span>`);A.knopf(i<T.weg.length-1?'Nächster Schritt':'Verstanden',()=>i<T.weg.length-1?loesung(i+1):fertig(3,`Die Antwort ist ${Z(T.loes)}${T.einh?' '+T.einh:''}. Beim nächsten Mal hast du es.`,''));const p=f(B);if(p&&p.then)await p;B.neu()}};
 const weiter=()=>{RU.n++;RU.n<RU.L.length?auf():ende()};
 const ende=()=>{const gu=RU.erg.filter(e=>e==0).length,zweit=RU.basis!=null,g=gu+(RU.basis||0),reicht=g>=5,neu=reicht&&lampeAn('runde'),OF=RU.L.filter((T,i)=>RU.erg[i]),NS=[...new Set(RU.L.filter((T,i)=>RU.erg[i]&&!T.alt).map(T=>T.art=='Flächenmaße'?5:3))];$('.kett',v).remove();TASTE=null;const t=$('.tafel',v);t.classList.add('ende');t.innerHTML=`<h1>${zweit?`${gu} von ${RU.L.length} nachgeholt, zusammen ${g} von 8`:`${g} von 8 gleich beim ersten Mal`}</h1><p>So war gemischt. Vorher stand nirgends dabei, was zu tun ist. In der Schularbeit auch nicht.</p><ul class="auswt">${RU.L.map((T,i)=>`<li><i class="${RU.erg[i]==0?'an':''}">${I.birne}</i><span style="all:unset">${T.q.replace(/<[^>]+>/g,'')}</span><span class="${T.alt?'alt':''}">${T.alt?'von früher: '+T.her:T.art}</span></li>`).join('')}</ul>${NS.length?`<div class="reihe"><b>Da hat es gehakt:</b>${NS.map(n=>`<button class="btn hell" data-hin="lernen-${n}">Station ${n}: ${ST[n-1].t}</button>`).join('')}</div>`:''}<div class="reihe">${OF.length?'<button class="btn v gr" data-offen>Nur die noch einmal</button>':''}<button class="btn ${OF.length?'hell':'v'} gr" data-nochmal>Neue Runde</button><button class="btn hell gr" data-hin="ueben">Zu den Übungen</button></div>`;
  sprich(v,neu?'Schau hinauf: eine Lampe mehr im Saal.':reicht?'Runde geschafft.':`Für die Lampe brauchst du 5 von 8. ${OF.length?'Hol dir nur die, die gehakt haben.':''}`,reicht?'ja':'');$('[data-nochmal]',v).onclick=()=>{RU=null;vRunde()};
  const o=$('[data-offen]',v);if(o)o.onclick=()=>{RU={L:OF.map(T=>ART_[T.art]()),n:0,erg:[],basis:g};vRunde()}};
 auf()}

/* ===== Eins ändert sich: geordnete Reihe mit Erwartung ===== */
function vReihe(){const a=wahl([6,8]),h=wahl([4,6]),T={g:'gleich groß',h:'halb so groß',d:'doppelt so groß',v:'viermal so groß'},E=['h','g','d','v'],u=33;
 const L=[{a,h,v:0,t:'Ein Rechteck zum Anfangen.'},{a,h,v:3,e:'g',t:'Das Rechteck wird schief gedrückt, die Höhe bleibt.',k:'schief gedrückt',n:'Beide haben dieselbe Grundseite und dieselbe Höhe.'},{a:a/2,h,v:3,e:'h',t:'Die Grundseite wird halb so lang.',k:'Grundseite halbiert',n:'In jede Reihe passt nur noch die Hälfte.'},{a:a/2,h:h/2,v:1.500,e:'h',t:'Jetzt wird auch die Höhe halbiert.',k:'Höhe halbiert',n:'Halb so viele Reihen, halb so viel Fläche.'},{a,h,v:3,e:'v',t:'Alle Längen werden verdoppelt.',k:'alle Längen verdoppelt',n:'Doppelt so lange Reihen und doppelt so viele davon: zweimal zwei.'},{a,h,v:3,d:1,e:'h',t:'Ferdl schneidet es durch. Es bleibt ein Dreieck.',k:'ein Dreieck daraus',n:'Aus einem Parallelogramm werden zwei gleiche Dreiecke.'},{a,h,v:a+4,d:1,e:'g',t:'Die Spitze wandert weit hinaus, die Höhe bleibt.',k:'Spitze hinausgezogen',n:'Grundseite und Höhe sind dieselben geblieben. Alles andere ist egal.'}].map(q=>({...q,A:q.a*q.h/(q.d?2:1)}));
 const v=uSicht('reihe','<div class="q"></div><div class="svgw"></div><div class="eing"></div><div class="tast_"></div>','','<ul class="kette_"></ul>');let i=0,treff=0;
 const P=(q,x,y,m)=>[[0,0],[q.a,0],...(q.d?[[q.v,q.h]]:[[q.a+q.v,q.h],[q.v,q.h]])].map(([p,r])=>[x+p*m,y-r*m]),x0=170,y0=286;
 const B=buehne($('.svgw',v),{w:760,h:340,st:{a,h,v:0,d:0,k:0,n:0,e:0,g:null,zeig:1},draw(s){const q=L[i];let o=X.netz(38,y0+u*1,21,9,u);if(s.g)o+=X.p(P(s.g,x0,y0,u),'f0 ss w2 da');
   if(s.k<=0){const F=[[0,0],[s.a,0],...(s.d>.01?[[s.a+s.v-s.a*s.d,s.h],[s.v,s.h]]:[[s.a+s.v,s.h],[s.v,s.h]])].map(([p,r])=>[x0+p*u,y0-r*u]);o+=X.p(F,(s.d>.5?'fy':'fb2')+' si w4');const f=x0+s.v*u;if(s.v>s.a+.01)o+=X.l(x0+s.a*u,y0,f,y0,'ss w2 da');o+=X.l(f,y0,f,y0-s.h*u,'sr w4 da');if(s.zeig)o+=X.z(f+(s.v>s.a?28:26),y0-s.h*u/2+8,Z(q.h),24,'tr')+X.z(x0+s.a*u/2,y0+30,Z(q.a),24)}
   else{const H=q.d?q.h/2:q.h;o+=X.p(P(q,x0,y0,u),'f0 ss w2 da')+X.r(x0,y0-H*u,q.a*u,H*u,'fw')+kasten(Math.min(s.k,q.A),q.a,x0,y0,u)+kasten(s.k-q.A,q.a,x0,y0-H*u,u,1,8-H)+X.r(x0,y0-H*u,q.a*u,H*u,'f0 si w4');if(s.e&&s.n!=q.A)o+=zaehl(x0+q.a*u+110,y0-40,s.n<q.A?`${Z(q.A-s.n)} fehlen`:`${Z(s.n-q.A)} zu viel`,'tr')}return o}});beimGehen(()=>B.ende());
 const mini=q=>{const w=(q.d?Math.max(q.a,q.v):q.a+q.v),m=Math.min(58/w,34/q.h);return`<svg viewBox="0 0 66 42">${X.p(P(q,33-w*m/2,21+q.h*m/2,m),(q.d?'fy':'fb2')+' si w2')}</svg>`},rech=q=>`${mal(q.a,q.h)}${q.d?' : 2':''} = ${Z(q.A)}`;
 const auf=async()=>{const q=L[i],vor=L[i-1];$('.eing',v).innerHTML='';$('.tast_',v).innerHTML='';TASTE=null;$('.q',v).innerHTML=`<b>${i+1}.</b> ${q.t}`;
  if(!vor){sprich(v,'Es ändert sich jedes Mal nur <b>eine Sache</b>. Rechne nicht sofort los, sondern überleg zuerst, was das mit der Fläche macht.');return zahl()}
  Object.assign(B.s,{g:vor,k:0,e:0,zeig:0});await B.go({a:q.a,h:q.h,v:q.v,d:q.d||0},1000);B.s.zeig=1;B.neu();if(!v.isConnected)return;sprich(v,'Was erwartest du?');
  $('.eing',v).innerHTML=`<div class="wahl">${E.map(e=>`<button class="kart pa" style="--pf:var(--c)" data-e="${e}">${T[e]}</button>`).join('')}</div>`;$$('[data-e]',v).forEach(b=>b.onclick=()=>{q.mein=b.dataset.e;sprich(v,`Du erwartest: <b>${T[q.mein]}</b>. Jetzt rechne nach.`);zahl()})};
 const zahl=()=>{const q=L[i],A=antwort(v,{vor:'A =',einh:'Kästchen',okT:'Prüfen',ok:async n=>{A.sperr(true);const ok=Math.abs(n-q.A)<.005;Object.assign(B.s,{n,k:0,e:0,zeig:0});if(!q.d)await B.go({v:0},q.v?550:1);await B.go({k:n},kl(n*16,400,1200));B.s.e=1;B.neu();if(!v.isConnected)return;A.mark(ok?'r':'f');
   if(!ok)return sprich(v,q.d&&n==q.a*q.h?'Genau doppelt so viel. Es ist aber ein Dreieck.':`Grundseite ${Z(q.a)}, Höhe ${Z(q.h)}. ${q.d?'Und dann noch etwas.':'Wie viele Reihen, wie viele Kästchen in jeder?'}`,(A.knopf('Noch einmal',()=>{Object.assign(B.s,{k:0,e:0,v:q.v,zeig:1});B.neu();A.leer()}),'nein'));
   $('.kette_',v).insertAdjacentHTML('beforeend',`<li class="pa">${mini(q)}<span>${rech(q)}<small>${i?q.k:'Anfang'}</small></span></li>`);$('.kette_',v).lastChild.scrollIntoView({block:'nearest',inline:'nearest'});
   const g=q.mein==q.e;if(i&&g)treff++;sprich(v,!i?`${rech(q)}. Von hier aus geht es los.`:g?`Wie erwartet: ${T[q.e]}. ${q.n}`:`Du hast „${T[q.mein]}“ erwartet, es ist <b>${T[q.e]}</b>. ${q.n}`,!i||g?'ja':'');A.knopf(i<L.length-1?'Was ändert sich jetzt?':'Zum Überblick',()=>{Object.assign(B.s,{k:0,e:0,v:q.v});++i<L.length?auf():ende()})}})};
 const ende=()=>{const neu=lampeAn('reihe');TASTE=null;B.ende();$('.kette_',v).remove();$('.tafel',v).classList.add('ende');$('.tafel',v).innerHTML=`<h1>${treff} von 6 richtig erwartet</h1><ul class="auswt">${L.slice(1).map(q=>`<li style="grid-template-columns:66px 1fr auto">${mini(q).replace('<svg','<svg width="66" height="42"')}<span style="all:unset">${q.k[0].toUpperCase()+q.k.slice(1)}</span><span class="${q.mein==q.e?'':'alt'}">${T[q.e]}${q.mein==q.e?'':`, du: ${T[q.mein]}`}</span></li>`).join('')}</ul><p>Nur zwei Dinge haben die Fläche nicht verändert: schief drücken und die Spitze verschieben. Beide Male blieb die Höhe gleich.</p><div class="reihe"><button class="btn v gr" data-nochmal>Neue Reihe</button><button class="btn hell gr" data-hin="ueben">Zu den Übungen</button></div>`;sprich(v,neu?'Schau hinauf: eine Lampe mehr im Saal.':'Fertig.','ja');$('[data-nochmal]',v).onclick=vReihe};
 auf()}

/* Übersicht */
function vUeben(id){const u=UEB.find(q=>q.id==id);if(u)return u.f();const n=lampen();
 sicht('nachtv',`${kopfU('Üben','start')}<div class="pan pa"><h1>${n==6?'Der Wabensaal leuchtet':'Nachtschicht im Wabensaal'}</h1><p>${n==0?'Es ist finster. Jede geschaffte Übung knipst eine Lampe an.':n<6?`${n} von 6 Lampen ${n==1?'brennt':'brennen'}. Such dir aus, was als Nächstes kommt.`:'Alle sechs Lampen brennen. Die Aufgaben sind jedes Mal neu.'}</p><div class="ls">${UEB.map(u=>`<button class="pa" data-hin="ueben-${u.id}"><i class="${D.l[u.id]?'an':''}" style="width:42px;height:40px">${I.birne}</i><span>${u.t}<small>${u.k}</small></span></button>`).join('')}</div><div class="reihe"><button class="btn gelb" data-hin="lernen">Zum Lernen</button>${n?'<button class="btn hell" data-aus>Lampen ausschalten</button>':''}</div></div>`);
 const a=$('[data-aus]');if(a)a.onclick=()=>{D.l={};sichern();vUeben('')}}
