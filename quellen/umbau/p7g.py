# Siebenter Umbau der 7. Klasse (29.12.2026): bestätigte Funde der Tester 71 bis 74 und des Kontrollagenten. Läuft nach p7f.py, auch auf der Artefaktfassung.
# Aufruf: python3 p7g.py …/mathematik_7Kl/index.html. Bricht ab, wenn eine Stelle nicht passt.
import sys,os; sys.dont_write_bytecode=True; H=os.path.dirname(os.path.abspath(__file__)); sys.path[:0]=[H,'/home/claude/portal/repos/uwgymkni.github.io/quellen/umbau']
from lib import *
p=P(sys.argv[1] if len(sys.argv)>1 else '/home/claude/portal/repos/mathematik_7Kl/index.html')
if 'const gerundet' in p.t: raise SystemExit('schon umgebaut')

# ---------- SCHWER ----------
# binomial/1: Der Binomialkoeffizient stand als Quelltext da
BK=lambda a,b: f'<span class="bk"><span><span>{a}</span><i> über </i><span>{b}</span></span></span>'
p.e("h('span', { class: 'fb1' }, '"+BK('n','k')+"')","h('span', { class: 'fb1', html: '"+BK('n','k')+"' })")
p.e("h('div', { class: 'say2' }, 'Bei Lea: "+BK(5,3)+" · 0,7³ · 0,3² = 10 · 0,343 · 0,09 ≈ 0,309')","h('div', { class: 'say2', html: 'Bei Lea: "+BK(5,3)+" · 0,7³ · 0,3² = 10 · 0,343 · 0,09 ≈ 0,309' })")
p.e(".bigf span{padding:8px 14px;border-radius:12px}",".bigf>span{padding:8px 14px;border-radius:12px}")
# erwartung/3: Die Wippe kippte zur leichteren Seite, der Satz daneben nannte die schwerere
p.e("target = clamp(-T * 5, -8, 8)","target = clamp(T * 5, -8, 8)")
# Handy: Die Abdeckung lag über dem ganzen Schritt, weil .scn-m dort nicht positioniert war
p.e(".scn-m:has(>.mfig:not(.off)>.mf:nth-child(2)),.scn-m:has(>.mlow:not(.off)){position:static}",".scn-m:has(>.mfig:not(.off)>.mf:nth-child(2)),.scn-m:has(>.mlow:not(.off)){position:relative;top:auto;z-index:auto}")
# g2d: Bei dreifacher Nullstelle ist „schneidet“ auch wahr
p.e("hat f eine {0} Nullstelle, und der Graph {1} die x-Achse dort.`","hat f eine {0} Nullstelle. Der Graph {1}.`")
p.e("{ o: ['schneidet', 'berührt', 'schneidet mit waagrechter Tangente'], a: m - 1 }","{ o: ['schneidet die x-Achse dort schräg', 'berührt die x-Achse dort nur', 'schneidet die x-Achse dort mit waagrechter Tangente'], a: m - 1 }")
p.e("'Einfach: Vorzeichenwechsel, der Graph schneidet.'","'Einfach: Vorzeichenwechsel, der Graph schneidet schräg.'")
# sekante/4: „: 0 = 6“, Bruchstrich, Klammer um negative Zahlen
p.e("const v = parseFloat(i.value.replace(/[−–]/g, '-').replace(',', '.')); if (!isFinite(v)) return m(false, 'Schreib eine Zahl, zum Beispiel 0,1.');","const v = parseNum(i.value), d = Math.abs(v) < 1e-4 ? 10 : 6, kl = x => x < 0 ? `(${fmt(x, d)})` : fmt(x, d); if (!isFinite(v)) return m(false, 'Schreib eine Zahl, zum Beispiel 0,1.'); if (v && Math.abs(v) < 1e-9) return m(false, 'So viele Nullen kann die Anzeige nicht mehr zeigen. Nimm höchstens neun Stellen nach dem Komma.');")
p.e("`(${fmt(3 + v, 6)}² − 9) : ${fmt(v, 6)} = ${fmt(q, 6)}` + (Math.abs(v) < .001 ? '' : `. Noch ${fmt(Math.abs(v), 6)} von 6 entfernt.`)","`(${kl(3 + v)}² − 9) : ${kl(v)} = ${fmt(q, d)}` + (Math.abs(v) < .001 ? '' : `. Noch ${fmt(Math.abs(v), 6)} von 6 entfernt.`)")
p.e("const v = parseFloat(i.value.replace(',', '.').replace('−', '-')); if (!isFinite(v) || !v)","const v = parseNum(i.value); if (!isFinite(v) || !v)")

# ---------- Zahlen eintippen: Rundung, Einheit, Doppeltipp ----------
p.e("function parseNum(s) { s = String(s || '').trim().replace(/\\s/g, '').replace(/−/g, '-').replace(',', '.');","""/* angehängte Einheit weglassen: „8 m/s“, „45°“, „9 cm²“ */
const ohneEinheit = s => s.replace(/(\\d)(?:€|°C?|(?:[kcm]?m[²³]?|mg)(?:\\/(?:s²?|h|min|km|l))?|s|h|min|Liter|l|Tische)$/i, '$1');
/* Wer richtig auf zwei oder mehr Stellen gerundet hat, hat recht, außer die Rundung verschluckt mehr als zwei Prozent */
const gerundet = (roh, v, a) => { const n = (String(roh).trim().match(/^[−–+-]?\\d*[.,](\\d+)\\D*$/) || [])[1]; return !!n && n.length > 1 && Math.abs(v - a) <= .5 * 10 ** -n.length + 1e-9 && Math.abs(v - a) <= .02 * Math.abs(a); };
function parseNum(s) { s = ohneEinheit(String(s || '').trim().replace(/\\s/g, '')).replace(/[−–]/g, '-').replace(/^\\+/, '').replace(/,/g, '.');""")
p.e("const vnum = s => { s = String(s || '').replace(/\\s/g, '').replace(/−/g, '-').replace(/–/g, '-').replace(',', '.');","const vnum = s => { s = ohneEinheit(String(s || '').replace(/\\s/g, '')).replace(/[−–]/g, '-').replace(/,/g, '.');")
p.e("let tries = 0;\n  const check = () => {\n    const V = ins","let tries = 0, alt = null;\n  const check = () => {\n    const V = ins")
p.e("fb.textContent = 'Bitte in jedes Feld eine Zahl eingeben.'; return; }","fb.textContent = 'Bitte in jedes Feld eine Zahl eingeben.'; return; }\n    /* Doppeltipp: dieselbe Antwort zählt nur einmal */\n    const roh = ins.map(x => x.value).join('|'); if (roh === alt) return; alt = roh;")
p.e("const ok = fields.every((f, i) => Math.abs(V[i] - f.a) <= (f.tol ?? .011))","const ok = fields.every((f, i) => Math.abs(V[i] - f.a) <= (f.tol ?? .011) || gerundet(ins[i].value, V[i], f.a))")
p.e("if (!isFinite(v)) { inp.focus(); return; } n++; const ok = Math.abs(v - q.n) <= (q.tol ?? .011) + 1e-9,","if (!isFinite(v)) { inp.focus(); return; } if (inp.value === alt) return; alt = inp.value; n++; const ok = (Math.abs(v - q.n) <= (q.tol ?? .011) + 1e-9 || gerundet(inp.value, v, q.n)) && (v !== 0 || Math.abs(q.n) < 1e-9),")
p.e("let zu = false, hilfe = false, n = 0;","let zu = false, hilfe = false, n = 0, alt = null;")
p.e("let saat, wahl = null, t, help = 0, tries = 0, done = false, api, MAX;","let saat, wahl = null, t, help = 0, tries = 0, done = false, api, MAX, alt = null;")
p.e("help = 0; tries = 0; done = false; more.textContent","help = 0; tries = 0; done = false; alt = null; more.textContent")
p.e("return melde('info', 'Vergleiche mit der Musterlösung und entscheide selbst.');\n    tries++;","return melde('info', 'Vergleiche mit der Musterlösung und entscheide selbst.');\n    /* „abc“ ist keine Antwort, ein Doppeltipp keine zweite */\n    if (!r && t.fmt === 'num' && !api.werte()) return melde('info', 'Bitte in jedes Feld eine Zahl eingeben.'); const roh = JSON.stringify(api.stand()); if (roh === alt) return; alt = roh;\n    tries++;")
p.e("return 'Ganz knapp. Rechne mit genauen Zwischenergebnissen und runde erst am Schluss.';","return 'Ganz knapp. Rechne mit genauen Zwischenergebnissen, runde erst am Schluss und gib eine Stelle mehr an.';")
p.e("{ l: 'h′ max ≈', a: 4 * PI, tol: .03, u: 'm/min' }","{ l: 'h′ max ≈', a: 4 * PI, tol: .055, u: 'm/min' }")
p.e("numq('Berechne die Standardabweichung von Rad B (+2 € mit ⅞, −12 € mit ⅛).'","numq('Berechne die Standardabweichung von Rad B (+2 € mit ⅞, −12 € mit ⅛) auf zwei Nachkommastellen.'")
# passt nur zu Änderungsfaktoren, die gibt es in der 7. Klasse nicht
p.e("  if (b < 3 && b % 1 && g(v, r - 1)) return 'Genau 1 daneben. Änderungsfaktor und relative Änderung unterscheiden sich um 1.';\n  if (b < 1 && g(v, r + 1)) return 'Genau 1 daneben. Änderungsfaktor und relative Änderung unterscheiden sich um 1.';\n","")
# eingesetzte Lösungen mit echtem Minus
p.e("ins[k].value = String(+(+x.a).toFixed(4)).replace('.', ','))","ins[k].value = vf(x.a, 4))")

# ---------- Fenster gehen beim Seitenwechsel zu ----------
p.e("  addEventListener('hashchange', route);","  addEventListener('hashchange', () => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); route(); });")
# Einstiegscheck: auch vorzeitig geschlossen steht das Ergebnis auf der Kapitelseite
p.e("nextB.hidden = true; foot.append(nextB, btn('Schließen', () => dlg.close(), 'ghost'));\n  const ask","nextB.hidden = true; foot.append(nextB, btn('Schließen', () => dlg.close(), 'ghost')); dlg.addEventListener('close', () => { if (CURRENT === 'k-' + c.id) showChapter(c.id); });\n  const ask")
p.e("else showChapter(c.id); }; dlg.addEventListener('close', () => { if (CURRENT === 'k-' + c.id) showChapter(c.id); }); return; }","}; return; }")
# Fortschritt übernehmen: erst unmittelbar vor dem Neuladen schreiben, sonst überschreibt die Startseite den Import
p.e("ks.forEach(k => localStorage.setItem(k, o[k])); msg.textContent = 'Übernommen. Die Seite lädt neu.'; setTimeout(() => { location.hash = 'start'; location.reload(); }, 700);","msg.textContent = 'Übernommen. Die Seite lädt neu.'; setTimeout(() => { history.replaceState(null, '', '#start'); ks.forEach(k => localStorage.setItem(k, o[k])); location.reload(); }, 700);")
# kein Stoff eingestellt
p.e("vRail('via/tag'); const T = vTagState();","vRail('via/tag'); const T = vTagState(); if (!T.ids.length) return P.append(h('p', {}, 'Im eingestellten Stoff gibt es keine Aufgaben.'));")
p.e("  const clock = h('span', { class: 'vclock' }, '5:00');","  if (!picks.length) return P.append(h('div', { class: 'vsth' }, vChapSeg(ch, 'stunde')), h('p', {}, 'Im eingestellten Stoff gibt es dazu keine Aufgaben.'));\n  const clock = h('span', { class: 'vclock' }, '5:00');")
p.e("all.checked = uks.every(u => sel.has(u.id)); all.onchange","all.checked = uks.every(u => sel.has(u.id)); boxes.push([all, null, uks]); all.onchange")
p.e("boxes.forEach(([b, id]) => b.checked = sel.has(id));","boxes.forEach(([b, id, U]) => b.checked = U ? U.every(u => sel.has(u.id)) : sel.has(id));")
p.e("Hier kommen sie mit neuen Zahlen. Wer eine ohne Tipp löst, hat sie weg.","Hier kommen sie mit neuen Zahlen. Wer eine beim ersten Versuch ohne Tipp löst, hat sie weg.")
p.e("Wer sie ohne Tipp löst, hat sie scharf gestellt.","Wer sie beim ersten Versuch ohne Tipp löst, hat sie scharf gestellt.")

# ---------- Finde den Fehler ----------
p.e("|| !passt(q.s) ||","|| !passt(q.s) || VB.ehrlich(q) !== q ||")
p.e("    if (W.length === 2) return { f, ty, t, r, W };","    if (W.length) return { f, ty, t, r, W };")
p.e("if (n > 1) return ende(false); fb.hidden = false;","if (n > 1 || bs.length < 3) return ende(false); fb.hidden = false;")
# Betrag negativ: kein Bild ohne Zeiger, nur der Satz
p.e("  function zeiger(z, V) {\n","  function zeiger(z, V) {\n    if (V[0] < 0) return { b: null, s: 'Ein Betrag ist eine Länge und nie negativ. Schau noch einmal auf dein Vorzeichen.' };\n")
p.e("s: re < 0 ? 'Ein Betrag ist eine Länge und nie negativ. Schau noch einmal auf dein Vorzeichen.' : wok && rok","s: wok && rok")

# ---------- Regie: sucht sich am Computer einen Platz, an dem sie keine Knöpfe verdeckt ----------
p.e("function regieBox(def) {","""const regiePlatz = () => { const r = document.body.classList.contains('regie-on') && [...document.querySelectorAll('.page.st.on .regie')].find(e => e.getClientRects().length); if (!r) return; r.style.cssText = ''; if (innerWidth < 1000) return;
  const B = [...document.querySelectorAll('.page.st.on .sp.on :is(button,a,input)')].filter(b => !r.contains(b) && b.getClientRects().length).map(b => b.getBoundingClientRect()); let best = null;
  for (const c of ['left:14px', 'left:auto;right:14px', 'left:auto;right:14px;bottom:148px', 'left:auto;right:14px;bottom:auto;top:300px', 'left:14px;bottom:auto;top:70px', 'left:38%']) { r.style.cssText = c; const q = r.getBoundingClientRect(), n = B.filter(b => b.left < q.right && b.right > q.left && b.top < q.bottom && b.bottom > q.top).length; if (!best || n < best[0]) best = [n, c]; if (!n) break; }
  r.style.cssText = best[1]; };
['click', 'hashchange', 'resize'].forEach(n => addEventListener(n, () => document.body.classList.contains('regie-on') && setTimeout(regiePlatz, 350)));
function regieBox(def) {""")
# ---------- Rückmeldungen ----------
# cmult/3: Betrag und Winkel gehören zu verschiedenen Zahlen
p.e("VB.zeiger([3, 4], [r, Math.atan2(4, 3) * 180 / Math.PI])","(x => ({ b: x.b, s: x.s.replace('Die Richtung stimmt. ', 'Hier siehst du z = 3 + 4i. ') }))(VB.zeiger([3, 4], [r, Math.atan2(4, 3) * 180 / Math.PI]))")
p.e("vor('Der Betrag von 3 + 4i stimmt. Hier siehst du 1 + i:', VB.zeiger([1, 1], [Math.SQRT2, p]))","(x => ({ b: x.b, s: 'Der Betrag von 3 + 4i stimmt. ' + x.s.replace('Die Länge stimmt. ', 'Hier siehst du z = 1 + i. ').replace(' aber in ', ' in ') }))(VB.zeiger([1, 1], [Math.SQRT2, p]))")
# Nachbarwert nennt nicht mehr das gesuchte Maximum
p.e("while (st > .02 && A(x - st) <= A(x) && A(x + st) <= A(x)) st /= 2;","{ while (st > .02 && A(x - st) <= A(x) && A(x + st) <= A(x)) st /= 2; if ([x - st, x + st].some(v => Math.abs(abl(A, v)) < 1e-3 * Math.max(1, Math.abs(A(x))))) st *= .6; }")
p.e("wären es schon ${vf(y[g])}${E}. Da geht es noch bergauf.`","wären es schon ${vf(y[g])}${E}. In diese Richtung geht es noch bergauf.`")
# Ball: die Variable heißt t
p.e("function gipfel(f, V, R, namen) {","function gipfel(f, V, R, namen, X = 'x') {")
p.e("`Bei ${D('x = ' + vf(v))} ${geht(v)}`).join('. ')","`Bei ${D(X + ' = ' + vf(v))} ${geht(v)}`).join('. ')")
p.e("[v], [v0 / 10], ['Hochpunkt']); }","[v], [v0 / 10], ['Hochpunkt'], 't'); }")
# pass/2: feste Werte des Hochpunkts
p.e("say.innerHTML = `Bei ${fmt(x, 2)} km ist die Straße mit ${fmtf(p, 1)} % am steilsten.<small>Im Steigungsdiagramm ist das der Hochpunkt.</small>`","say.innerHTML = `Bei rund ${fmt(PMAX[0], 1)} km ist die Straße mit ${fmtf(PMAX[1], 1)} % am steilsten.<small>Im Steigungsdiagramm ist das der Hochpunkt.</small>`")
# einsatz/4: keine Befehle aus ungültigen Eingaben
p.e("cmd.innerHTML = `GeoGebra: Binomial(","cmd.innerHTML = !ok ? '' : `GeoGebra: Binomial(")

# ---------- Texte ----------
p.e("und dabei die x-Achse kreuzen muss: der Zwischenwertsatz aus der Differentialrechnung. Höchstens drei","und dabei die x-Achse kreuzen muss. Der Satz dahinter heißt Zwischenwertsatz, er kommt später bei den stetigen Funktionen. Höchstens drei")
p.e("Genau dort beginnt das nächste Kapitel: Was, wenn man trotzdem eine Lösung haben will?","Genau dort beginnt die nächste Station: Was, wenn man trotzdem eine Lösung haben will?")
p.e("In Teil 3 seht ihr, dass dahinter ein Muster steckt.","Bei der Potenzregel seht ihr, dass dahinter ein Muster steckt.")
p.e("${k} davon sind Nieten. Wie groß ist P(Niete)?`","${k === 1 ? 'eines davon ist eine Niete' : k + ' davon sind Nieten'}. Wie groß ist P(Niete)?`")
p.e(".replace(/ 1x/g, ' x')).join('')",".replace(/(^|[ (−])1(?=[xti](?![a-zäöü]))/g, '$1')).join('')")
p.e("tip: `Das Ergebnis ist (x − ${r[1]})(x − ${r[2]}) ausmultipliziert.`","tip: 'Multipliziere zur Probe zurück: c mal die Zahl in der Klammer, mit ihrem Vorzeichen, muss die letzte Zahl der Angabe ergeben.'")
p.e("() => { const a = rint(-3, 3), cs = [1, -1, -4, 4], r = peval(cs, a);","() => { const a = vint(-3, 3, [0]), cs = [1, -1, -4, 4], r = peval(cs, a);")
# „1x“, „0x“, „1i“
p.e("= ${vf(2 * a)}x₀ + ${vf(a)}h`, 'gekürzt, solange h ≠ 0'","= ${a === .5 ? '' : vf(2 * a)}x₀ + ${a === 1 ? '' : vf(a)}h`, 'gekürzt, solange h ≠ 0'")
p.e("[`x² ${vs(-(p + q))}x ${vs(p * q)} = 0 ⟹ x = ${vf(p)} oder x = ${vf(q)}`, '']","[`${pstr([1, -(p + q), p * q])} = 0 ⟹ x = ${vf(p)} oder x = ${vf(q)}`, '']")
p.e("[`f ′(x) = ${vf(2 * k)}x, f ′(${a}) = ${vf(m)}`, '']","[`f ′(x) = ${k === .5 ? '' : vf(2 * k)}x, f ′(${a}) = ${vf(m)}`, '']")
p.e("[`G ′(x) = −${vf(2 * k)}x + ${vf(b)} = 0 ⟹ x = ${x}`, '']","[`G ′(x) = −${k === .5 ? '' : vf(2 * k)}x + ${vf(b)} = 0 ⟹ x = ${x}`, '']")
p.e("`Beim Ableiten von ${vf(b)}t bleibt die Zahl ${vf(b)} stehen.`","`Beim Ableiten von ${b === 1 ? '' : vf(b)}t bleibt die Zahl ${vf(b)} stehen.`")
p.e("const a = vint(1, 5), b = vint(1, 5);\n  return Object.assign({ fmt: 'mc', q: 'Welche zwei Aussagen sind richtig?', tips: ['Grad n:","const a = vint(1, 5), b = vint(2, 5);\n  return Object.assign({ fmt: 'mc', q: 'Welche zwei Aussagen sind richtig?', tips: ['Grad n:")

# ---------- Aufgaben ----------
p.e("k = vint(-6, 6, [0]), c = -(a * a * a + k * a);","k = vint(-6, 6, [0, -a * a]), c = -(a * a * a + k * a);")   # kein „+ 0“
p.e("const a = vint(-2, 3), c = vint(-3, 3), m = vint(-3, 3, [0]), d = a * a + c - m * a;","const a = vint(-2, 3), c = vint(-3, 3, [0]), m = vint(-3, 3, [0]), d = a * a + c - m * a;")
# T2k: Der Gipfel liegt immer über dem Start (dafür q > 3p), höchstens 30 % steil
p.e("let p, q; do { p = rint(1, 3); q = p + 2 * rint(1, 2); } while (q > 7);\n  const k = pick([2, 4, 5, 10, 20, 25, 30].filter(k => k * (q - p) ** 3 / 2 >= 40 && k * p * p * (3 * q - p) / 2 <= 560)), c","const [p, q] = pick([[1, 4], [1, 5], [1, 7], [2, 8]]);   /* q > 3p: Der Gipfel liegt über dem Start */\n  const k = pick([2, 4, 5, 10, 20, 25, 30].filter(k => k * (q - p) ** 3 / 2 >= 150 && 3 * k * ((q - p) / 2) ** 2 <= 300 && (q !== 4 || k % 2 === 0))), c")
p.e("xt: 1, yt: 100, xl: 'x in km', yl: 'h in m', fs: [h0] }).svg), parts: [","xt: 1, yt: k * (q - p) ** 3 / 2 > 500 ? 200 : 100, xl: 'x in km', yl: 'h in m', fs: [h0] }).svg), parts: [")
# s3b: „0“ galt bei winzigen Wahrscheinlichkeiten als richtig
p.e("const n = rint(3, 8), p = pick([.2, .3, .4, .5, .6, .7]), k = rint(0, n), P = vbp(n, p, k);\n  return { bild: ([v]) => { const N = VB.nah, D = VB.D, S = VB.satz; const W = Math.pow(p, k)","let n, p, k, P; do { n = rint(3, 8); p = pick([.2, .3, .4, .5, .6, .7]); k = rint(0, n); P = vbp(n, p, k); } while (P < .002);\n  return { bild: ([v]) => { const N = VB.nah, D = VB.D, S = VB.satz; const W = Math.pow(p, k)")
# d5c, d1c: Werte, die zum Zusammenhang passen, und derselbe Zeitpunkt in Angabe und Musterlösung
p.e("u: 'm/s', x: 'Geschwindigkeit' }, { s: 'h', w: 'die Höhe eines Heißluftballons","u: 'm/s', x: 'Geschwindigkeit', v: [4.5, 6.5, 3.2, 8] }, { s: 'h', w: 'die Höhe eines Heißluftballons")
p.e("u: 'm/min', x: 'Steiggeschwindigkeit' }","u: 'm/min', x: 'Steiggeschwindigkeit', v: [12, 25, 45, 60] }")
p.e("u: 'Liter pro Minute', x: 'Zuflussrate' }]), t0 = rint(2, 20), v = pick([4.5, 6.5, 12, 3.2, 25]);","u: 'Liter pro Minute', x: 'Zuflussrate', v: [4.5, 6.5, 12, 25] }]), t0 = rint(2, 20), v = pick(C.v);")
p.e("muster: `<p>${t0} ${C.t.split(' ')[1]} nach dem Start beträgt","muster: `<p>${C.t.replace(/^t/, t0)} beträgt")
p.e("const v = pick([1.5, 2, 3, 12, 0.5]), span = C.b - C.a","const v = pick(C.f === 'N' ? [2, 3, 12, 25] : [1.5, 2, 3, 0.5]), span = C.b - C.a")
# Gründe zu den Ankreuzaufgaben, die noch keine hatten
p.e("/* falsche Antworten als [Text, Grund] */\nconst vmc2","/* Gründe zu vsh nachtragen: [Textstück der falschen Antwort, Grund] */\nconst mitGrund = (m, G) => Object.assign(m, { fehl: m.o.map((o, i) => m.ok.includes(i) ? '' : (G.find(g => o.includes(g[0])) || [])[1] || '') });\n/* falsche Antworten als [Text, Grund] */\nconst vmc2")
def grund(alt,vorne,paare): p.e(alt,alt.replace(vorne,'mitGrund('+vorne,1)+', '+paare+')')
grund("vsh('Weil alle Koeffizienten der Gleichung reell sind.', ['Weil jede Gleichung dritten Grades genau eine reelle Lösung hat.', 'Weil der Betrag jeder Lösung 1 ist.', 'Weil das Absolutglied negativ ist.', 'Weil man durch (x − x₁) dividiert hat.'])","vsh(","[['genau eine reelle', 'Es können auch drei reelle sein. Denk an x³ − x.'], ['Betrag', 'Der Betrag hängt von der Gleichung ab.'], ['Absolutglied', 'Auf das Vorzeichen dieser Zahl kommt es nicht an.'], ['dividiert', 'Die Division ändert die Lösungen nicht, sie macht sie nur sichtbar.']]")
grund("vsh(`V(x) = x · (${a} − 2x)²`, [`V(x) = x · (${a} − x)²`, `V(x) = x² · (${a} − 2x)`, `V(x) = (${a} − 2x)²`, `V(x) = 4x · (${a} − 2x)`])","vsh(","[['− x)²', 'Weggeschnitten wird auf beiden Seiten.'], ['x² ·', 'Die Grundfläche ist ein Quadrat, die Höhe x kommt nur einmal vor.'], ['= (', 'Das ist erst die Grundfläche. Die Höhe fehlt.'], ['4x ·', 'Das sind die vier Seitenflächen, kein Volumen.']]")
grund("vsh(`0 < x < ${a / 2}`, [`0 < x < ${a}`, `0 ≤ x ≤ ${a * 2}`, `x > ${a / 2}`, `0 < x < ${vf(a / 4)}`])","vsh(","[['≤', 'So lang ist der Karton gar nicht.'], ['x > ', 'Dann bliebe vom Boden nichts übrig.'], [`< ${vf(a / 4)}`, 'Auch größere Quadrate lassen noch einen Boden übrig.'], [`< ${a}`, 'Weggeschnitten wird auf beiden Seiten. Was bleibt vom Boden, wenn x fast so lang ist wie der Karton?']]")
grund("vsh(`c′(t) = ${vf(-k * c0)} · e<sup>−${vf(k)}t</sup>`, [`c′(t) = ${c0} · e<sup>−${vf(k)}t</sup>`, `c′(t) = −${vf(k)} · e<sup>−${vf(k)}t</sup>`, `c′(t) = ${vf(-k * c0)}t · e<sup>−${vf(k)}t − 1</sup>`, `c′(t) = ${vf(k * c0)} · e<sup>${vf(k)}t</sup>`])","vsh(","[['t − 1', 'Das ist die Potenzregel. Hier steht t aber in der Hochzahl.'], [`= ${c0} ·`, 'Das ist c(t) selbst. Die innere Ableitung fehlt.'], [`= −${vf(k)} ·`, `Der Faktor ${c0} bleibt beim Ableiten stehen.`], [`= ${vf(k * c0)} ·`, 'Die Hochzahl bleibt beim Ableiten, wie sie ist. Und die Konzentration sinkt.']]")
grund("vsh('Jede Flasche ist unabhängig von den anderen mit derselben Wahrscheinlichkeit undicht.', ['Genau eine der 20 Flaschen ist undicht.', 'Undichte Flaschen kommen immer paarweise vor.', 'Die Wahrscheinlichkeit steigt mit jeder geprüften Flasche.', 'Es werden so lange Flaschen geprüft, bis eine undicht ist.'])","vsh(","[['Genau eine', 'Dann wäre X immer 1 und nicht zufällig.'], ['paarweise', 'Dann würden die Flaschen einander beeinflussen.'], ['steigt', 'Die Wahrscheinlichkeit muss bei jeder Flasche gleich sein.'], ['so lange', 'Die Anzahl der Versuche muss vorher feststehen.']]")
grund("vsh(`E(X) = E(Y), aber ${big} hat die größere Standardabweichung.`, [`E(X) = E(Y), aber ${sm} hat die größere Standardabweichung.`, 'E(X) = E(Y), und beide haben dieselbe Standardabweichung.', `${big} hat den größeren Erwartungswert.`, `${sm} hat den größeren Erwartungswert.`])","vsh(","[['größere Standard', 'Schau, bei welcher die äußeren Werte weiter weg und wahrscheinlicher sind.'], ['dieselbe', 'Vergleiche, wie weit die äußeren Werte von der Mitte entfernt sind.'], ['größeren Erwartungswert', 'Beide Verteilungen sind symmetrisch. Wo liegt die Mitte?']]")
grund("vsh(lab([n, p]), O.filter(x => x[0] !== n || x[1] !== p).map(lab))","vsh(","O.map(x => [lab(x), x[0] !== n ? `Die Achse geht bis ${n}. So groß ist n.` : `Bei p = ${vf(x[1])} läge der Gipfel bei ${vf(n * x[1])}.`])")

# ---------- Bilder ----------
# Xs4: Säule bei 0 verdeckte die Achsenzahlen
p.e("yf: v => fmt(v, 1), xl: 'k', yl: 'P(X = k)' }); for (let k = 0; k <= n; k++) { const v = vbp(n, p, k);","yf: v => fmt(v, 1), xl: 'k', yl: 'P(X = k)', left: true }); for (let k = 0; k <= n; k++) { const v = vbp(n, p, k);")
# grenzwert/4: Der Punkt (2 | 4) lag nach dem Einstellen der Achsen neben der Kurve
p.e("pl.dot('top', { fill: 'var(--panel)', stroke: 'var(--ink)', r: 6 }).at(2, 4);\n        const rounds","const pkt = pl.dot('top', { fill: 'var(--panel)', stroke: 'var(--ink)', r: 6 });\n        const rounds")
p.e("cv.f(f); const inp = sD.querySelector('input');","cv.f(f); pkt.at(2, 4); const inp = sD.querySelector('input');")
# stetig/4: Bei 1400 m stand zu Fuß „wird nie erreicht“, dabei ist das der Start
p.e("cl.to(0, c, 8, c); gD.innerHTML = ''; let k = 0;","cl.to(0, c, 8, c); gD.innerHTML = ''; let k = f(0) === c ? 1 : 0; if (k) S('circle', { cx: P2.X(0), cy: P2.Y(c), r: 8, fill: 'var(--dy)', stroke: 'var(--halo)', 'stroke-width': 2.5 }, gD);")
# einsatz: „P = 1“ und andere gerundete Werte
p.e("`P(${lo} ≤ X ≤ ${hi}) = ${fmt(prob(), 4)}`); fx.innerHTML","`P(${lo} ≤ X ≤ ${hi}) ≈ ${fmt(prob(), 4)}`); fx.innerHTML")
p.e("`P(${lo} ≤ X ≤ ${hi}) = <b>${fmt(prob(), 4)}</b>","`P(${lo} ≤ X ≤ ${hi}) ≈ <b>${fmt(prob(), 4)}</b>")
p.e("say.innerHTML = `n = ${r.n}: P(X ≥ 30) = <b>${fmt(P, 4)}</b> ${P >= .99 ? '≥ 0,99' : '&lt; 0,99'}`","say.innerHTML = `n = ${r.n}: P(X ≥ 30) ≈ <b>${fmt(P, 4)}</b>, ${P >= .99 ? 'mindestens 0,99' : 'weniger als 0,99'}`")
# verdacht/1: Achse reicht bis 60
p.e("new Plot({ H: 260, x0: 13.5, x1: 50.5, y0: 0, y1: .13, pl: 24 })","new Plot({ H: 260, x0: 9.5, x1: 60.5, y0: 0, y1: .13, pl: 24 })")
p.e("B.draw(ks.slice(14, 51), ps.slice(14, 51), 'var(--dx)')","B.draw(ks.slice(10), ps.slice(10), 'var(--dx)')")
p.e("const x = pl.X(clamp(k, 14, 50));","const x = pl.X(clamp(k, 10, 60));"); p.e("'text-anchor': k > 42 ? 'end' : k < 18 ? 'start' : 'middle'","'text-anchor': k > 54 ? 'end' : k < 16 ? 'start' : 'middle'")
# zenon/2: Name am linken Rand
p.e("setA(la, { x: xa }); setA(lt, { x: Math.max(xs, xa + 96) });","{ const xl = Math.max(xa, 58); setA(la, { x: xl }); setA(lt, { x: Math.max(xs, xl + 96) }); }")
# bewegung/6: Auto bei 100 m ganz im Bild
p.e("x0: 0, x1: 100, y0: 0, y1: 1, pl: 24, pr: 24, pt: 6, pb: 26 })","x0: 0, x1: 100, y0: 0, y1: 1, pl: 38, pr: 38, pt: 6, pb: 26 })")
p.e("car = S('g', { class: 'fahrauto' }, C.g.over)","car = S('g', { class: 'fahrauto' }, C.g.top)")   # g.over schneidet am Rand ab
# stratos: Text rechts neben der Kurve, Höhenmarken am Handy lesbar
p.e("'Schallgeschwindigkeit in dieser Höhe, rund 1090 km/h', -6, -7)","'Schall in dieser Höhe: rund 1090 km/h', -6, -7)")
p.e("y: Yk(k) + 4, text: l, style: 'font-size:12.5px' }, sv)","y: Yk(k) + 4, text: l, style: 'font-size:min(var(--fs,14.5px),24px)' }, sv)",2)
p.e("[[11, 'Verkehrsflugzeug'], [8.85, 'Mount Everest'], [39, 'Absprung']]","[[11, 'Flugzeug'], [8.85, 'Everest'], [39, 'Absprung']]",2)
# streuung/4: Zahlen in den vier kleinen Bildern
p.e("style: 'fill:#EDF1F7;font-size:13px', text: fr8(ps[i])","style: 'fill:#EDF1F7;font-size:max(13px,var(--fs4,13px))', text: fr8(ps[i])")
# section/2, streuung/2: Bild dunkel statt halb leer
p.e('"section/2", ',''); p.e('"streuung/2", ','')
# cmult/5: Zähler steht bei den Antworten
p.e("el.append(stage(pl.svg, bar), h('div', { class: 'exc' }, box));","el.append(stage(pl.svg), h('div', { class: 'exc' }, bar, box));")
p.e("</style>\n</head>","""/* 29.12.2026: Merksatz erst nach „Stimmt das?“, Zahlen in kleinen Bildern */
.scn:has(.scn-m>.mask:not(.off) .wdl>.wdq button:not(:disabled)) .fin{display:none}
@media (max-width:700px){.dcard{--fs4:21px}.dcard svg.plot{--fs:20px!important}}
</style>
</head>""")
p.aus()
