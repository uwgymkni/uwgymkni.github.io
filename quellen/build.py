# Baut ../welt, ../kurve und ../heute (index.html). Die Seiten sind eigenständig und teilen nur diese Vorlage für den Lernstand.
# Die Fragen und Aufgaben von „Heute“ stehen in ../heute/fragen.js und ../heute/aufgaben.js, die Fehlerdeutung in deute.js (auch in den Modulen eingesetzt).
import json,os,shutil
S=os.path.dirname(os.path.abspath(__file__))+'/'
k=lambda n:json.dumps(json.load(open(S+n)),ensure_ascii=False,separators=(',',':'))
js=open(S+'stand.js').read().replace('/*S7*/',k('s7.json')).replace('/*SM*/',k('sm.json'))
for n in('welt','kurve','heute'):
    os.makedirs(S+'../'+n,exist_ok=True); open(S+f'../{n}/index.html','w').write(open(S+n+'.html').read().replace('/*STAND*/',js).replace('/*DEUTE*/',open(S+'deute.js').read()))
shutil.copy(S+'portal.js',S+'../portal.js')
