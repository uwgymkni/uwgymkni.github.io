'use strict';
/* Startbild und Wege. #l-lernen-4 öffnet Station 4 zum Vorführen, #s-lernen-4 zum Selberlernen */
function vStart(){document.body.classList.remove('beamer');const k=Object.keys(D.l).length;sicht('start',`<div class="kopf"><h2 class="pa lo">Wabensaal</h2><span class="sp"></span><a class="btn" href="../#3-tag">Alle Klassen</a><a class="btn" href="../3-lernen/#saal-7">Saal 7</a></div>
 <section class="half"><img src="bilder/tag.webp" alt=""><div><h1>Lernen</h1><p>Kippen, legen, begreifen</p><div class="reihe"><button class="btn v gr" data-los="s">Selbst lernen</button><button class="btn gr" data-los="l">Vorführen</button></div></div></section>
 <section class="half"><img src="bilder/nacht${kl(k,0,6)}.webp" alt=""><div><h1>Üben</h1><p>${k==0?'Sechs Lampen, alle aus':k<6?`${k} von 6 Lampen ${k==1?'brennt':'brennen'}`:'Der Saal leuchtet'}</p><div class="reihe"><button class="btn gelb gr" data-hin="ueben">Zum Üben</button></div></div></section>`);
 $$('[data-los]').forEach(b=>b.onclick=()=>{D.m=b.dataset.los;sichern();hin('lernen')})}
function weg(){const h=location.hash.slice(1),m=h.match(/^lernen-([1-6])$/),a=h.match(/^([sl])-(.+)$/);if(a){D.m=a[1];sichern();return location.replace('#'+a[2])}if(m)return vStation(+m[1]);if(h=='lernen')return vLernen();if(h.startsWith('ueben')){document.body.classList.remove('beamer');return vUeben(h.slice(6))}vStart()}
addEventListener('hashchange',weg);weg();
/* Im Vollbild am Computer läuft die Seite in einem Rahmen der Startseite */
if(window.top!==window)document.addEventListener('click',e=>{const a=e.target.closest('a[href^="../#"]');try{if(a&&window.top.omHeim){e.preventDefault();window.top.omHeim(a.hash)}}catch(x){}});
