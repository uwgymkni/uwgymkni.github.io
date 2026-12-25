# Setzt ein Modul der Unterstufe ein: python3 quellen/unterstufe.py 2-lernen <fertige index.html>
# Fügt die Zeile für „Alle Klassen“, „Zum Üben“ und Impressum an und bricht ab, wenn beim Öffnen etwas Fremdes geladen würde.
import os,re,sys
ZEILE='<script src="/unterstufe/modul.js" defer></script>\n'
ziel,quelle=sys.argv[1:3]
assert re.fullmatch(r'[2-4]-(lernen|ueben)',ziel),'Ziel: 2-lernen, 2-ueben, 3-lernen, 3-ueben, 4-lernen oder 4-ueben'
s=open(quelle,encoding='utf8').read().replace(ZEILE,'')
fremd=re.findall(r'<(?:script|link|img|iframe)\b[^>]*(?:src|href)=["\']https?://[^>]*>|@import[^;]*https?://[^;]*|url\(["\']?https?://[^)]*',s)
assert not fremd,f'Lädt Fremdes: {fremd[:3]}'
i=s.rfind('</body>'); assert i>0,'kein </body>'
d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','unterstufe',ziel); os.makedirs(d,exist_ok=True)
open(d+'/index.html','w',encoding='utf8').write(s[:i]+ZEILE+s[i:]); print(ziel,'ok')
