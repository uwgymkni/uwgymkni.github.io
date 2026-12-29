/* Zeichenwerkzeug für die Werkstatt und den Wabensaal: SVG-Bausteine (X), Bühne mit Griffen, Zifferntasten, Antwortfeld.
   Aussehen: Klassen wie fb2, si, w4 stehen in stil.css der jeweiligen Seite */
'use strict';
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const PI=Math.PI,ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),wahl=a=>a[ri(0,a.length-1)],
 misch=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a},
 kl=(x,a,b)=>Math.min(b,Math.max(a,x)),rd=(x,n=0)=>Math.round(x*10**n)/10**n,
 Z=(n,st=2)=>{if(typeof n!='number')return n;const[g,k]=String(rd(Math.abs(n),st)).split('.');return(rd(n,st)<0?'−':'')+(g.length>4?g.replace(/\B(?=(\d{3})+$)/g,'\u2009'):g)+(k?','+k:'')},
 warte=ms=>new Promise(r=>setTimeout(r,ms)),ruhig=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;

/* Zeichen */
const IC=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I={li:IC('<path d="M15 5l-7 7 7 7"/>'),re:IC('<path d="M9 5l7 7-7 7"/>'),haus:IC('<path d="M5 20V9l7-5 7 5v11zM10 20v-6h4v6"/>'),stift:IC('<path d="M4 20l1-5L16 4l4 4L9 19z"/>'),voll:IC('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'),x:IC('<path d="M6 6l12 12M18 6L6 18"/>'),ok:IC('<path d="M5 13l4.500 4.500L19 7"/>'),neu:IC('<path d="M19 12a7 7 0 1 1-2.300-5.200M19 4v4.500h-4.500"/>'),
 birne:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-4 12.700V17h8v-2.300A7 7 0 0 0 12 2z" fill="currentColor"/><path d="M8.500 19h7M10 22h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 loesch:IC('<path d="M9 6h11v12H9l-6-6zM12.500 9.500l5 5M17.500 9.500l-5 5"/>')};
/* SVG-Bausteine. TF hebt kleine Schrift auf schmalen Geräten an */
let TF=1;
const X={
 l:(a,b,c,d,k,e='')=>`<line x1="${rd(a,1)}" y1="${rd(b,1)}" x2="${rd(c,1)}" y2="${rd(d,1)}" class="${k}" ${e}/>`,
 p:(P,k,e='')=>`<polygon points="${P.map(p=>rd(p[0],1)+','+rd(p[1],1)).join(' ')}" class="${k}" ${e}/>`,
 w:(d,k,e='')=>`<path d="${d}" class="${k}" ${e}/>`,
 c:(x,y,r,k,e='')=>`<circle cx="${rd(x,1)}" cy="${rd(y,1)}" r="${r}" class="${k}" ${e}/>`,
 r:(x,y,w,h,k,e='')=>`<rect x="${rd(x,1)}" y="${rd(y,1)}" width="${rd(Math.max(0,w),1)}" height="${rd(Math.max(0,h),1)}" class="${k}" ${e}/>`,
 t:(x,y,s,g=24,k='',an='middle',e='')=>`<text x="${rd(x,1)}" y="${rd(y,1)}" font-size="${rd(Math.max(g,13.500/TF),1)}" text-anchor="${an}" class="${k}" ${e}>${s}</text>`,
 /* Zahl auf weißem Zettel, damit sie über Linien lesbar bleibt */
 z:(x,y,s,g=22,k='',e='')=>{g=Math.max(g,13.500/TF);const b=String(s).replace(/<[^>]+>/g,'').length*g*.58+g*.6;return`<g ${e}>${X.r(x-b/2,y-g*.98,b,g*1.34,'fw zet')}${X.t(x,y,s,g,k)}</g>`},
 /* gelber Griff mit großer Trefffläche */
 g:(x,y,n,titel='Griff')=>{const f=Math.max(1,.62/TF),c=(r,dx,dy,e)=>`<circle cx="${rd(x+dx*f,1)}" cy="${rd(y+dy*f,1)}" r="${rd(r*f,1)}" ${e}/>`;return`<g class="griff" data-h="${n}" tabindex="0" role="button" aria-label="${titel}: ziehen oder Pfeiltasten">${c(Math.max(38,24/TF/f),0,0,'fill="transparent"')}${c(21,2,4,'fill="#13202e33"')}${c(20,0,0,'class="fy si w4"')}${c(5,0,0,'class="fi"')}</g>`},
 rw:(x,y,w1,w2,r=16)=>{const a=[x+r*Math.cos(w1),y-r*Math.sin(w1)],c=[x+r*Math.cos(w2),y-r*Math.sin(w2)],b=[a[0]+c[0]-x,a[1]+c[1]-y];return X.w(`M${rd(a[0],1)} ${rd(a[1],1)}L${rd(b[0],1)} ${rd(b[1],1)}L${rd(c[0],1)} ${rd(c[1],1)}`,'f0 sr w2')},
 netz:(x,y,n,m,u,k='ne w1')=>{let o='';for(let i=0;i<=n;i++)o+=`M${rd(x+i*u,1)} ${y}v${-m*u}`;for(let j=0;j<=m;j++)o+=`M${x} ${rd(y-j*u,1)}h${n*u}`;return X.w(o,'f0 '+k)},
 /* Holzlatte mit Maserung */
 latte:(a,b,c,d,f='h',br=20)=>{const F={h:['#6d4112','#cf9048','#a8692a'],a:['#1d4c98','#4b86e0','#2f6fd6'],b:['#0c5c49','#35b28d','#1f9d7a'],r:['#8d2a20','#ea6a60','#d93a30']}[f],L=Math.hypot(c-a,d-b)||1,ux=(c-a)/L,uy=(d-b)/L,q=(t,o)=>`${rd(a+ux*t-uy*o,1)} ${rd(b+uy*t+ux*o,1)}`;return`<path d="M${q(0,0)}L${q(L,0)}" stroke="${F[0]}" stroke-width="${br+4}" stroke-linecap="round"/><path d="M${q(0,0)}L${q(L,0)}" stroke="${F[1]}" stroke-width="${br}" stroke-linecap="round"/><path d="M${q(L*.06,-br*.2)}L${q(L*.42,-br*.24)}M${q(L*.5,-br*.16)}L${q(L*.94,-br*.22)}M${q(L*.14,br*.12)}L${q(L*.66,br*.16)}M${q(L*.74,br*.22)}L${q(L*.9,br*.2)}" stroke="${F[2]}" stroke-width="2" stroke-linecap="round" fill="none"/>`},
 schraube:(x,y,w=.6)=>`<circle cx="${rd(x,1)}" cy="${rd(y,1)}" r="8.500" fill="#e9eef2" stroke="#13202e" stroke-width="2.500"/><path d="M${rd(x-5*Math.cos(w),1)} ${rd(y-5*Math.sin(w),1)}L${rd(x+5*Math.cos(w),1)} ${rd(y+5*Math.sin(w),1)}" stroke="#13202e" stroke-width="2.500"/>`
};
const DEFS=`<pattern id="wabe" width="31.180" height="54" patternUnits="userSpaceOnUse"><rect width="31.180" height="54" fill="#f9bf3b"/><path d="M15.590 0V9L0 18v18l15.590 9v9M15.590 9l15.590 9v18l-15.590 9M0 18v0M31.180 18v18" fill="none" stroke="#dd9211" stroke-width="2.400"/><path d="M3 20l12.500-7.200" stroke="#ffe08a" stroke-width="2.400" stroke-linecap="round"/></pattern><linearGradient id="glas" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".22" stop-color="#fff" stop-opacity=".1"/><stop offset=".8" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".45"/></linearGradient>`;
/* Bruch in Schrift */
const bru=(a,b)=>`<span class="bru"><i>${a}</i><i>${b}</i></span>`;

/* Bühne: zeichnet s neu, zieht Griffe (data-h), meldet Antippen (data-t) */
function buehne(host,o){
 host.innerHTML=`<svg viewBox="0 0 ${o.w} ${o.h}" preserveAspectRatio="xMidYMid meet"><defs>${DEFS}</defs><g></g></svg>`;
 const svg=host.firstElementChild,g=svg.lastElementChild;let zug=null,lauf=0,tot=false;
 const B={s:o.st,svg,o,frei:true,
  mass(){const r=host.getBoundingClientRect(),v=svg.viewBox.baseVal;return Math.min(r.width/v.width,r.height/v.height)||1},
  neu(){if(tot)return;TF=B.mass();const f=document.activeElement?.dataset?.h;g.innerHTML=o.draw(B.s,B);if(f)$(`[data-h="${f}"]`,g)?.focus({preventScroll:true});o.nach&&o.nach(B.s,B)},
  /* Werte weich verändern; liefert ein Versprechen, das am Ende eingelöst wird */
  go(z,ms=700){const id=++lauf,von={},ziel={};for(const k in z)if(typeof z[k]=='number'&&typeof B.s[k]=='number'){von[k]=B.s[k];ziel[k]=z[k]}else B.s[k]=z[k];
   if(ruhig())ms=Math.min(ms,1);
   return new Promise(fertig=>{const t0=performance.now();const f=t=>{if(tot||id!=lauf)return fertig(false);const p=kl((t-t0)/ms,0,1),e=p<.5?2*p*p:1-2*(1-p)*(1-p);for(const k in ziel)B.s[k]=von[k]+(ziel[k]-von[k])*e;if(p>=1)for(const k in ziel)B.s[k]=ziel[k];B.neu();p<1?requestAnimationFrame(f):fertig(true)};requestAnimationFrame(f)})},
  halt(){lauf++},ende(){tot=true;ro.disconnect()},
  /* nach dem Loslassen */
  los(n){o.los&&o.los(B.s,n,B);B.neu();B.meld&&B.meld()}};
 const punkt=e=>{const m=svg.getScreenCTM().inverse(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);return[p.x,p.y]};
 svg.addEventListener('pointerdown',e=>{if(!B.frei||zug)return;const h=e.target.closest('[data-h]'),t=e.target.closest('[data-t]');if(!h&&!t)return;const[x,y]=punkt(e);B.halt();
  zug={n:h?h.dataset.h:'',t:t?t.dataset.t:'',id:e.pointerId,x,y,weit:0};if(h){try{svg.setPointerCapture(e.pointerId)}catch(_){}svg.classList.add('zieht');o.fass&&o.fass(B.s,zug.n,x,y,B)}e.preventDefault()});
 svg.addEventListener('pointermove',e=>{if(!zug||e.pointerId!=zug.id)return;const[x,y]=punkt(e);zug.weit=Math.max(zug.weit,Math.hypot(x-zug.x,y-zug.y));if(zug.n&&o.drag){o.drag(B.s,zug.n,x,y,B,x-zug.x,y-zug.y);B.neu()}});
 const auf=e=>{if(!zug||e.pointerId!=zug.id)return;const z=zug;zug=null;svg.classList.remove('zieht');if(z.weit<8&&(z.t||z.n)&&o.tap&&e.type=='pointerup'){o.tap(B.s,z.t||z.n,B);B.neu();if(!z.n)return B.meld&&B.meld()}if(z.n)B.los(z.n)};
 svg.addEventListener('pointerup',auf);svg.addEventListener('pointercancel',auf);
 svg.addEventListener('keydown',e=>{const el=e.target.closest('[data-h],[data-t]');if(!el||!B.frei)return;const p={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(p&&el.dataset.h&&o.taste){e.preventDefault();e.stopPropagation();o.taste(B.s,el.dataset.h,p[0],p[1],B);B.los(el.dataset.h)}
  else if((e.key=='Enter'||e.key==' ')&&o.tap){e.preventDefault();e.stopPropagation();o.tap(B.s,el.dataset.t||el.dataset.h,B);B.neu();B.meld&&B.meld()}});
 const ro=new ResizeObserver(()=>B.neu());ro.observe(host);B.neu();return B}

/* Zifferntasten: eine Reihe unter dem Feld, dazu die echte Tastatur */
let TASTE=null;
function tasten(host,{ein,ok,komma=1,minus=0,bruch=0,okT='Prüfen',max=6}){
 const K=[...'1234567890',...(komma?[',']:[]),...(minus?['−']:[]),...(bruch?['/']:[])];let w='',neu=0;
 host.innerHTML=`<div class="tasten">${K.map(k=>`<button class="btn" data-k="${k}">${k}</button>`).join('')}<button class="btn" data-k="<" aria-label="Löschen">${I.loesch}</button></div>`;
 const dr=k=>{if(neu){neu=0;if(k!='<')w=''}if(k=='<')w=w.slice(0,-1);else if(k=='−')w=w[0]=='−'?w.slice(1):'−'+w;else if(k==','&&(w.includes(',')||!w)||k=='/'&&(w.includes('/')||!w))return;else if(w.replace(/[−,\/]/g,'').length<max)w=(w=='0'&&k!=','?'':w)+k;ein(w)};
 const kl_=e=>{const b=e.target.closest('[data-k]');b&&dr(b.dataset.k)};host.onclick=kl_;
 TASTE=e=>{if(e.metaKey||e.ctrlKey)return;const k=e.key=='.'?',':e.key=='-'?'−':e.key=='Backspace'?'<':e.key;if(e.key=='Enter'){ok&&ok();e.preventDefault()}else if(K.includes(k)||k=='<'){dr(k);e.preventDefault()}};
 return{taste:TASTE,falsch(){neu=1}/* die nächste Ziffer beginnt neu */,wert:()=>{if(!w)return null;const[a,b]=w.replace('−','-').replace(/,/g,'.').split('/');return b==null?+a:b?a/b:NaN},leer(){w='';ein(w)},setz(v){w=v;ein(w)}}}
addEventListener('keydown',e=>{if(TASTE&&!e.defaultPrevented&&!e.target.closest?.('input'))TASTE(e)});

/* Wer etwas sagt: v ist die Ansicht mit .spr, m ist ja oder nein, kn sind Knöpfe [Text, was tun] */
const huell=t=>{const i=t.search(/<(span|div)/);return i<0?`<span>${t}</span>`:i>0?`<span>${t.slice(0,i)}</span>${t.slice(i)}`:t};
function sprich(v,t,m='',kn=[]){const s=$('.spr',v);s.className='spr pa '+m;s.innerHTML=huell(t)+(kn.length?`<div class="reihe">${kn.map((k,i)=>`<button class="btn ${i?'hell':'v'}" data-kn="${i}">${k[0]}</button>`).join('')}</div>`:'');$$('[data-kn]',s).forEach((b,i)=>b.onclick=kn[i][1]);return s}
/* Antwortfeld mit Zifferntasten */
function antwort(v,o){const e=$('.eing',v),t=$('.tast_',v);e.innerHTML=`${o.vor?`<span class="ein">${o.vor}</span>`:''}<span class="feld" aria-label="Deine Antwort" aria-live="polite">?</span>${o.einh?`<span class="ein">${o.einh}</span>`:''}<button class="btn gelb gr" data-ok>${o.okT||'Ausspielen'}</button>`;const f=$('.feld',e),b=$('[data-ok]',e);let zu=false;
 const los=()=>{if(zu)return;const w=T.wert();if(w==null||Number.isNaN(w)){f.classList.remove('wackel');void f.offsetWidth;f.classList.add('wackel');return}o.ok(w)};
 const T=tasten(t,{ein:w=>{if(!zu)f.textContent=w||'?'},ok:los,minus:o.minus,bruch:o.bruch,komma:o.komma!==0});b.onclick=los;
 return{knopf(t,fn){b.innerHTML=t;b.disabled=false;b.className='btn gr v';b.onclick=fn;TASTE=e=>{if(e.key=='Enter'){e.preventDefault();fn()}}},mark(k){f.className='feld '+k},sperr(x){zu=x;b.disabled=x;$$('.tasten .btn',t).forEach(q=>q.disabled=x)},leer(){zu=false;T.leer();f.className='feld';b.disabled=false;b.className='btn gelb gr';b.innerHTML=o.okT||'Ausspielen';b.onclick=los;TASTE=T.taste;$$('.tasten .btn',t).forEach(q=>q.disabled=false)},weg(){e.innerHTML='';t.innerHTML='';TASTE=null}}}
/* n Kästchen in Reihen zu je a, von unten nach oben */
function kasten(n,a,x,y,u,rot,maxR=99){if(n<=0)return'';const zuViel=n>a*maxR;n=Math.min(n,a*maxR);const r=Math.floor(n/a+1e-9),q=n-r*a,F=rot?'#e8695f':'#f2a63a';let o='',d='';if(r)o+=X.r(x,y-r*u,a*u,r*u,'',`fill="${F}"`);if(q>1e-6)o+=X.r(x,y-(r+1)*u,q*u,u,'',`fill="${F}"`);
 for(let i=0;i<=r;i++)d+=`M${x} ${rd(y-i*u,1)}h${rd(a*u,1)}`;for(let i=0;i<=a;i++)d+=`M${rd(x+i*u,1)} ${y}v${rd(-(r+(i<=q&&q>1e-6?1:0))*u,1)}`;return o+X.w(d,'f0','stroke="#fff" stroke-width="1.800"')}
const zaehl=(x,y,t,k='')=>X.z(x,y,t,26,k);

const mal=(...x)=>x.map(q=>Z(q)).join(' · ');
