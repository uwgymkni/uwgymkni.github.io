/* Punktemaschine: Ist ein Feld voll, werden b Punkte zu einem im nächsten Feld links, und umgekehrt.
   MASCH[Name] = t Titel, b ab wann es knallt, F Felder von links nach rechts, v Wert der Felder, z ob die Punkte gezählt werden, s(n) die Schreibweise,
   A Aufträge: st Anfang, {d, ok, gut, tipp} selbst legen oder {q …} Frage wie in tafel.js.
   PUNKTE[Klasse] = [[Maschine, Station], …]. Prüfung: ../../quellen/methoden_test.py */
'use strict';
const ist=(...z)=>n=>n.join()===z.join(),einheit=(F,n)=>n.map((v,i)=>v?`${Z(v)} ${F[i]}`:'').filter(Boolean).join(' ')||'0 '+F[F.length-1];
const PUNKTE={1:[['komma','dz-d2'],['flaeche','fi-j4'],['raum','ko-k6'],['zwei','']],2:[['neuner','1.3'],['zwei','']],3:[['raum','13.3'],['flaeche',''],['zwei','']],4:[['zwei',''],['raum','10.1']]};
const MASCH={
komma:{t:'Mit Komma',b:10,F:['Einer','Zehntel','Hundertstel'],v:[1,.1,.01],s:n=>`${n[0]},${n[1]}${n[2]}`,A:[
 {d:'Leg <b>zehn Punkte</b> zu den Hundertsteln. Dann tipp auf „10 → 1“.',ok:ist(0,1,0),gut:'Zehn Hundertstel sind ein Zehntel. 0,10 ist dasselbe wie 0,1.',tipp:'Zehn Punkte ins rechte Feld, dann knallt es.'},
 {d:'Leg die Zahl <b>2,05</b>.',ok:ist(2,0,5),gut:'Zwei Einer, kein Zehntel, fünf Hundertstel. Die Null hält den Platz frei.',tipp:'Gleich nach dem Komma kommen die Zehntel. Wie viele sind es hier?'},
 {st:[1,8,0],d:'Da liegt 1,8. Leg <b>0,5 dazu</b> und räum auf.',ok:ist(2,3,0),gut:'13 Zehntel sind 1 Einer und 3 Zehntel: 1,8 + 0,5 = 2,3',tipp:'Fünf Punkte zu den Zehnteln. Dann sind es mehr als zehn.'},
 {st:[1,0,0],d:'Da liegt 1. Nimm <b>0,3 weg</b>.',ok:ist(0,7,0),gut:'Den Einer in zehn Zehntel zerlegen, drei wegnehmen: 1 − 0,3 = 0,7',tipp:'Bei den Zehnteln liegt nichts. Zerleg zuerst den Einer.'},
 {st:[0,0,0],q:'Welche Zahl ist größer? Du darfst beide legen.',o:['0,4','0,19','Beide sind gleich groß.'],n:['','19 ist mehr als 4. Aber hier sind es 1 Zehntel und 9 Hundertstel.','Leg beide Zahlen hinein und vergleich die Zehntel.'],gut:'Vier Zehntel gegen ein Zehntel und ein bisschen.'}]},
flaeche:{t:'Flächen',b:100,F:['m²','dm²','cm²'],v:[10000,100,1],s:n=>einheit(['m²','dm²','cm²'],n),A:[
 {q:'Wie viele cm² passen in einen dm²?',o:['100','10','1000'],n:['','Zehn ergeben erst eine Reihe.','1000 wären es bei Würfeln.'],gut:'Zehn Reihen zu je zehn. Probier es gleich aus.'},
 {d:'Füll einen dm² mit <b>cm²</b> und lass es knallen.',ok:ist(0,1,0),gut:'100 cm² sind 1 dm².',tipp:'Zehn Reihen zu je zehn ins rechte Feld.'},
 {d:'Leg <b>340 cm²</b> und räum auf.',ok:ist(0,3,40),gut:'3 dm² und 40 cm², also 3,4 dm².',tipp:'Sind 100 beisammen, wird ein dm² daraus. Das geht hier dreimal.'},
 {st:[0,5,5],q:'Da liegen 505 cm². Wie viele dm² sind das?',o:['5,05 dm²','5,5 dm²','50,5 dm²'],n:['','5,5 dm² wären fünf Platten und eine halbe, also 50 cm² dazu. Hier liegen nur 5.','So viele Platten liegen da nicht.'],gut:'5 ganze und 5 Hundertstel.'},
 {st:[1,0,0],q:'Und wie viele cm² hat ein ganzer m²?',w:10000,tipp:'100 dm², und jeder hat 100 cm².',gut:'100 · 100 = 10\u2009000'}]},
raum:{t:'Rauminhalte',b:1000,F:['m³','dm³','cm³'],v:[1e6,1000,1],s:n=>einheit(['m³','dm³','cm³'],n),A:[
 {q:'Wie viele cm³ passen in einen dm³, also in einen Liter?',o:['1000','100','10'],n:['','100 sind erst die unterste Schicht.','10 sind erst eine Reihe.'],gut:'Zehn Schichten zu je hundert. Probier es gleich aus.'},
 {d:'Füll den Würfel mit <b>cm³</b> und lass es knallen.',ok:ist(0,1,0),gut:'Zehn Schichten, dann ist der Liter voll.',tipp:'+ 10 ist eine Reihe, + 100 eine ganze Schicht.'},
 {d:'Leg <b>2050 cm³</b> und räum auf.',ok:ist(0,2,50),gut:'2 Liter und 50 cm³, also 2,05 Liter.',tipp:'2000 cm³ sind zwei volle Würfel. Dann noch 50.'},
 {st:[0,3,70],q:'Da liegen 3070 cm³. Wie viele Liter sind das?',o:['3,07 Liter','3,7 Liter','30,7 Liter'],n:['','3,7 Liter wären 3 Liter und 700 cm³. Schau, wie wenig im rechten Würfel liegt.','So viele volle Würfel liegen da nicht.'],gut:'3 ganze und 70 Tausendstel.'},
 {st:[1,0,0],q:'Wie viele Liter passen in einen m³?',w:1000,tipp:'Zehn Schichten zu je hundert Würfeln.',gut:'1 m³ sind 1000 Liter. So viel Wasser wiegt eine Tonne.'}]},
neuner:{t:'Warum die Neunerregel stimmt',b:10,z:1,F:['Hunderter','Zehner','Einer'],v:[100,10,1],s:n=>String(n[0]*100+n[1]*10+n[2]),A:[
 {st:[0,0,23],d:'Da liegen 23 Punkte. Lass es knallen, bis in jedem Feld <b>weniger als zehn</b> liegen. Zähl mit, wie viele Punkte übrig bleiben.',ok:ist(0,2,3),gut:'Vorher 23 Punkte, jetzt nur noch 5. Wo sind die anderen hin?',tipp:'Tipp auf „10 → 1“, bis es nicht mehr geht.'},
 {st:[0,0,12],q:'Wie viele Punkte verschwinden bei jedem Knall?',o:['9','10','1'],n:['','Zehn gehen weg. Aber einer taucht links wieder auf.','Einer taucht links auf. Und wie viele sind rechts weg?'],gut:'Zehn weg, einer dazu. Es fehlen jedes Mal genau 9.'},
 {st:[0,0,45],d:'Jetzt 45 Punkte. Überleg zuerst, wie viele übrig bleiben, dann lass es knallen.',ok:ist(0,4,5),gut:'4 + 5 = 9. Übrig bleiben so viele Punkte wie die Ziffernsumme.',tipp:'Viermal zehn sind da drin.'},
 {st:[0,0,0],q:'Und wie viele Punkte bleiben von 132 übrig?',w:6,tipp:'Am Ende liegt in jedem Feld eine Ziffer.',gut:'1 + 3 + 2 = 6'},
 {st:[1,3,2],q:'Von 132 bleiben 6 Punkte übrig. Ist 132 durch 9 teilbar?',o:['Nein, es bleibt Rest 6.','Ja, es sind ja lauter Neuner verschwunden.','Das kann man daran nicht sehen.'],n:['','Verschwunden sind lauter Neuner, das stimmt. Aber 6 Punkte liegen noch da.','Verschwunden sind lauter Neuner. Und was liegt noch da?'],gut:'Verschwunden sind nur Neuner. Ob es sich ausgeht, sieht man an den Punkten, die übrig bleiben. Darum funktioniert die Regel mit der Ziffernsumme.'}]},
zwei:{t:'So zählt ein Computer',b:2,F:['16','8','4','2','1'],v:[16,8,4,2,1],s:n=>n.join('').replace(/^0+(?=.)/,''),A:[
 {d:'Diese Maschine knallt schon bei <b>zwei</b>. Leg 5 Punkte ganz rechts hinein und räum auf.',ok:ist(0,0,1,0,1),gut:'5 schreibt man hier 101: ein Vierer, kein Zweier, ein Einer.',tipp:'Fünf Punkte ins rechte Feld. Aus je zwei wird einer im Feld daneben.'},
 {st:[0,1,0,1,1],q:'Welche Zahl ist 1011?',w:11,tipp:'Zähl zusammen, was die Felder mit Punkt wert sind.',gut:'8 + 2 + 1 = 11'},
 {d:'Zeig die Zahl <b>13</b>.',ok:ist(0,1,1,0,1),gut:'8 + 4 + 1, also 1101.',tipp:'Fang mit dem größten Feld an, das noch hineinpasst.'},
 {st:[0,1,1,1,1],d:'Hier liegt 15. Leg <b>einen Punkt</b> ganz rechts dazu und räum auf.',ok:ist(1,0,0,0,0),gut:'Alles knallt der Reihe nach, so wie bei 999 + 1.',tipp:'Rechts sind es jetzt zwei. Tipp auf „2 → 1“ und dann weiter nach links.'},
 {st:[0,0,0,0,0],q:'Welche Ziffern gibt es in dieser Maschine?',o:['nur 0 und 1','0, 1 und 2','0 bis 9'],n:['','Bei zwei Punkten knallt es schon.','Bei zwei Punkten knallt es schon.'],gut:'Strom aus, Strom an. Mehr braucht ein Computer nicht.'}]}};

/* Inhalt eines Feldes, passend in w × h ab (x, y). voll: das Bündel, das gleich knallt */
function fuell(M,n,x,y,w,h,voll=0){if(n<=0)return'';const cx=x+w/2,cy=y+h/2;
 if(M.b<100){let c=1,g=0;for(let i=1;i<=n;i++){const q=Math.min(w/i,h/Math.ceil(n/i),64);if(q>g+.01){g=q;c=i}}const r=Math.ceil(n/c);return Array.from({length:n},(_,i)=>X.c(cx+((i%c)-(c-1)/2)*g,cy+(Math.floor(i/c)-(r-1)/2)*g,g*.37,(i<voll*M.b?'fo':'fb')+' si w2')).join('')}
 if(M.b===100){const u=Math.min(w,h)*.094,X0=cx-5*u,Y0=cy+5*u,m=Math.min(n,100);return X.r(X0,Y0-10*u,10*u,10*u,'f0 ss w2 da')+kasten(m,10,X0,Y0,u)+(m===100?X.r(X0,Y0-10*u,10*u,10*u,'f0 si w4'):'')+(n>100?X.z(cx,cy+9,`100 und ${n-100}`,26):'')}
 return wuerfel(Math.min(n,1000),cx,cy,Math.min(w/1.42,h/1.34))+(n>1000?X.z(cx,cy+9,`1000 und ${n-1000}`,26):'')}
/* Würfel aus 1000 kleinen: s Kante der Vorderseite, Schichten von unten, Reihen von vorne */
function wuerfel(n,cx,cy,s){const dx=.36*s,dy=-.27*s,x=cx-(s+dx)/2,y=cy+(s-dy)/2,P=(a,b,c)=>`${rd(x+a*s+c*dx,1)} ${rd(y-b*s+c*dy,1)}`,F=(p,f)=>`<path d="M${p.join('L')}Z" fill="${f}"/>`,L=Math.floor(n/100),r=Math.floor(n%100/10),q=n%10;
 const block=(a,b0,b1,c0,c1)=>{let d='';for(let i=0;i<=a*10+.01;i++)d+=`M${P(i/10,b0,c0)}L${P(i/10,b1,c0)}L${P(i/10,b1,c1)}`;for(let i=Math.round(b0*10);i<=b1*10+.01;i++)d+=`M${P(0,i/10,c0)}L${P(a,i/10,c0)}L${P(a,i/10,c1)}`;for(let i=Math.round(c0*10);i<=c1*10+.01;i++)d+=`M${P(0,b1,i/10)}L${P(a,b1,i/10)}L${P(a,b0,i/10)}`;
  return F([P(a,b0,c0),P(a,b1,c0),P(a,b1,c1),P(a,b0,c1)],'#C97A1E')+F([P(0,b1,c0),P(a,b1,c0),P(a,b1,c1),P(0,b1,c1)],'#F9C878')+F([P(0,b0,c0),P(a,b0,c0),P(a,b1,c0),P(0,b1,c0)],'#F2A63A')+X.w(d,'f0','stroke="#fff" stroke-width="1.200" opacity=".85"')};
 return X.w(`M${P(0,0,0)}L${P(0,0,1)}L${P(1,0,1)}M${P(0,0,1)}L${P(0,1,1)}`,'f0 ss w2 da')+(L?block(1,0,L/10,0,1):'')+(q?block(q/10,L/10,(L+1)/10,r/10,(r+1)/10):'')+(r?block(1,L/10,(L+1)/10,0,r/10):'')+X.w(`M${P(0,0,0)}L${P(1,0,0)}L${P(1,1,0)}L${P(0,1,0)}ZM${P(0,1,0)}L${P(0,1,1)}L${P(1,1,1)}L${P(1,1,0)}M${P(1,1,1)}L${P(1,0,1)}L${P(1,0,0)}`,'f0 si w2')}
