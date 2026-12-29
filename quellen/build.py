# Baut ../welt, ../kurve, ../heute und ../labor (index.html). Die Seiten sind eigenständig und teilen nur diese Vorlage für den Lernstand.
# Die Fragen und Aufgaben von „Heute“ stehen in ../heute/fragen.js und ../heute/aufgaben.js, die Fehlerdeutung in deute.js (auch in den Modulen eingesetzt).
# „Labor“ übernimmt Aussehen und Hilfsfunktionen aus heute.html. Seine Teile liegen als eigene Dateien in ../labor/.
# Beide Seiten bekommen lern.js und alle Teile beim Bauen eingesetzt. Nach jeder Änderung an lern.js, ../heute/*.js oder ../labor/*.js neu bauen.
import json,os,re,shutil,sys
S=os.path.dirname(os.path.abspath(__file__))+'/'
sys.path.insert(0,S+'umbau'); sys.dont_write_bytecode=True; from schutz import ein   # Schutz vor Browser-Erweiterungen, siehe schutz.js
k=lambda n:json.dumps(json.load(open(S+n)),ensure_ascii=False,separators=(',',':'))
js=open(S+'stand.js').read().replace('/*S7*/',k('s7.json')).replace('/*SM*/',k('sm.json'))
h=open(S+'heute.html').read(); stil=re.search(r'<style>\n(.*?)</style>',h,re.S)[1]; helfer=re.search(r'^const FA = .*?(?=^const link = )',h,re.S|re.M)[0]
for n in('welt','kurve','heute','labor'):
    os.makedirs(S+'../'+n,exist_ok=True); t=open(S+n+'.html').read()
    t=t.replace('/*STIL*/',stil).replace('/*HELFER*/',helfer).replace('/*STAND*/',js).replace('/*DEUTE*/',open(S+'deute.js').read())
    # Heute und Labor tragen ihre Skripte selbst: Hängt eine einzelne Datei im Browser, blieb die Seite sonst leer (29.12.2026)
    if n in('heute','labor'): t=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>/* '+m[1]+' */\n'+open(S+'..'+m[1] if m[1][0]=='/' else S+f'../{n}/'+m[1]).read()+'</script>',t)
    open(S+f'../{n}/index.html','w').write(ein(t))
shutil.copy(S+'portal.js',S+'../portal.js')
