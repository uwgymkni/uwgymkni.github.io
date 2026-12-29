# Zehnter Umbau der 6. Klasse (29.12.2026): Stadtplakat. Läuft nach p6i.py, danach schutz.py.
#   python3 p6j.py <mathematik6.html>
import sys,base64,gzip,os,re,json
O=os.environ.get('UMBAU',os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0,O)
from lib import P
p=P(sys.argv[1])
if 'PLAKAT6' in p.t: raise SystemExit('schon umgebaut')
def pack(t): return base64.b64encode(gzip.compress(t.encode(),9,mtime=0)).decode()
def auf(id_):
    m=re.search(r'(<script type="application/octet-stream" id="om-'+id_+r'">)([^<]+)(<)',p.t); q=P.__new__(P); q.pfad='om-'+id_; q.n=0; q.t=gzip.decompress(base64.b64decode(m[2])).decode(); return q
def zu(q):
    m=re.search(r'(<script type="application/octet-stream" id="'+q.pfad+r'">)([^<]+)(<)',p.t); p.t=p.t[:m.start(2)]+pack(q.t)+p.t[m.end(2):]; p.n+=q.n; print(q.pfad,q.n,'Änderungen')
lies=lambda n:open(os.path.join(O,n),encoding='utf8').read()
ALLE='fun poly log exp trig mod vek vek3 stat'.split(); M={k:auf(k) for k in ALLE}

# 1 Farben: Die Szenen waren für dunklen Grund gezeichnet, jetzt ist der Grund hell. Gleicher Farbname, dunklere Farbe.
FARBE={'#5FD4E6':'#1264D1','#F58BBB':'#D01F68','#F2C14E':'#B36B00','#5FD08F':'#0B7A4C','#7FD18B':'#0B7A4C','#5BD6A2':'#0B7A4C','#3DBB88':'#0B7A4C','#8FA2FF':'#2F48DA','#9FB0FF':'#2F48DA','#8398F6':'#2F48DA','#F6B656':'#D9540B','#F0AE4A':'#D9540B',
 '#F0735C':'#C8281C','#E6F0F3':'#14213D','#8AA3B2':'#33415E','#0E1D2B':'#E9EEF5','#0B1824':'#FFFFFF','#3B5770':'#7E8AA3','#5C738A':'#6A7690','#2B4258':'#AEB8C8','#24384C':'#C3CBD8',
 'rgba(230,240,243,':'rgba(20,33,61,','rgba(95,212,230,':'rgba(18,100,209,','rgba(245,139,187,':'rgba(208,31,104,','rgba(242,193,78,':'rgba(179,107,0,','rgba(255,255,255,.045)':'rgba(255,255,255,.5)','rgba(255,255,255,.14)':'rgba(20,33,61,.5)','rgba(255,255,255,.16)':'rgba(20,33,61,.5)','rgba(255,255,255,.18)':'rgba(20,33,61,.35)','rgba(255,255,255,.28)':'rgba(20,33,61,.4)'}
def farben(js):
    for a,b in FARBE.items(): js=js.replace(a,b).replace(a.lower(),b) if a[0]=='#' else js.replace(a,b)
    js=js.replace("stroke: '#0A1521'","stroke: '#fff'").replace('stroke="#0A1521"','stroke="#fff"').replace("hollow ? '#0A1521' : col","hollow ? '#fff' : col").replace(": '#0A1521'}\" stroke-width",": '#fff'}\" stroke-width").replace("height: 50, fill: '#0A1521'","height: 50, fill: 'rgba(20,33,61,.16)'").replace("fill: '#0E1D2C'","fill: 'rgba(20,33,61,.13)'")
    return js
BUEHNE=re.compile(r'\.(v3|word|kiax|kiq|g26d|lat\b|tfr|tlf|tlq|dpt|ccy|cgo|cpk|tleaf|fov|gcl|tchipi|xhair)')
def stilfarben(st):
    def r(m):
        if not BUEHNE.search(m[1]): return m[0]
        b=farben(m[2])
        for a,c in (('#0A1521','#fff'),('#0B1824','#fff'),('#E9EEF5','#fff'),('#B9CBD6','#24324F'),('rgba(9,19,29,.6)','#fff'),('rgba(9,19,29,.74)','#fff'),('rgba(255,255,255,.08)','transparent'),('rgba(143,162,255,.07)','rgba(255,255,255,.62)')): b=b.replace(a,c)
        return m[1]+'{'+b+'}'
    return re.sub(r'([^{}]+)\{([^{}]*)\}',r,st)
ANKER='/* ================= Szenen: jeder Schritt'
for k,q in M.items():
    T=re.split(r'(<style.*?</style>)',q.t,flags=re.S); q.t=''.join(stilfarben(x) if x.startswith('<style') else farben(x).replace("class: 'stage dark","class: 'stage hell") for x in T); q.n+=1
    q.t,n=re.subn(r'body\.beamer (\.kw|\.wette|\.wt-e|\.flut|\.fe|\.stern)',r'body \1',q.t); q.n+=n
    if q.t.count(ANKER)!=1: raise SystemExit(k+': Anker')
    q.t,n=re.subn(r"setAttribute\('data-theme', t\)","setAttribute('data-theme', 'light')",q.t); q.n+=n
    if n<1: raise SystemExit(k+': Farbschema')
    q.e("innerHeight - top - nh - 20)","innerHeight - top - nh - 18)"); q.t,n=re.subn(r"Math\.max\([^,]*460, Math\.min\(1080, avail\)\)","Math.max(380, Math.min(1080, avail))",q.t); q.n+=n
    if n!=1: raise SystemExit(k+': Höhe')
    # Bedienung steht immer in der Spalte neben dem Bild, auch der Satz zur Szene: so bekommt das Bild die ganze Höhe
    q.e("} else if (o.first && tbs.length && !pr) { tbs.forEach(t => o.ctl.append(t)); o.bot.classList.add('ctl'); }","} else if (tbs.length && !pr) { main.classList.add('split'); if (tabs) main.classList.add('tabs'); tbs.forEach(t => t.classList.add('scn-tb')); main.style.setProperty('--ns', String(1 + (tabs ? 1 : 0))); }")
    q.e("const stAll = arrange(main, AO); AO.first = false;","const stAll = arrange(main, AO); AO.first = false; if (main.classList.contains('split') && (cap.children.length || cap.textContent.trim()) && !main.querySelector(':scope > .ggv')) { main.append(cap); arrange(main, AO); }")
    q.e("body.prepend(sc);\n","body.prepend(sc); if (!bot.contains(pr) && !cap.isConnected && !ctl.children.length || main.contains(cap) && !ctl.children.length && !bot.contains(pr)) bot.remove();\n")

# 1b Stadtbilder: Zeichen statt Punkte, flache Flächen statt Verlauf (Bausteine WIND, BUS, MENSCH stehen in plakat6.js)
q=M['vek']
q.e("const arc = angArc(pl), rm = rightMark(pl), proj = S('line', { stroke: 'var(--ink-3)', 'stroke-width': 2, 'stroke-dasharray': '4 5' }, pl.g.under), sh = ","const wind = WIND(pl), arc = angArc(pl), rm = rightMark(pl), proj = S('line', { stroke: 'var(--ink-3)', 'stroke-width': 2, 'stroke-dasharray': '4 5' }, pl.g.under), sh = ")
q.e("const d = dot2(a, b), phi = angDeg(a, b), col = d > 0 ? COL.ok : d < 0 ? COL.no : COL.s;\n          A.set(","const d = dot2(a, b), phi = angDeg(a, b), col = d > 0 ? COL.ok : d < 0 ? COL.no : COL.s; wind(a, b, d);\n          A.set(")
q.e("badge.innerHTML = d > 0 ? '<b>positiv</b> spitzer Winkel, unter 90°' : d < 0 ? '<b>negativ</b> stumpfer Winkel, über 90°' : '<b>null</b> rechter Winkel';","badge.innerHTML = d > 0 ? '<b>positiv: Rückenwind.</b> Spitzer Winkel, unter 90°' : d < 0 ? '<b>negativ: Gegenwind.</b> Stumpfer Winkel, über 90°' : '<b>null: Seitenwind.</b> Rechter Winkel';")
q.e("el.append(vstage(pl.svg, ovl('tl', fq, badge), ovl('bl', cnt)), toolbar(seg([[false, 'ohne Schatten']","el.append(vstage(pl.svg, ovl('tl', fq, badge, h('div', { class: 'fsub', html: `Das Rad fährt in Richtung ${vn('a')}, der Wind bläst in Richtung ${vn('b')}.` })), ovl('bl', cnt)), toolbar(seg([[false, 'ohne Schatten']")

q.e("vplot({ x0: -12, x1: 9, y0: -4.5, y1: 4.5, W: 960 });\n        const wind","vplot({ x0: -6.6, x1: 8.6, y0: -4.5, y1: 4.5, W: 960 });\n        const wind")
q=M['fun']
q.e("['Tippe auf „Losfahren“.', 'Oder schieb den Regler ganz nach rechts.']","['Such die Stelle, an der die Straße von der einen Kurve in die andere übergeht.', 'Dann „Losfahren“ antippen oder den Regler ganz nach rechts schieben.']")
q.e("height: 232, rx: 26, fill: '#14263A', stroke: 'rgba(20,33,61,.5)', 'stroke-width': 2 }","height: 232, rx: 6, fill: '#14213D' }")
q.e("fill: 'rgba(20,33,61,.72)', 'font-size': 16, 'font-weight': 700, text: 'Funktionsautomat'","fill: '#fff', 'font-size': 16, 'font-weight': 700, text: 'Funktionsautomat'")
q.e("height: 50, rx: 10, fill: '#0A1521' }","height: 50, rx: 4, fill: '#fff' }")
M['vek3'].e("{ fill: '#1E3A4C', op: .55, z: -20 }","{ fill: '#fff', op: .75, z: -20 }")
M['vek3'].t=M['vek3'].t.replace("fill: '#1E3A4C', op: .55","fill: '#fff', op: .75"); M['vek3'].n+=1
q=M['stat']
q.e("const X = v => 500 + v * 40, YA = 280, YB = 430;","const X = v => 500 + v * 40, YA = 252, YB = 420, stapel = (a, d) => 2 + 36 * a.slice(0, d).filter(v => v === a[d]).length; R(gAx, X(0) - 20, 30, 40, YB - 30, { f: 'rgba(255,255,255,.62)', rx: 0 });")
q.e("{ L(gAx, X(-10), y, X(10), y, { c: 'rgba(20,33,61,.35)', w: 2 }); T(gAx, X(-10) - 10, y + 5, n, { a: 'end', s: 16, w: 750 }); for (let v = -10; v <= 10; v += 2) { L(gAx, X(v), y, X(v), y + 6, { c: 'rgba(20,33,61,.35)' }); T(gAx, X(v), y + 26, (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v), { a: 'middle', s: 13, f: PAL.dim }); } });","{ R(gAx, 0, y, W, 32, { f: '#14213D', rx: 0 }); T(gAx, 4, y - 12, n, { s: 25, w: 700, f: n === 'Bus A' ? PAL.cy : PAL.pk }); for (let v = -10; v <= 10; v += 2) T(gAx, X(v), y + 22, (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v), { a: 'middle', s: 18, w: 600, f: '#fff' }); });")
q.e("L(gAx, X(0), 196, X(0), 470, { c: PAL.go, w: 2.5, attr: { 'stroke-dasharray': '3 6' } }); T(gAx, X(0), 184, 'Fahrplan 7:30 Uhr', { a: 'middle', s: 14, w: 700, f: PAL.go });","T(gAx, X(0), 20, 'pünktlich um 7:30 Uhr', { a: 'middle', s: 18, w: 700 });")
q.e("T(gAx, X(-10), 500, '← zu früh', { s: 13, f: PAL.dim }); T(gAx, X(10), 500, 'zu spät →', { a: 'end', s: 13, f: PAL.dim });","T(gAx, 4, 480, 'zu früh, in Minuten', { s: 17 }); T(gAx, W - 4, 480, 'zu spät, in Minuten', { a: 'end', s: 17 });")
q.e("const busA = vehG(gBus, 'B'), busB = vehG(gBus, 'B'); mv(busA, -200, YA - 14, .38); mv(busB, -200, YB - 14, .38);","const busA = BUS(gBus, PAL.cy), busB = BUS(gBus, PAL.pk); mv(busA, -200, YA, 1.08); mv(busB, -200, YB, 1.08);")
q.e("R(g, X(lo), y - 50, X(hi) - X(lo), 8, { f: col, rx: 4, attr: { opacity: .8 } }); T(g, X(hi) + 10, y - 41, `Spannweite ${hi - lo} min`, { s: 14, w: 700, f: col });","R(g, X(lo) - 18, y + 39, X(hi) - X(lo) + 36, 8, { f: col, rx: 0 }); T(g, X(0), y + 66, `Spannweite ${hi - lo} min`, { s: 18, w: 700, f: col, a: 'middle' });")
q.e("mv(busA, lerp(-120, X(A[d]), e), YA - 14, .38); mv(busB, lerp(-120, X(B[d]), e), YB - 14, .38); }","mv(busA, lerp(-60, X(A[d]), e), YA - stapel(A, d), 1.08); mv(busB, lerp(-60, X(B[d]), e), YB - stapel(B, d), 1.08); }")
q.e("dA.push(C(gD, X(A[d]), YA - 24 - A.slice(0, d).filter(v => v === A[d]).length * 12, 6, { f: PAL.cy })); dB.push(C(gD, X(B[d]), YB - 24 - B.slice(0, d).filter(v => v === B[d]).length * 12, 6, { f: PAL.pk }));","[[A, YA, PAL.cy, dA], [B, YB, PAL.pk, dB]].forEach(([a, y, c, l]) => { const g = BUS(gD, c); mv(g, X(a[d]), y - stapel(a, d), 1.08); l.push(g); });")
q.e("mv(busA, -200, 0, .38); mv(busB, -200, 0, .38); }","mv(busA, -200, 0, 1); mv(busB, -200, 0, 1); danach && danach(); }")
q.e("let auto = false;\n        el.append(vdstage(sv, ovl('tr', head, sub)), toolbar(btn(ICON.play + 'Alle 12 Tage'","let auto = false, danach = null;\n        el.append(vdstage(sv, ovl('tr', head, sub)), toolbar(btn(ICON.play + 'Alle 12 Tage'")
q.e("() => s.done('<b>Streuung entdeckt.</b> Gleiche Mitte, ganz verschiedenes Verhalten.')));","() => s.done('<b>Streuung entdeckt.</b> Gleiche Mitte, ganz verschiedenes Verhalten.')));\n        /* Erst festlegen, dann laufen die zwölf Tage von selbst, danach kommt die Auflösung */\n        const los = [...el.querySelectorAll('.predict .btn')].find(b => /Auflösen/.test(b.textContent)); if (los) { los.textContent = 'Festlegen'; los.addEventListener('click', e => { if (day >= 12) return; e.stopImmediatePropagation(); e.preventDefault(); if (danach) return; danach = () => { danach = null; los.click(); }; los.textContent = 'Die Busse fahren …'; auto = true; play(); }, true); }")
q.e("Ein Schultag: Jeder Bus bekommt einen Punkt. Links heißt zu früh, rechts zu spät.","Ein Schultag: Jede Fahrt wird ein kleiner Bus auf der Zeitachse. Links heißt zu früh, rechts zu spät.")
q.e("Aber die Punkte von Bus B liegen weit auseinander","Aber die Fahrten von Bus B liegen weit auseinander"); q.e("Vergleiche, wie weit die Punkte auseinanderliegen.","Vergleiche, wie weit die kleinen Busse auseinanderliegen.")
q.e("task: 'Spiel die zwölf Schultage ab und beantworte die Frage.'","task: 'Leg dich fest. Dann laufen zwölf Schultage ab.'")
q.e("R(gRoad, 0, 64, W, 120, { f: '#132433', rx: 0 }); R(gRoad, 0, 184, W, 44, { f: '#1F3343', rx: 0 }); R(gRoad, 0, 228, W, 4, { f: '#2C4456', rx: 0 });","sv.style.overflow = 'hidden'; [[0, 70, '#fff'], [78, 96, '#D9291C'], [182, 60, '#fff'], [250, 110, '#8FB8A6'], [368, 72, '#14213D'], [600, 88, '#fff'], [696, 66, '#8FB8A6'], [770, 100, '#fff'], [878, 82, '#D9291C']].forEach(([x, w, f], i) => { const hh = 44 + (i * 37) % 40; R(gRoad, x, 132 - hh, w, hh, { f, rx: 0 }); for (let a = x + 11; a < x + w - 14; a += 20) for (let b = 140 - hh; b < 120; b += 20) R(gRoad, a, b, 9, 11, { f: f === '#fff' ? '#14213D' : '#fff', rx: 0 }); }); R(gRoad, -300, 132, W + 600, 100, { f: '#fff', rx: 0 }); R(gRoad, -300, 144, W + 600, 80, { f: '#A9B7C9', rx: 0 });")
q.e("R(gRoad, x, 182, 30, 4, { f: 'rgba(20,33,61,.35)', rx: 2 });","R(gRoad, x, 192, 30, 4, { f: '#fff', rx: 0 });")
q.e("L(gRoad, CXL, 70, CXL, 232, { c: 'rgba(179,107,0,.6)', w: 2.5, attr: { 'stroke-dasharray': '4 7' } });","R(gRoad, CXL - 3, 60, 6, 172, { f: '#14213D', rx: 0 });")
q.e("R(box, -58, -22, 116, 36, { f: 'rgba(179,107,0,.16)', rx: 10, attr: { stroke: PAL.go, 'stroke-width': 1.5 } });","R(box, -82, -24, 164, 38, { f: '#14213D', rx: 4 });")
q.e("last.slice(-7).map(k => VEH[k].n)","last.slice(-5).map(k => VEH[k].n)"); q.e("'Zählstelle · 0', { a: 'middle', f: PAL.go, s: 15, w: 700 }","'Zählstelle · 0', { a: 'middle', f: '#fff', s: 19, w: 700 }")
q.e("f: '#12212E', rx: 10, attr: { stroke: 'rgba(20,33,61,.2)' }","f: '#fff', rx: 0, attr: { stroke: '#14213D', 'stroke-width': 4 }")
q.e("{ f: choice === i ? '#2F4A63' : '#24384A', rx: 8, attr: { stroke: choice === i ? PAL.go : 'rgba(20,33,61,.3)', 'stroke-width': choice === i ? 3 : 1.5 } }","{ f: ['#D9291C', '#1264D1', '#0B6B43'][i], rx: 0, attr: { stroke: choice === i ? '#14213D' : '#fff', 'stroke-width': choice === i ? 7 : 0 } }")
q.e("C(g, x + 46, DY + 112, 6, { f: '#C9A23A' }); T(g, x, DY + 84, String(i + 1), { a: 'middle', s: 44, w: 800, f: 'rgba(20,33,61,.8)' });","C(g, x + 46, DY + 122, 7, { f: '#FFC72C' }); T(g, x, DY + 92, String(i + 1), { a: 'middle', s: 62, w: 700, f: '#fff' });")

q=M['exp']
q.e("c.beginPath(); c.arc(px, py, on && fresh ? r * (1 + .5 * Math.sin(Math.PI * Math.min(1, e * 1.2))) : r, 0, 7); c.fillStyle = on ? (side ? COL.pink : COL.gold) : COL.mute; c.fill();","c.fillStyle = on ? (side ? COL.pink : COL.gold) : 'rgba(20,33,61,.26)'; MENSCH(c, px, py, (on && fresh ? 1 + .4 * Math.sin(Math.PI * Math.min(1, e * 1.2)) : 1) * r * 1.35);")
q.e("c.fillStyle = INK(.025); c.strokeStyle = INK(.08); c.lineWidth = 1; c.beginPath(); c.roundRect(x, y, pw, ph, 16); c.fill(); c.stroke();","c.fillStyle = 'rgba(255,255,255,.66)'; c.fillRect(x, y, pw, ph);")
q.e("const sh = c.createRadialGradient(x + dx * .4, y0 + 2, 2, x + dx * .4, y0 + 2, tw * .95); sh.addColorStop(0, 'rgba(0,0,0,.45)'); sh.addColorStop(1, 'rgba(0,0,0,0)');\n      c.save(); c.translate(0, y0 + 2); c.scale(1, .16); c.translate(0, -(y0 + 2)); c.fillStyle = sh; c.beginPath(); c.arc(x + dx * .4, y0 + 2, tw * .95, 0, Math.PI * 2); c.fill(); c.restore();\n","")
q.e("const g = c.createLinearGradient(L, 0, R, 0); g.addColorStop(0, P.f1); g.addColorStop(1, P.f2); c.fillStyle = g; c.fillRect(L, T, tw, hp);\n      const gv = c.createLinearGradient(0, T, 0, y0); gv.addColorStop(0, 'rgba(255,255,255,.10)'); gv.addColorStop(1, 'rgba(0,0,0,.18)'); c.fillStyle = gv; c.fillRect(L, T, tw, hp);","c.fillStyle = P.f1; c.fillRect(L, T, tw, hp);")
q.e("const PA = { f1: '#3BB8CC', f2: '#1D8193', side: '#145E6C', top: '#8EE6F2', band: 'rgba(8,40,48,.55)' };","const PA = { f1: '#1264D1', side: '#0C3F86', top: '#6FA6EE', band: 'rgba(255,255,255,.75)' };")
q.e("const PB = { f1: '#F7A3C9', f2: '#C94D86', side: '#8A2E5B', top: '#FFD0E4', band: 'rgba(70,10,40,.5)' };","const PB = { f1: '#D01F68', side: '#860F40', top: '#F07FA9', band: 'rgba(255,255,255,.75)' };")
q.e("c.strokeStyle = 'rgba(20,33,61,.4)'; c.beginPath(); c.moveTo(L + .5, y0); c.lineTo(L + .5, T); c.lineTo(L + dx + .5, T - dy); c.stroke();\n","")
q.e("const wg = S('radialGradient', { id: 'pw', cx: .45, cy: .4, r: .7 }, df); S('stop', { offset: 0, 'stop-color': '#4FA3C7' }, wg); S('stop', { offset: 1, 'stop-color': '#1F5F80' }, wg);\n        S('ellipse', { cx: CX, cy: CY + 8, rx: RX + 18, ry: RY + 16, fill: '#7A9A62' }, sv); S('ellipse', { cx: CX, cy: CY, rx: RX, ry: RY, fill: 'url(#pw)' }, sv);","S('ellipse', { cx: CX, cy: CY, rx: RX + 16, ry: RY + 16, fill: '#fff' }, sv); S('ellipse', { cx: CX, cy: CY, rx: RX, ry: RY, fill: '#3C9BE0' }, sv);")
q.e("big = S('text', { x: 30, y: 52, class: 'pond-d' }, sv), pc = S('text', { x: 30, y: 84, class: 'pond-p' }, sv);","big = S('text', { x: 2, y: 34, class: 'pond-d' }, sv), pc = S('text', { x: 2, y: 454, class: 'pond-p' }, sv);")
q.e("fill: i % 3 ? '#3E9B57' : '#4DAE63', stroke: '#2A7440', 'stroke-width': 1.2 }","fill: i % 3 ? '#0B6B43' : '#1C8A5A' }")
q.e("S('circle', { r: 6, fill: '#F7B7D0', stroke: '#E07AA6', 'stroke-width': 2 }, g)","S('circle', { r: 7, fill: '#FFC2DA' }, g)")
q.e("st0.setAttribute('stop-color', `rgb(${ct})`); st1.setAttribute('stop-color', `rgb(${cb})`);","st0.setAttribute('stop-color', `rgb(${cb})`); st1.setAttribute('stop-color', `rgb(${cb})`);")
q.e("S('stop', { offset: 0, 'stop-color': '#5BA4D6' }, eg); S('stop', { offset: 1, 'stop-color': '#1F4E7A' }, eg);","S('stop', { offset: 0, 'stop-color': '#3C9BE0' }, eg); S('stop', { offset: 1, 'stop-color': '#3C9BE0' }, eg);")
q.e("fill: top < 3 ? '#B78F5E' : '#6FAF5E' }, gGround);","fill: top < 3 ? '#D9A066' : '#0B6B43' }, gGround);")
q.e("fill: 'var(--panel-2)', stroke: 'var(--line)', 'stroke-width': 2, rx: 6 }, g); for (let i = 0; i < n; i++)","fill: '#fff', stroke: '#14213D', 'stroke-width': 4 }, g); for (let i = 0; i < n; i++)")
q.t=q.t.replace("fill: 'color-mix(in srgb,var(--fall) 16%,transparent)', stroke: 'var(--line)', class: 'popin'","fill: '#fff', stroke: '#14213D', 'stroke-width': 2, class: 'popin'"); q.n+=1

q.e("['etwa 1,6 kg', 'etwa 160 kg', 'etwa 1600 kg', 'etwa 16 Tonnen']",'[\'<svg viewBox="0 0 120 70" aria-hidden="true"><path d="M44 14h32l4 8v44H40V22Z" fill="#D9291C"/><path d="M44 14h32v-6H44Z" fill="#14213D"/><path d="M46 32h28v20H46Z" fill="#fff"/><path d="M52 39h16M52 45h11" stroke="#14213D" stroke-width="3"/></svg>etwa 1,6 kg\', \'<svg viewBox="0 0 120 70" aria-hidden="true"><circle cx="30" cy="52" r="14" fill="#14213D"/><circle cx="30" cy="52" r="5.6" fill="#fff"/><circle cx="92" cy="52" r="14" fill="#14213D"/><circle cx="92" cy="52" r="5.6" fill="#fff"/><path d="M30 52L44 32H72L92 52M44 32L56 52H72L78 24H88" fill="none" stroke="#1264D1" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path d="M34 28H60" stroke="#14213D" stroke-width="7" stroke-linecap="round"/></svg>etwa 160 kg\', \'<svg viewBox="0 0 120 70" aria-hidden="true"><path d="M10 56V42Q10 36 18 35L34 32L46 18Q48 16 52 16H80Q84 16 86 19L96 33L106 36Q112 38 112 44V56Z" fill="#D9291C"/><path d="M42 32L51 21H63V32ZM68 21H80L88 32H68Z" fill="#fff"/><circle cx="34" cy="55" r="11" fill="#14213D"/><circle cx="34" cy="55" r="4.4" fill="#fff"/><circle cx="90" cy="55" r="11" fill="#14213D"/><circle cx="90" cy="55" r="4.4" fill="#fff"/></svg>etwa 1600 kg\', \'<svg viewBox="0 0 120 70" aria-hidden="true"><path d="M4 58V14Q4 8 10 8H110Q116 8 116 14V58Z" fill="#0B6B43"/><path d="M11 17H27V34H11ZM32 17H48V34H32ZM53 17H69V34H53ZM74 17H90V34H74ZM95 17H110V34H95Z" fill="#fff"/><circle cx="28" cy="56" r="10" fill="#14213D"/><circle cx="28" cy="56" r="4.0" fill="#fff"/><circle cx="92" cy="56" r="10" fill="#14213D"/><circle cx="92" cy="56" r="4.0" fill="#fff"/></svg>etwa 16 Tonnen\']')
q.e("Schieb das Fenster an drei verschiedene Stellen der Exponentialfunktion und probiere auch h = 2.","Schieb das Fenster an drei Stellen und probiere auch h = 2.")
q=M['trig']
q.e("cab.push(S('rect', { width: 20, height: 15, rx: 4, fill: k ? 'var(--ink-3)' : 'var(--gold)', stroke: 'var(--halo)', 'stroke-width': k ? 1 : 2.5 }, cabs));","cab.push(S('rect', { width: 24, height: 19, rx: 3, fill: k ? ['#fff', '#1264D1', '#FFC72C'][k % 3] : '#D9291C', stroke: '#14213D', 'stroke-width': k ? 0 : 3 }, cabs));")
q.e("setA(r, { x: x - 10, y: y","setA(r, { x: x - 12, y: y")
q.e("S('circle', { cx, cy, r: R, fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 3 }, wheel);","S('circle', { cx, cy, r: R, fill: 'none', stroke: '#14213D', 'stroke-width': 7 }, wheel);")

q=M['log']
q.e("S('circle', { cx: 40 + (i % cols) * sz + sz / 2, cy: 34 + Math.floor(i / cols) * (N >= 1000 ? 11 : sz) + r, r, fill: 'var(--dx)', opacity: .9 }, gD);","MENSCHSVG(gD, 40 + (i % cols) * sz + sz / 2, 34 + Math.floor(i / cols) * (N >= 1000 ? 11 : sz) + r, r, 'var(--dx)');")
for q in M.values(): zu(q)

# 2 Schrift Jost zu den gemeinsamen Schriften
q=auf('fonts'); q.t+="\n@font-face{font-family:Jost;font-style:normal;font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,"+base64.b64encode(open(os.path.join(O,'jost.woff2'),'rb').read()).decode()+") format('woff2')}"; q.n+=1; zu(q)

# 3 Farbfeld je Linie, Stil- und Skriptschicht beim Laden einsetzen
FELD={'fun':'#FFC72C','poly':'#FF9F5C','log':'#9AD0F0','exp':'#A9D66C','trig':'#62C7CB','mod':'#B4C6DB','vek':'#F7A8C4','vek3':'#BBACF4','stat':'#CFE0D8'}
p.e("  const LINEC = {","  const FELD6 = "+json.dumps(FELD)+";\n  const LINEC = {")
p.e("return `<style>:root{--om6-line:${c}}","return `<style>:root{--om6-line:${c};--feld:${FELD6[id] || '#FFFFFF'}}")
p.e("  const ANSICHT6 = '<style>'","  const PLAKAT6 = "+json.dumps('<style>'+lies('plakat6.css')+'</style>',ensure_ascii=False)+";\n  const PLAKATJS6 = "+json.dumps(lies('plakat6.js'),ensure_ascii=False).replace('</','<\\/')+";\n  const ANSICHT6 = '<style>'")
p.e("src = src.slice(0, e) + ANSICHT6 + src.slice(e); }","src = src.slice(0, e) + ANSICHT6 + PLAKAT6 + src.slice(e); const w = src.indexOf('"+ANKER+"'); src = src.slice(0, w) + PLAKATJS6 + '\\n' + src.slice(w); }")
p.e("MIN = 12, MINS = 11,","MIN = 14, MINS = 13,"); p.e("nie kleiner als 12 px (Nebenzeichen 11 px)","nie kleiner als 14 px (Nebenzeichen 13 px)")
p.e("const LINEC = { fun: '#5B74E8', poly: '#E8693F', log: '#2E9BCB', exp: '#7E9E22', trig: '#C9A800', vek: '#D2508F', vek3: '#9270D6', stat: '#1FA57E', mod: '#8496A9',","const LINEC = { fun: '#FFC72C', poly: '#FF8A3D', log: '#58B4EA', exp: '#8CCB3F', trig: '#27B3B8', vek: '#F27BA8', vek3: '#9A84EC', stat: '#7FB8A0', mod: '#93ABCB',")
# Das Plakat gibt es nur hell: Der Schalter „Hell oder dunkel“ entfällt in den Lernkapiteln, das Liniennetz behält ihn
p.e("row('theme', 'Hell oder dunkel', [c.theme]);","if (getComputedStyle(document.documentElement).getPropertyValue('--feld').trim()) { if (c.theme) c.theme.style.display = 'none'; } else row('theme', 'Hell oder dunkel', [c.theme]);")
p.e("DAY ? '#EEF0EC' : '#0D1522'","'#DDE6EC'"); p.e('<meta name="theme-color" content="#0D1522">','<meta name="theme-color" content="#DDE6EC">'); p.e("als nächtlicher Stadtplan mit","als Stadtplan mit"); p.e("Heller Tagbetrieb mit großer Schrift für den Beamer","Größere Schrift für den Beamer")
# 4 Startseite: gleiche Schrift, gleiche Farben
JOST="@font-face{font-family:Jost;font-style:normal;font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,"+base64.b64encode(open(os.path.join(O,'jost.woff2'),'rb').read()).decode()+") format('woff2')}"
i=p.t.index('</head>\n<body>\n<div id="home">'); p.t=p.t[:i]+'<style>/* PLAKATSTART6 */'+JOST+lies('plakat6-start.css')+'</style>'+p.t[i:]; p.n+=1
p.aus()
