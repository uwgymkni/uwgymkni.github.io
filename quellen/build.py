# Baut ../welt, ../kurve, ../heute und ../labor (index.html). Die Seiten sind eigenständig und teilen nur diese Vorlage für den Lernstand.
# Die Fragen und Aufgaben von „Heute“ stehen in ../heute/fragen.js und ../heute/aufgaben.js, die Fehlerdeutung in deute.js (auch in den Modulen eingesetzt).
# „Labor“ übernimmt Aussehen und Hilfsfunktionen aus heute.html. Seine Teile liegen als eigene Dateien in ../labor/.
import json,os,re,shutil
S=os.path.dirname(os.path.abspath(__file__))+'/'
k=lambda n:json.dumps(json.load(open(S+n)),ensure_ascii=False,separators=(',',':'))
js=open(S+'stand.js').read().replace('/*S7*/',k('s7.json')).replace('/*SM*/',k('sm.json'))
h=open(S+'heute.html').read(); stil=re.search(r'<style>\n(.*?)</style>',h,re.S)[1]; helfer=re.search(r'^const FA = .*?(?=^const link = )',h,re.S|re.M)[0]
for n in('welt','kurve','heute','labor'):
    os.makedirs(S+'../'+n,exist_ok=True); t=open(S+n+'.html').read()
    open(S+f'../{n}/index.html','w').write(t.replace('/*STIL*/',stil).replace('/*HELFER*/',helfer).replace('/*STAND*/',js).replace('/*DEUTE*/',open(S+'deute.js').read()))
shutil.copy(S+'portal.js',S+'../portal.js')
