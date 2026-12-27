# Schreibt die Zauberwörter des Zahlenwalds für die Seite „Für Lehrkräfte“ nach unterstufe/lehrkraefte/zauberwoerter.js
# Aufruf nach jeder neuen Fassung: python3 quellen/zauberwoerter.py ../zahlenwald/index.html
import json,os,re,sys
s=open(sys.argv[1],encoding='utf8').read(); I={'G':'Insel der Geometrie','B':'Insel der Brüche','D':'Insel der Dezimalzahlen','M':'Bahnhofsinsel','S':'Hafen der Daten','X':'Kristallhöhle','F':'Mosaikhof','Q':'Bauklotzinsel'}; Z=[]
for m in re.finditer(r'\b([A-Z])TOP=\[(.*?)\];',s,re.S):
    L=re.findall(r'\{name:"([^"]*)"[^}]*?word:"([^"]*)"',m[2])
    if L: Z.append([I[m[1]],L])
n=sum(len(l) for _,l in Z); assert len(Z)==8 and n==len(re.findall(r'\bword:"[A-ZÄÖÜ]+"',s)),(len(Z),n); Z.sort(key=lambda z:list(I.values()).index(z[0]))
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../unterstufe/lehrkraefte/zauberwoerter.js'),'w',encoding='utf8').write('/* erzeugt von quellen/zauberwoerter.py */\nwindow.ZAUBER = '+json.dumps(Z,ensure_ascii=False)+';\n'); print(n,'Zauberwörter')
