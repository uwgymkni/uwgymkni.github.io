import re,sys,json
class P:
    def __init__(s,pfad): s.pfad=pfad; s.t=open(pfad,encoding='utf8').read(); s.n=0
    def e(s,alt,neu,z=1):
        c=s.t.count(alt)
        if c!=z: raise SystemExit(f'{s.pfad}: {c}-mal statt {z}-mal gefunden: {alt[:110]!r}')
        s.t=s.t.replace(alt,neu); s.n+=1
    def aus(s): open(s.pfad,'w',encoding='utf8').write(s.t); print(s.pfad,s.n,'Änderungen')
DEUTE=open(__file__.rsplit('/',1)[0]+'/../deute.js').read()
