import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
p=P('/home/claude/portal/repos/mathematik_7Kl/index.html')
if 'function deute(' in p.t: raise SystemExit('schon umgebaut')
KURZ={
'Wie ist der Differentialquotient f ′(a) definiert?':['Grenzwert von (f(a + h) − f(a)) / h für h → 0','Grenzwert von (f(a + h) − f(a)) / h für h → ∞','Mittelwert aller Sekantensteigungen auf [a; a + h]','Quotient (f(a + h) − f(a)) / h für ein kleines h, etwa 0,001'],
'Im Differenzenquotienten steht h im Nenner. Warum darf man trotzdem h → 0 betrachten?':['Man kürzt zuerst h und lässt danach h gegen 0 gehen.','Man setzt h = 0 ein, weil 0 : 0 den Wert 1 hat.','Man nimmt eine sehr kleine Zahl und rundet am Schluss.','Der Nenner wird 0, aber der Zähler verschwindet zuerst.'],
'Wo ist eine Passstraße, die durch f beschrieben wird, am steilsten?':['wo f ′ am größten ist, also an einer Wendestelle von f','wo f am größten ist, also an einem Hochpunkt von f','wo f ′ = 0 ist, also an einer Extremstelle von f','wo f ″ am größten ist, also in der stärksten Kurve'],
'f ist im Intervall [1; 3] streng monoton steigend. Was gilt für f ′ dort?':['f ′(x) ≥ 0, meist f ′(x) > 0','f ′ ist dort ebenfalls steigend','f(x) > 0, meist auch f ′(x) > 0','f ′(x) ≤ 0, meist f ′(x) < 0'],
'Was passiert beim Ableiten mit einem konstanten Faktor, etwa 3 · x²?':['Er bleibt als Faktor stehen: 6x.','Er fällt als Konstante weg: 2x.','Er wird zur Hochzahl addiert: 5x.','Er wird mit abgeleitet, also zu 0.'],
'Was ist die Beschleunigung, mathematisch gesehen?':['die Ableitung der Geschwindigkeit nach der Zeit','die Ableitung des zurückgelegten Weges','der zurückgelegte Weg geteilt durch die Zeit','der größte Wert der Geschwindigkeit'],
'v(t) < 0 bedeutet bei einer Bewegung entlang einer Achse …':['der Körper bewegt sich gegen die Achsenrichtung','der Körper wird langsamer, er bremst gerade','der Körper befindet sich hinter dem Startpunkt','der Körper steht, bis v wieder positiv wird'],
'Warum wird ein Fallschirmspringer in dichter Luft nicht immer schneller?':['Der Luftwiderstand wächst mit dem Tempo, bis er die Schwerkraft ausgleicht.','Die Schwerkraft nimmt ab, je länger der Springer schon gefallen ist.','Die Luft wird nach unten dünner und trägt den Springer immer besser.','Die Beschleunigung bleibt gleich, nur die Uhr läuft scheinbar langsamer.'],
'An einer Wendestelle …':['wechselt der Graph die Krümmungsrichtung.','wechselt die Steigung ihr Vorzeichen.','ist die Tangente immer waagrecht.','schneidet der Graph immer die x-Achse.'],
'„Der Anstieg der Preise hat sich verlangsamt.“ Heißt das, die Preise sinken?':['Nein, sie steigen weiter, nur langsamer.','Ja, sie sinken, aber nur langsam.','Nein, sie bleiben ab jetzt gleich.','Ja, sonst wäre es kein Verlangsamen.'],
'f hat an der Stelle 3 einen Tiefpunkt. Was gilt für f ′?':['f ′ wechselt bei 3 das Vorzeichen von − nach +','f ′ wechselt bei 3 das Vorzeichen von + nach −','f ′ hat bei 3 ebenfalls einen Tiefpunkt','f ′ ist bei 3 negativ und danach positiv oder null'],
'In welcher Reihenfolge geht eine Kurvendiskussion sinnvoll vor?':['Ableitungen bilden, f ′ = 0 und f ″ = 0 lösen, dann die Punkte berechnen','Wendepunkte bestimmen, dann Ableitungen bilden, dann Nullstellen suchen','Graph zeichnen, Punkte ablesen, danach die Ableitungen dazu bilden','f = 0 lösen, die Lösungen in f ′ einsetzen, dann den Graphen zeichnen'],
'Warum muss man bei Extremwertaufgaben die Definitionsmenge angeben?':['Weil nicht jede Lösung von f ′ = 0 in der Situation Sinn ergibt.','Weil man sonst die Ableitung der Zielfunktion nicht bilden kann.','Weil f ″ sonst an der gefundenen Stelle nicht positiv wäre.','Weil eine Funktion ohne Definitionsmenge keinen Graphen hat.'],
'Was ist bei einer Extremwertaufgabe die Nebenbedingung?':['Ein Zusammenhang, mit dem man eine Variable durch die andere ersetzt','Die Formel für die Größe, die möglichst groß oder klein werden soll','Die Bedingung, dass die Ableitung der Zielfunktion null sein muss','Die Angabe, zwischen welchen Zahlen die Variable liegen darf'],
'O′(r) = 0 liefert r = 3,74. Wie prüft man, ob dort ein Minimum vorliegt?':['O″(3,74) > 0 berechnen','O(3,74) > 0 berechnen','O″(3,74) < 0 berechnen','O′(3,74) noch einmal berechnen'],
'Wann existiert der Grenzwert einer Funktion an einer Stelle a?':['wenn links- und rechtsseitiger Grenzwert existieren und gleich sind','wenn f(a) definiert ist und der Wert nicht null ist','wenn links- und rechtsseitiger Grenzwert beide null sind','wenn der Graph die x-Achse dort nicht schneidet'],
'Was ergibt 0 : 0?':['nicht definiert','null','eins','unendlich'],
'Was gehört zur Stetigkeit von f an der Stelle a?':['f(a) ist definiert, und der Grenzwert bei a ist gleich f(a).','f ist bei a differenzierbar, und f ′(a) ist nicht null.','Der Grenzwert bei a existiert, f(a) muss es nicht geben.','f(a) ist definiert, und der Graph steigt links und rechts davon.'],
'Welche Funktion ist an der Stelle 0 NICHT stetig?':['f(x) = 1 für x ≥ 0, f(x) = 0 für x &lt; 0','f(x) = x für x ≥ 0, f(x) = 0 für x &lt; 0','f(x) = |x| mit dem Knick bei x = 0','f(x) = x² für x ≥ 0, f(x) = −x für x &lt; 0'],
'Was sieht man, wenn man stark in eine glatte Kurve hineinzoomt?':['fast eine Gerade, nämlich die Tangente','fast eine Parabel, egal wie die Kurve ist','fast einen Knick, weil die Punkte einzeln werden','fast eine Treppe aus waagrechten Stücken'],
'Was ist besonders an der Funktion von Weierstraß?':['Sie ist überall stetig, aber nirgends differenzierbar.','Sie ist überall differenzierbar, aber nirgends stetig.','Sie ist nur an der Stelle 0 nicht differenzierbar.','Sie ist stetig, hat aber keinen größten Wert.'],
'Was ist eine Zufallsgröße?':['Eine Zuordnung, die jedem Ausgang eines Versuchs eine Zahl gibt','Eine Zahl, die man vor dem Versuch zufällig auswählt','Die Wahrscheinlichkeit, mit der ein Ausgang eintritt','Die Anzahl aller Ausgänge, die bei einem Versuch möglich sind'],
'Zwei Glücksspiele haben denselben Erwartungswert. Spiel 1 hat σ = 0,5 €, Spiel 2 hat σ = 8 €. Welche Aussage stimmt?':['Bei Spiel 2 schwanken die Gewinne stärker um den Erwartungswert.','Bei Spiel 2 gewinnt man auf lange Sicht mehr als bei Spiel 1.','Bei Spiel 1 gewinnt man jedes Mal genau den Erwartungswert.','Bei Spiel 1 ist der Einsatz kleiner, darum ist σ kleiner.'],
'Welche Situation lässt sich NICHT mit einer Binomialverteilung beschreiben?':['Aus 5 roten und 5 blauen Kugeln zieht man 4 ohne Zurücklegen; X = Anzahl rote.','Aus 5 roten und 5 blauen Kugeln zieht man 4 mit Zurücklegen; X = Anzahl rote.','20 unabhängige Freiwürfe mit Trefferquote 0,6; X = Anzahl der Treffer.','Ein Würfel wird 30-mal geworfen; X = Anzahl der geraden Augenzahlen.'],
'Eine Münze zeigt 15-mal Kopf bei 20 Würfen. Warum berechnet man P(X ≥ 15) und nicht P(X = 15)?':['Weil auch 16 bis 20 Köpfe den Verdacht geweckt hätten.','Weil P(X = 15) bei einer fairen Münze immer null ist.','Weil man bei einem Verdacht auf der sicheren Seite rechnet.','Weil sich P(X = 15) mit GeoGebra nicht berechnen lässt.'],
}
KURZ={re.sub(r'\s+',' ',k):v for k,v in KURZ.items()}
p.e("function qWidget(q, onAns, opt = {}) {\n","""/* Kurzcheck: Antworten gleich lang (KURZ, die richtige steht vorne) und jedes Mal gemischt (seit 27.12.2026) */
const KURZ = """+json.dumps(KURZ,ensure_ascii=False)+""";
const kcMisch = q => { if (!q.o) return q; const n = KURZ[strip(q.q).replace(/\\s+/g, ' ').trim()], o = n || q.o, a = n ? 0 : q.a; if (!n && o.every(x => /^\\s*(ja|nein)\\b/i.test(strip(x)) || /^[−-]?[\\d,.]+$/.test(strip(x).trim())) && o.length === 2) return q; const z = shuffle(o.map((_, i) => i)); return Object.assign({}, q, { o: z.map(i => o[i]), a: z.indexOf(a) }); };
"""+DEUTE+"""function qWidget(q, onAns, opt = {}) {
  q = kcMisch(q);
""")
p.e("if (!ok) fb.insertAdjacentHTML('afterbegin', `Richtig wäre <b>${fmt(q.n, 4)}</b>. `);","if (!ok) { const d = deute(v, q.n); fb.insertAdjacentHTML('afterbegin', `Richtig wäre <b>${fmt(q.n, 4)}</b>. ` + (d ? d + ' ' : '')); }")
p.e("fb.textContent = ok ? 'Richtig.' : tries < 2 ? 'Noch nicht. Versuch es noch einmal oder öffne den Lösungsweg.' : 'Noch nicht. Der Lösungsweg steht jetzt darunter.';",
"const dt = ok ? '' : fields.length > 1 ? deute(ins.map(x => parseNum(x.value)), fields.map(f => f.a)) : deute(parseNum(ins[0].value), fields[0].a); fb.textContent = ok ? 'Richtig.' : 'Noch nicht. ' + (dt ? dt + ' ' : '') + (tries < 2 ? 'Versuch es noch einmal.' : 'Der Lösungsweg steht jetzt darunter.');")
p.e("mark() { ins.forEach((i, k) => { i.classList.toggle('ok', ok(k)); i.classList.toggle('no', !ok(k)); }); } };\n  } else if (t.fmt === 'grafisch')",
"mark() { ins.forEach((i, k) => { i.classList.toggle('ok', ok(k)); i.classList.toggle('no', !ok(k)); }); }, deut() { const V = ins.map(i => vnum(i.value)), R = t.inputs.map(x => x.a); return R.length > 1 ? deute(V, R) : deute(V[0], R[0]); } };\n  } else if (t.fmt === 'grafisch')")
p.e("fb.innerHTML = tries === 1 ? '<b>Noch nicht.</b> Ein Hinweis steht jetzt dabei. Versuch es noch einmal.' : '<b>Leider wieder nicht.</b> Der Lösungsweg zeigt, wo es hakt.';",
"const dt = api.deut ? api.deut() : ''; fb.innerHTML = tries === 1 ? '<b>Noch nicht.</b> ' + (dt || 'Ein Hinweis steht jetzt dabei.') + ' Versuch es noch einmal.' : '<b>Leider wieder nicht.</b> ' + (dt ? dt + ' ' : '') + 'Der Lösungsweg zeigt, wo es hakt.';")
# Nach dem Lösungsweg: Zwillingsaufgabe
p.e("Probier gleich „Noch so eine“.'; o.onDone && o.onDone(false); }","Jetzt du: Die nächste Aufgabe ist gleich gebaut, nur mit anderen Zahlen.'; if (!more.hidden) { more.textContent = 'Jetzt du: andere Zahlen'; more.className = 'btn primary'; } o.onDone && o.onDone(false); }")
p.e("done = false; chk.disabled = true; tip.disabled = !(t.tips && t.tips.length);","done = false; more.textContent = 'Noch so eine'; more.className = 'btn ghost'; chk.disabled = true; tip.disabled = !(t.tips && t.tips.length);")
p.e("`+${gain} Meilen`","`+${gain} Lux`")
p.e("Weitere Aufgaben gibt es im Lernmodul „Meilensteine“.","Weitere Aufgaben gibt es in der Dunkelkammer.")
# Ehrlich zählen: Der Ring einer Station schließt sich erst mit dem Kurzcheck
p.e("const ratio = def => Math.min(1, pg(def.id).d.length / def.steps.length);",
"""const kcOffen = def => { if (!def.check) return false; const s = LS.get('om7-stars', {})[def.id]; return !s || (s.b || 0) < 2; };
/* Angeklickt ist noch nicht verstanden: Der Ring schließt sich erst, wenn im Kurzcheck zwei von drei Fragen richtig waren (seit 27.12.2026) */
const ratio = def => { const r = Math.min(1, pg(def.id).d.length / def.steps.length); return kcOffen(def) ? r * .9 : r; };""")
p.e(""": nS ? `<small>Nächste Station</small><span>${nS.short}</span>` : '<small>Kapitel geschafft</small><span>Zum Kapitelüberblick</span>';""",
""": MODE === 's' && pg(def.id).d.length >= n && kcOffen(def) ? '<small>Sitzt es?</small><span>Kurzcheck, drei Fragen</span>' : nS ? `<small>Nächste Station</small><span>${nS.short}</span>` : '<small>Kapitel geschafft</small><span>Zum Kapitelüberblick</span>';""")
p.e("if (dir > 0) { if (i < n - 1) go(def.id, i + 1); else if (L[k + 1])","if (dir > 0) { if (i < n - 1) go(def.id, i + 1); else if (MODE === 's' && pg(def.id).d.length >= n && kcOffen(def) && !stepBy['z' + def.id]) { stepBy['z' + def.id] = 1; runCheck(def, () => updNav(def, i)); } else if (L[k + 1])")
p.e("""(all ? `<b>Station ${def.nr} geschafft.</b> ${def.steps.length} von ${def.steps.length} Schritten erledigt.`""","""(all ? `<b>Station ${def.nr} durch.</b> ${kcOffen(def) && MODE === 's' ? 'Der Kurzcheck zeigt, ob es sitzt.' : def.steps.length + ' von ' + def.steps.length + ' Schritten erledigt.'}`""")
p.e("updRail(); updTop(); after && after();\n  };\n  ask();","updRail(); updTop(); if (CUR && CUR.def === def) updNav(def, CUR.i); after && after();\n  };\n  ask();")
# Kleinigkeiten und halber Bildschirm
p.e("@media (prefers-reduced-motion:reduce){.fin.fpop,.auf{animation:none;transition:none}}\n","""@media (prefers-reduced-motion:reduce){.fin.fpop,.auf{animation:none;transition:none}}
.vehead .vdots{margin-top:14px}
/* Halber Bildschirm neben GeoGebra: Bild kleiner, Frage und Auftrag bleiben sichtbar */
@media (max-width:939px) and (max-height:860px){
  .page.st .scn-m .mfig:has(>.mf:only-child){max-height:33vh}.scn-m .mfig .mf:only-child>svg{max-height:33vh!important}.scn-m .mf:only-child>.rel>canvas{height:31vh!important}
  .scn-h{display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 12px}.scn-h h2{margin:0;font-size:1.25rem}
  .page.st .stepbox{padding-top:6px}.scn{gap:8px 12px}.scn .opts{display:grid;gap:6px}.scn .opt{min-height:44px;padding-top:8px;padding-bottom:8px}
}
""")
p.aus()
