/* Rahmen für Seiten mit Bühne: baut links Titel und Sprechblase (sprich), rechts die Tafel. Braucht zeichnen.js.
   Die Rätsel aus ../wabensaal/raetsel.js laufen damit auch hier; Lampen gibt es nur im Wabensaal */
'use strict';
const D={l:{labyrinth:1,gitter:1,foto:1}},lampeAn=()=>false,TITEL={labyrinth:'Labyrinth',gitter:'Punktgitter',foto:'Foto-Aufgabe',blick:'Blickschule',eins:'Eins ändert sich',immer:'Immer, manchmal, nie',namenlos:'Diagramm ohne Namen',punkte:'Punktemaschine'};
let WEG=[];const beimGehen=f=>WEG.push(f);
function uSicht(id,tafel,x='',links=''){WEG.splice(0).forEach(f=>f());TASTE=null;document.body.classList.add('ganz');if(window.RAETSEL&&RAETSEL.vorne)x=RAETSEL.vorne()+x;const m=$('main');m.className='bank u-'+id;m.innerHTML=`<aside><h1>${TITEL[id]}</h1>${x}<div class="spr" aria-live="polite"></div>${links}</aside><section class="tafel">${tafel}</section>`;return m}
/* Frage unter der Zeichnung: A.o Auswahl (die erste stimmt, A.n sagt etwas zu den falschen) oder A.w Zahl (A.tipp hilft). gut(Text) läuft bei der richtigen Antwort */
function frage(v,un,A,gut){sprich(v,A.q);TASTE=null;
 if(A.o){un.innerHTML=`<div class="karten">${misch(A.o.map((t,i)=>[t,i])).map(([t,i])=>`<button type="button" class="kart" data-i="${i}">${t}</button>`).join('')}</div>`;const K=$$('.kart',un);return K.forEach(q=>q.onclick=()=>{const i=+q.dataset.i;if(i){q.classList.add('f');return sprich(v,`${A.q}<span>${A.n[i]}</span>`,'nein')}K.forEach(p=>{p.disabled=true;p.classList.remove('f');p.classList.add(p===q?'r':'w')});gut(A.gut)})}
 un.innerHTML='<div class="eing"></div><div class="tast_"></div>';const T=antwort(v,{okT:'Prüfen',komma:A.w%1?1:0,ok:w=>{if(Math.abs(w-A.w)<1e-9){T.mark('r');T.sperr(true);return gut(A.gut)}T.leer();T.mark('f');sprich(v,`${A.q}<span>${A.tipp}</span>`,'nein')}})}
