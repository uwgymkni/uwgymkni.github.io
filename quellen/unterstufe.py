# Setzt ein Modul der Unterstufe ein: python3 quellen/unterstufe.py 2-lernen <fertige index.html>
# Fügt die Zeile für „Alle Klassen“, „Zum Üben“ und Impressum an und bricht ab, wenn beim Öffnen etwas Fremdes geladen würde.
# Bessert die Stellen aus FLICKEN aus (warnt, wenn sich ein Modul dort geändert hat) und schreibt die Stationsnamen und Baupläne für „Heute dran“ nach unterstufe/stationen.js.
import json,os,re,sys
ZEILE='<script src="/unterstufe/modul.js" defer></script>\n'
# Bei falschen Zahlen nur sagen, was wirklich stimmt. Sonst der hinterlegte Tipp statt eines Zufallssatzes.
DIAG='''const diag=(w,v)=>{const z=x=>[...String(Math.abs(x))].sort().join('');return!v?'':Math.abs(w+v)<1e-6?'Die Zahl stimmt. Schau noch einmal auf das Vorzeichen.':[10,100,1000,.1,.01,.001].some(q=>Math.abs(w/v/q-1)<1e-9)?'Die Ziffern stimmen, der Stellenwert nicht. Achte auf Komma und Nullen.':z(w).length>1&&z(w)==z(v)?'Die Ziffern stimmen, aber ihre Reihenfolge nicht.':Math.abs(w/v-1)<.03?'Ganz nah dran. Rechne noch einmal genau nach.':''};
function pruefe(a,E){'''
TIPP=lambda t,n:f"'Noch nicht. '+({t}[Math.min({n},{t}.length-1)]||'Lies die Angabe noch einmal.')"
KOMMA="'Die Ziffern stimmen, aber das Komma sitzt an der falschen Stelle.':"
NOCH="{const e=$('[data-u=erk]',v);if(e){e.textContent=fehler>1?'Zeig mir das noch einmal':'Erklärung';e.classList.toggle('%s',fehler>1)}}"
def ueben(zufall,tipp,farbe): return [('Fehlersatz: Diagnose','function pruefe(a,E){',DIAG),('Fehlersatz: Zahlenfelder',KOMMA+"'')",KOMMA+'diag(w,f.v))'),
  ('Fehlersatz: Tipp statt Zufall',f"sag(m||({zufall}),'nein')}}",f"sag(m||{TIPP(tipp,'fehler-1')},'nein');"+NOCH%farbe+'}'),
  ('Erklärung nach zwei Fehlern','a=voll(g.f(lv));','a=voll(g.f(lv));'+NOCH%farbe)]
FLICKEN={
 '2-ueben':[ # hat ab Version 4 eine eigene, genauere Diagnose
  ('Früheres schon ab Stufe 2 einmischen','if(L<3||i!=2&&i!=4)return t;','if(L<2||i!=2&&i!=4)return t;'),
  ('Spruch: kein „knapp“ ohne Grund','Knapp daneben ist auch daneben. Herrlich!','Daneben ist daneben. Herrlich!'),
  ('Erklärung nach zwei Fehlern','falsch(r[1],vers<2?pick(HILFT):a.tip[0]);','falsch(r[1],vers<2?pick(HILFT):a.tip[0]);if(vers==2)ab();'),
  ('Erklärung nach zwei Fehlern, Knopf','<button class="btn" data-u="t">Tipp</button>','${vers>1&&!o.boss?`<button class="btn" data-a="erkl:${stn0(T[n])}">Erklär es mir</button>`:\'<button class="btn" data-u="t">Tipp</button>\'}')],
 '3-ueben':[ # hat ab Fassung 4 eine eigene, genauere Diagnose
  ('Fehlersatz: Ziffern vertauscht',"const d=Math.abs(w-v),k=Z(v).includes(',');","const zf=x=>[...String(Math.abs(x))].sort().join('');if(zf(w).length>1&&zf(w)==zf(v))return'Die Ziffern stimmen, aber ihre Reihenfolge nicht.';const d=Math.abs(w-v),k=Z(v).includes(',');"),
  ('Erklärung nach zwei Fehlern',"sag(m,'nein');ablage()}};","sag(m,'nein');"+NOCH%'gelb'+"ablage()}};"),
  ('Erklärung zurücksetzen',"fehler=tipp=0;weg=fertig=gemahnt=false;","fehler=tipp=0;weg=fertig=gemahnt=false;"+NOCH%'gelb'),
  # ein eigenes Symbol fürs Modul hätte einen eigenen Lernstand: am iPad der gemeinsame Hinweis aus modul.js
  ('iPad: gemeinsames Symbol, Start','data-a="heim">iPad: Museum auf den Home-Bildschirm legen','data-a="voll">iPad: ohne Adressleiste üben'),
  ('iPad: gemeinsames Symbol, Einstellungen','data-a="heim">Auf den Home-Bildschirm legen','data-a="voll">Ohne Adressleiste üben')],
 '4-ueben':ueben('Math.random()<.2?`Vorschnell ruft herunter: „${pick(MITT)}“`:pick(NEIN)','a.tip','v')+[
  ('Pythagoras: Dreieck im richtigen Verhältnis',"const figD=(a,b,c)=>fig(X.p([[40,200],[280,200],[40,50]],'fm si w4')+X.d('M60 200v-20h-20','f0 si w2')+X.t(160,232,a,27,'tb')+X.t(22,132,b,27,'tb')+X.t(178,110,c,27,'tr'),330,245);",
   "const figD=(a,b,c,p,q)=>{const m=Math.min(240/p,150/q),x=p*m,y=q*m;return fig(X.p([[62,200],[62+x,200],[62,200-y]],'fm si w4')+X.d('M78 200v-16h-16','f0 si w2')+X.t(62+x/2,232,a,27,'tb')+X.t(52,208-y/2,b,27,'tb','end')+X.t(76+x/2,186-y/2,c,27,'tr','start'),330,245)};"),
  ('Pythagoras: Hypotenuse',"figD(Z(a*v),Z(b*v),'?')","figD(Z(a*v),Z(b*v),'?',a,b)"),('Pythagoras: Kathete',"figD(q?a:'?',q?'?':b,c)","figD(q?a:'?',q?'?':b,c,a,b)")],
 '4-lernen':[('8.4: Antwort steht beim Raten nicht im Bild','out:s=>`<span class="gf" style="margin-left:26%">${T(lin(s.k,s.d))}</span>`,\n vor:[[\'Wie sieht man der Formel an, dass die Kerze','out:(s,A)=>`<span class="gf" style="margin-left:26%">${A&&A.deck?\'y = ?\':T(lin(s.k,s.d))}</span>`,\n vor:[[\'Wie sieht man der Formel an, dass die Kerze'),
  ('4.3: Zerlegung bleibt beim Raten verdeckt',"'4.3':{w:['i'],s:()","'4.3':{w:['i'],d:[[140,285,740,330]],s:()")]}
from durchgang import MEHR   # Befunde vom 28.12.2026
for k,v in MEHR.items(): FLICKEN.setdefault(k,[]).extend(v)
import kontrolle   # Funde der Kontrolle vom 29.12.2026
for k,v in kontrolle.MEHR.items(): FLICKEN.setdefault(k,[]).extend(v)
ziel,quelle=sys.argv[1:3]
assert re.fullmatch(r'[2-4]-(lernen|ueben)',ziel),'Ziel: 2-lernen, 2-ueben, 3-lernen, 3-ueben, 4-lernen oder 4-ueben'
s=open(quelle,encoding='utf8').read().replace(ZEILE,'')
for name,alt,neu in FLICKEN.get(ziel,[]):
    if neu in s: continue
    if s.count(alt)==1: s=s.replace(alt,neu)
    else: print(f'ACHTUNG, nicht ausgebessert: {ziel}, {name} ({s.count(alt)} Fundstellen)')
fremd=re.findall(r'<(?:script|link|img|iframe)\b[^>]*(?:src|href)=["\']https?://[^>]*>|@import[^;]*https?://[^;]*|url\(["\']?https?://[^)]*',s)
assert not fremd,f'Lädt Fremdes: {fremd[:3]}'
i=s.rfind('</body>'); assert i>0,'kein </body>'
U=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','unterstufe'); d=os.path.join(U,ziel); os.makedirs(d,exist_ok=True)
open(d+'/index.html','w',encoding='utf8').write(s[:i]+ZEILE+s[i:])
S={}
for k in '234':
    m=open(f'{U}/{k}-lernen/index.html',encoding='utf8').read()
    L=re.findall(r"SC\.push\((?:\w+\()?\{k:(\d+),i:(\d+),t:'((?:[^'\\]|\\.)*)'",m); assert len(L)==m.count('SC.push('),(k,len(L),m.count('SC.push('))
    S[k]={f'{a}.{b}':re.sub(r'\\(.)',r'\1',t).replace('&shy;','') for a,b,t in sorted(L,key=lambda x:(int(x[0]),int(x[1])))}
P=re.findall(r"\{k:(\d+),id:'(\w+)',t:'([^']+)',q:",open(U+'/4-ueben/index.html',encoding='utf8').read().split('PLAN=[')[1]); assert len(P)>=25,len(P)
open(U+'/stationen.js','w',encoding='utf8').write('/* erzeugt von quellen/unterstufe.py */\nconst STATIONEN = '+json.dumps(S,ensure_ascii=False)+';\n/* Baupläne der 4. Klasse: [Kapitel, Kennung, Name] */\nconst PLAENE = '+json.dumps(P,ensure_ascii=False)+';\n'); print(ziel,'ok')
