# Vierter Umbau der 6. Klasse (28.12.2026): Wetten vor neun Szenen, Skizze am Riesenrad, Thema erst nach der Antwort, heller Start in Chrome. Läuft nach p6c.py.
import sys,base64,gzip,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
U=os.path.dirname(os.path.abspath(__file__))+'/'; lies=lambda n: open(U+n,encoding='utf8').read()
p=P(sys.argv[1] if len(sys.argv)>1 else '/home/claude/portal/repos/mathematik_6Kl/mathematik6.html')
if 'WETTE6' in p.t: raise SystemExit('schon umgebaut')
# Chrome reicht das dunkle Farbschema der Startseite sonst an die Module weiter
j=p.t.index('</head>'); p.t=p.t[:j]+'<style>/* WETTE6 */#fr{color-scheme:light dark}</style>'+p.t[j:]
def mod(id,fn):
    m=re.search(r'(<script type="application/octet-stream" id="om-'+id+r'">)([^<]+)(<)',p.t); q=P.__new__(P); q.pfad='om-'+id; q.n=0; q.t=gzip.decompress(base64.b64decode(m[2])).decode(); fn(q)
    b=base64.b64encode(gzip.compress(q.t.encode(),9,mtime=0)).decode(); p.t=p.t[:m.start(2)]+b+p.t[m.end(2):]; print(id,q.n,'Änderungen'); p.n+=q.n
SZ='/* ================= Szenen: jeder Schritt ist eine große Bühne ================= */'
TEILE=dict((t.split('*/',1)[0].strip('/*@ '),t.split('*/',1)[1]) for t in re.split(r'(?m)^(?=/\*@\w+\*/$)',lies('wetten6.js')) if t.strip())
def wetten(id):
    def fn(q):
        q.e(SZ,lies('wette6.js')+TEILE.get(id,'')+'wettRegie();\n'+SZ)
        q.e('try { sceneify(def, B, i, pan); } catch (e) { console.error(e); } return pan; };',"try { sceneify(def, B, i, pan); } catch (e) { console.error(e); } try { wettBuehne(pan, def.id + ':' + def.steps[i].oi); } catch (e) { console.error(e); } return pan; };")
        q.e('Math.max(460, Math.min(1080, avail))',"Math.max(sc.classList.contains('kw') ? 400 : 460, Math.min(1080, avail))")
        j=q.t.index('</head>'); q.t=q.t[:j]+'<style>\n'+lies('wette6.css')+(lies('kegel6.css') if id=='mod' else '')+'</style>'+q.t[j:]
        if id=='mod': kegel(q)
    return fn
# Bremsweg: Die Szene wird zur Wette mit Kegeln auf der Straße
def kegel(q):
    f=q.t; i=f.index("id: 'verhaeltnis', part: 2"); a=f.index('build(el, s) {',i); e=f.index("ext: [ext('trivia', 'Und der Anhalteweg?'",a)
    q.t=f[:a]+"build(el, s) { kegelWette(el, { klasse: !STU, fertig: () => s.done(false) }); },\n      "+f[e:]
    q.e('Brems aus zwei Geschwindigkeiten, von denen eine doppelt so groß ist.','Stell deinen Kegel auf und brems dann aus 100 km/h.')
    q.e("'verhaeltnis:0': ['Nimm zum Beispiel 50 und 100 km/h.', 'Vergleich die beiden Längen.']","'verhaeltnis:0': ['Faustformel der Fahrschule: Tempo durch 10, dann quadrieren.', 'Aus 50 km/h: 5 · 5 = 25 m. Und aus 100?']")
    q.e('if (goal || all) toast(','if (msg !== false && (goal || all)) toast(')
    k='/* ================= Teil 1: Gleichungen und Ungleichungen'; j=q.t.index(k); q.t=q.t[:j]+lies('kegel6.js')+'\n'+q.t[j:]
for id in ['exp','log','mod','stat','vek','vek3']: mod(id,wetten(id))
# Riesenrad: zuerst selbst skizzieren
def rad(q):
    q.e("        const play = playBtn('Fahrt abspielen', on => { if (on && Wl.t >= 8) Wl.set(0); });","        const play = playBtn('Fahrt abspielen', on => { if (on) skH.remove(); if (on && Wl.t >= 8) Wl.set(0); });\n"+lies('skizze6.js'))
    q.e("const open = () => { if (shown) return; shown = true; ctl.hidden = false; upd(); };","const open = () => { if (shown) return; shown = true; ctl.hidden = false; skH.remove(); Wl.sv.style.touchAction = Wl.sv.style.cursor = ''; upd(); skT = skUrteil(); if (skT) say.innerHTML = skT + '<small>Bau jetzt mit den Reglern die Funktion dazu.</small>'; };")
    q.e("say.innerHTML = 'Zuerst die Fahrt abspielen: Zwei Runden dauern 8 Minuten.<small>Achte darauf, wann die Gondel ganz oben ist.</small>';","say.innerHTML = 'Skizziere zuerst, wie die Höhe verläuft. Zwei Runden dauern 8 Minuten.<small>Mit Finger, Stift oder Maus in das Bild zeichnen.</small>';")
    q.e("task: 'Spiel die Fahrt ab und stell dann d, a und b so ein, dass die blaue Kurve genau auf der Fahrt liegt.'","task: 'Skizziere zuerst, wie die Höhe verläuft, und spiel dann die Fahrt ab. Stell d, a und b so ein, dass die blaue Kurve genau auf der Fahrt liegt.'")
    q.e("sub: 'Zuerst die Fahrt abspielen, dann die Funktion bauen.'","sub: 'Zuerst skizzieren, dann die Fahrt abspielen, dann die Funktion bauen.'")
mod('trig',rad)
# Beamer: gefüllte Knöpfe waren blassgrau, weil ihre Farbe von der dunklen Bühne übrig blieb
for id in ['fun','poly','log','exp','trig','mod','vek','vek3','stat']: mod(id,lambda q: q.e('body.beamer{\n  --st-bg:#FFFFFF;','body.beamer{\n  --st-solid:#0B1722;--st-on-solid:#FFFFFF;--st-bg:#FFFFFF;'))
# Liniennetz: Worum es geht, sagt in gemischten Runden erst die Anzeige nach der Antwort
def lin(q):
    q.e('card.append(meta,h("h2",{html:cx.title}),tbody);','var spaet=cx.spaeter?ansageSpaeter(cx.title,cx.spaeter.ch,cx.kind,function(){ tipN++; }):null;\n  card.append(meta,spaet?spaet.el:h("h2",{html:cx.title}),tbody);')
    q.e('"<span>Ausprobieren: "+hp.name+"</span>"','"<span>Ausprobieren"+(cx.spaeter?"":": "+hp.name)+"</span>"')
    q.e('solved=res.ok;','solved=res.ok; if(spaet) spaet.auf();')
    q.e('title:g.name,count:"Halt "','title:g.name,spaeter:{ch:g.ch},count:"Halt "')
    q.e('style:"--lc:"+lc(GEN[k].ch)},r===1','style:"--lc:"+(r==null?"#9FB0BC":lc(GEN[k].ch))},r===1')
    q.e('view.style.setProperty("--lc",lc(g.ch));\n    host.append(taskCard(trainMake(k)','view.style.setProperty("--lc","#5B6E7C");\n    host.append(taskCard(trainMake(k)')
    q.e('onDone:function(ok){ if(!zwei) kindLog(k,ok);','onDone:function(ok){ view.style.setProperty("--lc",lc(g.ch)); if(!zwei) kindLog(k,ok);')
    q.e('title:g.name,count:"Schleife · 0,5 km"','title:g.name,spaeter:cur==="*"?{ch:g.ch}:null,count:"Schleife · 0,5 km"')
    q.e('badge:"Aufgabe "+(i+1),title:g.name,count:"Linie "+g.ch}), done=false; c.style.setProperty("--lc",lc(g.ch));','badge:"Aufgabe "+(i+1),title:g.name,spaeter:{ch:g.ch}}), done=false; c.style.setProperty("--lc","#8A9DAA");')
    q.e('c.api.R.solve(); c.api.evaluate(); sol.disabled=true;','c.api.R.solve(); c.api.evaluate(); c.style.setProperty("--lc",lc(g.ch)); sol.disabled=true;')
    q.e('if(/\\d [%€]/.test(n.nodeValue)) list.push(n);','if(/\\d [%€]|(^|[\\s(=:;])-\\d/.test(n.nodeValue)) list.push(n);')
    q.e('x.nodeValue.replace(/(\\d) ([%€])/g,"$1\\u00A0$2"); });','x.nodeValue.replace(/(\\d) ([%€])/g,"$1\\u00A0$2").replace(/(^|[\\s(=:;])-(?=\\d)/g,"$1−"); });')
    q.e('function taskCard(sp,cx){',lies('spaeter6.js')+'function taskCard(sp,cx){')
    j=q.t.index('</head>'); q.t=q.t[:j]+'<style>\n'+lies('spaeter6.css')+'</style>'+q.t[j:]
mod('lin',lin)
p.aus()
