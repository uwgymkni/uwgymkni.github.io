# Dritter Umbau der 7. Klasse (28.12.2026): drei Wetten, falsche Antworten im Bild, Thema in gemischten Runden erst nach der Antwort, Auftaktkarten ohne Antwort. Läuft nach p7b.py.
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
H=os.path.dirname(os.path.abspath(__file__))+'/'; lies=lambda n: open(H+n,encoding='utf8').read()
p=P(sys.argv[1] if len(sys.argv)>1 else '/home/claude/portal/repos/mathematik_7Kl/index.html')
if 'function wette(' in p.t: raise SystemExit('schon umgebaut')
p.e("function felix(claim, resolve, onOpen) {\n",lies('wette7.js')+lies('wetten7.js')+"function felix(claim, resolve, onOpen) {\n")
p.e("/* Denkfalle */\n",lies('wette7.css')+lies('bild7.css')+lies('spaeter7.css')+"/* Denkfalle */\n")
p.e("function vCard(ty, host, o = {}) {\n  let t = ty.gen(),",lies('bild7.js')+lies('spaeter7.js')+"function vCard(ty, host, o = {}) {\n  let spaet = null, t = ty.gen(),")

# ---------- Wetten: eigene Seite vor der Szene ----------
p.e("const tp = TIPP[key]; let tippSel = null;","const tp = TIPP[key], wt = ctx.wette; let tippSel = null;\n  if (wt && figBox) addPage('Wette', figBox, [wt.seite(() => goPage(1))], Object.assign({ wette: true }, wt.solo ? {} : { tipp: true }));")
p.e("  if (figBox) addPage('Ausprobieren', figBox, rest","  if (figBox && !(wt && wt.solo)) addPage('Ausprobieren', figBox, rest")
p.e("goB.classList.toggle('primary', !!q && !q.info); } side.scrollTop = 0;","goB.classList.toggle('primary', !!q && !q.info); } if (wt) { wt.schalt(!!p.wette); scn.classList.toggle('onwette', !!p.wette); } side.scrollTop = 0;")
p.e("  updRail(); updTop();\n  if (CURRENT && CURRENT.startsWith('k-'))","  Object.values(CTX).forEach(c => c.wette && c.wette.modus());\n  updRail(); updTop();\n  if (CURRENT && CURRENT.startsWith('k-'))")
p.e("Object.assign(SCN, { 'stratos/2': { lay: 'tall' },","Object.assign(SCN, { 'stratos/1': { lay: 'tall' }, 'schachtel/1': { lay: 'stack', r: .44, k: false }, 'stratos/2': { lay: 'tall' },")
# Rettungsschwimmerin als Rennen
i=p.t.index("  'optim/5': ['Der gerade Weg ist der kürzeste."); p.t=p.t[:i]+p.t[p.t.index('\n',i)+1:]
p.e("A.drag(p => { if (run) return; set(p.x); say.innerHTML = 'Lass los und schick sie los.'; }, () => { if (!run) urteil(); }); B.drag(p => { if (!run) set(p.x); }, () => { if (!run) urteil(); }); sym(A.svg, d => { if (!run) {","A.drag((p, st) => { if (W.offen()) return W.greif(p.x, st); if (run) return; set(p.x); say.innerHTML = 'Lass los und schick sie los.'; }, () => { if (W.offen()) return W.loslassen(); if (!run) urteil(); }); B.drag(p => { if (!run && !W.offen()) set(p.x); }, () => { if (!run && !W.offen()) urteil(); }); sym(A.svg, d => { if (W.offen()) return W.taste(d); if (!run) {")
p.e("    s.hidden.push(() => { run = 0; lf.style.display = 'none'; });\n    el.append(stage(A.svg, B.svg, toolbar(bL, bR), rd, say)); licht(G);",lies('rennen7.js')+"    s.hidden.push(() => { run = 0; lf.style.display = 'none'; });\n    el.append(stage(A.svg, B.svg, toolbar(bL, bR), rd, say)); licht(G);")
p.e("'Schritt 5: Zuerst schätzen lassen, wo jede und jeder ins Wasser ginge. Die Punkte an der Tafel sammeln, dann die Zeiten vergleichen. Die Rechnung T ′(x) = 0","'Schritt 5 beginnt mit einer Wette: Jede Reihe steckt ein Fähnchen ans Ufer und sagt kurz, warum. Nach zwei oder drei Rennen zeigen die Punkte unten schon das Tal der Zeitkurve. Die Rechnung T ′(x) = 0")
# Schachtel und Sprung
i=p.t.index("build(el, s) { el.append(predict('Bei welcher Schnittlänge fasst die Schachtel am meisten?'"); j=p.t.index('\n',i); assert p.t[i:j].endswith("() => s.done())); }"); p.t=p.t[:i]+"build(el, s) { schachtelWette(el, s); }"+p.t[j:]
i=p.t.index("build(el, s) { el.append(predict('In welchem Augenblick ist ein Fallschirmspringer am schnellsten?'"); j=p.t.index('\n',i); assert p.t[i:j].endswith("() => s.done())); },"); p.t=p.t[:i]+"build(el, s) { sprungWette(el, s); },"+p.t[j:]
p.e("const tl = pl.line('over', { stroke: 'var(--left)', 'stroke-width': 3 }), dt = pl.dot('top', { fill: 'var(--gold)', r: 9 }), gl = pl.line('under', { stroke: 'var(--gold)', 'stroke-dasharray': '4 4' });","const tl = pl.line('over', { stroke: 'var(--left)', 'stroke-width': 3 }), dt = pl.dot('top', { fill: 'var(--gold)', r: 9 }), gl = pl.line('under', { stroke: 'var(--gold)', 'stroke-dasharray': '4 4' }), eure = S('g', {}, pl.g.over); s.shown.push(() => { eure.innerHTML = ''; SCHPKT.forEach(([v, c]) => S('circle', { cx: pl.X(v), cy: pl.Y(BV(v)), r: 7, fill: c, stroke: '#05070D', 'stroke-width': 1.5 }, eure)); });")
p.e("['linfak/4', 'section/3', 'potenz/3', 'stratos/1', 'schachtel/1', 'optim/3', 'bernoulli/1']","['linfak/4', 'section/3', 'potenz/3', 'optim/3', 'bernoulli/1']")
p.e("  S('stratos/1', { why: 'Die meisten tippen auf „kurz bevor sich der Fallschirm öffnet“. Leg dich fest, bevor du die Kurve siehst.' });","  S('stratos/1', { why: 'Auf der Karte am Anfang stand, dass noch 25 Kilometer vor ihm lagen. Wie lange war er da schon unterwegs?', task: 'Steck zuerst ein Fähnchen auf die Zeitachse, dann springt er.' });")
p.e("  S('schachtel/1', { why: 'Schätz zuerst. Wer möchte, faltet vorher eine echte Schachtel aus Papier.' });","  S('schachtel/1', { why: 'Wer möchte, faltet vorher eine echte Schachtel aus Papier und füllt sie mit Reis.', task: 'Steck zuerst ein Fähnchen, dann wird gefaltet und gefüllt.' });")
p.e("  T('stratos/1', 'Was muss für die Beschleunigung gelten, damit das Tempo gerade nicht mehr steigt?');","  T('stratos/1', 'Von 39 auf 25 Kilometer sind es 14 000 m.', 'Ohne Luft wäre s ≈ 5t². Wann sind 14 000 m erreicht?');")
p.e("'stratos/1': '<b>Bei Beschleunigung null.</b> Davor wird er schneller, danach langsamer.'","'stratos/1': '<b>Die Kurve hat ihren Gipfel schon nach rund 50 Sekunden.</b> Was in diesem Moment passiert, zeigt der nächste Schritt.'")
p.e("'stratos/1': [['h:.predict .q', 'Am schnellsten ist er in dem Moment, nach dem er wieder langsamer wird.'], ['p:', 'Schneller werden heißt positive Beschleunigung, langsamer werden negative.'], ['h:.opts', 'Was liegt genau dazwischen?']]","'stratos/1': [['h:.wtt .q', 'Solange die Schwerkraft stärker zieht, als die Luft bremst, wird er schneller.'], ['p:', 'Ganz oben gibt es fast keine Luft. Weiter unten wird sie dichter.'], ['h:.wtl', 'Wann kippt es? Steck dein Fähnchen auf die Zeitachse.']]")
p.e("[['h:.predict .q', 'Aus einem A4-Blatt wird an jeder Ecke ein Quadrat weggeschnitten und der Rand hochgeklappt.'], ['p:', 'Wenig wegschneiden: großer Boden, aber niedriger Rand. Viel wegschneiden: umgekehrt.'], ['h:.opts', 'Überschlage das Volumen für zwei der Werte im Kopf und wähle dann.']]","[['h:.wtt .q', 'Aus einem A4-Blatt wird an jeder Ecke ein Quadrat weggeschnitten und der Rand hochgeklappt.'], ['p:', 'Wenig wegschneiden: großer Boden, aber niedriger Rand. Viel wegschneiden: umgekehrt.'], ['h:.wtl', 'Überschlage das Volumen für zwei Schnittlängen im Kopf und steck dann dein Fähnchen.']]")

# ---------- Auftaktkarten, die ihre Antwort nicht mehr verraten ----------
p.e("  /* Rechnungen */\n  ['sekante/3',","""  H('bewegung', { t: 'Leg dich fest, bevor er fliegt. In Schritt 2 hältst du ihn genau oben an und liest es ab.' });
  H('extrem', { t: 'Die Landschaft siehst du nicht, du spürst nur den Boden unter den Füßen. Woran merkst du, dass du oben bist? Und kannst du dich dabei täuschen?' });
  H('kruemmung', { t: 'Stell dir den Graphen als Straße vor, die von links nach rechts läuft. Fahr die erste Kuppe in Gedanken ab: Wohin drehst du?' });
  H('new', { t: 'Drei Graphen stehen untereinander, eine senkrechte Linie geht durch alle drei. Zieh sie an die besonderen Stellen von f und schau, was darunter passiert.' });
  H('grenzwert', { t: 'An einer Stelle hat der Graph ein Loch, einsetzen ist dort verboten. Wie könnte man die fehlende Höhe trotzdem herausfinden?' });
  H('stetig', { t: 'Gilt das auch für den Preis in einer Parkgarage? Oder für das Guthaben auf deinem Handy?' });
  H('mikroskop', { t: 'Gleich liegt eine Parabel unter dem Mikroskop, hundertfach vergrößert. Was wird von ihrer Krümmung übrig sein? Und ist das bei jeder Kurve so?' });
  H('expln', { t: 'Bei 2ˣ ist die Steigung überall ein wenig kleiner als der Funktionswert, bei 3ˣ überall ein wenig größer.' });
  H('pass', { t: 'Prozentangaben auf Verkehrsschildern sind Steigungen. Zeig zuerst mit der flachen Hand, wie steil 100 % sind.' });
  H('imag', { t: 'Italienische Rechenmeister haben das im 16. Jahrhundert probiert und widerwillig mit Wurzeln aus negativen Zahlen weitergerechnet. Kam dabei nur Unsinn heraus?' });
  H('potenz', { t: 'Zeichne ein Quadrat mit der Seite x und mach jede Seite ein kleines Stück länger. Wo kommt Fläche dazu?' });
  /* Rechnungen */
  ['sekante/3',""")

# ---------- Dunkelkammer: Thema erst nach der Antwort ----------
p.e("h('span', { class: 'vchip t' }, ty.title), h('span', { class: 'vmil' }","...(o.spaeter ? [] : [h('span', { class: 'vchip t' }, ty.title)]), h('span', { class: 'vmil' }")
p.e("body.innerHTML = ''; tipb.innerHTML = '';","if (o.spaeter) { spaet && spaet.el.remove(); spaet = themaSpaeter(ty, () => { help++; }); body.before(spaet.el); }\n    body.innerHTML = ''; tipb.innerHTML = ''; bildb.innerHTML = '';")
p.e("vCard(ty, host, { onDone: ok => { T.ok[i] = !!ok;","vCard(ty, host, { spaeter: true, onDone: ok => { T.ok[i] = !!ok;")
p.e("vCard(ty, host, { onDone: ok => { streak =","vCard(ty, host, { spaeter: !u, onDone: ok => { streak =")
p.e("let api = null, t = null;\n  const one = () => { big.innerHTML = ''; const ty = pick(pool); t = ty.gen(); const z = h('div', { class: 'zin' }, h('p', { class: 'vhint' }, vukOf(ty.uk).short));","let api = null, t = null, th = null, tn = '';\n  const one = () => { big.innerHTML = ''; const ty = pick(pool); t = ty.gen(); tn = vukOf(ty.uk).short; th = h('p', { class: 'vhint' }, 'Welches Thema ist das?'); const z = h('div', { class: 'zin' }, th);")
p.e("const solb = btn('Auflösen', () => { api.solve();","const solb = btn('Auflösen', () => { th.textContent = 'Thema: ' + tn; api.solve();")
p.e("grid.classList.add('sol'); sol.disabled = true;","grid.classList.add('sol'); [...grid.children].forEach((c, i) => c.append(h('p', { class: 'vst4t' }, vukOf(picks[i].uk).short))); sol.disabled = true;")

# ---------- Dunkelkammer: eine falsche Antwort wird gezeichnet ----------
p.e("tipb = h('div', { class: 'vtips' }), solb = h('div'), lk = h('div');","tipb = h('div', { class: 'vtips' }), bildb = h('div'), solb = h('div'), lk = h('div');\n  const zeigBild = () => { const V = t.bild && api.werte && api.werte(); let r = null; if (V && V.length) try { r = VB.el(t.bild(V, api.pl)); } catch (e) { console.error(ty.id, e); } bildb.replaceChildren(...(r ? [r] : [])); return !!r; };")
p.e("api.solve(); api.mark && api.mark(); vRecord(ty, true, 'sol');","api.solve(); api.mark && api.mark(); spaet && spaet.auf(); if (bildb.firstChild) zeigBild(); vRecord(ty, true, 'sol');")
p.e("if (r) { done = true; body.querySelector('.vt')","if (r || tries > 1) spaet && spaet.auf();\n    if (r) { if (bildb.firstChild) zeigBild(); done = true; body.querySelector('.vt')")
p.e("if (tries === 1 && !help) giveTip(); const dt = api.deut ? api.deut() : ''; fb.innerHTML = tries === 1 ? '<b>Noch nicht.</b> ' + (dt || 'Ein Hinweis steht jetzt dabei.')","const dt = api.deut ? api.deut() : '', mb = zeigBild(); if (tries === 1 && !help && !mb) giveTip(); fb.innerHTML = tries === 1 ? '<b>Noch nicht.</b> ' + (dt || (mb ? '' : 'Ein Hinweis steht jetzt dabei.'))")
p.e("card.append(meta, body, tipb, bar, fb, lk, solb);","card.append(meta, body, tipb, bar, fb, bildb, lk, solb);")
p.e("deut() { const V = ins.map(i => vnum(i.value)),","werte() { const V = ins.map(i => vnum(i.value)); return V.every(isFinite) ? V : null; }, deut() { const V = ins.map(i => vnum(i.value)),")
p.e("api = { check: () => sel.size === 0 ? null : (sel.size === t.ok.length && t.ok.every(i => sel.has(i))),","api = { werte: () => [...sel], deut: () => t.fehl && sel.size === 1 ? t.fehl[[...sel][0]] || '' : '', check: () => sel.size === 0 ? null : (sel.size === t.ok.length && t.ok.every(i => sel.has(i))),")
p.e("api = { check: () => marks.length === 0 ? null : same(),","api = { pl, werte: () => marks.slice(), check: () => marks.length === 0 ? null : same(),")
p.e("const draw = () => { layer.innerHTML = ''; marks.forEach(m => { if (g.kind === 'x')","const draw = () => { layer.innerHTML = ''; if (pl._eb) pl._eb.innerHTML = ''; marks.forEach(m => { if (g.kind === 'x')")
p.e("      if (!ok) { const sb = h('div', { class: 'vexsol' });","      if (!ok && it.t.bild && it.a.werte) { const V = it.a.werte(); if (V && V.length) try { const r = VB.el(it.t.bild(V, it.a.pl)); r && it.w.append(r); } catch (e) { console.error(e); } }\n      if (!ok) { const sb = h('div', { class: 'vexsol' });")
def bild(id,js):
    a="vty('"+id+"', {"; i=p.t.index(a); assert p.t.count(a)==1,id; j=p.t.index("return { fmt:",i); k=p.t.find("\nvty(",i+5); assert j<k,id
    p.t=p.t[:j]+"return { "+js+", fmt:"+p.t[j+len("return { fmt:"):]; p.n+=1
F="x => peval(cs, x)"
bild('d1a',f"bild: ([k]) => VB.sek({F}, a, b, k)")
bild('d2a',f"bild: ([k]) => VB.tang({F}, x0, peval(d, x0), k, {{ vor: VB.nah(k, peval(cs, x0)) && !VB.nah(k, peval(d, x0)) ? `Das ist f(${{vf(x0)}}), also die Höhe. Gefragt ist die Steigung.` : '' }})")
bild('d3a',f"bild: ([u, v]) => VB.tang({F}, x0, k, u, {{ d: v }})")
bild('d3b',"bild: ([m], pl) => VB.anStelle(f, m, k, pl)")
bild('d4a',"bild: ([w]) => VB.streifen(F, opts[o[w]], p, q, ['Unter jedem Gipfel und jedem Tal von f geht f ′ durch null.', VB.D('Dein Graph') + ' geht an den richtigen Stellen durch null. Er liegt aber über der Achse, wo f fällt, und darunter, wo f steigt.', VB.D('Dein Graph') + ' geht neben den goldenen Linien durch null. Unter einem Gipfel oder Tal von f muss die Steigung null sein.', 'Das ist f selbst noch einmal. f ′ zeigt die Steigung von f, nicht die Höhe.'][o[w]])")
bild('k1a',f"bild: V => VB.scheitel({F}, V, xe, c)")
bild('k1b',f"bild: V => VB.gipfel({F}, V, [p, q], ['Hochpunkt', 'Tiefpunkt'])")
bild('k2a',f"bild: V => VB.wende({F}, V, xw, k)")
bild('k3b',"bild: (M, pl) => VB.wechsel(fp, M, sat ? [q] : [p, q], pl)")
bild('k4b',"bild: ([u, v]) => VB.steck(x => u * x ** 3 + v * x, x0, y0)")
bild('k5a',"bild: ([x, A]) => VB.nah(x, s) ? { b: null, s: VB.nah(A, s * s) ? '' : `Die Seite stimmt. Die andere ist dann ${U / 2} − ${vf(s)} lang, und die Fläche ist das Produkt der beiden.` } : VB.nachbarn(x => x * (U / 2 - x), x, { max: U / 2, e: ' cm', E: ' cm²', leer: 'bleibt für die andere Seite nichts übrig.' })")
bild('k5b',"bild: ([v, A]) => VB.nah(v, x) ? { b: null, s: VB.nah(A, L * L / 8, .5) ? '' : `Die Seite quer zum Fluss stimmt. Für die andere bleiben ${L} − 2 · ${vf(x)} Meter Zaun. Daraus folgt die Fläche.` } : VB.nachbarn(x => x * (L - 2 * x), v, { max: L / 2, e: ' m', E: ' m²', leer: 'bleibt für die Seite am Fluss kein Zaun übrig.' })")
bild('k5d',"bild: ([v]) => VB.nachbarn(x => x * (a - 2 * x) ** 2, v, { max: a / 2, e: ' cm', E: ' cm³', leer: 'bleibt vom Boden nichts übrig.' })")
bild('n1a',"bild: ([v]) => VB.loch(x => x + a, a, 2 * a, v)")
bild('n1b',"bild: ([v]) => VB.loch(x => x - s, r, r - s, v)")
bild('n2b',"bild: ([v]) => VB.naht(x => x * x + c, x => m * x + v, a, v)")
bild('n3b',"bild: ([v]) => VB.tang(x => a * Math.sin(x) + b * Math.exp(x) + c * x * x, 0, a + b, v, { w: 1.1, vor: VB.nah(v, b) ? 'Schau dir cos 0 noch einmal an.' : VB.nah(v, a) ? 'Schau dir e⁰ noch einmal an.' : '' })")
bild('n4b',"bild: ([u]) => VB.tang(x => (a * x + b) ** n, x0, v, u, { w: 1, vor: a !== 1 && v && VB.nah(u * a, v) ? 'Da fehlt die innere Ableitung.' : '' })")
bild('n4c',"bild: ([u]) => VB.tang(t => c0 * Math.exp(-k * t), t0, v, u, { w: 2.4, ab: 0 })")
bild('s1b',"bild: ([v]) => VB.wippe(xs, ps, E, v)")
bild('g2b',"bild: V => VB.achse(x => peval(f, x), V, other)")
bild('g4b',"bild: V => VB.zeiger(z, V)")
# Ankreuzaufgaben: Jede falsche Ableitung hat einen Grund
bild('d2b',"fehl: m.o.map(x => ([[[3 * cs[0], 2 * cs[1], cs[2] + cs[3]], 'Hier ist die Konstante noch dabei. Beim Ableiten fällt sie weg.'], [[cs[0], cs[1], cs[2]], 'Die Hochzahlen sind kleiner geworden, aber keine ist als Faktor nach vorn gewandert.'], [[3 * cs[0], 2 * cs[1], cs[2], 0], 'Die Faktoren stimmen, die Hochzahlen sind aber noch die alten.'], [[3 * cs[0], 2 * cs[1], 0], 'Der Summand mit x ist verschwunden. Seine Ableitung ist eine Zahl.'], [[3 * cs[0], cs[1], cs[2]], 'Beim quadratischen Summanden fehlt der Faktor 2.'], [[2 * cs[0], cs[1], 0], 'Nach vorn wandert die alte Hochzahl, bei x³ also die 3.']].find(z => pstr(z[0]) === x) || [])[1] || '')")
bild('n3c',"fehl: m.o.map(x => ([[a, 'Das ist nur der Faktor. Die Ableitung von ln x gehört noch dazu.'], [a * Math.log(x0), `Das ist f(${x0}), der Funktionswert.`], [1 / x0, `Der Faktor ${a} fehlt noch.`], [a * x0, 'Aus ln x wird 1/x. Also wird dividiert.'], [x0 / a, 'Zähler und Nenner sind vertauscht.']].find(z => vf(z[0], 3) === x) || [])[1] || '')")
p.e("`cos(${k})`, `${k}x · cos(${k}x)`]],","`cos(${k})`, `${k}x · cos(${k}x)`], ['Die innere Ableitung fehlt.', 'Aus dem Sinus wird außen der Kosinus.', 'Das Minus gehört zur Ableitung des Kosinus, nicht zu der des Sinus.', 'Innen bleibt alles stehen, auch das x.', 'Dazu kommt die innere Ableitung, nicht die innere Funktion.']],")
p.e("`${k}e<sup>x</sup>`, `x · e<sup>${k}x</sup>`]],","`${k}e<sup>x</sup>`, `x · e<sup>${k}x</sup>`], ['Die innere Ableitung fehlt.', 'Das ist die Potenzregel. Hier steht das x aber im Exponenten.', 'Innen bleibt alles stehen, auch das x.', 'Der Faktor stimmt, der Exponent muss aber unverändert bleiben.', 'Dazu kommt die innere Ableitung, also die Zahl vor dem x.']],")
p.e("`${n} · ${a}x<sup>${n - 1}</sup>`, `(${a})<sup>${n}</sup>`]]]);","`${n} · ${a}x<sup>${n - 1}</sup>`, `(${a})<sup>${n}</sup>`], ['Die innere Ableitung fehlt.', 'Auch die Hochzahl wandert nach vorn.', 'Die Hochzahl sinkt beim Ableiten um 1.', 'Die Klammer bleibt stehen, wie sie ist.', 'Innen bleibt alles stehen, abgeleitet wird zuerst nur außen.']]]);")
bild('n4a',"fehl: m.o.map(x => T[3][T[2].indexOf(x)] || '')")
p.aus()
