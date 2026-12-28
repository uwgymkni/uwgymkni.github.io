# Was die 20 Durchgänge als Kind gezeigt haben (28.12.2026): weitere FLICKEN für unterstufe.py, (Name, alt, neu)
# --- Lernen 2 bis 4 ---
# Erledigte Aufträge gelten bis zum nächsten Tag, damit ein Ausflug in die Werkstatt nichts kostet
MERK="const omA=(k,i,w)=>{const M=D.mi=D.mi||{},j=sid(k,i);if(w){M[j]=[tag(),...w];sichern()}else return M[j]&&M[j][0]==tag()?M[j].slice(1):[0,0]};\n"
# Nach „Noch nicht“ ersetzt die erste neue Ziffer die alte Zahl
def tasten(p,z=''): return [('Neue Ziffer ersetzt die falsche Zahl, Merken','if(r)ende(true);else{klang.no();'+z,'if(r)ende(true);else{klang.no();Object.values(E).forEach(e=>e._a={z:1,n:1,g:1,v:1});'+z),
  ('Neue Ziffer ersetzt die falsche Zahl',f"let w=E[i][{p}]||'';",f"let w=E[i][{p}]||'';if(E[i]._a&&E[i]._a[{p}]){{if(t!='l'&&t!='−')w='';delete E[i]._a[{p}]}}")]
# Probeschularbeit: eigene Antwort neben der Lösung
ICH="const ichw=x=>{const e=x.e||{},t=x.a.f?x.a.f.map((f,i)=>{const q=e[i]||{},w=f.b?(q.z||q.n||q.g?`${q.g?q.g+' ':''}${q.z||'?'}/${q.n||'?'}`:''):q.v;return w?`${f.l&&x.a.f.length>1?f.l+' ':''}${w}${f.e?' '+f.e:''}`:''}).filter(Boolean).join(', '):e.w!=null?x.a.mc.o[e.w]:'';return'<small style=\"display:block;font-weight:500\">'+(t?'Du: '+t:'Du hast nichts eingetragen')+'</small>'};\n"
WAHL=('Probe: gewählte Antwort merken','if(o.probe)return ende(r);w.classList','if(o.probe){E.w=i;return ende(r)}w.classList')
def mitrechnen(ziel,schicht):
    return [('Mitrechnen: Zeile für Zeile, Zähler','let r=0,cur=0,E={},zeig=1,OK={};','let r=0,cur=0,E={},zeig=1,OK={},V={},AL={},gez=0;'),
     ('Mitrechnen: neue Runde','E={};OK={};cur=0;RE.innerHTML','E={};OK={};V={};AL={};gez=0;cur=0;RE.innerHTML'),
     ('Mitrechnen: nächste Zeile erst nach der Lücke',"$$('li',LI).forEach(l=>l.classList.remove('hin'));const f=F[cur]","{const o=F.find((_,j)=>!OK[j]);$$('li',RE).forEach((l,z)=>l.style.display=o&&z>o.z?'none':'')}$$('li',LI).forEach(l=>l.classList.remove('hin'));const f=F[cur]"),
     ('Mitrechnen: Zeig es mir',"`Noch nicht. Vergleiche mit Zeile ${f.z+1} links.`);","`Noch nicht. Vergleiche mit Zeile ${f.z+1} links.`);AL[cur]=1;V[cur]=(V[cur]||0)+1;if(V[cur]>1&&!f.o)$('.meld',TA).insertAdjacentHTML('beforeend',' <button class=\"btn\" data-zm style=\"min-height:44px;padding:4px 16px\">Zeig es mir</button>');"),
     ('Mitrechnen: gezeigte Lücke',"else if(g('[data-neu]')){r++;neu()}","else if(g('[data-zm]')){gez++;pr(F[cur].v)}else if(g('[data-neu]')){r++;neu()}"),
     ('Mitrechnen: gezeigt zählt nicht',"if(n<0){if(setzt(k,i,'m'))","if(n<0){if(!gez&&setzt(k,i,'m'))"),
     ('Mitrechnen: neue Ziffer ersetzt',"let w=E[cur]||'';if(t=='ok')return pr(w);","let w=E[cur]||'';if(t=='ok')return pr(w);if(AL[cur]){if(t!='⌫'&&t!='−')w='';delete AL[cur]}")]
def auftraege(n,ruhe):
    knopf="<button class=\"btn v\" data-wt style=\"min-height:44px\">${akt+1<sc.miss.length?'Nächster Auftrag':'Zum Merksatz'} ${I.re}</button>"
    return [('Aufträge merken','function vEnt(sc,v){const{k,i}=sc;let akt=0,vers=0;',MERK+'function vEnt(sc,v){const{k,i}=sc;let[akt,gez]=omA(k,i),vers=0;'),
     ('Aufträge merken, weiter','const weiter=()=>{akt++;',f"const weiter=()=>{{akt++;omA(k,i,akt<{n}?[akt,gez]:[0,0]);"),
     ('Bild bleibt stehen, gelöst',"mal('Stimmt!','ja');setTimeout(()=>{sperre=0;if(bu===api)weiter()},ruhig?0:1500)","mal('Stimmt! Schau dir das Bild in Ruhe an.','ja')"),
     ('Bild bleibt stehen, gezeigt',"mal('So sieht es aus.','ja');setTimeout(()=>{sperre=0;if(bu===api)weiter()},ruhig?0:2200)","gez++;mal('So sieht es aus.','ja')"),
     ('Bild bleibt stehen, Knopf',"A.addEventListener('click',e=>{if(!e.target.closest('[data-q]')||sperre)return;","A.addEventListener('click',e=>{if(e.target.closest('[data-wt]')){sperre=0;return weiter()}if(!e.target.closest('[data-q]')||sperre)return;"),
     ],knopf
def eigene(alt,neu): return ('Schloss nur, wenn mindestens die Hälfte selbst gelöst ist',alt,neu)
HALB=lambda t,f:(f"if(setzt(k,i,'e')){{klang.fertig();toast('{t}')}}",f"if(gez*2>sc.miss.length)toast('Heute war viel gezeigt. Löse mindestens die Hälfte selbst, dann zählt es.');else if(setzt(k,i,'e')){{klang.fertig();toast('{t}')}}")
def allein(name): return ('Allein: mit der fünften Aufgabe gespeichert',"R[n]={ok:gut,g,a};",f"R[n]={{ok:gut,g,a,e:E}};if(o.sc&&n==gens.length-1&&R.filter(x=>x.ok).length>=gens.length*.8&&setzt(o.sc.k,o.sc.i,'a'))toast('{name}');")
L3,K3=auftraege('sc.miss.length',1); L4,K4=auftraege('n',1)
def alsliste(pkt): return ("'6 Punkte':'0 Punkte'}, Lösung ansehen</button>`","'6 Punkte':'0 Punkte'}, Lösung ansehen${x.ok?'':ichw(x)}</button>`")
KLEMME="(w<760?cl(lx,28,w-28):lx)"; HOCH="(w<760?cl(lx,28,w-28):w<H?cl(lx,86,w-86):lx)"
# .fg ist die Figur im Lösungsweg und zugleich die Farbe Grün im SVG: Quadrate wurden zu Streifen
FG=[('Quadrat bleibt Quadrat','.fg{width:72px;','.ft>.fg{width:72px;'),('Quadrat bleibt Quadrat, Handy','.fg{width:46px}','.ft>.fg{width:46px}')]
NAMEN=('Karte hochkant: Namen','.hs{width:48px;height:48px;margin:-24px 0 0 -24px}','.hs{width:48px;height:48px;margin:-24px 0 0 -24px}@media(min-width:700px) and (orientation:portrait){.hs>span,.hs.li>span,.hs.un>span{display:block;top:52px;left:50%;right:auto;transform:translateX(-50%);text-align:center;font-size:var(--f1);padding:2px 8px}.hs>span small{display:none}}')
# Straßenkreuzung der Winkel: Eine Gradzahl nach dem ersten Antippen verriet die Antwort
WINKEL=[('4.3: g und h parallel',"X.t(850,156,'h',24)","X.t(842,156,'h ∥ g',24)"),('4.3: Grad erst, wenn vier gewählt sind',"(s.ze||on||id==0?X.t(","(s.ze||on&&s.t.length>3||id==0?X.t(")]
# --- Üben 3 und 4 ---
# „+ −4“ schreibt man nicht: Vor einem Feld steht das Plus nur, solange keine negative Zahl darin steht. Leer steht dort ±
VZ=lambda alt,wert: ('Vorzeichen selbst setzen',alt,alt.replace('${T(f.e)}','${T(f.e.replace(/ \\+$/,""))}').replace('${f.l?',"${i&&/ \\+$/.test(a.f[i-1].e||'')?`<span>${(w=>!w?'±':/^−/.test(w)?'':'+')("+wert+")}</span>`:''}${f.l?",1))
UEB34=[VZ("return `${f.l?`<span>${T(f.l)}</span>`:''}${f.b?`<span class=\"bf\">${z(i,'z')}<hr>${z(i,'n')}</span>`:z(i,f.te?'t':'v')}${f.e?`<span>${T(f.e)}</span>`:''}`","(E[i]||{}).v||''"),
  ('Neue Ziffer ersetzt die falsche Zahl, Merken',"falsch.forEach((x,i)=>{if(x[0]!==true){r=false;","falsch.forEach((x,i)=>{if(x[0]!==true){r=false;(E[i]||{})._a={z:1,n:1,v:1};"),
  ('Neue Ziffer ersetzt die falsche Zahl',"let w=E[i][p]||'';if(t=='⌫')w=/","let w=E[i][p]||'';if(E[i]._a&&E[i]._a[p]){if(t!='⌫'&&t!='−')w='';delete E[i]._a[p]}if(t=='⌫')w=/"),
  ('Auswahl aus zwei oder drei: nur der erste Versuch zählt',"o.length==2?9:1","o.length<4?9:1"),
  ('Fehler suchen: oberste Zeile kostet nichts',"if(b&&!da){const i=+b.dataset.z;","if(b&&!da&&b.dataset.z=='0'&&a.i>0){b.classList.add('ok_');b.disabled=true;toast('Die oberste Zeile stimmt. Such weiter unten.')}else if(b&&!da){const i=+b.dataset.z;"),
  ('Fehler suchen: falsche Folgezeilen sind durchgestrichen',"</div>`:''}`).join('')}</div><div class=\"fe2\">","</div>${i<a.z.length-1?'<small>Darunter wurde mit dem Fehler weitergerechnet.</small>':''}`:''}`).join('')}</div><div class=\"fe2\">"),
  ('Fehler suchen: Folgezeilen',">${T(z)}</button>${da&&i==a.i","${da==2&&a.i>=0&&i>a.i?' style=\"opacity:.45;text-decoration:line-through\"':''}>${T(z)}</button>${da&&i==a.i"),
  ('Probe: eigene Antwort merken',"if(o.art=='probe'){fehler++;if(fehler>1)return ende(false);","if(o.art=='probe'){fehler++;ich=[AR.className,AR.innerHTML];if(fehler>1)return ende(false);"),
  ('Probe: eigene Antwort merken, Speicher',"tipp=0,weg=false,fertig=false,serie=0","tipp=0,weg=false,ich=null,fertig=false,serie=0"),
  ('Probe: eigene Antwort merken, neue Aufgabe',"fehler=tipp=0;weg=fertig=gemahnt=false;","fehler=tipp=0;ich=null;weg=fertig=gemahnt=false;"),
  ('Probe: eigene Antwort beim Antippen',"fehler+=w;klang.no();if(o.art=='probe')return;","fehler+=w;klang.no();if(o.art=='probe'){setTimeout(()=>{if(!fertig&&AR.isConnected)ich=[AR.className,AR.innerHTML]},0);return}"),
  ('Probe: eigene Antwort bei der Lösung',"<h2>Aufgabe ${+b.dataset.l+1}</h2></div>","<h2>Aufgabe ${+b.dataset.l+1}</h2></div>${x.pt<4&&x.ich?`<div class=\"us-ich\"><b>Dein Versuch</b><div class=\"${x.ich[0]}\" inert>${x.ich[1]}</div></div>`:''}")]
LEER=lambda satz: [('Leeres Blatt stört nur, wenn etwas nicht stimmt',"if(a.blatt&&!gemahnt&&!BL_.S.length&&v.classList.contains('mitb')&&o.art!='probe'){gemahnt=true;return sag('"+satz+"')}const[r,m]=c.pruef();","const leer=a.blatt&&!gemahnt&&!BL_.S.length&&v.classList.contains('mitb');let[r,m]=c.pruef();"),
  ('Leeres Blatt, Hinweis',"K.fehl(m);if(fehler>2)","if(leer){gemahnt=true;m=(m||'Noch nicht.')+' Schreib die Rechnung aufs Blatt, dann findest du den Fehler leichter.'}K.fehl(m);if(fehler>2)")]
ICHCSS=('Probe: eigene Antwort, Aussehen','</style>','.us-ich{padding:8px 14px;margin:0 0 8px;border-left:5px solid #d6402b;background:#fff8;max-height:34vh;overflow:auto}.us-ich .ar{font-size:.82em}.us-ich .fe2{display:none}</style>')
# in Lernen und Üben der 4. Klasse gleich
VIER=[('3.3: Fenster im richtigen Verhältnis',"`<path d=\"M90 210V110a75 75 0 0 1 150 0v100z\" class=\"fm si w4\"/>${X.l(90,110,240,110,'si w2 da')+X.t(165,238,a+' dm',25)+X.t(80,168,b+' dm',25,'','end')}`","(()=>{const q=Math.min(178/(b+a/2),190/a),W=a*q,H=b*q,x=205-W/2,y=208;return`<path d=\"M${x} ${y}v${-H}a${W/2} ${W/2} 0 0 1 ${W} 0v${H}z\" class=\"fm si w4\"/>${X.l(x,y-H,x+W,y-H,'si w2 da')+X.t(205,238,a+' dm',25)+X.t(x-10,y-H/2+8,b+' dm',25,'','end')}`})()"),
  ('8.x: Steigungsbild mit quadratischen Kästchen',"const g=achs(48,228,250,190,xm,ym,{xn,yn,","const u=Math.min(250/(xm-xn),230/(ym-yn)),W=u*(xm-xn),H=u*(ym-yn),g=achs(48,H+38,W,H,xm,ym,{xn,yn,"),
  ('8.x: Steigungsbild, Größe',"'sr w4',yn,ym)+g.be,330,250,{g:","'sr w4',yn,ym)+g.be,W+80,H+60,{g:"),
  ('6.3: Rechenzeichen und Doppelpunkt',"`· (x − ${p.v}): ${p.a} = ${p.c} · (x − ${p.v})`,`: ${p.c}: [[","`mal (x − ${p.v}): ${p.a} = ${p.c} · (x − ${p.v})`,`durch ${p.c}: [["),
  ('8.2: genau ist genau',"weg:[`A: ${a} : ${b*10} ≈ ${Z(rd(a/b/10,3))}`,`B: ${c} : ${d*10} ≈ ${Z(rd(c/d/10,3))}`","weg:[['A',a,b],['B',c,d]].map(([n,p,q])=>`${n}: ${p} : ${q*10} ${rd(p/q/10,3)==rd(p/q/10,9)?'=':'≈'} ${Z(rd(p/q/10,3))}`).concat(["),
  ('8.2: genau ist genau, Ende',"(r?'A':'B')+' ist steiler.']}});","(r?'A':'B')+' ist steiler.'])}});")]
# in Lernen und Üben der 2. Klasse gleich
ZWEI=[('5.3: drei verschiedene Ergebnisse, zweiter Auftrag',"[`${B(3,4)} : ${B(1,8)}`,s=>s.m[1]==8&&s.D[0]==3&&s.k==6,{D:[3,4],m:[1,8],k:0},'Jedes Viertel hat Platz für zwei Achtel.']","[`2${B(1,2)} : ${B(5,8)}`,s=>s.m[0]==5&&s.k==4,{D:[5,2],m:[5,8],k:0},`Zwei Becher zusammen sind ${B(10,8)}, also 1${B(1,4)} Liter.`]"),
  ('5.3: drei verschiedene Ergebnisse, dritter Auftrag',"[`4 : ${B(2,3)}. Schätze zuerst.`,s=>s.m[1]==3&&s.k==6,{D:[4,1],m:[2,3],k:0},'In 1 Liter passen eineinhalb Becher.']","[`2 : ${B(2,3)}. Überleg zuerst: Werden es mehr oder weniger als 2?`,s=>s.m[1]==3&&s.k==3,{D:[2,1],m:[2,3],k:0},'In 1 Liter passen eineinhalb Becher.']"),
  ('10.3: erster Auftrag ist nicht die Ratefrage',"['Rechne −20 % und danach +20 %. Schätze vorher!',s=>s.L.join()=='-20,20',{P:100,L:[]},'Beim zweiten Mal sind 20 % von einem kleineren Betrag gemeint.']","['Jetzt umgekehrt: zuerst +20 %, danach −20 %. Kommt etwas anderes heraus als bei −20 %, dann +20 %?',s=>s.L.join()=='20,-20',{P:100,L:[]},'Als Faktoren: 1,2 · 0,8.']")]
# in Lernen und Üben der 3. Klasse gleich
DREI=[('1.2: ein Sandsack',"`${s.n} Sandsäcke: ${s.n?","`${s.n} ${s.n==1?'Sandsack':'Sandsäcke'}: ${s.n?"),('1.2: ein Ballon',"`${s.p} Ballons: ${vz(s.p)}`","`${s.p} ${s.p==1?'Ballon':'Ballons'}: ${vz(s.p)}`"),
  ('4.3: Klappe bleibt unter der Überschrift','[L+W/2,60-70*(s.a*2-1)]','[L+W/2,60-54*(s.a*2-1)]'),
  ('7.2: Gitter tiefer','const u=54,X0=60,Y0=430,p=','const u=54,X0=60,Y0=440,p='),('7.2: Gitter tiefer, Ziehen','cl(Math.round((430-y)/54),0,8)],P=s.P.map','cl(Math.round((440-y)/54),0,8)],P=s.P.map'),
  ('7.2: Zahlen größer','/4-.13]),Z(rd(f,1)),23)','/4-.13]),Z(rd(f,1)),29)'),('7.2: Zeile unten größer',"X.t(440,470,s.m=='z'?","X.t(440,477,s.m=='z'?"),("7.2: Zeile unten größer, Schrift",":'Zieh an den Ecken.',23)}",":'Zieh an den Ecken.',28)}"),
  ('10.1: Formel unter der Überschrift','return o+FT(500,34,F,28)','return o+FT(480,48,F,28)'),('10.1: W tiefer',"o+=X.l(x,120,x,300,'sr w6')+X.h(x,380,'p')+X.s(cl(x,170,830),92,","o+=X.l(x,134,x,300,'sr w6')+X.h(x,380,'p')+X.s(cl(x,170,830),114,"),
  ('10.1: Prozentzahlen größer',"X.t(a,328,i*10+' %',20,'ts')","X.t(a,332,i%2&&innerWidth<700?'':i*10+' %',innerWidth<700?31:22,'ts')")]
# Probeschularbeit im Lernmodul: Vor dem Abgeben eine Übersicht, jede Aufgabe lässt sich noch einmal öffnen. Die alte Antwort steht dann schon da
def zurueck(kl,btn,frei,wo):
    skip=f'<button class="{btn}" data-u="skip">Überspringen</button>'
    return [('Probe: Punkte verraten nichts',"'':R[i].ok?'r':'f'}\"></i>`","'':o.probe?'da':R[i].ok?'r':'f'}\"></i>`"),
     ('Probe: Übersicht',' const naechst=()=>{'," const AU=[];let zi=null;const ueb=()=>{n=gens.length;"+frei+"=true;A.innerHTML=`<h1>Vor dem Abgeben</h1><p>Schau noch einmal durch. Tippe eine Aufgabe an, wenn du etwas ändern willst.</p><div class=\"wahl\">${R.map((x,i)=>`<button data-rk=\"${i}\">${i+1}. ${KAM[x.g.k-1].th}${ichw(x)}</button>`).join('')}</div>`;A.scrollTop=0;"+wo+".innerHTML='<button class=\"btn v w3\" data-u=\"ab\" style=\"grid-column:1/-1\">Abgeben</button>';pz()};\n const naechst=()=>{"),
     ('Probe: nächste offene Aufgabe','n++;if(n>=gens.length)return schluss();g=gens[n];','if(o.probe){n=zi??gens.findIndex((_,i)=>!R[i]);zi=null;if(n<0)return ueb()}else n++;if(n>=gens.length)return schluss();g=gens[n];'),
     ('Probe: dieselbe Aufgabe mit alter Antwort','E={};cur='+('0;vers=tipp=0;geloest=false;' if kl==2 else 'vers=0;fertig=false;'),'E={};if(o.probe){if(AU[n]){a=AU[n];E=structuredClone(R[n].e||{})}else AU[n]=a}cur='+('0;vers=tipp=0;geloest=false;' if kl==2 else 'vers=0;fertig=false;')),
     ('Probe: alte Wahl zeigen','a.f&&feld();tasten();pz()};',"a.f&&feld();tasten();pz();if(o.probe&&E.w!=null)$$('[data-w]',A)[E.w].style.outline='3px solid'};"),
     ('Probe: So lassen',"(o.probe?'"+skip+"'","(o.probe?R[n]?'"+skip.replace('"skip">Überspringen','"lass">So lassen')+"':'"+skip+"'"),
     ('Probe: Übersicht, Knöpfe',"else if(t=='skip')ende(false);","else if(t=='skip')ende(false);else if(t=='lass')naechst();else if(t=='ab')schluss();"),
     ('Probe: Übersicht, Aufgabe öffnen',"v.addEventListener('click',e=>{const j=e.target.closest('[data-j]'),w=","v.addEventListener('click',e=>{const rk=e.target.closest('[data-rk]');if(rk){zi=+rk.dataset.rk;return naechst()}const j=e.target.closest('[data-j]'),w=")]
# Im Üben der 3. und 4. Klasse wird in der Probe sofort geprüft. Dort kommt Ausgelassenes am Schluss noch einmal
def spaeter(merk): return ('Probe: Ausgelassenes kommt am Schluss noch einmal',"else if(x=='skip')ende(false);","else if(x=='skip'&&o.art=='probe'&&!o.liste[n].sp&&n<o.liste.length-1){o.liste[n].sp=1;"+merk+"o.liste.push(o.liste.splice(n,1)[0]);n--;toast('Die Aufgabe kommt am Schluss noch einmal.');naechst()}else if(x=='skip')ende(false);")
# Griffe zum Ziehen sind am Handy sonst nur 13 bis 15 Pixel groß
def griff(k): return ('Griffe am Handy größer',"h:(x,y,n,k='"+k+"')=>`<g data-h=\"${n}\" class=\"hand\">","h:(x,y,n,k='"+k+"')=>`<g data-h=\"${n}\" class=\"hand us-gr\">")
# Graph im Lösungsweg: gleich lange Einheiten auf beiden Achsen, damit k = 1 auch wie 45° aussieht. Nur wenn das Bild dabei nicht zu schmal wird
GLEICH=('Graph: gleiche Einheiten',"G0=achs(110,630,780,530,x[1],y[1],{dx,dy,lx,ly,xn:x[0],yn:y[0]}),","G0=((X0,Y0)=>{const e=Math.min(780/X0,530/Y0),w=X0*e,h=Y0*e;if(lx!='x'||ly!='y'||w<160||h<260)return achs(110,630,780,530,x[1],y[1],{dx,dy,lx,ly,xn:x[0],yn:y[0]});const m=Math.max(X0,Y0),s=Math.max(m<3?0:1,nett(m/(dicht?20:12)));return achs(110+(780-w)/2,630-(530-h)/2,w,h,x[1],y[1],{dx:s,dy:s,lx,ly,xn:x[0],yn:y[0]})})(x[1]-x[0],y[1]-y[0]),")
SEITE=('Kein Rollen zur Seite','width:min(47%,560px);overflow:auto;','width:min(47%,560px);overflow:hidden auto;')
MEHR={
 '2-lernen':[*zurueck(2,'w3','geloest','T'),griff('fgo'),('Kein Rollen zur Seite','padding:16px 16px 12px;overflow:auto;','padding:16px 16px 12px;overflow:hidden auto;'),('Stationsnummern am Handy','.top [data-a=voll]{display:none}','.top [data-a=voll]{display:none}.top .dots.dots{flex:1 1 auto;min-width:0}.top .dots.dots button{flex:1 1 26px;width:auto;max-width:42px;height:40px}'),*ZWEI,('Karte hochkant: alle Kapitel im Bild',KLEMME,HOCH),('Karte hochkant: Namen über der Leiste','34,H-(w<760?142:96))','34,H-(w<760?142:w<H?150:96))'),
  NAMEN,*WINKEL,
  ('Aufträge merken','/* Station */\nfunction vStation(k,i){',MERK+'/* Station */\nfunction vStation(k,i){'),
  ('Aufträge merken, Start','let akt=0,fertig=false;const ds=','let akt=lehr()?0:omA(k,i)[0],halt=0;const ds='),
  ('Knopf: Nächste Station','}">Weiter ${I.re}</button></div>`);\n const auf=','}">Nächste Station ${I.re}</button></div>`);\n const auf='),
  ('Bild bleibt stehen, Liste',"j==akt?'on':''}\"><b>","j==akt&&!halt?'on':''}\"><b>"),
  ('Bild bleibt stehen, Knopf',"</div>`;else kz.innerHTML=lehr()?","</div>`;else kz.innerHTML=halt?`<button class=\"btn v\" data-wt>Nächster Auftrag ${I.re}</button>`:lehr()?"),
  ('Bild bleibt stehen',"if(v._zeig||akt>=sc.miss.length)return;if(sc.miss[akt][1](s,api)){akt++;klang.ok();mal();if(akt<sc.miss.length){say('Stimmt.','freude');setTimeout(()=>{if(bu===api&&!v._zeig)start()},1300)}","if(v._zeig||halt||akt>=sc.miss.length)return;if(sc.miss[akt][1](s,api)){akt++;halt=akt<sc.miss.length;if(!lehr())omA(k,i,halt?[akt]:[0]);klang.ok();mal();if(halt){say('Stimmt. Schau dir das Bild in Ruhe an.','freude');$('[data-wt]',kz).scrollIntoView({block:'nearest'})}"),
  ('Bild bleibt stehen, weiter',"v._sc=sc;v._say=say;","kz.onclick=e=>{if(e.target.closest('[data-wt]')){halt=0;mal();start()}};v._sc=sc;v._say=say;"),
  *tasten('p',"$('.un',A).innerHTML=`<div class=\"tip\">${m||"),WAHL,
  ('Üben: mit der letzten Aufgabe gespeichert','R[n]={ok:ok&&!mitWeg,v:vers,g,a};',"R[n]={ok:ok&&!mitWeg,v:vers,g,a,e:E};if(o.i&&n==gens.length-1){const t=D.st[sid(o.k,o.i)]=ST(o.k,o.i);t.u=Math.max(t.u||0,R.filter(x=>x.ok).length);sichern()}"),
  ('Probe: eigene Antwort','function vUeben(gens,o){',ICH+'function vUeben(gens,o){'),
  ('Probe: eigene Antwort in der Liste',"'0 Punkte, Lösung ansehen'}</button>`","'0 Punkte, Lösung ansehen'+ichw(x)}</button>`"),
  ('Probe: eigene Antwort bei der Lösung',"<h2>Aufgabe ${+b.dataset.l+1}</h2><p>${x.a.q}</p>${x.a.fig||''}","<h2>Aufgabe ${+b.dataset.l+1}</h2><p>${x.a.q}</p>${x.a.fig||''}${x.ok?'':ichw(x)}")],
 '3-lernen':[*zurueck(3,'btn w3 b','fertig','TT'),griff('fy'),SEITE,*DREI,*mitrechnen(3,'zweite'),*L3,('Bild bleibt stehen, Knopf zeigen',"${m=='ja'?'':`<button class=\"btn\" data-q style","${m=='ja'?`"+K3+"`:`<button class=\"btn\" data-q style"),
  eigene(*HALB('Das erste Schloss ist offen.',0)),*tasten('p'),WAHL,allein('Das dritte Schloss ist offen.'),
  ('Probe: eigene Antwort','function vUeben(gens,o){',ICH.replace("'Du: '+t","'Du: '+T(t)")+'function vUeben(gens,o){'),('Probe: eigene Antwort in der Liste',*alsliste(0)),
  ('Probe: eigene Antwort bei der Lösung',"<p class=\"gross\">${T(x.a.q)}</p>${x.a.fig||''}<ol","<p class=\"gross\">${T(x.a.q)}</p>${x.a.fig||''}${x.ok?'':ichw(x)}<ol")],
 '4-lernen':[('Bild am Handy groß genug','@media(max-width:620px){:root,.beamer{','@media(max-width:620px){.stat .tisch.tisch{display:flex;flex-direction:column;overflow:auto}.stat .platz,.stat .akte{flex:none}.stat .akte{overflow:visible}.stat .svgw{flex:none;height:min(76vw,340px)}.ueb .top .pz.pz i{width:11px;height:11px}:root,.beamer{'),*zurueck(4,'btn w3 kl','fertig','TT'),griff('fy'),GLEICH,*FG,*VIER,('Schritte zählen wie die Striche','Schritt ${n+1} von ${V}</small>','Schritt ${n+1} von ${M+1}</small>'),
  ('9.1: Titel passt in die Zeile',"t:'Eine Gleichung, viele Lösungen'","t:'Viele Lösungen'"),
  ('5.2: a² geht auch','Beim Auspacken kommt zuerst weg, was zuletzt dazugekommen ist.','Beim Auspacken kommt zuerst weg, was zuletzt dazugekommen ist. Mit a² anfangen ginge auch, dann rechnest du aber mit Brüchen weiter.'),
  ('6.3: keine Lösung',":'Fertig. Jede Zeile sagt dasselbe, nur anders geschrieben.'",":/L = \\{ \\}/.test(f.p.at(-1)[1])?'Fertig. Herausgekommen ist genau die verbotene Zahl, darum gibt es keine Lösung.':'Fertig. Jede Zeile sagt dasselbe, nur anders geschrieben.'"),
  ('Vorschnell: Bild zu seinen Zahlen',"api.deck=n<0;const u=","api.deck=n<0||n==V&&!fertig&&!!sc.insp.an;const u="),
  ('Vorschnell: Zustand',"structuredClone(E[j][3].zu))}return z}","structuredClone(E[j][3].zu))}if(m==V&&sc.insp.an)Object.assign(z,structuredClone(sc.insp.an));return z}"),('Vorschnell: Zustand nach eigenem Bild',"structuredClone(E[n]?.[1]||{}))","structuredClone(E[n]?.[1]||n==V&&sc.insp.an||{}))"),
  ('Vorschnell: Bild wieder offen',"fertig=1;klang.ok();mal()}else{klang.no();q.classList.add('f');q.disabled=true;$('.rm',A).innerHTML=`<div","fertig=1;klang.ok();mal();bild();if(sc.insp.auf)Object.assign(api.s,sc.insp.auf);api.redraw()}else{klang.no();q.classList.add('f');q.disabled=true;$('.rm',A).innerHTML=`<div"),
  ('1.1: Vorschnells Zahl',"insp:{b:'„√16 ist 8.","insp:{an:{A:16,v:0},auf:{v:1},b:'„√16 ist 8."),
  ('6.3: Vorschnells Bild',"insp:{b:'„5/x = 10, also","insp:{an:{f:0,n:0,m:''},b:'„5/x = 10, also"),
  ('8.2: Vorschnells Zahlen',"insp:{b:'„4 nach rechts, 2","insp:{an:{b:'1/2',x:0,w:4,v:0},b:'„4 nach rechts, 2"),
  ('1.1: Skala steht beim Raten nicht da',"'1.1':{s:s=>","'1.1':{d:[[76,650,590,52]],s:s=>"),
  ('8.2: k steht beim Raten nicht da',"'8.2':{s:s=>","'8.2':{d:[[800,90,190,345]],s:s=>"),
  ('10.2: ein Drittel steht beim Raten nicht da',"'10.2':{s:s=>","'10.2':{d:[[715,130,280,395],[88,455,42,95]],s:s=>"),
  *mitrechnen(4,'dritte'),*L4,('Bild bleibt stehen, Knopf zeigen',"${m=='ja'?'':`<div class=\"reihe\"><button class=\"btn\" data-q>","${m=='ja'?`<div class=\"reihe\">"+K4+"</div>`:`<div class=\"reihe\"><button class=\"btn\" data-q>"),
  eigene(*HALB('Zweite Schicht gelegt.',0)),*tasten('q'),WAHL,allein('Vierte Schicht gelegt. Station geschafft.'),
  ('Probe: eigene Antwort','function vUeben(gens,o){',ICH.replace("'Du: '+t","'Du: '+T(t)")+'function vUeben(gens,o){'),('Probe: eigene Antwort in der Liste',*alsliste(0))],
 '2-ueben':[*ZWEI,('Knöpfe am Handy','.ablage .btn{min-height:54px}','.ablage .btn{min-height:54px}@media(max-width:560px){.ablage{gap:6px}.ablage .btn.btn{padding:0 8px;font-size:16px}}'),('Karte hochkant: alle Kapitel im Bild',KLEMME,HOCH),NAMEN,*WINKEL,
  ('Karte hochkant: Namen über der Leiste',"96,H-(w<561?170:w<900?150:92))","96,H-(w<561?170:w<H?205:w<900?150:92))"),
  ('Karte hochkant: Sprechblase daneben','.leiste{flex-wrap:wrap}.rufer{bottom:128px}','.leiste{flex-wrap:wrap}.rufer{bottom:128px}@media(min-width:700px) and (orientation:portrait){.rufer .spr{max-width:190px;font-size:var(--f1);margin-bottom:30px}.rufer .robo{width:92px}}'),
  ('Schraubenzahl hochkant','.hab{display:flex;','.hab{flex:none;display:flex;'),
  ('4.3: parallel steht in der Angabe',"BU(n?'Tippe alle Winkel an, die genauso","BU('Die Geraden g und h sind parallel. '+(n?'Tippe alle Winkel an, die genauso"),
  ('4.3: parallel steht in der Angabe, Ende',"die mit α zusammen 180° ergeben.',SZ(4,3)","die mit α zusammen 180° ergeben.'),SZ(4,3)"),
  ('7.2: falsche Gegenrechnung',"x:[[a*x,`Das ist ${a}x. Jetzt noch durch ${a}.`]]","x:[[a*x,`Das ist ${a}x. Jetzt noch durch ${a}.`],...[p?c+b:c-b,rd((p?c+b:c-b)/a,3)].filter(q=>q!=x).map(q=>[q,`Links steht ${p?'+':'−'} ${b}. Weg bekommst du das mit dem Gegenteil: auf beiden Seiten ${p?'−':'+'} ${b}.`])]"),
  ('10.3: Prozent ist nicht Euro',"x:[[P*p/100,'Das ist die Ersparnis, nicht der neue Preis.']]","x:[[P*p/100,'Das ist die Ersparnis, nicht der neue Preis.'],...(P==100?[]:[[P-p,`Du hast ${p} € abgezogen. Gemeint sind ${p} %, also ${p} von je 100 €.`]])]"),
  ('Murks redet nur, wenn es etwas zu sagen gibt',":pick(TRATZ))}sag(",":n?'':pick(TRATZ))}sag("),
  ('Kein „Das schaffst du nie.“',"'Das schaffst du nie.'","'Die Aufgabe hab ich gut versteckt.'"),
  ('Lob passt immer zur Aufgabe',"muenz(.55)?MURKS[mid()].j:pick(['Autsch","pick(['Autsch"),
  ('Roboter statt zweiter Werkstatt, Karte','data-a="h:werkstatt">Werkstatt</button><button class="btn" data-a="h:pause">Pausenraum</button><button class="btn" data-a="h:blitz">','data-a="h:werkstatt">Mein Roboter</button><button class="btn" data-a="h:pause">Pausenraum</button><button class="btn" data-a="h:blitz">'),
  ('Roboter statt zweiter Werkstatt, Rundgang','data-a="h:werkstatt">Werkstatt</button></div></div>${robo','data-a="h:werkstatt">Mein Roboter</button></div></div>${robo'),
  ('Roboter statt zweiter Werkstatt, Titel',"kopf('Werkstatt','karte')","kopf('Mein Roboter','karte')"),
  ('Schraubenpreis stimmt','richtigen Antworten: 3 beim ersten Versuch, sonst weniger.','richtigen Antworten: 4 beim ersten Versuch, sonst weniger.'),
  ('Rundenende: höchstens drei Knöpfe',"${D.mk&&!D.sperre?'<button class=\"btn\" data-a=\"h:pause\">Pausenraum</button>':''}`;","`;"),
  ('Zwillingsaufgabe überlebt das Neuladen, merken',"g:T.filter(t=>!t.zw)","z:T[n+1]&&T[n+1].zw?T[n].l:null,g:T.filter(t=>!t.zw)"),
  ('Zwillingsaufgabe überlebt das Neuladen, holen'," const mus=(t,c)=>{"," if(o.ab&&o.ab.z!=null){const t=T[o.ab.z];T.splice(o.ab.z+1,0,{...neu(t.g,t.L,gew),l:t.l,zw:1,mix:t.mix})}\n const mus=(t,c)=>{"),
  ('Zwillingsaufgabe überlebt das Neuladen, letzte',"q.t==tag()&&q.n<q.g.length","q.t==tag()&&(q.n<q.g.length||q.z!=null)"),
  ('Ungekürzter Bruch',"return g?warum(g):fertig(true)}","if(g)return warum(g);const u=a.f&&r[5]&&!/erweiter/i.test(a.q||'')?a.f.findIndex((f,i)=>f.b&&!f.gek&&Array.isArray(r[5][i])&&ggT(Math.abs(r[5][i][0]),r[5][i][1])>1):-1;return fertig(true,0,u>=0&&ggT(Math.abs(a.f[u].b[0]),a.f[u].b[1])==1?`Richtig! Gekürzt sind das ${BQ(a.f[u].b)}. Kürzen spart beim Weiterrechnen Arbeit.`:'')}"),
  ('Probe: Antwort merken, bevor geprüft wird',"const r=F.check(),t=T[n],a=t.a;if(o.pz){R[n]={teil:F.teil(),","const ich=o.pz&&A.innerHTML,r=F.check(),t=T[n],a=t.a;if(o.pz){const da=R[n]&&!R[n].leer;if(da&&ich===T[n].roh||r[0]===null&&(da||!T[n].lr)){T[n].lr=1;return toast(da?'Da fehlt noch die neue Antwort. Mit „So lassen“ bleibt deine erste Antwort.':'Da fehlt noch etwas. Noch einmal tippen heißt: so abgeben.')}R[n]={ich,leer:r[0]===null,teil:F.teil(),"),
  ('Probe: Übersicht vor dem Abgeben',"const naechst=()=>{ruft.forEach(f=>f());ruft=[];RB&&RB.ende();RB=null;stumm();n++;","let zi=null;const ueb=()=>{n=T.length;F=null;zu=1;sag('');tast(0);$('.blatt',v).classList.remove('rb','neben','mitbild');$('.bk',v).innerHTML='Vor dem Abgeben';Q1.innerHTML='Schau noch einmal durch. Tippe eine Aufgabe an, wenn du etwas ändern willst.';FI.innerHTML='';const ar=document.createElement('div');ar.className='ar a-mc';ar.innerHTML=`<div class=\"wahl\">${T.map((t,i)=>`<button data-rk=\"${i}\"><span>${i+1}. ${THEMA[stn0(t)]}</span><b>${R[i].leer?R[i].ich?'noch nicht fertig':'noch leer':'beantwortet'}</b></button>`).join('')}</div>`;$('.ar',v).replaceWith(ar);A=ar;const l=$('.laut',v);if(l)l.style.display='none';lampen();AB.innerHTML=`<span class=\"sp\"></span><button class=\"btn v gross2\" data-u=\"ab\">Abgeben ${I.re}</button>`;passt();ar.onclick=e=>{const b=e.target.closest('[data-rk]');if(!b)return;zi=+b.dataset.rk;if(l)l.style.display='';naechst()}};\n const naechst=()=>{ruft.forEach(f=>f());ruft=[];RB&&RB.ende();RB=null;stumm();if(o.pz){n=zi??T.findIndex((t,i)=>!R[i]);zi=null;if(n<0)return ueb()}else n++;"),
  ('Probe: alte Antwort steht daneben',"FI.innerHTML=a.fig||'';const alt=$('.ar',v)","FI.innerHTML=(a.fig||'')+(o.pz&&R[n]&&R[n].ich?`<div class=\"us-alt\"><small>Deine Antwort bisher</small><div class=\"ar a-${artVon(a)}\" inert>${R[n].ich}</div></div>`:'');const alt=$('.blatt>.ar',v)"),
  ('Probe: Knöpfe','<button class="btn" data-u="skip">Überspringen</button><button class="btn v gross2" data-u="p">${n<N0-1?\'Weiter\':\'Abgeben\'} ${I.re}</button>`','${R[n]&&!R[n].leer?\'<button class="btn" data-u="lass">So lassen</button>\':\'<button class="btn" data-u="skip">Überspringen</button>\'}<button class="btn v gross2" data-u="p">${R[n]&&!R[n].leer?\'Neue Antwort\':\'Weiter\'} ${I.re}</button>`'),
  ('Probe: Übersicht, Knöpfe',"else if(t=='skip'){","else if(t=='lass')naechst();else if(t=='ab')schluss();else if(t=='skip'){"),
  ('Probe: Übersicht ohne Aufgabe',"const t=u.dataset.u,a=T[n].a;","const t=u.dataset.u,a=(T[n]||T[0]).a;"),
  griff('fgo'),('Probe: unveränderte Aufgabe erkennen',"ab();bl.scrollTop=0};","ab();bl.scrollTop=0;t.roh=A.innerHTML};"),
  ('Probe: eigene Antwort zeigen',"</div>${a.fig||''}<div class=\"ar a-${artVon(a)}\"></div><ol class=\"weg\">","</div>${a.fig||''}${R[+b.dataset.l].teil>.999?'':R[+b.dataset.l].ich?`<h3>Deine Antwort</h3><div class=\"ar a-${artVon(a)}\" inert style=\"opacity:.85\">${R[+b.dataset.l].ich}</div>`:'<p>Du hast hier nichts abgegeben.</p>'}<h3>Richtig</h3><div class=\"ar a-${artVon(a)}\" data-ri></div><ol class=\"weg\">"),
  ('Probe: eigene Antwort zeigen, Lösung daneben',"ART[artVon(a)]($('.ar',z),a,{tast(){}","ART[artVon(a)]($('[data-ri]',z),a,{tast(){}"),
  ('Erklärung: Bild bleibt stehen',"if(akt<sc.miss.length){say('Stimmt!');setTimeout(()=>ov==d&&auftrag(),1200)}","if(akt<sc.miss.length){say('Stimmt! Schau dir das Bild in Ruhe an.');K.innerHTML=`<button class=\"btn v\" data-y=\"w\">Nächster Auftrag</button>`;akt=-1-akt}"),
  ('Erklärung: weiter',"if(y=='h')return say(","if(y=='w'){akt=-1-akt;knopf();return auftrag()}if(y=='h')return say("),
  ('Blitzrunde: 15 Fragen ohne Uhr, Text','Eine Minute, kurze Fragen. Allein gegen die Uhr oder zu zweit an einem Gerät.','15 kurze Fragen ohne Uhr. Oder zu zweit an einem Gerät: Wer zuerst sieben hat, gewinnt.'),
  ('Blitzrunde: 15 Fragen, Bestes','${D.rek.blitz?`<p>Dein Rekord: ${D.rek.blitz} richtige in einer Minute</p>`:\'\'}','${D.rek.kurz?`<p>Dein Bestes: ${D.rek.kurz} von 15</p>`:\'\'}'),
  ('Blitzrunde: Fehler merken',"let r=0,n=0,q,zu=0;","let r=0,n=0,q,zu=0;const FE=[];"),
  ('Blitzrunde: Zähler',"b.innerHTML=`<small>${r} richtig</small>","$('.zeit',v).textContent=`${n+1} von 15`;b.innerHTML=`<small>${r} richtig</small>"),
  ('Blitzrunde: Fehler merken, Antwort',"ok?(r++,klang.ok()):klang.no();setTimeout(()=>v.isConnected&&zu<2&&neuf(),ok?320:1100)});","ok?(r++,klang.ok()):(klang.no(),FE.push([q.q,q.o[q.r]]));setTimeout(()=>{if(v.isConnected&&zu<2)n<15?neuf():aus()},ok?320:1800)});const aus="),
  ('Blitzrunde: Auflösung statt Uhr',"\n uhrz(60,s=>$('.zeit',v).textContent=s+' s',()=>{zu=2;const neu1=rekord('blitz',r),s=Math.floor(r/2);","()=>{zu=2;const neu1=rekord('kurz',r),s=Math.max(0,Math.floor((2*r-n)/2));"),
  ('Blitzrunde: Auflösung',"${n?`Von ${n} Fragen.`:'Keine Frage beantwortet.'} ${neu1&&r?'Das ist dein neuer Rekord.':''}</p>","Von ${n} Fragen. ${neu1&&r?'So viele waren es noch nie.':''}</p>${FE.length?`<p><b>Schau dir diese noch einmal an:</b></p><ul style=\"list-style:none;padding:0;display:grid;gap:4px\">${FE.slice(0,6).map(x=>`<li>${x[0]} → <b>${x[1]}</b></li>`).join('')}</ul>`:''}"),
  ('Blitzrunde: keine null Schrauben',"<p class=\"lohn\"><span>+${s} ${I.schr}</span></p><div class=\"reihe\"><button class=\"btn c\" data-a=\"nochmal\">Noch einmal</button>","${s?`<p class=\"lohn\"><span>+${s} ${I.schr}</span></p>`:''}<div class=\"reihe\"><button class=\"btn c\" data-a=\"nochmal\">Noch einmal</button>"),
  ('Blitzrunde: Ende',"data-a=\"h:karte\">Zur Karte</button></div>`)});v._q=()=>q}","data-a=\"h:karte\">Zur Karte</button></div>`)};v._q=()=>q}")],
 '3-ueben':[spaeter(''),griff('fy'),SEITE,*DREI,*UEB34,*LEER('Das Blatt ist noch leer. Rechne zuerst dort, dann tipp das Ergebnis ein.'),
  ('13.3: 1 m³ kommt nur einmal vor',"p:misch([['1 m^3','1000 dm^3']","p:(P=>P.filter((x,i)=>!/^1 m\\^3/.test(x[0])||i==P.findIndex(y=>/^1 m\\^3/.test(y[0]))))(misch([['1 m^3','1000 dm^3']"),
  ('13.3: 1 m³ kommt nur einmal vor, Ende',"['1 m^3 in cm^3','1 000 000 cm^3']]).slice(","['1 m^3 in cm^3','1 000 000 cm^3']])).slice("),
  ('Sprüche nur bei der ersten Aufgabe',"n&&Math.random()<.12?`Ferdl: „${pick(MITT)}“`:pick(a.blatt","n?'':pick(a.blatt"),
  ICHCSS,('Probe: eigene Antwort mitgeben',"R[n]={gut,g,lv,a,S:BL_.S,pt:","R[n]={gut,g,lv,a,ich,S:BL_.S,pt:"),
  ('Rundenende: höchstens drei Knöpfe',"${D.mk&&!D.sperr?'<button class=\"btn b\" data-a=\"h:spiele\">Ins Hinterzimmer</button>':''}</div></div>`};","</div></div>`};")],
 '4-ueben':[spaeter('o.liste[n].a=a;'),('Probe: dieselben Zahlen','weg=fertig=gemahnt=false;a=voll(g.f(lv));','weg=fertig=gemahnt=false;a=o.liste[n].sp&&o.liste[n].a||voll(g.f(lv));'),griff('fy'),GLEICH,*FG,*UEB34,*LEER('Dein Blatt ist noch leer. Rechne zuerst dort, dann tipp das Ergebnis ein.'),
  ('Sprüche nur bei der ersten Aufgabe',"sag(o.art=='probe'?'':pick(a.blatt","sag(o.art=='probe'||n?'':pick(a.blatt"),
  ('Probe: eigene Antwort mitgeben',"R[n]={gut,g,lv,a,S:BL_.S,nest","R[n]={gut,g,lv,a,ich,S:BL_.S,nest"),
  ('Hinweis nennt das Feld',"noch nicht.`}return[r,m]}","noch nicht.`;else if(a.f.length>1&&m&&a.f[i].l){const j=falsch.findIndex(x=>x[0]!==true&&x[1]),q=j<0?i:j;if(a.f[q].l&&!/^[A-Za-zäöüÄÖÜ]\\w* ?[:=]/.test(m))m=`Bei ${a.f[q].l.replace(/[ =:]+$/,'')}: ${m}`;if(falsch.filter(x=>x[0]!==true).length>1)m+=' Das andere Feld stimmt auch noch nicht.'}}return[r,m]}"),
  ('Rundenende: höchstens drei Knöpfe',"<button class=\"btn\" data-a=\"h:platz\">Bauen</button>${D.mk&&!D.sperr?'<button class=\"btn\" data-a=\"h:spiele\">Pause</button>':''}","<button class=\"btn\" data-a=\"h:platz\">Bauen</button>"),
  ('Probe: empfohlenes Üben ist der Hauptknopf',"${sw.map(([s])=>{const[k,i]=s.split('.');return`<button class=\"btn\" data-a","${sw.map(([s],q)=>{const[k,i]=s.split('.');return`<button class=\"btn ${q?'':'v'}\" data-a"),
  ('Probe: Zur Grube ist Nebenknopf',"<button class=\"btn v\" data-a=\"h:karte\">Zur Grube</button></div></div>`;$('.pan2',v).addEventListener","<button class=\"btn ${sw.length?'':'v'}\" data-a=\"h:karte\">Zur Grube</button></div></div>`;$('.pan2',v).addEventListener"),
  ('Bauplan: gezeigte Lösung bleibt gezeigt',"weg=false,loes=false,ok=false;","weg=false,loes=!!PB[id+'!'],ok=false;"),
  ('Bauplan: gezeigte Lösung merken',"B=p.lo();loes=true;","B=p.lo();loes=PB[id+'!']=true;"),
  ('Bauplan: selbst gebaut nach dem Leeren',"B=[];ok=loes=false;","B=[];ok=loes=PB[id+'!']=false;"),
  ('Bauplan: Wurzel in der Zeile',"M.innerHTML=`<b>Passt!</b> ${T(p.w)}${neu","M.innerHTML=`<span><b>Passt!</b> ${T(p.w)}</span>${neu"),
  ('Bauplan: ein Block',"M.innerHTML=T(r)}}});","M.innerHTML=T(r.replace(/Das sind 1 Blöcke/,'Das ist 1 Block'))}}});"),
  ('Rechenblatt am Handy','.rbl{min-height:0;flex-direction','@media(max-width:560px){.wk span{display:none}}.rbl{min-height:0;flex-direction'),
  ('11.1: klare Frage','Mittelwert oder Median: Was ändert sich, was passt?','Gehört das zum Mittelwert oder zum Median?'),*VIER,ICHCSS],
}
