# Siebter Umbau der 6. Klasse (28.12.2026, abends): was die zwanzig Durchgänge gezeigt haben. Läuft nach p6f.py.
#   python3 p6g.py <mathematik6.html>
# Lernkapitel: erklaer6.js (Rundgänge „Erklär mir das“), check6.js (Kurzcheckfragen), lern6.css, lern6.js (Regieleiste)
# Übungsteil:  uebung6.js, uebung6.css (zweiter Versuch, Thema wählen, Vektorpfeile, Genau das üben), probe6.js (Probeschularbeit)
# Schreibt daneben klasse6.html. Liegt dort auch klasse6lehrer.html, werden index.html, klasse6lehrer.html und 6klasseT2.html Weiterleitungen (weg6.html).
import sys,base64,gzip,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
U=os.path.dirname(os.path.abspath(__file__))+'/'; lies=lambda n: open(U+n,encoding='utf8').read()
p=P(sys.argv[1])
def teil(name,m):
    """Abschnitt /*@m*/ aus einer Datei mit mehreren Modulen"""
    s=re.search(r'/\*@'+m+r'\*/\n(.*?)(?=\n/\*@|\Z)',lies(name),re.S); return s[1].strip() if s else ''
def auf(id_):
    m=re.search(r'(<script type="application/octet-stream" id="om-'+id_+r'">)([^<]+)(<)',p.t); q=P.__new__(P); q.pfad='om-'+id_; q.n=0; q.t=gzip.decompress(base64.b64decode(m[2])).decode(); return q
def zu(q):
    m=re.search(r'(<script type="application/octet-stream" id="'+q.pfad+r'">)([^<]+)(<)',p.t); b=base64.b64encode(gzip.compress(q.t.encode(),9,mtime=0)).decode(); p.t=p.t[:m.start(2)]+b+p.t[m.end(2):]; p.n+=q.n; print(q.pfad,q.n,'Änderungen')

# ================= Die neun Lernkapitel =================
ALLE='fun poly log exp trig mod vek vek3 stat'.split()
M={k:auf(k) for k in ALLE}
if 'om6g' in M['fun'].t: raise SystemExit('schon umgebaut')
for k,q in M.items():
    # Rundgang „Erklär mir das“ für jeden Schritt
    if teil('erklaer6.js',k): q.e('const TIPS = {',teil('erklaer6.js',k)+'\nconst TIPS = {')
    # Kurzcheck: genug Fragen, Urteil nach der Zahl der gestellten Fragen
    z=teil('check6.js',k)
    if z:
        i=q.t.index('const CHECK = {'); i=q.t.index('\n};',i)+3
        q.t=q.t[:i]+'\n{ const z6 = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), N6 = '+z+'; Object.keys(N6).forEach(k => { CHECK[k] = (CHECK[k] || []).concat(N6[k]); }); }'+q.t[i:]; q.n+=1
    q.e('const c = res.filter(r => r.ok).length, clean = c === 3 && !tipUsed,','const c = res.filter(r => r.ok).length, N = res.length, alle = c === N, ZW = ["null", "eins", "zwei", "drei", "vier"], von = `${ZW[c][0].toUpperCase() + ZW[c].slice(1)} von ${ZW[N]}`, clean = alle && !tipUsed,')
    q.e("['Pünktlich wie die S-Bahn.', 'Drei von drei, ganz ohne Tipp.']","['Pünktlich wie die S-Bahn.', `${von}, ganz ohne Tipp.`]")
    q.e(": c === 3 ? ['Angekommen, mit kleinem Umweg.', 'Drei von drei. Ohne Tipp gäbe es 1 km extra.'] : c === 2 ? ['Fast da.', 'Zwei von drei. Eine Station fehlt noch.']",": alle ? ['Angekommen, mit kleinem Umweg.', `${von}. Ohne Tipp gäbe es 1 km extra.`] : c >= N - 1 && c ? ['Fast da.', `${von}. Schau dir die Begründung zur falschen Antwort noch einmal an.`]")
    q.e("['Zug verpasst.', 'Der nächste kommt gleich. Schau dir die Station noch einmal an.']","['Zug verpasst.', `${von}. Der nächste kommt gleich. Schau dir die Station noch einmal an.`]")
    q.e('if (c < 2) right.append','if (c < N - 1 || !c) right.append')
    # Der Rundgang verdeckt nicht, was er gerade zeigt
    q.e("if (r.top >= top && r.bottom <= innerHeight - bh) return;","T.bar.classList.toggle('oben', r.bottom > innerHeight - bh && r.top > top + bh && document.documentElement.scrollHeight - scrollY - innerHeight < r.bottom - innerHeight + bh); if (T.bar.classList.contains('oben') || r.top >= top && r.bottom <= innerHeight - bh) return;")
    # Eine einzige richtige Antwort: runde Kreise wie im Übungsteil. Nach dem ersten Fehler ein Hinweis, erst nach dem zweiten die Begründung
    q.e("const sel = new Set(), fb = h('div', { class: 'fb' }), why = h('div', { class: 'hint', hidden: true, html: expl || '' });","const sel = new Set(), fb = h('div', { class: 'fb' }), why = h('div', { class: 'hint', hidden: true, html: expl || '' }); let fehl = 0;")
    q.e("fb.textContent = ok ? 'Richtig.' : 'Noch nicht ganz. Die Begründung hilft weiter.'; if (expl) why.hidden = false; if (ok && onOk) onOk();","if (!ok) fehl++; const gut = [...sel].filter(j => items[j][1]).length; fb.textContent = ok ? 'Richtig.' : fehl > 1 && expl ? 'So geht es:' : (pick > 1 && gut ? (gut === 1 ? 'Ein Kreuz stimmt schon. ' : gut + ' Kreuze stimmen schon. ') : 'Noch nicht. ') + 'Nimm ein eigenes Beispiel und prüf damit die rot markierte Aussage. Dann versuch es noch einmal.'; if (expl && (ok || fehl > 1)) why.hidden = false; if (ok && onOk) onOk();")
    q.e("return h('div', { class: 'exc' }, h('p', { class: 'q', html: q }), bs, STU && expl","return h('div', { class: 'exc' + (pick === 1 ? ' eins' : '') }, h('p', { class: 'q', html: q }), bs, STU && expl")
    q.e("fb.textContent = ok ? 'Richtig.' : 'Noch nicht. ' + (dt ? dt + ' ' : '') + 'Versuch es noch einmal oder öffne den Lösungsweg.';","const hin = !ok && fehl ? fehl(ins.map(x => parseNum(x.value))) : ''; fb.textContent = ok ? 'Richtig.' : tries > 1 && sol ? (hin ? hin + ' ' : '') + 'So geht es:' : 'Noch nicht. ' + (hin || dt ? (hin || dt) + ' ' : '') + 'Versuch es noch einmal oder öffne den Lösungsweg.';")
    q.e('function numq(q, fields, sol, onOk) {','function numq(q, fields, sol, onOk, fehl) {')
    # Schild „ziehen“: Pfeile in alle Richtungen, lesbar auch in kleinen Bildern
    q.e("S('path', { d: `M${ox + 14} ${oy + 8}v12M${ox + 10} ${oy + 11}l4-4 4 4M${ox + 10} ${oy + 17}l4 4 4-4`,","{ const r = sv.getBoundingClientRect().width / (pl.W || 900), f = r ? Math.min(1.7, Math.max(1, .82 / r)) : 1; if (f > 1) hn.setAttribute('transform', `translate(${ox < 0 ? (1 - f) * -18 : (1 - f) * 18} ${(1 - f) * (oy < 0 ? -20 : 20)}) scale(${f.toFixed(2)})`); }\n    S('path', { d: `M${ox + 15} ${oy + 6}v16M${ox + 7} ${oy + 14}h16M${ox + 12} ${oy + 9}l3-3 3 3M${ox + 12} ${oy + 19}l3 3 3-3M${ox + 10} ${oy + 11}l-3 3 3 3M${ox + 20} ${oy + 11}l3 3-3 3`,")
    q.e("text: 'ziehen' }, hn);","text: 'ziehen' }, hn).setAttribute('dx', 4);") if k!='stat' else None
    # Hochzahlen in Titeln: „2¹⁰⁰⁰“ statt „21000“
    if k not in ('vek','vek3','stat'): q.e("const strip = s => String(s).replace(/<[^>]+>/g, '');","const strip = s => String(s).replace(/<sup[^>]*>([0-9−-]+)<\\/sup>/g, (_, z) => z.replace(/[−-]/g, '⁻').replace(/\\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])).replace(/<sub[^>]*>(\\d+)<\\/sub>/g, (_, z) => z.replace(/\\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d])).replace(/<[^>]+>/g, '');")
    # Textkästen neben das Bild statt auf die Daten; volle Szenen zuerst enger setzen, erst dann höher als der Bildschirm
    q.e("const stAll = arrange(main, AO); AO.first = false;","main.querySelectorAll('.vwrap:not(.v3wrap)').forEach(w => { let z = w; [...w.querySelectorAll(':scope > .fov')].forEach(f => { f.classList.add('fneb'); z.after(f); z = f; }); });\n      const stAll = arrange(main, AO); AO.first = false;")
    q.e("if (m.scrollHeight > m.clientHeight + 2 || over() || clash()) sc.classList.add('tall');","const voll = () => m.scrollHeight > m.clientHeight + 2 || over() || clash(); if (sc.dataset.tall) return; if (voll()) { sc.classList.add('eng'); if (voll()) sc.classList.add('tall'); }")
    q.e("if (!sc.dataset.tall) sc.classList.remove('tall');","sc.classList.remove('eng'); if (!sc.dataset.tall) sc.classList.remove('tall'); else if (sc.offsetHeight > parseFloat(getComputedStyle(document.body).getPropertyValue('--sh')) + 2) sc.classList.add('eng');")
    q.e("function grow(sc) { const m = sc.querySelector('.scn-main'); if (m && sc.offsetParent && m.scrollHeight > m.clientHeight + 2) sc.classList.add('tall'); }","function grow(sc) { const m = sc.querySelector('.scn-main'), v = () => m && sc.offsetParent && m.scrollHeight > m.clientHeight + 2; if (v()) { sc.classList.add('eng'); if (v()) sc.classList.add('tall'); } }")
    q.e("const avail = Math.round(innerHeight - top - nh - 14);","const avail = Math.round(innerHeight - top - nh - 20);")
    q.e("setTimeout(() => fitScene(p), 280);","[280, 700].forEach(t => setTimeout(() => { if (curPan() === p) fitScene(p); }, t));")
    # Vorhersagen, deren Frage nicht schon im Titel steht
    q.e("try { sceneify(def, B, i, pan); }","try { sceneify(def, B, i, pan); if (/^(prozent:1|welle:1|gerade:2|lage:1|histo:1|mitte:1|messen:1|mind:[01])$/.test(def.id + ':' + def.steps[i].oi) || typeof SCENEQ !== 'undefined' && def.id === 'rechnen') { const pq = pan.querySelector('.predict'); if (pq) pq.classList.add('mitq'); } }")
    # Was über alle Kapitel gilt, steht in lern6.css und lern6.js
    i=q.t.rindex('</style>',0,q.t.index('</head>')); q.t=q.t[:i]+lies('lern6.css')+q.t[i:]; q.n+=1
    q.e("function updNav(def, i) {",lies('lern6.js')+"\nfunction updNav(def, i) {\n  regie6(def);")
    q.e("regie: b => { b.setAttribute('aria-pressed', String(body.classList.toggle('regie-on'))); },","regie: b => { b.setAttribute('aria-pressed', String(body.classList.toggle('regie-on'))); regie6(); },")

# ================= Einzelne Schritte =================
f=M['fun']
f.e("${Math.abs(a) > 1 ? 'schmaler' : Math.abs(a) < 1 ? 'breiter' : 'so breit'} als die Normalparabel","${Math.abs(a) > 1 ? 'schmaler als' : Math.abs(a) < 1 ? 'breiter als' : 'so breit wie'} die Normalparabel")
f.e("chip.innerHTML = `<small>Ziel ${ti + 1} von 3</small> ${qT(A, B, C)}`; }","chip.innerHTML = `<small>Ziel ${ti + 1} von 3</small> gestrichelte Parabel`; }")
# „Ein Datensatz, drei Fragen“: Die Tafel rechnet nicht genau das vor, was gefragt ist
f.e("38000, 39500, 44000, 46000, 48500, 50500, 52000]; let sel = [0, 10];","38000, 39500, 44000, 46000, 48500, 50500, 52000]; let sel = [3, 4], fertig = !STU;")
f.e("Math.max(...sel)], d = Y[j] - Y[i]; rd.set('a',","Math.max(...sel)], d = Y[j] - Y[i]; if (!fertig && i === 0 && j === 10) { ['a', 'r', 'm'].forEach(k => rd.set(k, 'das rechnest du')); return; } rd.set('a',")
f.e("() => s.done('<b>Drei Fragen, drei Maße.</b>')","() => { fertig = true; upd(); s.done('<b>Drei Fragen, drei Maße.</b>'); }")
f=M['trig']
f.e("chip.innerHTML = `<small>Ziel ${ti + 1} von ${T.length}</small> ${T[ti].h}`; };","chip.innerHTML = `<small>Ziel ${ti + 1} von ${T.length}</small> gestrichelte Kurve`; };")
f.e("[45, 'π/4'], [60, 'π/3'], [90, 'π/2']","[45, 'π/4'], [90, 'π/2']")

# Nach der Wette kommt eine neue Zahl, nicht noch einmal dieselbe
f=M['exp']
f.e("task: 'Finde heraus, nach wie vielen Jahren sich das Kapital bei 5 % zum ersten Mal verdoppelt hat.',","task: 'Und bei 7 %? Finde heraus, nach wie vielen Jahren sich das Kapital dann zum ersten Mal verdoppelt hat.',")
f.e("numq('Nach wie vielen ganzen Jahren hat sich das Kapital bei 5 % zum ersten Mal verdoppelt?', [{ l: 'nach', a: 15,","numq('Bei 5 % dauert es 15 Jahre. Nach wie vielen ganzen Jahren hat sich das Kapital bei 7 % zum ersten Mal verdoppelt?', [{ l: 'nach', a: 11,")
f.e("'1000 · 1,05<sup>14</sup> ≈ 1979,93 €, noch knapp unter 2000 €. 1000 · 1,05<sup>15</sup> ≈ 2078,93 €. Nach 15 Jahren ist das Kapital also zum ersten Mal mehr als doppelt so groß.'","'1000 · 1,07<sup>10</sup> ≈ 1967,15 €, noch knapp unter 2000 €. 1000 · 1,07<sup>11</sup> ≈ 2104,85 €. Nach 11 Jahren ist das Kapital also zum ersten Mal mehr als doppelt so groß.'")
f.e("2: ol('Rechne 1000 · 1,05<sup>n</sup> für verschiedene n oder lies den Balken ab.', '1000 · 1,05<sup>14</sup> ≈ 1979,93 €, noch unter 2000 €.', '1000 · 1,05<sup>15</sup> ≈ 2078,93 €: nach 15 Jahren.')","2: ol('Rechne 1000 · 1,07<sup>n</sup> für verschiedene n oder lies den Balken ab.', '1000 · 1,07<sup>10</sup> ≈ 1967,15 €, noch unter 2000 €.', '1000 · 1,07<sup>11</sup> ≈ 2104,85 €: nach 11 Jahren.')")
f.e("['Stell 5 % ein und lies ab, wann der Balken die 2000 € überschreitet.', 'Oder rechne 1000 · 1,05ⁿ für","['Stell 7 % ein und lies ab, wann der Balken die 2000 € überschreitet.', 'Oder rechne 1000 · 1,07ⁿ für")
f.e("['r:0=5', 'Für den Auftrag wieder auf 5 %.']","['r:0=5', 'Zurück auf 5 %: Da ist es nach 15 Jahren doppelt so viel. Für den Auftrag stellst du einen anderen Zinssatz ein.']")
f=M['log']
f.e("Bestimme dann die Ziffernzahl von ${pw('2', '1000')}.`,","Bestimme dann die Ziffernzahl von ${pw('3', '1000')}.`,")
f.e("numq(`Wie viele Ziffern hat ${pw('2', '1000')}?`, [{ l: 'Ziffern:', a: 302, tol: .01 }], `lg(${pw('2', '1000')}) = 1000 · lg(2) = 1000 · 0,30103 = 301,03. Vor dem Komma steht 301, die Zahl hat also 302 Ziffern.`, () => s.done(`<b>302 Ziffern.</b>","numq(`${pw('2', '1000')} hat 302 Ziffern. Wie viele Ziffern hat ${pw('3', '1000')}?`, [{ l: 'Ziffern:', a: 478, tol: .01 }], `lg(${pw('3', '1000')}) = 1000 · lg(3) = 1000 · 0,47712 = 477,12. Vor dem Komma steht 477, die Zahl hat also 478 Ziffern.`, () => s.done(`<b>478 Ziffern.</b>")
f.e("1: ol('lg(2 hoch 1000) = 1000 · lg(2).', '1000 · 0,30103 = 301,03.', 'Eine Ziffer mehr als die Zahl vor dem Komma: 302.')","1: ol('lg(3 hoch 1000) = 1000 · lg(3).', '1000 · 0,47712 = 477,12.', 'Eine Ziffer mehr als die Zahl vor dem Komma: 478.')")
f.e("'1000 · lg(2) = 1000 · 0,30103.'","'Im Bild steht n · lg(2). Bei 3 hoch 1000 brauchst du lg(3).'")
f.e("task: 'Such den Schnittpunkt im Bild. Berechne ihn dann genau.',","task: 'Such den Schnittpunkt im Bild. Berechne dann, wann es so weit ist, wenn das Start-up nur mit 125 Kunden beginnt.',")
f.e("numq(`Nach wie vielen Jahren sind beide gleich groß? Auf eine Nachkommastelle.`, [{ l: `${V('t')} ≈`, a: lg(5) / lg(1.25 / 1.05),","numq(`Das Start-up beginnt nur mit 125 statt 200 Kunden. Alles andere bleibt gleich. Nach wie vielen Jahren sind beide gleich groß? Auf eine Nachkommastelle.`, [{ l: `${V('t')} ≈`, a: lg(8) / lg(1.25 / 1.05),")
f.e("`Durch 200 und durch ${pw('1,05', V('t'))}: ${pw('(1,25 : 1,05)', V('t'))} = 5. Dann ${V('t')} = lg(5) : lg(1,25 : 1,05) = 0,699 : 0,0757 ≈ 9,2. In GeoGebra: Löse(200 * 1.25^t = 1000 * 1.05^t).`, () => s.done('<b>Nach gut 9 Jahren.</b>","`125 · ${pw('1,25', V('t'))} = 1000 · ${pw('1,05', V('t'))}. Durch 125 und durch ${pw('1,05', V('t'))}: ${pw('(1,25 : 1,05)', V('t'))} = 8. Dann ${V('t')} = lg(8) : lg(1,25 : 1,05) = 0,903 : 0,0757 ≈ 11,9. In GeoGebra: Löse(125 * 1.25^t = 1000 * 1.05^t).`, () => s.done('<b>Nach knapp 12 Jahren.</b>")
f.e("1: ol('Durch 200: 1,25 hoch t = 5 · 1,05 hoch t.', 'Durch 1,05 hoch t: (1,25 : 1,05) hoch t = 5.', 't = lg(5) : lg(1,25 : 1,05) ≈ 9,2.')","1: ol('Durch 125: 1,25 hoch t = 8 · 1,05 hoch t.', 'Durch 1,05 hoch t: (1,25 : 1,05) hoch t = 8.', 't = lg(8) : lg(1,25 : 1,05) ≈ 11,9.')")
f.e("['Im Bild liegt der Schnittpunkt zwischen 9 und 10.', 'Bring beide Potenzen auf eine Seite: (1,25 : 1,05) hoch t = 5.']","['Im Bild beginnt das Start-up mit 200 Kunden. Mit weniger Kunden holt es später auf.', 'Bring beide Potenzen auf eine Seite: Gleiche Hochzahl heißt, man darf die Basen dividieren.']")
f=M['mod']
f.e("task: 'Finde den Preis mit dem größten Gewinn.',","task: 'Nach der Wette regnet es: Gratis gingen nur noch 100 Waffeln weg. Finde dafür den Preis mit dem größten Gewinn.',")
f.e("const N = v => 120 - 20 * v, Gw","const N = v => Math.max(0, 100 - 20 * v), Gw")
f.e("const top = Math.abs(p - 3.5) < 1e-9","const top = Math.abs(p - 3) < 1e-9")
f.e("if (top) { cv.f(Gw, 0, 6.4); s.done('<b>3,50 €.</b> Der Gewinn beträgt 65 €. Der Graph","if (top) { cv.f(Gw, 0, 5); s.done('<b>3 €.</b> Bei Regen beträgt der Gewinn höchstens 20 €. Der Graph")
f.e("Verkauft werden 120 − 20 · ${V('p')} Waffeln.","Bei Regen werden 100 − 20 · ${V('p')} Waffeln verkauft.")
f.e("(120 − 20 · ${V('p')}) − 60, eine quadratische Funktion. Ihr Scheitel liegt genau zwischen den Stellen 1 und 6,","(100 − 20 · ${V('p')}) − 60, eine quadratische Funktion. Ihr Scheitel liegt genau zwischen den Stellen 1 und 5,")
f.e("'Scheitel bei 3,50 €, Gewinn 65 €.'","'Zwischen 1 € und 5 € genau in der Mitte: 3 €, Gewinn 20 €.'")
f.e("'Der beste liegt zwischen 3 € und 4 €.'","'Zwei Preise mit gleichem Gewinn verraten, wo die Mitte liegt.'")
f.e("'gewinn:1': { q: 'Welcher Preis bringt am meisten?' }","'gewinn:1': { q: 'Es regnet. Welcher Preis bringt jetzt am meisten?', sub: 'Gratis gingen nur noch 100 Waffeln weg, jeder Euro kostet 20 Verkäufe. Zutaten 1 €, Standgebühr 60 €.' }")
f=M['stat']
f.e("task: 'Finde heraus, ab wie vielen Personen die Wahrscheinlichkeit für einen gemeinsamen Geburtstag erstmals über 50&#8239;% liegt.',","task: 'Finde heraus, ab wie vielen Personen die Wahrscheinlichkeit für einen gemeinsamen Geburtstag erstmals über 90&#8239;% liegt.',")
f.e("numq('Ab wie vielen Personen liegt die Wahrscheinlichkeit für einen gemeinsamen Geburtstag erstmals über 50&#8239;%? Probiere mit dem Regler.', [{ l: 'ab', a: 23, tol: 0, u: 'Personen' }], 'Bei 22 Personen sind es etwa 47,6&#8239;%, bei 23 Personen etwa 50,7&#8239;%.', () => s.done('<b>Richtig: 23 Personen.</b> Schon eine Fußballmannschaft mit Schiedsrichter reicht.')","numq('Ab 23 Personen sind es mehr als 50&#8239;%. Ab wie vielen Personen liegt die Wahrscheinlichkeit für einen gemeinsamen Geburtstag erstmals über 90&#8239;%? Probiere mit dem Regler.', [{ l: 'ab', a: 41, tol: 0, u: 'Personen' }], 'Bei 40 Personen sind es etwa 89,1&#8239;%, bei 41 Personen etwa 90,3&#8239;%.', () => s.done('<b>Richtig: 41 Personen.</b> Zwei Schulklassen zusammen haben fast sicher einen gemeinsamen Geburtstag.')")
f.e("1: ol('Stell den Regler auf 22 und dann auf 23 Personen.', 'Bei 22 sind es 0,476, bei 23 sind es 0,507.', 'Ab 23 Personen.')","1: ol('Stell den Regler auf 40 und dann auf 41 Personen.', 'Bei 40 sind es 0,891, bei 41 sind es 0,903.', 'Ab 41 Personen.')")
f.e("erstmals über 50 % liegt. Prüf die Werte","erstmals über 90 % liegt. Prüf die Werte")
f.e("['r:0=40', 'Mit dem Regler änderst","['r:0=30', 'Mit dem Regler änderst")
M['vek'].e('() => { const x = NZ(-5, 5), y = NZ(-5, 5); return { q: `Welcher Vektor steht normal auf','() => { const x = NZ(-5, 5); let y = NZ(-5, 5); while (Math.abs(y) === Math.abs(x)) y = NZ(-5, 5); return { q: `Welcher Vektor steht normal auf')   # sonst stand die richtige Antwort manchmal zweimal da
# Boot im Fluss: Die Geschwindigkeit steht erst im Bild, wenn die Frage danach beantwortet ist
f=M['vek']
f.e("b[1] + K * v[1], `${fmt(len(v[0], v[1]), 2)} m/s`);","b[1] + K * v[1], weiss || mode === 'gegen' ? `${fmt(len(v[0], v[1]), 2)} m/s` : 'Boot');")
f.e("${pw(par(v[1], 0), 2)}`)} = ${fmt(sp, 2)} m/s`;","${pw(par(v[1], 0), 2)}`)} = ${weiss || mode === 'gegen' ? fmt(sp, 2) : '?'} m/s`;")
f.e("const vel = () => [mot[0] + cur[0], mot[1] + cur[1]];","const vel = () => [mot[0] + cur[0], mot[1] + cur[1]]; let weiss = !STU;")
f.e("7 m/s wären es nur, wenn Motor und Strömung in dieselbe Richtung zeigen würden.`),","7 m/s wären es nur, wenn Motor und Strömung in dieselbe Richtung zeigen würden.`, () => { weiss = true; draw(); }),")
# Maibaum: gerechnet wird in Einheiten, und die Sonne scheint in eine Richtung, nicht aus ihr
f=M['vek3']
f.e("numq(`Die Sonne scheint aus der Richtung ${vn('d')} = ${cv3(-1, 2, -3)}. Wo liegt die Schattenspitze des Maibaums?`, [{ l: 'T(', a: -2 }, { l: '|', a: 4, u: '| 0)' }],","numq(`Im Bild ist eine Einheit 5 m lang. Der Maibaum ist 30 m hoch, seine Spitze liegt also in S(0 | 0 | 6). Das Licht fällt jetzt in Richtung ${vn('d')} = ${cv3(-1, 2, -3)}. In welchem Punkt T liegt die Schattenspitze? Gib die Koordinaten in Einheiten an.`, [{ l: 'T(', a: -2 }, { l: '|', a: 4, u: '| 0)' }],")
f.e("Der Schatten ist ${SQ(20)} ≈ 4,47 Einheiten lang, also etwa 22 m.`, () => s.done('<b>T(−2 | 4 | 0).</b> z = 0 setzen, t ausrechnen, einsetzen.')))","Der Schatten ist ${SQ(20)} ≈ 4,47 Einheiten lang, also etwa 22 m.`, () => s.done('<b>T(−2 | 4 | 0).</b> z = 0 setzen, t ausrechnen, einsetzen.'), v => Math.abs(v[0] + 10) < .1 && Math.abs(v[1] - 20) < .1 ? 'Das sind Meter. Gesucht sind die Koordinaten im Bild, dort ist eine Einheit 5 m lang.' : Math.abs(v[0] + 1) < .01 && Math.abs(v[1] - 2) < .01 ? 'Das ist nur die Richtung, einmal gegangen. Bis zum Boden braucht der Strahl mehr als einen Schritt.' : ''))")
f.e("'spur:0': { q: 'Wie lang ist der Schatten des Maibaums?' }","'spur:0': { q: 'Wie lang ist der Schatten des Maibaums?', sub: 'Eine Einheit ist 5 m lang. Die Spitze liegt darum in S(0 | 0 | 6).' }")
f.e("'spur:1': { q: 'Wo trifft der Laser auf den Boden?' }","'spur:1': { q: 'Wo trifft der Laser die hintere Wand?', sub: 'An der hinteren Wand ist x = 0.' }")

for q in M.values(): zu(q)

# ================= Übungsteil: Liniennetz, Tagesfahrt, Probeschularbeit =================
q=auf('lin'); UE=lambda m: teil('uebung6.js',m); PR=lambda m: teil('probe6.js',m)
def fn(name,neu,bis=1):
    """ersetzt die ganze Funktion NAME (bis zur schließenden Klammer in Spalte 0)"""
    i=q.t.index('\nfunction '+name+'(')+1; j=q.t.index('\n}\n',i)+2; k=q.t.index('\n',i)
    if q.t[k-1]=='}' and k<j and q.t[i:k].count('{')==q.t[i:k].count('}'): j=k
    q.t=q.t[:i]+neu+q.t[j:]; q.n+=1
# Zweiter Versuch auch beim Zeichnen, Sortieren und Markieren. Der Merkzettel (snap, back) dient auch der Probeschularbeit
for n in 'zvSnap zvBack zvOK'.split(): fn(n,UE('versuch') if n=='zvOK' else '')
def merk(vor,snap,back): q.e(vor,'snap:function(){ return '+snap+'; },back:function(s){ '+back+' },\n    '+vor)
merk('ready:function(){ return kd()?true:','pts.map(function(p){ return {x:p.x,y:p.y}; })','pts=s.slice(0,2); draw();')
merk('ready:function(){ return tray.children.length ?','cards.map(function(c){ var k=-1; bins.forEach(function(b,i){ if(b.items.contains(c)) k=i; }); return k; })','s.forEach(function(k,i){ if(k>=0&&bins[k]) bins[k].items.append(cards[i]); });')
merk('ready:function(){ return val==null?','{v:val}','val=s.v; draw();')
merk('ready:function(){ return pts.length?true:"Setz zuerst die Punkte','pts.slice()','pts=s.slice(); draw();')
merk('ready:function(){ return Object.keys(sel).some(function(k){ return sel[k]; })?true:"Tippe mindestens','JSON.parse(JSON.stringify(sel))','sel=s||{}; draw();')
merk('ready:function(){ return v[0]==null||v[1]==null||','v.slice()','v=s.slice(); draw();')
merk('ready:function(){ return pts.length===need?true:','pts.slice()','pts=s.slice(); draw();')
merk('ready:function(){ return touched?true:','{y:ys.slice(),t:touched}','ys=s.y.slice(); touched=s.t; draw();')
q.e('twoStep:true,\n    ready:function(){ return true; },','twoStep:true,\n    snap:function(){ return {t:ta.value,c:cbs.map(function(c){ return c.checked; })}; },back:function(s){ ta.value=s.t||""; (s.c||[]).forEach(function(on,i){ if(cbs[i]) cbs[i].checked=on; }); },\n    ready:function(){ return true; },')
# Meldungen: zw steht nach dem ersten Versuch da und verrät nichts, msg erst am Ende
q.e('+". Die gesuchte Kurve ist gestrichelt eingezeichnet."};','+". Gestrichelt siehst du die gesuchte Kurve.",zw:"Deine Kurve hat den Startwert "+M(num(r2(g.c)))+" und die Basis "+M(num(g.a,3))+"."};')
q.e('?undefined:2))+"."}; },\n    solve:function(){\n      var c=[];','?undefined:2))+". Gestrichelt siehst du die gesuchte Gerade.",zw:"Deine Gerade hat die Steigung "+M(num(g.k,Math.abs(g.k*10-Math.round(g.k*10))<1e-6?undefined:2))+" und schneidet die senkrechte Achse bei "+M(num(g.d,Math.abs(g.d*10-Math.round(g.d*10))<1e-6?undefined:2))+"."}; },\n    solve:function(){\n      var c=[];')
q.e('P.label(sp.xr[0]+.4,sp.yr[1]-.6,"gestrichelt: die gesuchte Gerade","--rise",{fs:13}); }','}')
q.e('+". Fehlende Punkte sind als leere Kreise eingezeichnet."};','+". Fehlende Punkte sind als leere Kreise eingezeichnet.",zw:(hit?hit+" von "+sp.pts.length+" Punkten "+(hit===1?"sitzt":"sitzen")+" schon richtig":"Noch sitzt kein Punkt richtig")+(hit&&pts.length>hit?", "+(pts.length-hit)+" "+(pts.length-hit===1?"liegt":"liegen")+" daneben":"")+"."};')
q.e('msg:ok?"":"In der Abbildung steht jetzt bei jeder Teilfläche ihr Flächeninhalt."};','msg:ok?"":"In der Abbildung steht jetzt bei jeder Teilfläche ihr Flächeninhalt.",zw:(function(){ var g=0, z=0; Object.keys(sel).forEach(function(k){ if(!sel[k]) return; if(sp.r.indexOf(k)>=0) g++; else z++; }); return (g?(g===1?"Eine Teilfläche stimmt":g+" Teilflächen stimmen")+(z?", "+(z===1?"eine":z)+" nicht":", es fehlt noch etwas"):"Diese Teilflächen sind es nicht")+"."; })()};')
q.e('+". Er ist gestrichelt eingezeichnet."};','+". Er ist gestrichelt eingezeichnet.",zw:Math.abs(lh[0]-sp.from)<1e-6?"Der Anfang stimmt, das Ende noch nicht.":Math.abs(lh[1]-sp.to)<1e-6?"Das Ende stimmt, der Anfang noch nicht.":"Beide Grenzen sitzen noch nicht richtig."};')
q.e('msg:ok?"":(sp.miss||"Nicht alle Punkte sitzen an der richtigen Stelle.")};','msg:ok?"":(sp.miss||"Nicht alle Punkte sitzen an der richtigen Stelle."),zw:(function(){ var g=pts.filter(isT).length; return need===1?"An dieser Stelle ist es nicht.":g?g+" von "+need+" Punkten "+(g===1?"sitzt":"sitzen")+" richtig.":"Kein Punkt sitzt richtig."; })()};')
q.e('+(sp.model?" Gestrichelt: eine mögliche Lösung.":"")};','+(sp.model?" Gestrichelt siehst du eine mögliche Lösung.":""),zw:r.why&&r.why.length?r.why.join(" "):"Eine der Eigenschaften passt noch nicht."};')
q.e('+" Unten steht zu jeder Karte die Begründung."};','+" Unten steht zu jeder Karte die Begründung.",zw:n===cards.length?"Keine Karte liegt richtig.":(cards.length-n)+" von "+cards.length+" Karten "+(cards.length-n===1?"liegt":"liegen")+" richtig."};')
q.e('function zvMsg(sp,old,R){','function zvMsg(sp,old,R,res){\n  if(sp.fmt==="zline") return res.msg; if(res.zw) return res.zw;')
q.e('zvMsg(sp,R0,R)','zvMsg(sp,R0,R,res)')
# Strichelung: pathLength nur dort, wo eine Linie gezeichnet wird, sonst ist „8 6“ eine durchgezogene Linie
q.e('"stroke-width":w||2.6,pathLength:"1",\n      "stroke-linecap":"round","stroke-linejoin":"round"},P.to),o2.cls,o2.delay);\n  };\n  P.line=','"stroke-width":w||2.6,pathLength:o2.cls?"1":null,\n      "stroke-linecap":"round","stroke-linejoin":"round"},P.to),o2.cls,o2.delay);\n  };\n  P.line=')
q.e('+P.Y(k*b+d),fill:"none",pathLength:"1",','+P.Y(k*b+d),fill:"none",pathLength:o2.cls&&!o2.dash?"1":null,')
# „Das ist genau die Hälfte“ verrät nur die Zahl
q.e("""  if (g(v, 2 * r)) return 'Das ist genau doppelt so viel.';\n  if (g(v, r / 2)) return 'Das ist genau die Hälfte.';\n""",'')
q.e('dt=zv&&R.rows?zvDeut(R):"";','dt=zv&&R.rows?zvLaenge(R)||zvDeut(R):"";')
q.e('if(mb) dt=dtKurz(dt);','if(mb&&!/Koordinaten addiert/.test(dt)) dt=dtKurz(dt);')
q.e('(dt&&(zm.indexOf("Eingaben")<0||','(dt&&(zm.indexOf("Eingaben")<0&&!/Koordinaten addiert/.test(dt)||')
# Thema selbst wählen statt Fallblatt-Tafel
i=q.t.index('/* Gemischte Fahrt: Die Fallblattanzeige nennt'); j=q.t.index('\n}\n',i)+3; q.t=q.t[:i]+UE('thema')+'\n'+q.t[j:]; q.n+=1
q.e('var spaet=cx.spaeter?ansageSpaeter(cx.title,cx.spaeter.ch,cx.kind,function(){ tipN++; }):null;','var spaet=cx.spaeter&&THEMA[cx.kind]&&!cx.heft?themaWahl(cx.kind):null, kopf=h("h2",{html:cx.title,hidden:cx.heft?true:null});')
q.e('card.append(meta,spaet?spaet.el:h("h2",{html:cx.title}),tbody);','card.append(meta,spaet?spaet.el:kopf,tbody);')
q.e('(cx.spaeter?"":": "+hp.name)','(spaet?"":": "+hp.name)')
q.e('if(spaet) spaet.auf();','if(spaet) spaet.auf(); kopf.hidden=false;')
i=q.t.index('/* Fallblattanzeige: Thema erst nach der Antwort'); q.t=q.t[:i]+q.t[q.t.index('</style>',i):]; q.n+=1
# Karte: Bild der falschen Wahl, Satz nach dem letzten Versuch, Knöpfe
q.e('var wide=!!sp.fig||(TOUCH&&sp.fmt==="input");','var wide=!cx.heft&&(!!sp.fig||TOUCH&&sp.fmt==="input"), FG=null;')
q.e('if(sp.fig){ var f=sp.fig(); left.append(','if(sp.fig){ var f=sp.fig(); FG=f.P||(f.fn&&f.dyn?f:null); left.append(')
q.e('  var phase=0, zvB=null;\n','''  var phase=0, zvB=null;
  /* Falsches Kreuz bei „Graph und Term“: Der Graph der eigenen Wahl kommt rosa dazu */
  function eigen(R){ if(!FG||sp.fmt!=="mc"||sp.pick!==1) return ""; var b=[].slice.call(R.el.querySelectorAll(".qitem")), i=b.findIndex(function(x){ return x.classList.contains("no"); }), f=i>=0&&sp.items[i].f; FG.on(FG.dyn).clear(); if(!f) return "";
    FG.dyn.style.setProperty("--eig",document.documentElement.getAttribute("data-theme")==="dark"||!document.documentElement.getAttribute("data-theme")&&matchMedia("(prefers-color-scheme: dark)").matches?"#FF86B4":"#C22A74"); FG.fn(f,"--eig",3.2); return " Rosa siehst du den Graphen, der zu deiner Antwort gehört."; }
''')
q.e('if(zv&&!res.ok){ tries=1; var R0=R;','if(zv&&!res.ok){ tries=1; var R0=R, eg=eigen(R0);')
q.e('+"Du hast noch einen Versuch.";','+(eg?eg.slice(1)+" ":"")+"Du hast noch einen Versuch.";')
q.e('(res.ok?pick(PRAISE):"Noch nicht.")+"</b> "+(res.msg||"")+','(res.ok?pick(PRAISE):EX&&res.empty?"Leer geblieben.":"So geht es:")+"</b> "+(res.ok?res.msg||"":ergT(sp,res)+eigen(R))+')
q.e('function taskCard(sp,cx){',UE('erg')+'\nfunction taskCard(sp,cx){')
q.e('  list.forEach(function(x){ x.nodeValue=x.nodeValue.replace(/(\\d) ([%€])/g,"$1\\u00A0$2").replace(/(^|[\\s(=:;])-(?=\\d)/g,"$1−"); });\n','  list.forEach(function(x){ x.nodeValue=x.nodeValue.replace(/(\\d) ([%€])/g,"$1\\u00A0$2").replace(/(^|[\\s(=:;])-(?=\\d)/g,"$1−"); });\n  cent(root); pfeile(root);\n')
# Term und Graph: jede Antwort kennt ihre Funktion
q.e('return figOf(P); }\nvar W_MERK_KREIS','var g=figOf(P); g.P=P; return g; }\nvar W_MERK_KREIS')
q.e('''{s:M("f(x) = "+wSin(a,b===2?0.5:2,fn)),r:0,''','''{f:function(x){ return a*Math[fn]((b===2?.5:2)*x); },s:M("f(x) = "+wSin(a,b===2?0.5:2,fn)),r:0,''')
q.e('''{s:M("f(x) = "+wSin(a,b,fn==="sin"?"cos":"sin")),r:0,''','''{f:function(x){ return a*Math[fn==="sin"?"cos":"sin"](b*x); },s:M("f(x) = "+wSin(a,b,fn==="sin"?"cos":"sin")),r:0,''')
q.e('''{s:M("f(x) = "+wSin(-a,b,fn)),r:0,''','''{f:function(x){ return -f(x); },s:M("f(x) = "+wSin(-a,b,fn)),r:0,''')
q.e('its.push({s:M("f(x) = "+(c[0]===1?"":','its.push({f:function(x){ return c[0]*Math.pow(x,c[1]); },s:M("f(x) = "+(c[0]===1?"":')
q.e('seen[k2]=1; its.push({s:M("f(x) = "+(a===1','seen[k2]=1; its.push({f:(function(n){ return function(x){ return a*Math.pow(x,n); }; })(z2),s:M("f(x) = "+(a===1')
for s,g in (('2 * x^(-4)','2*Math.pow(x,-4)'),('-x^2','-x*x'),('-x^(-1)','-1/x'),('x^(-2)','1/(x*x)'),('x^(-1)','1/x')):
    i=q.t.index('T("y4",4,"L"'); j=q.t.index('tips:',i); b=q.t[i:j]; a='{s:M("f(x) = '+s+'"),r:0'
    if b.count(a)!=1: raise SystemExit('y4 '+s)
    q.t=q.t[:i]+b.replace(a,'{f:function(x){ return '+g+'; },'+a[1:])+q.t[j:]; q.n+=1
for s,c,a in (('20 * 0,8^x','20','.8'),('25 * 1,25^x','25','1.25'),('25 * 0,2^x','25','.2')): q.e('{s:M("f(x) = '+s+'"),r:0','{f:function(x){ return '+c+'*Math.pow('+a+',x); },s:M("f(x) = '+s+'"),r:0')
q.e('{s:M("f(x) = "+fk(y1)+" * "+fk(a)+"^x"),r:0','{f:expF(y1,a),s:M("f(x) = "+fk(y1)+" * "+fk(a)+"^x"),r:0')
q.e('{s:M("f(x) = "+fk(c)+" * "+fk(r4(1/a))+"^x"),r:0','{f:expF(c,1/a),s:M("f(x) = "+fk(c)+" * "+fk(r4(1/a))+"^x"),r:0')
q.e('{s:M("f(x) = "+fk(c)+" * "+fk(r4(Math.abs(1-a)))+"^x"),r:0','{f:expF(c,Math.abs(1-a)),s:M("f(x) = "+fk(c)+" * "+fk(r4(Math.abs(1-a)))+"^x"),r:0')
i=q.t.index('PAdd("pa.y.term"'); j=q.t.index('return {fmt:"mc"',i); b=q.t[i:j]
for a,g in (('{s:T(-a,r),','fromRoots(-a,r)'),('{s:T(a,n),','fromRoots(a,n)'),('{s:T(-a,n),','fromRoots(-a,n)'),('{s:T(a,[r[0],r[2]]),','fromRoots(a,[r[0],r[2]])')):
    if b.count(a)!=1: raise SystemExit('pa.y.term '+a)
    b=b.replace(a,'{f:'+g+','+a[1:])
q.t=q.t[:i]+b+q.t[j:]; q.n+=1
# Einzelne Aufgaben
i=q.t.index('  /* Periode v von sin(b·x) */'); j=q.t.index('  /* Kurve a·sin(b·x) neben der gezeichneten */',i); q.t=q.t[:i]+'  /* Periode v von sin(b·x) */\n  '+UE('periode')+'\n'+q.t[j:]; q.n+=1
# Spitze eines Vektors: Der blaue Pfeil steht am Ursprung, sonst endet er genau in der Lösung
q.e('var F=AB.vfeld([A,B,V,[0,0]]); F.pfeil(A,B,"geg","v");','var ok=g(B[0],B[1]), F=AB.vfeld(ok?[A,B,[0,0]]:[A,V,v,[0,0]]); if(ok) F.pfeil(A,B,"geg","v"); else { F.pfeil([0,0],v,"geg","v"); F.pfeil(A,V,"dein"); }')
q.e('"Eine Koordinate stimmt. Der Pfeil endet aber woanders.":"Der Pfeil beginnt in A und endet nicht bei "+D("deinem Punkt")+"."','"Eine Koordinate stimmt. "+D("Dein Weg")+" ab A ist aber noch ein anderer als der blaue Pfeil v.":D("Dein Weg")+" ab A ist ein anderer als der blaue Pfeil v. Beide müssen gleich lang sein und in dieselbe Richtung zeigen."')
q.e('"Wie viele Fahrräder?",SRC_O','"Wie viele Mopeds?",SRC_O')
q.e('ZN.X="Teil 2"; LVN.X="1 Punkt";\n','')

# Stoffauswahl: feste Adresse, damit Link und QR-Code auch außerhalb der Hülle stimmen
q.e('  try{ var m=/[?&]stoff=([^&#]*)/.exec(location.search); if(m) q=decodeURIComponent(m[1]); }catch(e){}','  try{ var m=/[?&]stoff=([^&#]*)/.exec(window.OMSTOFF||location.search); if(m) q=decodeURIComponent(m[1]); }catch(e){}')
q.e('  var base=location.origin&&location.origin!=="null"?location.origin+location.pathname:location.pathname;\n  return base+"?stoff="+(p||ids.join(",")); }','  return "https://uwgymkni.github.io/mathematik_6Kl/mathematik6.html?stoff="+(p||ids.join(","))+"#lin"; }')
q.e('stfSave(); applyStoff(); if(PX&&!PX.done) PX=null; }','stfSave(); applyStoff(); }')

# Probeschularbeit
for n,m in (('pStart','start'),('pGrade','punkte'),('probeView','ansicht'),('probeRun','lauf'),('probeResult','ergebnis')): fn(n,PR(m))
q.e('function probeSetup(){\n','function probeSetup(alt){\n')
q.e('"Eine Schularbeit zum Üben unter Prüfungsbedingungen. Teil 1 bringt 16 Aufgaben in den Formaten der Schularbeit: 1 aus 5, 2 aus 5, Zuordnung 2 zu 4, Lückentext, halboffen und grafisch. Punkte gibt es dort nur für die ganz richtige Lösung. Teil 2 besteht aus Knoten mit mehreren Teilaufgaben. Die Aufgaben werden bei jedem Start neu gezogen. Die Aufgaben kommen im Liniennetz nicht vor. Ausnahmen sind die Basis e und der Logarithmus."),','"Teil 1 hat 16 kurze Aufgaben. Punkte gibt es dort nur für die ganz richtige Lösung. Teil 2 besteht aus Knoten, das sind lange Aufgaben mit mehreren Teilen. Bei jedem Start werden die Aufgaben neu gezogen."),\n    info,los(),h("h2",{class:"t2h"},"Einstellungen"),')
q.e('''    info,
    h("div",{class:"pr-go"},btn("Probeschularbeit starten",function(){ pStart(S); route(); },"prim"),
      h("span",{class:"small"},"Dein Fortschritt im Liniennetz ändert sich dadurch nicht.")));''','''    los(true));''')
q.e('  var hist=pHist();\n','''  var hist=pHist();
  function los(unten){ return h("div",{class:"pr-go"},btn("Probeschularbeit starten",function(){ pWeg(); pStart(S); route(); },"prim"),
    !unten&&alt?btn("Letzte Auswertung ansehen",function(){ if(pHol(alt)) route(); else { pWeg(); route(); } },""):null,h("span",{class:"small"},"Neuladen macht nichts: Aufgaben, Antworten und Uhr bleiben erhalten.")); }
''')

# Tagesfahrt: ehrliche Bilanz, die Aufgabe beginnt höher
q.e('  if(kind){ var t=tagNr(), r=ST.rep[kind];','  if(ZV2) ok=false;   /* erst im zweiten Anlauf: braucht noch Übung, morgen wieder */\n  if(kind){ var t=tagNr(), r=ST.rep[kind];')
q.e('H.r[H.i]=ok?1:0; if(!ok&&!zwei) H.q.push(k);','H.r[H.i]=ok?(ZV2?2:1):0; if(!ok&&!zwei) H.q.push(k);')
q.e('class:r===1?"ok":r===0?"no":i===H.i?"cur":"",style:"--lc:"+(r==null?"#9FB0BC":lc(GEN[k].ch))},r===1?"✓":r===0?"·":"")); }); }\n  function step(){\n    clr(host); drawT();','class:r===1?"ok":r===2?"zwei":r===0?"no":i===H.i?"cur":"",style:"--lc:"+(r==null?"#9FB0BC":lc(GEN[k].ch))},r===1?"✓":r===2?"2":r===0?"·":"")); }); }\n  function step(){\n    clr(host); drawT(); lead.hidden=H.i>0;')
q.e('"Quer durch deinen Stoff, jede Aufgabe von einer anderen Linie. Was du kannst, kommt immer seltener. Was danebengeht, kommt am Ende noch einmal und morgen wieder."','"Acht Aufgaben quer durch deinen Stoff. Was auf Anhieb klappt, kommt immer seltener, der Rest morgen wieder."')
q.e('view.append(h("p",{class:"kicker"},"Liniennetz · Tagesfahrt"),h("div",{class:"stagehead"},h("h1",{class:"sh1"},"Tagesfahrt"),woche()));','var kopf=h("div",{class:"stagehead tf-k"},h("h1",{class:"sh1"},"Tagesfahrt")); view.append(kopf);')
q.e('view.append(lead,track,host);\n  function drawT','kopf.append(track,woche()); view.append(lead,host);\n  function drawT')
q.e('''var ok=H.r.slice(0,H.n).filter(Boolean).length, box=h("section",{class:"tf-end"},h("h2",{},ok===H.n?"Alle "+H.n+" beim ersten Mal.":ok+" von "+H.n+" beim ersten Mal."),''','''var zahl=function(x){ return H.r.slice(0,H.n).filter(function(r){ return r===x; }).length; }, ok=zahl(1), zw=zahl(2), nn=H.n-ok-zw;
    var box=h("section",{class:"tf-end"},h("h2",{},ok===H.n?"Alle "+H.n+" auf Anhieb richtig.":[ok?ok+" auf Anhieb":"",zw?zw+" im zweiten Anlauf":"",nn?nn+" noch nicht":""].filter(Boolean).join(", ")+"."),''')
q.e('"Morgen steht eine neue Fahrt bereit. So sieht dein Fahrplan aus:"','(zw?"Was erst im zweiten Anlauf geklappt hat, braucht noch Übung und kommt morgen wieder. ":"")+"So sieht dein Fahrplan aus:"')
q.e('h("span",{class:H.r[i]?"ok":"no"},H.r[i]?"richtig":"daneben")','h("span",{class:H.r[i]===1?"ok":H.r[i]===2?"zwei":"no"},H.r[i]===1?"auf Anhieb":H.r[i]===2?"2. Anlauf":"noch nicht")')
q.e('ch:g.ch},count:"Halt "+(H.i+1)+" von "+H.q.length+(zwei','ch:g.ch},badge:"Halt "+(H.i+1)+" von "+H.q.length,count:(zwei')
q.e('(zwei?" · zweite Chance":neu?" · neu":" · Wiederholung")','(zwei?"zweite Chance":neu?"neu":"Wiederholung")')

# Stundenstart: Die Klasse rechnet im Heft, also keine Tasten, keine Tafel, eine Spalte je Karte
q.e('badge:"Aufgabe "+(i+1),title:g.name,spaeter:{ch:g.ch}})','badge:"Aufgabe "+(i+1),title:g.name,heft:1})')
q.e('"Vier kurze Aufgaben zum Aufwärmen, quer durch die gewählten Linien. Die Klasse rechnet im Heft, die Lösungen kommen auf Tippen."','"Die Klasse rechnet im Heft. Thema und Lösung erscheinen, wenn Sie auf „Lösung“ tippen."')

# Netz: kurze Einleitung, Wege überall hin, feste Knotennummern
q.e('var CH_ALL=CH.slice(), KN_ALL=KNOTEN.slice(), BY_ALL={};','var CH_ALL=CH.slice(), KN_ALL=KNOTEN.slice(), BY_ALL={};\n/* Jeder Knoten behält seine Nummer, egal welcher Stoff gewählt ist */\nfunction knNr(K){ for(var i=0;i<KN_ALL.length;i++) if(KN_ALL[i].id===K.id) return i+1; return 0; }')
i=q.t.index('" durch den Stoff der 6. Klasse. Jede fährt durch drei Zonen'); j=q.t.index('zeigen."));',i); q.t=q.t[:i]+'" durch den Stoff der 6. Klasse. Jeder Punkt ist eine Aufgabe, nach rechts wird es schwerer. Tipp einen an oder fahr die Tagesfahrt."));'+q.t[j+len('zeigen."));'):]; q.n+=1
q.e('  view.append(auswertBan());\n  var plan=','  var plan=')
q.e('  view.append(heuteBan());\n  view.append(h("a",{class:"pr-ban",','  var bn=h("div",{class:"hm-bn"}); view.append(bn); bn.append(heuteBan());\n  bn.append(h("a",{class:"pr-ban",')
q.e('Knoten (Teil 2)"}));\n','Knoten (Teil 2)"}));\n  view.append(auswertBan());\n')
q.e('h("span",{class:"ls"},CH.map(function(c){ return badge(c.n,"sm"); })),h("span",{class:"go"},"ändern")));','h("span",{class:"ls"},CH.map(function(c){ return badge(c.n,"sm"); })),aus.length?h("span",{class:"st-aus"},"ohne "+aus.map(function(c){ return "Linie "+c.n+" ("+c.t+")"; }).join(", ")):null,h("span",{class:"go"},"ändern")));')
q.e('function home(){\n','function home(){\n  var aus=CH_ALL.filter(function(c){ return !CH.some(function(d){ return d.n===c.n; }); }); if(aus.length>2) aus=[];\n')
q.e('PX&&!PX.done?"Deine Probeschularbeit läuft noch. Hier geht es weiter.":','laeuft()?"Du hast eine angefangene Probeschularbeit. Hier geht es weiter.":')
q.e('h("span",{class:"c"},PX&&!PX.done?"läuft":"")','h("span",{class:"c"},laeuft()?"läuft":"")')
q.e('function drawNav(cur){\n  clr(navList);\n','''function laeuft(){ if(PX&&!PX.done) return true; var o=pGemerkt(); return !!(o&&!o.done); }
function drawNav(cur){
  clr(navList);
  var hz=location.hash.replace(/^#/,""), Z=function(id,z,t,c,an){ var a=h("a",{class:"rt-h",href:"#"+id,title:t},h("span",{class:"lbadge kb pb","aria-hidden":"true",html:z}),h("span",{class:"tx"},t),h("span",{class:"c"},c||"")); if(an) a.setAttribute("aria-current","true"); return h("li",{},a); }, nf=fehlerKinds().length;
  navList.append(Z("start",'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 17h16M9 7l6 10"/></svg>',"Netzplan","",!hz||hz==="start"),Z("heute","8","Tagesfahrt","",hz==="heute"));
''')
q.e('navList.append(h("li",{},hs),h("li",{},hp));','navList.append(h("li",{},hp),Z("fehler","F","Fehlerheft",nf?String(nf):"",hz==="fehler"),Z("auswertung","%","Auswertung","",hz==="auswertung"),h("li",{},hs));')
q.e('h("a",{href:"#"+T.id,class:"lvX"},"Knoten "+(i+1))','h("a",{href:"#"+T.id,class:"lvX"},"Knoten "+knNr(T))')
q.e('.textContent="Knoten "+(ki+1)+": "+K.title+" ("','.textContent="Knoten "+knNr(K)+": "+K.title+" ("')
q.e('class:"knum"},a); t.textContent=ki+1;','class:"knum"},a); t.textContent=knNr(K);')
q.e('h("span",{class:"n"},"Knoten "+(i+1))','h("span",{class:"n"},"Knoten "+knNr(T))')
q.e('"← Knoten "+ti)','"← Knoten "+knNr(KNOTEN[ti-1]))')
q.e('"Knoten "+(ti+2)+" →")','"Knoten "+knNr(KNOTEN[ti+1])+" →")')
q.e('h("span",{class:"kn-n"},String(i+1))','h("span",{class:"kn-n"},String(knNr(X)))')
q.e('"Teil 2 · Knoten "+(ti+1)+" von "+KNOTEN.length','"Teil 2 · Knoten "+knNr(T)')
q.e('var card=taskCard(p.mk(),{lv:"X",title:PL[i]+") "+p.title,','var card=taskCard(p.mk(),{lv:"X",badge:"Teil 2 · Knoten "+knNr(T),title:PL[i]+") "+p.title,')
q.e('" Die nächste Teilaufgabe öffnet sich, sobald du die vorige ausgewertet hast, auch wenn die Antwort noch nicht stimmt. Wie bei der Matura kannst du also weiterrechnen. Tippst du in eine Teilaufgabe, leuchten in der Angabe die Stellen auf, die du dafür brauchst."','" Nach dem Auswerten öffnet sich die nächste Teilaufgabe, auch wenn die Antwort noch nicht stimmt."')
q.e('    host.append(card);\n  }\n  view.append(h("p",{class:"kicker"},"Teil 2 · Knoten','    host.append(card); pfeile(card);\n  }\n  view.append(h("p",{class:"kicker"},"Teil 2 · Knoten')
# Größere Tippflächen auf Netz und Linienband
q.e('S("circle",{cx:x,cy:y,r:Math.max(r+4,dx/2),fill:"transparent"},a);\n    });\n  });','S("rect",{x:x-dx/2,y:y-22,width:dx,height:44,fill:"transparent"},a);\n    });\n  });')
q.e('if(o.link) S("circle",{cx:x,cy:y,r:Math.max(r+4,dx/2),fill:"transparent"},a);','if(o.link) S("rect",{x:x-dx/2,y:y-28,width:dx,height:56,fill:"transparent"},a);')
q.e('var w=Math.round(Math.max(KNOTEN.length>12?940:700,','var w=Math.round(innerWidth<760?1250:Math.max(KNOTEN.length>12?940:700,')

# „Üben“ nach einer Lernstation: zuerst das leichteste Format, die Liste der Aufgabenarten ist zugeklappt
q.e('    chips,host);\n  var bs={};','    pre&&GEN[pre]?h("details",{class:"ss-d"},h("summary",{},"Andere Aufgabenart wählen"),chips):chips,host);\n  var bs={}, erst=2;')
q.e('"Die Schleife fährt, solange du willst. Wähl eine Aufgabenart oder lass mischen. Jede Aufgabe wird neu erzeugt, pro richtiger Lösung gibt es 0,5 km."','pre&&GEN[pre]?"Aufgaben zu „"+GEN[pre].name+"“, so viele du willst.":"Die Schleife fährt, solange du willst. Wähl eine Aufgabenart oder lass mischen."')
q.e('host.append(taskCard(trainMake(k),{lv:g.lv,kind:k,title:g.name,spaeter:cur','host.append(taskCard(k===pre&&erst-->0?trainLeicht(k):trainMake(k),{lv:g.lv,kind:k,title:g.name,spaeter:cur')
q.e('/* ============ Routing ============ */\n',UE('ueben')+'\n/* ============ Routing ============ */\n')
q.e('window.OM={pBuild:pBuild,','window.OM={pStart:pStart,pHol:pHol,pGemerkt:pGemerkt,pBuild:pBuild,')
q.e('  if(hsh==="fehler"){','  if(hsh==="genau"){ drawNav(null); genauView(); try{ window.scrollTo(0,0); }catch(e){} return; }\n  if(hsh==="fehler"){')
i=q.t.index('</style>',q.t.index('</head>')); q.t=q.t[:i]+lies('uebung6.css')+q.t[i:]; q.n+=1
zu(q)

# ================= Hülle =================
HP=re.search(r'const MODS = (\{.*?\});\n',p.t); MO=json.loads(HP[1]); NAME={'py.grad':'Was der Grad verrät','py.berg':'Höhenprofil lesen','ex.lin':'Linear oder exponentiell?','ex.hwz':'Halbwerts- und Verdopplungszeit','ex.erkenn':'Exponentiell oder nicht?','w.eig':'Graphen beschreiben','z.spann':'Spannweite und Quartilsabstand'}
# „Üben“ nach der ersten Station eines Themas führt zu einer leichten Aufgabenart, nicht gleich zur schwersten
for m,s,k in (('poly','null/1','py.grad'),('poly','extrem/1','py.berg'),('exp','plusmal/1','ex.lin'),('exp','verdoppeln/1','ex.hwz'),('exp','text/1','ex.erkenn'),('trig','welle/1','w.eig'),('trig','cos/1','w.eig'),('stat','streuung/1','z.spann')):
    if s not in MO[m]['s2k']: raise SystemExit(m+' '+s)
    MO[m]['s2k'][s]=k; MO[m]['kn'][k]=NAME[k]
p.t=p.t[:HP.start(1)]+json.dumps(MO,ensure_ascii=False)+p.t[HP.end(1):]; p.n+=1
# Die Karte „Liniennetz“ führt immer zum Netz
p.e("""const inner = sub != null ? sub : id === 'lin' && /^(probe|stoff)$/.test(back || '') ? '' : back;""","const inner = sub != null ? sub : id === 'lin' ? '' : back;")
p.e('// Probeschularbeit und Stoff haben eigene Karten: die Karte „Liniennetz“ führt immer zum Üben','// Tagesfahrt, Probeschularbeit und Stoff haben eigene Karten oder stehen im Menü: „Liniennetz“ führt immer zum Netz')
# ?stoff=… aus Link oder QR-Code einmal an das Liniennetz weitergeben
p.e("  let CUR = null, CURH = '';","  let CUR = null, CURH = '';\n  let STOFF = /[?&]stoff=/.test(location.search) ? location.search : '';\n  if (STOFF) try { history.replaceState(null, '', location.pathname + (location.hash || '#lin')); } catch (_) { }")
p.e("window.OMHUBX=true;<\\/script>`","window.OMHUBX=true;${m === MODS.lin && STOFF ? 'window.OMSTOFF=' + JSON.stringify(STOFF).replace(/</g, '\\\\u003c') + ';' : ''}<\\/script>`")
p.e("urls[id] = URL.createObjectURL(","if (id === 'lin') STOFF = '';\n    urls[id] = URL.createObjectURL(")
p.aus()

# ================= klasse6.html (Ziel der alten QR-Codes) und die alten Adressen =================
ORT=os.path.dirname(os.path.abspath(sys.argv[1]))+'/'; LI=MO['lin']; NN={k:v['name'] for k,v in MO.items()}
WEG="""<script>/* Wege aus dem einzelnen Liniennetz: alle Klassen, 6. Klasse, passende Erklärung */
(function(){var L=%s,T=%s,K=%s,N=%s,b=document.createElement('nav');b.className='k6weg';b.setAttribute('aria-label','Wege');
b.innerHTML='<a href="https://uwgymkni.github.io/kurve/">Alle Klassen</a><a href="mathematik6.html">6. Klasse</a><a class="erk" href="mathematik6.html">Erklären</a>';
function upd(){var o=window.OMCUR||{},m=/^#k(\\d+)/.exec(location.hash),z=K[o.kind]||T[o.top]||L[o.ch||m&&m[1]]||'',e=b.querySelector('.erk');e.hidden=!z;if(z){e.href='mathematik6.html#'+z;e.textContent='Erklären: '+N[z.split('/')[0]];}}
document.querySelector('main').prepend(b);addEventListener('hashchange',function(){setTimeout(upd,80);});addEventListener('om-cur',function(){setTimeout(upd,0);});upd();})();</script>
<style>.k6weg{display:flex;flex-wrap:wrap;gap:8px;padding:12px clamp(16px,4vw,40px) 0}.k6weg a{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border:1px solid var(--line);border-radius:22px;background:var(--panel);color:var(--ink);font:600 15px var(--ff-ui);text-decoration:none}@media print{.k6weg{display:none}}</style>
"""%tuple(json.dumps(x or {},ensure_ascii=False).replace('<','\\u003c') for x in (LI['learn'],LI['topics'],LI['k2s'],NN))
k,e=q.t.rsplit('</body>',1); k=k.replace('</head>','<link rel="stylesheet" href="https://uwgymkni.github.io/schriften/schriften.css">\n</head>',1)
open(ORT+'klasse6.html','w',encoding='utf8').write(k+WEG+'<script src="https://uwgymkni.github.io/recht.js" defer></script>\n</body>'+e); print('klasse6.html geschrieben')
if os.path.exists(ORT+'klasse6lehrer.html'):
    W=lies('weg6.html')
    alt="var h=location.hash.slice(1),z='mathematik6.html'+location.search+(h?'#'+(/^(fun|poly|log|exp|trig|mod|vek|vek3|stat|ggb|lin|heft)(\\/|$)/.test(h)?h:'fun/'+h):'');"
    for n,js,ziel in (('index.html',alt,'mathematik6.html'),
                      ('klasse6lehrer.html',"try{localStorage.setItem('om6-hub-mode','L');}catch(e){}"+alt,'mathematik6.html'),
                      ('6klasseT2.html',"var h=/^#a(\\d+)$/.exec(location.hash),n=h&&+h[1],z='mathematik6.html'+location.search+'#lin'+(n>0&&n<15?'/n'+(12+n):'');",'mathematik6.html#lin')):
        open(ORT+n,'w',encoding='utf8').write(W.replace('/*WEG*/',js+"location.replace(z);addEventListener('DOMContentLoaded',function(){document.getElementById('w').href=z;});").replace('/*ZIEL*/',ziel)); print(n,'leitet weiter')
