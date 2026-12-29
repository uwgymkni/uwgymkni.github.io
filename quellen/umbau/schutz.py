# Setzt quellen/schutz.js als erstes Skript in den Kopf einer fertigen Seite und reicht es an die Rahmen der 5. und 6. Klasse weiter.
# Aufruf: python3 schutz.py DATEI …  Läuft als letztes nach p5g, p6h, p7g. Ein zweiter Lauf ändert nichts, außer die Vorlage ist neuer.
import os,re,sys
S='<script id="schutz">'+open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','schutz.js'),encoding='utf8').read()+'</script>'
def ein(t):
    if '<script id="schutz">' in t[:9000]: t=re.sub(r'<script id="schutz">.*?</script>',lambda m:S,t,count=1,flags=re.S)
    else: t,n=re.subn(r'(<head>\s*(?:<meta charset="?utf-8"?\s*/?>)?)',lambda m:m[1]+'\n'+S,t,count=1,flags=re.I); assert n==1
    for a,b in (('return inject(html, head);','return inject(html, document.getElementById("schutz").outerHTML + head);'),
                ("(a) => a + preamble(m, fu)","(a) => a + document.getElementById('schutz').outerHTML + preamble(m, fu)")):
        if a in t: assert t.count(a)==1,a; t=t.replace(a,b)
    return t
if __name__=='__main__':
    for f in sys.argv[1:]:
        t=open(f,encoding='utf8',newline='').read(); n=ein(t); open(f,'w',encoding='utf8',newline='').write(n); print(f,len(n)-len(t))
