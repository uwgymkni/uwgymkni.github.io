# Zwölfter Umbau der 6. Klasse (29.12.2026): 13 doppelte Schritte weg, ihr Kern steckt in den Nachbarschritten. Läuft nach p6k.py, danach schutz.py.
#   python3 p6l.py <mathematik6.html>
# Weg: fun linear/2, tricks/1, tricks/2, typen/1, zettel/2 · poly extrem/2, zettel/2 · mod zettel/2 · exp linexp/1, training/1 · Trainer in vek, vek3, stat
# Bleibt mit Absicht: exp text/2 (Was ist gegeben, was gesucht?) und exp training/2 (Zahlen im Modell deuten)
import sys,base64,gzip,os,re
O=os.environ.get('UMBAU',os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0,O)
from lib import P
p=P(sys.argv[1])
if '-ohne1' not in gzip.decompress(base64.b64decode(re.search(r'id="om-vek">([^<]+)<',p.t)[1])).decode(): raise SystemExit('zuerst p6k.py')
def auf(id_):
    m=re.search(r'(<script type="application/octet-stream" id="om-'+id_+r'">)([^<]+)(<)',p.t); q=P.__new__(P); q.pfad='om-'+id_; q.n=0; q.t=gzip.decompress(base64.b64decode(m[2])).decode(); return q
def zu(q):
    m=re.search(r'(<script type="application/octet-stream" id="'+q.pfad+r'">)([^<]+)(<)',p.t); p.t=p.t[:m.start(2)]+base64.b64encode(gzip.compress(q.t.encode(),9,mtime=0)).decode()+p.t[m.end(2):]; p.n+=q.n; print(q.pfad,q.n,'Änderungen')
def weg(q,von,bis,neu='',ab=''):
    """Stück von `von` (einschließlich) bis `bis` (ausschließlich) ersetzen, gesucht hinter `ab`"""
    s=q.t.index(ab); i=q.t.index(von,s)
    if not ab and q.t.count(von)!=1: raise SystemExit(q.pfad+': '+von[:80])
    j=q.t.index(bis,i+1); q.t=q.t[:i]+neu+q.t[j:]; q.n+=1
def zeile(q,anf,neu='',mal=1):
    m=re.findall(r'^[ \t]*'+re.escape(anf)+r'.*\n',q.t,re.M)
    if len(m)!=mal: raise SystemExit(f'{q.pfad}: {len(m)}-mal Zeile {anf}')
    for x in m: q.t=q.t.replace(x,neu,1)
    q.n+=1
# Der Fortschritt zählt nach Platz: die weggefallenen Plätze einmal herausnehmen
def ruecken(q,**wegs):
    A='/* ================= Szenen: jeder Schritt'; js=', '.join(f'{k}: {v}' for k,v in wegs.items())
    q.e(A,"\n/* Weggefallene Schritte (29.12.2026, zweite Runde): gespeicherten Fortschritt einmal nachziehen */\n(() => { const k = PK + '-ohne2'; if (LS.get(k, 0)) return; const W = { "+js+" }; Object.keys(W).forEach(id => { const q = PROG[id], w = W[id]; if (!q) return; if (w < 0) { delete PROG[id]; return; } q.d = (q.d || []).filter(x => x !== w).map(x => x > w ? x - 1 : x); if ((q.l || 0) >= w) q.l = Math.max(0, (q.l || 0) - 1); }); LS.set(PK, PROG); LS.set(k, 1); })();\n"+A)
# Die Links zu den langen Aufgaben wandern vom eigenen Schritt in den Kasten „Mehr“ der Matura-Aufgaben
def zettel(q,n):
    i=q.t.index("id: 'zettel', part"); a=q.t.index("    {\n      t: 'Teil 2 im Liniennetz'",i); b=q.t.index("    {\n      t: 'Der Lernzettel'",i); alt=q.t[a:b]
    K=re.search(r'const K = \[\[.*?\]\];',alt)[0]; vor=q.t[:a].rstrip(); assert vor.endswith('},'),vor[-40:]
    vor=vor[:-2].rstrip()+""",
      ext: [ext('tueftler', 'Längere Aufgaben im Liniennetz', { build(el, dlg) { """+K+""" el.append(h('div', { class: 'kcards' }, K.map(([id, t, d]) => h('button', { class: 'kcard', type: 'button', onclick: () => { dlg.close(); goLin(id); } }, h('b', {}, t), h('small', {}, d))))); } })]
    },
"""
    q.t=vor+q.t[b:]; q.e("t: 'Der Lernzettel', kind: 'verstehe'","oi: 2, t: 'Der Lernzettel', kind: 'verstehe'"); zeile(q,"'zettel:1': [["); zeile(q,"'zettel:1': { q:")
    q.e("'Einen Knoten als Hausübung im Liniennetz lösen lassen.'","'Unter „Mehr“ stehen längere Aufgaben aus dem Liniennetz, gut als Hausübung.'")

# ---------- Funktionen ----------
q=auf('fun')
weg(q,"    {\n      t: 'Ab wann lohnt sich das Abo?'","  ]\n});",ab="id: 'linear', part")
q.e("hook: { q: 'Einzelfahrt oder Abo beim E-Scooter?', t: 'Die Einzelfahrt hat keine Grundgebühr, kostet aber viel pro Minute. Mit Abo zahlt man vorher etwas, dafür ist jede Minute billiger. Welches Angebot gewinnt, hängt von der Fahrzeit ab.' }","hook: { q: 'Taxi: 4 € Grundgebühr, 2 € pro Kilometer. Wo sieht man das am Graphen?', t: 'Die Grundgebühr ist die Höhe am Start, also d. Die 2 € pro Kilometer machen die Gerade steil, das ist k.' }")
zeile(q,"'linear:1': { h:"); zeile(q,"'linear:1': [['st'"); zeile(q,"'linear:1': ['Schieb"); zeile(q,"'linear:1': { q:")
q.e(", 'Vorher schätzen lassen, ab wie vielen Minuten das Abo gewinnt.']","]")
q.e("'Rosa Punkt einen Schritt rechts davon auf d + k ziehen.'), 1: ol('1 + 0,25 · x = 4 + 0,1 · x', '0,15 · x = 3, also x = 20 Minuten.') }","'Rosa Punkt einen Schritt rechts davon auf d + k ziehen.') }")
q.e("{ q: 'Tarif A: 5 € plus 1 € pro Stunde. Tarif B: 2 € pro Stunde. Was stimmt?', o: ['Bis 5 Stunden ist B billiger, danach A.', 'A ist immer billiger.', 'B ist immer billiger.'], a: 0, tip: 'Wo kosten beide gleich viel?', why: '5 + x = 2 · x gilt bei x = 5. Davor zahlt man bei A noch den Startpreis ab.' }","{ q: 'Ein Taxi kostet 4 € Grundgebühr und 2 € pro Kilometer. Wie groß ist k?', o: ['2', '4', '6'], a: 0, tip: 'Was kommt mit jedem Kilometer dazu?', why: 'Pro Kilometer sind es 2 € mehr, das ist k. Die 4 € sind der Startwert d.' }")
weg(q,"station({\n  id: 'tricks'","const labF =")
for a in ("'tricks:0': { h:","'tricks:1': { h:","tricks: ['Die Klasse","'tricks:0': [['st'","'tricks:1': [['st'","'tricks:0': ['Schieb","'tricks:1': ['Für","tricks: [{ q:","'tricks:0': { q:","'tricks:1': { q:","tricks: { 0: ol("): zeile(q,a)
weg(q,"  tricks: [\n","  lab: [\n")
q.e("'Wie viel, wie schnell, wie viel Prozent. Und wie Grafiken täuschen.'","'Wie viel, wie schnell, wie viel Prozent.'")
# Funktionstypen: sechs Rätsel, jeder gelöste Typ bekommt seinen Namen und sein Merkmal
weg(q,"    {\n      t: 'Steckbriefe'","    {\n      t: 'Wer bin ich?'")
weg(q,"    {\n      t: 'Wer bin ich?'","  ]\n});","""    {
      oi: 1, t: 'Wer bin ich?', kind: 'spiel', why: 'Jeder Hinweis schließt Graphen aus. Tippe den richtigen Graphen an, sobald du dir sicher bist.',
      task: 'Finde alle sechs Funktionstypen.',
      build(el, s) {
        /* zu jedem Hinweis die Typen, auf die er zutrifft */
        const R = [
          ['exp', [['Ich habe keine Nullstelle.', 'exp ind'], ['Ich bin für jede Zahl definiert.', 'exp lin quad pot'], ['Ich steige immer schneller.', 'exp']]],
          ['wur', [['Ich bin nicht für alle Zahlen definiert.', 'wur ind'], ['Ich habe eine Nullstelle.', 'wur lin pot'], ['Ich werde immer flacher.', 'wur']]],
          ['quad', [['Ich bin linksgekrümmt.', 'quad exp'], ['Ich falle zuerst und steige dann.', 'quad']]],
          ['pot', [['Ich steige immer.', 'pot lin exp wur'], ['Ich gehe durch den Ursprung.', 'pot wur'], ['Ich wechsle dort die Krümmung.', 'pot']]],
          ['ind', [['Ich bin punktsymmetrisch zum Ursprung.', 'ind pot'], ['Ich bestehe aus zwei Ästen.', 'ind']]],
          ['lin', [['Ich habe genau eine Nullstelle.', 'lin pot wur'], ['Ich bin nirgends gekrümmt.', 'lin']]]
        ];
        let r = 0, k = 1, wart = false; const n = h('p', { class: 'q' }), hints = h('ol', { class: 'hints' }), fb = h('div', { class: 'fb' }), more = btn('Nächster Hinweis', () => { if (k < R[r][1].length) { k++; showH(); fb.textContent = ''; } }, 'ghost');
        const o = { x0: -5, x1: 5, y0: -4, y1: 6, W: 220, H: 110, col: 'var(--dx)' };
        const bs = TYP.map(T => { const b = h('button', { class: 'opt gopt', type: 'button', 'aria-label': 'Graph' }); b.innerHTML = mini(x => T.k === 'ind' && Math.abs(x) < .08 ? NaN : T.f(x), o).outerHTML; b.append(h('span', { class: 'gname' })); b.onclick = () => pick(T, b); return b; });
        const showH = () => { n.textContent = `Wer bin ich? Rätsel ${r + 1} von ${R.length}`; hints.innerHTML = ''; R[r][1].slice(0, k).forEach(t => hints.append(h('li', {}, t[0]))); more.disabled = k >= R[r][1].length; };
        function pick(T, b) {
          if (wart || r >= R.length) return;
          if (T.k === R[r][0]) {
            b.classList.add('ok', 'fertig'); b.setAttribute('aria-label', T.t); b.querySelector('.gname').innerHTML = `<b>${T.t}</b> ${T.r[3]}`;
            fb.className = 'fb ok'; fb.innerHTML = `<b>Richtig, ${T.t}</b>${k === 1 ? ', schon nach dem ersten Hinweis' : ''}.`; r++; k = 1; wart = true;
            setTimeout(() => { wart = false; bs.forEach(x => x.classList.remove('ok', 'no')); fb.className = 'fb'; if (r < R.length) { showH(); fb.textContent = ''; } else { n.textContent = 'Alle sechs gefunden.'; hints.innerHTML = ''; more.hidden = true; fb.textContent = ''; s.done('<b>Alle sechs gefunden.</b> Wenige Eigenschaften genügen.'); } }, 1100);
            return;
          }
          const f = R[r][1].slice(0, k).find(t => !t[1].split(' ').includes(T.k));
          if (f) { b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 600); fb.className = 'fb no'; fb.textContent = `„${f[0]}“ stimmt bei diesem Graphen nicht.`; }
          else { fb.className = 'fb'; fb.textContent = 'Das passt auch. Gesucht ist aber ein anderer, hol dir den nächsten Hinweis.'; }
        }
        showH();
        el.append(h('div', { class: 'exc raetsel' }, n, hints, h('div', { class: 'ansrow' }, more, fb), h('div', { class: 'gpick6' }, bs)));
      }
    }
""",ab="id: 'typen', part")
zeile(q,"'typen:0': { h:"); zeile(q,"'typen:0': [['q:0'"); zeile(q,"'typen:0': ['Tippe"); zeile(q,"'typen:0': { q:")
q.e("s: 'Gute Fragen schließen viele Kandidaten auf einmal aus.'","s: 'Linear: überall gleiche Steigung. Quadratisch: ein Scheitel. Wurzel: beginnt bei 0. Indirekt: zwei Äste. Exponentiell: nie null.'")
q.e("typen: { 0: ol('Vier verschiedene Typen antippen.'), 1: ol('Keine Nullstelle, überall definiert: exponentiell.', 'Nicht überall definiert, eine Nullstelle: Wurzel.', 'Fällt, dann steigt: quadratisch.') }","typen: { 1: ol('Keine Nullstelle, überall definiert: exponentiell.', 'Nicht überall definiert, eine Nullstelle: Wurzel.', 'Fällt, dann steigt: quadratisch.', 'Steigt immer, geht durch den Ursprung, wechselt die Krümmung: x³.', 'Zwei Äste: indirekt.', 'Nirgends gekrümmt: linear.') }")
zettel(q,3)
q.e("Zuerst drei Aufgaben wie bei der Matura, dann längere Aufgaben im Liniennetz, zum Schluss der Lernzettel.","Zuerst drei Aufgaben wie bei der Matura, dann der Lernzettel.")
ruecken(q,linear=1,tricks=-1,typen=0,zettel=1); zu(q)

# ---------- Polynomfunktionen: Wendepunkte gleich mitzählen ----------
q=auf('poly')
E=re.search(r"      ext: \[ext\('warum', 'Warum eine Parabel keinen Wendepunkt hat'.*\]\n",q.t)[0]
weg(q,"    {\n      t: 'Höchstens n − 2 Wendepunkte'","    {\n      t: 'Hochpunkt ist nicht Maximum'")
q.e("t: 'Hochpunkt ist nicht Maximum'","oi: 2, t: 'Hochpunkt ist nicht Maximum'")
q.e("t: 'Höchstens n − 1', kind: 'entdecke', why: 'Der Regler macht Wellen. Zähl bei jedem Grad Hoch- und Tiefpunkte.',\n      task: 'Hol bei jedem Grad die meisten Gipfel und Täler heraus.'","t: 'Was der Grad erlaubt', kind: 'entdecke', why: 'Der Regler macht Wellen. Zähl bei jedem Grad Gipfel, Täler und Wendepunkte.',\n      task: 'Hol bei jedem Grad so viele Punkte heraus, wie es geht.'")
q.e("const best = { 2: 0, 3: 0, 4: 0, 5: 0 };","const best = { 2: 0, 3: 0, 4: 0, 5: 0 }, bw = { 2: 0, 3: 0, 4: 0, 5: 0 };")
q.e("best[n] = Math.max(best[n], e.length); cnt.innerHTML = `<b>${e.length}</b> Hoch- und Tiefpunkte`;","""const wp = roots(x => D2(f, x), -2.29, 2.3, 1200).filter(x => D2(f, x - .04) * D2(f, x + .04) < 0);
          wp.forEach(x => S('circle', { cx: pl.X(x), cy: pl.Y(f(x)), r: 7.5, fill: 'var(--gold)', stroke: 'var(--halo)', 'stroke-width': 3 }, gE));
          best[n] = Math.max(best[n], e.length); bw[n] = Math.max(bw[n], wp.length); cnt.innerHTML = '';""")
q.e("tb.innerHTML = [2, 3, 4, 5].map(k => `<div><span>Grad ${k}</span><i class=\"${best[k] === k - 1 ? 'on' : ''}\">${best[k]}</i></div>`).join('');","tb.innerHTML = '<div class=\"kopf\"><span></span><small>Gipfel und Täler</small><small>Wendepunkte</small></div>' + [2, 3, 4, 5].map(k => `<div${k === n ? ' class=\"hier\"' : ''}><span>Grad ${k}</span><i class=\"${best[k] === k - 1 ? 'on' : ''}\">${best[k]}</i><i class=\"${best[k] === k - 1 && bw[k] === k - 2 ? 'on' : ''}\">${bw[k]}</i></div>`).join('');")
q.e("say.innerHTML = best[n] === n - 1 ? `Mehr als ${n - 1} gehen bei Grad ${n} nicht.` : 'Schieb weiter.';\n          if ([2, 3, 4, 5].every(k => best[k] === k - 1)) s.done('<b>Geschafft.</b> Grad n: höchstens n − 1.');","say.innerHTML = best[n] === n - 1 && bw[n] === n - 2 ? `Mehr geht bei Grad ${n} nicht.` : 'Schieb weiter.';\n          if ([2, 3, 4, 5].every(k => best[k] === k - 1 && bw[k] === k - 2)) s.done('<b>Geschafft.</b> Grad n: höchstens n − 1 Gipfel und Täler, höchstens n − 2 Wendepunkte.');")
q.e("h('div', { class: 'block' }, cnt, tb, say));\n      }\n    },\n    {\n      oi: 2,","h('div', { class: 'block' }, tb, say));\n      },\n"+E+"    },\n    {\n      oi: 2,")
q.e(", cnt = h('div', { class: 'zcount' }), tb = h('div', { class: 'zlist' })",", tb = h('div', { class: 'zlist zwei' })"); q.e(" cnt.innerHTML = '';\n          tb.","\n          tb.")
zeile(q,"'extrem:0': { h:","  'extrem:0': { h: 'Grad n: höchstens n − 1 Hoch- und Tiefpunkte, höchstens n − 2 Wendepunkte.', s: 'Grad 3 hat immer genau einen Wendepunkt. „Höchstens“ heißt: Es können auch weniger sein.' },\n")
for a in ("'extrem:1': { h:","'extrem:1': [['st'","'extrem:1': ['Tippe","'extrem:1': { q:"): zeile(q,a)
q.e("'extrem:0': { q: 'Wie viele Gipfel und Täler erlaubt der Grad?' }","'extrem:0': { q: 'Wie viele Gipfel, Täler und Wendepunkte erlaubt der Grad?' }")
q.e("'Mit diesem Regler machst du Wellen dazu. Darunter wird mitgezählt.'","'Mit diesem Regler machst du Wellen dazu. Gold sind die Wendepunkte: Dort wechselt die Kurve von links auf rechts.'")
q.e("'Mit dem Lenkrad mitlenken lassen und Wendepunkte laut zählen.', ",""); q.e("'Gemeinsam eine Tabelle Grad gegen Gipfel und Täler an die Tafel schreiben.'","'Vor dem Schieben tippen lassen: Wie viele Gipfel, Täler und Wendepunkte schafft Grad 5?'")
q.e("'Grad 2: 1, Grad 3: 2, Grad 4: 3, Grad 5: 4.'), 1: ol('Bei jedem Grad „Losfahren“ tippen.', 'Grad 3: 1, Grad 4: 2, Grad 5: 3 Wendepunkte.'), 2:","'Gipfel und Täler: 1, 2, 3, 4.', 'Wendepunkte: 0, 1, 2, 3.'), 2:")
zettel(q,3); q.e("Drei Matura-Aufgaben, längere im Liniennetz, dann der Lernzettel.","Zuerst drei Matura-Aufgaben, dann der Lernzettel.")
ruecken(q,extrem=1,zettel=1); zu(q)

# ---------- Gleichungen und Modelle ----------
q=auf('mod'); zettel(q,3); q.e("Matura-Aufgaben, längere im Liniennetz, dann der Lernzettel.","Zuerst vier Matura-Aufgaben, dann der Lernzettel."); q.e("'Matura-Aufgaben, Teil 2 im Liniennetz und Lernzettel.'","'Matura-Aufgaben und Lernzettel.'"); ruecken(q,zettel=1); zu(q)

# ---------- Exponentialfunktionen ----------
q=auf('exp')
weg(q,"    {\n      t: 'Die Sprache verrät das Modell'","    {\n      t: 'Der Datentest'")
q.e("t: 'Der Datentest', kind:","oi: 1, t: 'Der Datentest', kind:")
i=q.t.index("id: 'linexp', part"); i=q.t.index("t: 'Der Datentest'",i); j=q.t.index("    {\n      t: '",i); q.t=q.t[:j]+q.t[j:].replace("    {\n      t: '","    {\n      oi: 2, t: '",1); q.n+=1
q.e("Welches Modell passt, verrät oft schon die Sprache. Bei Messdaten entscheidet eine einfache Rechnung.","Welches Modell zu Messdaten passt, entscheidet eine einfache Rechnung.")
zeile(q,"'linexp:0': { h:"); zeile(q,"'linexp:0': [['h:.sorter'"); zeile(q,"0: ol('Steht ein Prozentsatz oder")
for a in re.findall(r"^  'linexp:0': .*\n",q.t,re.M): q.t=q.t.replace(a,''); q.n+=1
q.e("linexp: ['Die Karten der Sprachsortierung laut vorlesen lassen.', ","linexp: ['Bei jedem Datensatz zuerst tippen lassen: Gerade oder Kurve?', ")
q.e("pl.axes({ xt: niceStep(xn - x0, 6), yt: niceStep(top - bot, 5), xf: v => fmt(v, 0), yf: v => fmtG(v, 1) });","pl.axes({ xt: Math.max(1, niceStep(xn - x0, 6)), yt: niceStep(top - bot, 5), xf: v => fmt(v, 0), yf: v => fmtG(v, 1) });") # halbe Tage ergaben doppelte Zahlen
q.e("y0: bot, y1: top, W: 900, H: 300, pl: 64,","y0: bot, y1: top, W: 900, H: 300, pl: 118,")
weg(q,"const TRAIN = {\n","station({\n  id: 'training'")
weg(q,"    {\n      t: 'Vier Situationen, eine Funktion'","    {\n      t: 'Parameter deuten'")
q.e("t: 'Parameter deuten', kind: 'probiere', why: 'Bei jeder Aufgabe gibt es eine Frage nach der Bedeutung. Ordne jeder Zahl die passende Deutung zu.'","oi: 1, t: 'Parameter deuten', kind: 'probiere', why: 'Jede Zahl in einem Modell bedeutet etwas. Ordne jeder Zahl die passende Deutung zu.'")
q.e("short: 'Schularbeits-Training', title: 'Schularbeits-Training: vier Situationen',","short: 'Zahlen deuten', title: 'Was die Zahlen im Modell bedeuten',")
i=q.t.index("id: 'training', part"); m=re.search(r"  hook: \{.*\},\n",q.t[i:]); q.t=q.t[:i]+q.t[i:].replace(m[0],"  hook: { q: '1,025 oder 0,82: Was sagt der Faktor?', t: '1,025 heißt plus 2,5 %. 0,82 heißt, es bleiben 82 %. Dazu gehört immer der Schritt: pro Jahr, pro Stunde, pro Meter.' },\n",1); q.n+=1
for a in ("'training:0': { h:","'training:0': [['q:0'","'training:0': ['Wähle","'training:0': { q:","0: ol('Wähle eine Situation und decke"): zeile(q,a)
q.e("training: ['Die vier Situationen eignen sich als Stationenbetrieb vor der Schularbeit: jede Gruppe eine Situation, danach kurz vorstellen.']","training: ['Jede Deutung als ganzen Satz sagen lassen, mit Einheit und Schritt.']")
q.e("training: ['Vier Situationen, vier Fallen. Erkennst du, was c und a bedeuten?', 'Das Training für die Schularbeit.']","training: ['1,025 oder 0,82: Was sagt der Faktor?', 'Jede Zahl im Modell hat eine Bedeutung.']")
ruecken(q,linexp=0,training=0); zu(q)

# ---------- Trainer weg: dieselben Aufgabentypen stehen mit neuen Zahlen im Liniennetz ----------
for mod,st,von,mat in (('vek','trainer',"/* kleines Kontrollbild */","matura"),('vek3','trainer3',"function miniV3(","matura3"),('stat','trainer',"/* Kontrollbilder */","matura")):
    q=auf(mod); weg(q,von,"station({\n  id: '"+mat+"'")
    for a in (f"'{st}:0': {{ h:",f"{st}: ['Gut als",f"'{st}:0': [['q:",f"'{st}:0': ['",f"'{st}:0': {{ q:",f"{st}: {{ 0: ol("): zeile(q,a)
    m=re.search(r"^part\((\d), 'Üben und Matura', 'Ein Trainer[^']*'\);",q.t,re.M); q.t=q.t.replace(m[0],f"part({m[1]}, 'Matura', 'Aufgaben im Stil der Matura und ein Lernzettel.');"); q.n+=1
    if mod=='stat':
        # Lügen mit Grafiken: zu jedem Trick ein Auftrag (aus dem Kapitel Funktionen übernommen)
        q.e("task: 'Beim Trick „Bild aufblasen“: Stell das rechte Bild so ein, dass es den Gewinnzuwachs von 44&#8239;% ehrlich zeigt.'","task: 'Erfülle bei jedem der drei Tricks den Auftrag.'")
        q.e("why: 'Probiere alle drei Tricks aus. Oben steht jeweils die Schlagzeile, die zum Bild passen würde, und der ehrliche Wert.'","why: 'Die Zahlen bleiben gleich, nur das Bild ändert sich. Lies die Schlagzeile und vergleich sie mit dem ehrlichen Wert.'")
        q.e("Mundus vult decipi, die Welt will betrogen werden, sagten schon die Römer. Mit drei Handgriffen an einer Grafik gelingt das: an der Achse, am Zeitraum, an der Bildgröße.","Drei Handgriffe an der Grafik genügen: an der Achse, am Zeitraum, an der Bildgröße.")
        q.e("k = 1.44, honestDone = false;","k = 1.44; const fertig = new Set(), auft = h('div', { class: 'auft' }), AUF = { achse: 'Lass den rechten Balken dreimal so hoch aussehen.', zeit: 'Lass den Umsatz um mehr als die Hälfte einbrechen.', bild: 'Stell das rechte Bild ehrlich ein: + 44&#8239;% Fläche.' };\n        const hit = (m, txt) => { if (fertig.has(m)) return; fertig.add(m); const c = tog.el.querySelectorAll('.qc')[['achse', 'zeit', 'bild'].indexOf(m)]; if (c) c.classList.add('done'); if (fertig.size === 3) s.done('<b>Alle drei Aufträge erfüllt.</b> Jetzt fällst du nicht mehr darauf herein.'); else toast(`<b>${txt}</b> Noch ${fertig.size === 1 ? 'zwei Aufträge' : 'ein Auftrag'}.`); };")
        q.e("slider('Achse beginnt bei', 0, 590, 10,","slider('Achse beginnt bei', 0, 595, 5,")
        q.e("' Hier passt das Bild zur Zahl.'}`;","' Hier passt das Bild zur Zahl.'}`; if (ratio >= 3 - 1e-9) hit('achse', 'Dreimal so hoch, nur 3 % mehr.');")
        q.e("Wer den Zeitraum wählt, wählt die Schlagzeile.`;","Wer den Zeitraum wählt, wählt die Schlagzeile.`; if (ch < -50) hit('zeit', 'Von 24 000 € auf 11 000 €.');")
        q.e("if (ok && !honestDone) { honestDone = true; s.done('<b>Ehrlich eingestellt.</b> 1,2 · 1,2 = 1,44, die Fläche wächst um 44&#8239;%.'); }","if (ok) hit('bild', '1,2 · 1,2 = 1,44: ehrlich.');")
        q.e("          g.innerHTML = '';\n          if (mode === 'achse') {","          g.innerHTML = ''; sv.setAttribute('viewBox', mode === 'bild' ? '130 130 740 375' : '80 160 770 340');\n          if (mode === 'achse') {")
        q.e("T(g, 150, 196, 'Mitglieder im Sportverein'","T(g, 150, 182, 'Mitglieder im Sportverein'"); q.e("T(g, 150, 196, 'Jahresumsatz einer Firma in €'","T(g, 150, 182, 'Jahresumsatz einer Firma in €'")
        i=q.t.index("id: 'luegen', part"); j=q.t.index("        const tog = bigToggle([{ k: 'achse'",i)
        s=q.t[i:j]; e=s.rindex("        }\n"); s=s[:e]+"          auft.innerHTML = `<b>${fertig.has(mode) ? 'Erfüllt' : 'Auftrag'}:</b> ${AUF[mode]}`; auft.classList.toggle('ok', fertig.has(mode));\n"+s[e:]; q.t=q.t[:i]+s+q.t[j:]; q.n+=1
        q.e("vdstage(sv, ovl('tl wide', head, sub)), toolbar(ctl));\n        el.append(mc('Der Gewinn einer Firma","vdstage(sv, ovl('tl wide', auft, head, sub)), toolbar(ctl));\n        el.append(mc('Der Gewinn einer Firma")
        q.e("luegen: { 0: ol('Wähle „Bild aufblasen“.', 'Die Fläche soll um 44&#8239;% wachsen, also mal 1,44.', `Beide Seiten mit ${SQ('1,44')} = 1,2 multiplizieren: Regler auf 1,20.`) }","luegen: { 0: ol('Achse: ab 591 bleiben höchstens 9 und 27 übrig, das ist dreimal so hoch. Regler auf 595.', 'Zeitraum: vom Hoch 2016 bis zum Tief 2019, von 24 000 € auf 11 000 €.', `Bild: Die Fläche soll mal 1,44 wachsen, beide Seiten also mal ${SQ('1,44')} = 1,2.`) }")
        q.e("'luegen:0': ['Das Auge vergleicht bei Bildern die Fläche, nicht die Höhe.', 'Wird jede Seite mit k gestreckt, wächst die Fläche mit k². Gesucht ist also k mit k² = 1,44.']","'luegen:0': ['Achse: Schieb den Anfang ganz nach oben.', 'Zeitraum: Such ein Hoch und danach ein Tief.', 'Bild: Wird jede Seite mit k gestreckt, wächst die Fläche mit k². Gesucht ist k mit k² = 1,44.']")
        q.e("  luegen: [\n    { q: 'Ein Säulendiagramm","  luegen: [\n    { q: 'Zwei Balken stehen für 90 und 100. Die Achse beginnt bei 80. Wievielmal so hoch wirkt der zweite Balken?', n: 2, tol: .01, l: '', u: '-mal', s: '2-mal', tip: 'Von beiden Balken fehlen unten 80.', why: 'Zu sehen sind nur 10 und 20. Der zweite wirkt doppelt so hoch, ist aber nur rund 11 % größer.' },\n    { q: 'Ein Säulendiagramm")
    ruecken(q,**{st:-1}); zu(q)

# ---------- Suche ----------
q=auf('idx')
def eintrag(ziel,neu):
    m=[x for x in re.finditer(r'\["L", "(?:[^"\\]|\\.)*", "(?:[^"\\]|\\.)*", "'+re.escape(ziel)+r'", "(?:[^"\\]|\\.)*", "(?:[^"\\]|\\.)*"\](, )?',q.t)]
    if len(m)!=1: raise SystemExit(f'Suche {ziel}: {len(m)}')
    q.t=q.t[:m[0].start()]+(neu(m[0][0]) if neu else '')+q.t[m[0].end():]; q.n+=1
def um(alt,neu,*r):
    def f(s):
        for a,b in ((alt,neu),)+r:
            assert a in s,a
            s=s.replace(a,b)
        return s
    eintrag(alt,f)
for z in ('fun/linear/2','fun/tricks/1','fun/tricks/2','fun/typen/1','fun/zettel/2','poly/extrem/2','poly/zettel/2','mod/zettel/2','exp/linexp/1','exp/training/1','vek/trainer/1','vek3/trainer3/1','stat/trainer/1'): eintrag(z,None)
um('fun/typen/2','fun/typen/1',('Wer bin ich? Wenige','Funktionstypen, Steckbriefe: linear, quadratisch, Potenz, indirekt, Wurzel, exponentiell. Wenige'))
for k in ('fun','poly','mod'): um(k+'/zettel/3',k+'/zettel/2')
um('poly/extrem/1','poly/extrem/1',('Wie viele Gipfel und Täler erlaubt der Grad?','Wie viele Gipfel, Täler und Wendepunkte erlaubt der Grad?'),('Höchstens n − 1 Grad n: höchstens n − 1 Hoch- und Tiefpunkte.','Grad n: höchstens n − 1 Hoch- und Tiefpunkte, höchstens n − 2 Wendepunkte.'))
um('poly/extrem/3','poly/extrem/2'); um('exp/linexp/2','exp/linexp/1'); um('exp/linexp/3','exp/linexp/2')
um('exp/training/2','exp/training/1',('Schularbeits-Training: vier Situationen','Was die Zahlen im Modell bedeuten'),('Schularbeits-Training','Zahlen deuten'))
um('stat/luegen/1','stat/luegen/1',('Die Werbeabteilung Die','Wie Grafiken täuschen: abgeschnittene Achse, passender Zeitraum, aufgeblasenes Bild. Die'))
zu(q)

# ---------- Verweise zwischen Lernen und Üben, Startseite ----------
p.e('"linear/1": "fu.wert", "linear/2": "fu.arg"','"linear/1": "fu.wert"'); p.e('"tricks/1": "am.kontext", "tricks/2": "am.proz", ',''); p.e('"typen/1": "fu.prop", "typen/2": "fu.prop"','"typen/1": "fu.prop"')
p.e('"extrem/2": "py.verlauf", "extrem/3": "py.glob"','"extrem/2": "py.glob"'); p.e('"py.glob": "poly/extrem/3"','"py.glob": "poly/extrem/2"')
p.e('"linexp/2": "ex.lin", "linexp/3": "ex.offen", "training/1": "ex.sicher", "training/2": "ex.luecke"','"linexp/2": "ex.offen", "training/1": "ex.luecke"')
p.e('"ex.offen": "exp/linexp/3"','"ex.offen": "exp/linexp/2"'); p.e('"ex.poly": "exp/linexp/3"','"ex.poly": "exp/linexp/2"')
p.e(', "trainer/1": "v2.zu"',''); p.e(', "trainer3/1": "r.zu"',''); p.e('"v2.zu": "vek/trainer/1"','"v2.zu": "vek/rechnen/1"'); p.e('"r.zu": "vek3/trainer3/1"','"r.zu": "vek3/normal3/1"')
p.e('data-l="19 Stationen: Funktionsbegriff','data-l="18 Stationen: Funktionsbegriff'); p.e('data-s="19 Stationen, mit Kurzcheck','data-s="18 Stationen, mit Kurzcheck')
p.e('<b>Vektoren in der Ebene</b><small>9 Stationen','<b>Vektoren in der Ebene</b><small>8 Stationen'); p.e('<b>Vektoren im Raum</b><small>9 Stationen','<b>Vektoren im Raum</b><small>8 Stationen'); p.e('<b>Daten und Zufall</b><small>11 Stationen','<b>Daten und Zufall</b><small>10 Stationen')
# alte Adressen, die verlinkt sein können
p.e("    if (h === 'heft') return heftShow();\n    const i = h.indexOf('/')","    if (h === 'heft') return heftShow();\n    if (/^fun\\/tricks/.test(h)) return location.replace('#stat/luegen/1');\n    if (/^(vek|stat)\\/trainer|^vek3\\/trainer3/.test(h)) return location.replace('#lin');\n    const i = h.indexOf('/')")
p.aus()
