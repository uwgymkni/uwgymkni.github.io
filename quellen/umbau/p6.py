import sys,base64,gzip,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
Z='/home/claude/portal/repos/mathematik_6Kl/mathematik6.html'; U=os.path.dirname(os.path.abspath(__file__))+'/'
p=P(Z)
if 'ANSICHT6' in p.t: raise SystemExit('schon umgebaut')
def mod(id,fn):
    m=re.search(r'(<script type="application/octet-stream" id="om-'+id+r'">)([^<]+)(<)',p.t); t=gzip.decompress(base64.b64decode(m[2])).decode(); q=P.__new__(P); q.pfad=id; q.t=t; q.n=0; fn(q)
    b=base64.b64encode(gzip.compress(q.t.encode(),9,mtime=0)).decode(); p.t=p.t[:m.start(2)]+b+p.t[m.end(2):]; print(id,q.n,'Änderungen')
js=lambda s: json.dumps(s,ensure_ascii=False).replace('</','<\\/')
p.e("  async function open(id, sub) {","  /* Seit 27.12.2026: Ansichten statt Rollen (Quelle: quellen/umbau/ansicht6.js und .css) */\n  const ANSICHT6 = '<style>' + "+js(open(U+'ansicht6.css').read())+" + '</style><script>' + "+js(DEUTE+open(U+'ansicht6.js').read())+" + '<\\/script>';\n  async function open(id, sub) {")
p.e("')();<\\/script>');\n    if (urls[id])","')();<\\/script>');\n    if (id !== 'lin' && id !== 'ggb') { const e = src.lastIndexOf('</body>'); src = src.slice(0, e) + ANSICHT6 + src.slice(e); }\n    if (urls[id])")
exec(open(U+'p6lin.py').read())
# Zahleneingabe in den Lernmodulen: Fehler benennen
def lern(q):
    alt=re.search(r"fb\.textContent = ok \? 'Richtig\.' : ([^;]*?);",q.t[q.t.find('function numq('):q.t.find('function numq(')+1600])
    if not alt: print('  numq anders',q.pfad); return
    neu="const dt = ok || typeof deute !== 'function' ? '' : fields.length > 1 ? deute(ins.map(x => parseNum(x.value)), fields.map(f => f.a)) : deute(parseNum(ins[0].value), fields[0].a); fb.textContent = ok ? 'Richtig.' : 'Noch nicht. ' + (dt ? dt + ' ' : '') + 'Versuch es noch einmal oder öffne den Lösungsweg.';"
    i=q.t.find('function numq('); j=q.t.find(alt[0],i); q.t=q.t[:j]+neu+q.t[j+len(alt[0]):]; q.n+=1
for k in ['fun','poly','log','exp','trig','mod','vek','vek3','stat']: mod(k,lern)
p.aus()
