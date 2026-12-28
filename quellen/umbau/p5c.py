# Dritter Umbau der 5. Klasse (28.12.2026): Reihen (eine Zahl ändert sich), Thema erst nach der Antwort. Läuft nach p5b.py.
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
Q=os.path.dirname(os.path.abspath(__file__))+'/'; lies=lambda n: open(Q+n,encoding='utf8').read()
p=P(sys.argv[1] if len(sys.argv)>1 else '/home/claude/portal/repos/mathematik_5kl/index.html')
if 'REIHEN' in p.t: raise SystemExit('schon umgebaut')

# ---------- Reihen: eigene Ansicht am Hub, #reihe zeigt die Übersicht, #reihe/quad usw. eine Reihe ----------
p.e('<main id="platz" class="platz" hidden>','<main id="reihenort" hidden></main>\n<main id="platz" class="platz" hidden>')
p.e('function zeig(id) { ["start", "platz", "view"]','function zeig(id) { ["start", "platz", "view", "reihenort"]')
p.e('  if (mod === "station") { zeig("platz");','  if (mod === "reihe") { zeig("reihenort"); REIHEN.oeffne($("reihenort"), p[1]); return; }\n  if (mod === "station") { zeig("platz");')
k=p.t.index('</style>'); p.t=p.t[:k]+lies('reihe5.css')+p.t[k:]
k=p.t.index('function zeig(id) {'); k=p.t.rindex('<script',0,k); k=p.t.index('>',k)+1
p.t=p.t[:k]+'\n'+lies('reihe5.js').replace('  /*REIHEN*/\n',lies('reihen5.js'))+p.t[k:]

# ---------- Höhenmeter (im Rahmen): Karte zu den Reihen, Themen erst nach der Antwort ----------
a=p.t.index('id="src-hm">'); e=p.t.index('</script>\n',a); h=P.__new__(P); h.pfad='src-hm'; h.t=p.t[a:e]; h.n=0
h.e('card.append(meta,h("h2",{html:cx.title}),tbody);','var spaet=cx.spaeter?wegSpaeter(cx.title,cx.kind,cx.spaeter,function(){ tipN++; }):null;\n  card.append(meta,spaet?spaet.el:h("h2",{html:cx.title}),tbody);')
h.e('"<span>Ausprobieren: "+hp.name+"</span>"','"<span>Ausprobieren"+(cx.spaeter?"":": "+hp.name)+"</span>"')
h.e('evB.disabled=true; tipB.disabled=true;\n    solved=res.ok;','evB.disabled=true; tipB.disabled=true; if(spaet) spaet.auf();\n    solved=res.ok;')
h.e('function taskCard(sp,cx){',lies('spaeter5.js')+'function taskCard(sp,cx){')
h.e('if(H&&e&&!cx.exam){','if(H&&e&&!cx.exam&&!cx.spaeter){')
h.e('title:g.name,count:"Training · 5 hm"','title:g.name,spaeter:cur==="*"&&g.ch,count:"Training · 5 hm"',2)
h.e('title:g.name,count:"Tagesetappe','title:g.name,spaeter:g.ch,count:"Tagesetappe')
h.e('title:g.name,once:true,count:"Seilschaft','title:g.name,spaeter:!sichern&&g.ch,once:true,count:"Seilschaft')
h.e('h("span",{class:"badge lv",html:slope(g.lv)+LVN[g.lv]}),h("span",{},g.name)));\n    var q=','h("span",{class:"badge lv",html:slope(g.lv)+LVN[g.lv]}),h("span",{},sel.value==="*"&&!open?"Worum geht es hier?":g.name)));\n    var q=')
h.e('h("a",{class:"excard",href:"#seil"},h("b",{},"Seilschaft")','hub()?h("button",{class:"excard",type:"button",onclick:function(){ hub().go("reihe"); }},h("b",{},"Reihen"),h("span",{},"eine Zahl ändert sich")):"",\n    h("a",{class:"excard",href:"#seil"},h("b",{},"Seilschaft")')
# Minuszeichen statt Bindestrich vor Zahlen, wo Texte aus Zahlen zusammengesetzt werden
h.e('/* geschütztes Leerzeichen vor Prozent- und Eurozeichen */','/* geschütztes Leerzeichen vor Prozent- und Eurozeichen, Minus statt Bindestrich vor Zahlen */')
h.e('if(/\\d [%€]/.test(n.nodeValue)) list.push(n);','if(/\\d [%€]|(^|[\\s(=:;])-\\d/.test(n.nodeValue)) list.push(n);')
h.e('x.nodeValue.replace(/(\\d) ([%€])/g,"$1\\u00A0$2"); });','x.nodeValue.replace(/(\\d) ([%€])/g,"$1\\u00A0$2").replace(/(^|[\\s(=:;])-(?=\\d)/g,"$1−"); });')
j=h.t.index('</head>'); h.t=h.t[:j]+'<style>\n'+lies('spaeter5.css')+'</style>'+h.t[j:]
p.t=p.t[:a]+h.t+p.t[e:]; p.n+=h.n
p.aus()
