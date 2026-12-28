# Prüft, was beim Durchgang am 28.12.2026 dazugekommen ist: Fehleralbum (Bilder aus 2 bis 4, Fragen am nächsten Tag), Runde im Wabensaal, Kuchen, Knoten, Fehler des Tages: python3 durchgang_test.py http://127.0.0.1:8791
import asyncio,sys
from playwright.async_api import async_playwright
B=sys.argv[1]+'/unterstufe/'; S='om-unter-album'
# Legt je Aufgabenart eine falsche Antwort ins Album und sammelt, was dort landet
VOLL=r"""k=>{const out=[];let gr=0;window.__F=[];window.__antF=t=>__F.push(t);
 for(const g of new Set(k==2?GEN:[...UEB,...GEN]))for(let i=0;i<5;i++){let a;try{a=k==2?g.f(2):voll(g.f(2));a._g=g}catch(e){break}if(!a.f||a.teile||a.f.length>1||a.f[0].te||a.fig||a.lay)continue;const f=a.f[0];let m,t;
  if(k==2){const v=f.b?[f.b[0]+1,f.b[1]]:f.v*2+1,r=antBild(g,a,0,v,[v]);if(!r)continue;m=r.d(1);t=nb(r.t)}else{const b=__ueben.bild(a,f.b?{v:[{z:Z(f.b[0]+1),n:String(f.b[1])}],t:[]}:{v:[{v:Z(f.v*2+1)}],t:[]});if(!b)continue;m=b[1](1);t=T(b[2])}
  localStorage.removeItem('om-unter-album');omAlbum.leg(a,m,t,k==2?nb:T);const e=(JSON.parse(localStorage.getItem('om-unter-album')||'{}')[k]||[])[0];if(e){out.push(e);gr=Math.max(gr,JSON.stringify(e).length)}break}
 return[out,gr,__F]}"""
LOESE=r"""()=>{const T=[...document.querySelectorAll('.tast_ [data-k]')];for(const z of String(RU.L[RU.n].loes).replace('.',','))T.find(b=>z==='-'?/[±−-]/.test(b.dataset.k):b.dataset.k===z).click();document.querySelector('.eing [data-ok]').click()}"""
HEUTE="Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5)"
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); c=await b.new_context(viewport={'width':1180,'height':746},has_touch=True); F=[]; c.on('weberror',lambda e:F.append(str(e.error)[:300])); g=await c.new_page()
    for k,n in ((2,40),(3,50),(4,45)):
      await g.goto(B+f'{k}-ueben/'); await g.wait_for_function('!!window.omAlbum&&!!'+('window.antZeig' if k==2 else 'window.__ueben'),timeout=30000); L,gr,X=await g.evaluate(VOLL,k)
      assert not X,X[:3]; assert len(L)>=n,(k,len(L)); assert gr<20000,(k,gr); schlecht=[e for e in L if 'undefined' in str(e['b']) or 'NaN' in str(e['b']) or 'class=' in e['b'] or not e['q'] or '«' in e['q']]; assert not schlecht,schlecht[:1]; print(k,'Album:',len(L),'Aufgabenarten, höchstens',gr,'Zeichen')
      zahl=[e for e in L if isinstance(e['r'],(int,float))][:2]
      # Heute noch zu frisch, ab morgen wird gefragt
      await g.evaluate(f"([L,k])=>localStorage.setItem('{S}',JSON.stringify({{[k]:L.map((e,i)=>({{...e,d:{HEUTE}}}))}}))",[zahl,k]); await g.goto(B+'werkstatt/album.html#%d'%k); await g.reload(); assert 'zu frisch' in await g.inner_text('main')
      await g.evaluate(f"k=>{{const D=JSON.parse(localStorage.getItem('{S}'));D[k].forEach(e=>e.d-=2);localStorage.setItem('{S}',JSON.stringify(D))}}",k); await g.reload(); assert 'Vor 2 Tagen' in await g.inner_text('#foto')
      await g.click('text=Ich weiß es'); await g.fill('#re input','987654'); await g.click('text=Prüfen'); assert 'Noch nicht' in await g.inner_text('#sagt'); r=await g.evaluate(f"k=>JSON.parse(localStorage.getItem('{S}'))[k][0].r",k); await g.fill('#re input',str(r).replace('.',',')); await g.click('text=Prüfen'); assert 'Aufgeklärt' in await g.inner_text('main'),(k,r,zahl[0]['q']); assert await g.evaluate(f"k=>{{const D=JSON.parse(localStorage.getItem('{S}'));return D[k].length===1&&D.gut[k]===1}}",k)
    # Wabensaal: Unter 5 von 8 bleibt die Lampe aus, danach kommen nur die verfehlten Aufgaben
    await g.goto(B+'wabensaal/#ueben'); await g.wait_for_timeout(400); LOES=LOESE
    await g.evaluate("()=>{RU=neueRunde();RU.erg=[0,1,1,1,1,0,1];RU.n=7;vRunde()}"); await g.wait_for_timeout(300); await g.evaluate(LOES); await g.click('text=Zur Auswertung',timeout=9000); assert await g.evaluate("!D.l.runde"); assert '5 von 8' in await g.inner_text('.spr')
    await g.click('[data-offen]'); await g.wait_for_timeout(300); assert await g.evaluate("RU.L.length===5&&RU.basis===3")
    for i in range(5): await g.evaluate(LOES); await g.click('text=Zur Auswertung' if i==4 else 'text=Nächste Aufgabe',timeout=9000); await g.wait_for_timeout(200)
    assert await g.evaluate("!!D.l.runde") and 'zusammen 8 von 8' in await g.inner_text('.tafel')
    # Fehler des Tages führt dorthin zurück, wo man hergekommen ist
    await g.goto(B+'werkstatt/#2'); await g.click('a[href*="fehler"]'); await g.wait_for_timeout(300); assert await g.inner_text('#zur')=='Werkstatt'; await g.goto('about:blank'); await g.goto(B+'fehler/#2'); assert await g.inner_text('#zur')=='Alle Klassen'
    # Knoten: Halten zählt weiter, Tippen zählt um eins
    await g.goto(B+'werkstatt/knoten.html#3'); q=await g.get_by_label('Zahl größer').bounding_box(); await g.mouse.move(q['x']+9,q['y']+9); await g.mouse.down(); await g.wait_for_timeout(1300); await g.mouse.up(); assert await g.inner_text('.stp b')=='10'; await g.get_by_label('Zahl kleiner').click(); assert await g.inner_text('.stp b')=='9'
    assert not F,F; print('Durchgang in Ordnung'); await b.close()
asyncio.run(main())
