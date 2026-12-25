# Prüft Startseite und acht Module. Vorher alle Repositories unter einer Adresse bereitstellen: python3 unterstufe_test.py http://127.0.0.1:8791
import asyncio,json,re,sys
from playwright.async_api import async_playwright
B=sys.argv[1]; H=B+'/unterstufe/'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']); c=await b.new_context(viewport={'width':1180,'height':820},has_touch=True); fremd=[]; fehler=[]
    async def weg(x):
        u=x.request.url
        if u.startswith(('data:','blob:',B)): await x.continue_()
        elif u.startswith('https://uwgymkni.github.io/'): await x.fulfill(response=await x.fetch(url=u.replace('https://uwgymkni.github.io',B)))
        else: fremd.append(u); await x.abort()
    await c.route('**/*',weg); c.on('weberror',lambda e:fehler.append(str(e.error)[:200])); c.on('console',lambda m:fehler.append(m.text[:200]) if m.type=='error' else None)
    pg=await c.new_page(); tuer=lambda n:pg.locator('.tuer').nth(n); lies=lambda k:pg.evaluate('k=>JSON.parse(localStorage.getItem(k)||"null")',k)
    # Erster Besuch: Vorschau in Farbe, danach wieder der echte Stand
    await pg.goto(H); await pg.wait_for_timeout(2600); assert await pg.evaluate("document.querySelectorAll('.kachel img')[1].style.maskImage")=='none'
    await pg.wait_for_timeout(3500); assert 'transparent, transparent' in await pg.evaluate("document.querySelectorAll('.kachel img')[1].style.maskImage")
    # 1. Klasse merkt sich angesehene Seiten, der Rückweg stimmt
    await tuer(0).click(); await pg.wait_for_selector('.us-rail'); L=await pg.evaluate("[...document.querySelectorAll('.rail a.st')].map(a=>a.getAttribute('href'))"); assert len(L)==170,len(L)
    for h in L[:3]: await pg.evaluate('h=>{location.hash=h}',h); await pg.wait_for_timeout(250)
    assert len(await lies('om-1kl-gesehen'))==3; await pg.locator('.us-rail a').first.click(); await pg.wait_for_url('**/unterstufe/#1-tag'); assert '3 von 170' in await tuer(0).inner_text()
    # Zählung wie im Modul: Stand setzen, Modul und Startseite vergleichen
    o=lambda n,k,x:{f'{a}.{i}':x for a in range(1,k+1) for i in range(1,n+1)}
    for k,seite,key,d,soll in [(2,'2-lernen','om-koloss-2-v2',{'st':o(2,3,{'e':1})},6),(2,'2-ueben','om-nachtschicht-2-v1',{'st':o(2,3,{'s':1}),'kp':{'1':1}},6),(3,'3-ueben','om-licht-3-v1',{'st':o(2,3,{'l':[1,1,0]})},12),(4,'4-ueben','om-bergwerk-4-v1',{'st':o(2,3,{'l':[1,0,0]})},6)]:
        await pg.evaluate('([k,d])=>localStorage.setItem(k,JSON.stringify({film:1,...d}))',[key,d]); await pg.goto(H+f'#{k}-tag'); await pg.reload(); n=int('ueben' in seite); t=re.search(r'(\d+) von (\d+)',await tuer(n).inner_text()); assert int(t[1])==soll,(seite,t[0])
        await tuer(n).click(); await pg.wait_for_url(f'**/{seite}/#karte'); await pg.wait_for_selector('.us-b'); assert t[0] in await pg.locator('.karte').inner_text(),(seite,t[0])
        await pg.locator('.us-b').nth(1).click(); await pg.wait_for_url('**/'+(seite.replace('ueben','lernen') if n else seite.replace('lernen','ueben'))+'/')
        await pg.locator('.us-r a').first.click(); await pg.wait_for_url(f"**/unterstufe/#{k}-{'tag' if n else 'nacht'}")
    # Unterrichten: öffnet die Vorführansicht, der Lernstand bleibt, zurück zu Lernen
    for k,key in [(2,'om-koloss-2-v2'),(3,'om-elster-3-v1'),(4,'om-hotel-4-v1')]:
        for wer,m in [('l','l'),('','s')]:
            await pg.goto(H+f'#{k}-tag'); await pg.reload(); vor=(await lies(key) or {}).get('st',{}); await pg.locator(f'.seg [data-l="{wer}"]').click(); assert ('Vorführen' if wer else 'Lernen') in await tuer(0).inner_text()
            await tuer(0).click(); await pg.wait_for_selector('.sw,.start'); assert (await lies(key) or {}).get('m','s')==m,(k,wer); assert (await lies(key) or {}).get('st',{})==vor
            if wer: assert await pg.locator('.sw .on').inner_text()=='Vorführen'
    # Probeschularbeit, Lehrkräfte
    for k in (1,2,3,4):
        await pg.goto(H+f'#{k}-nacht'); await pg.reload(); await pg.locator('#probe').click(); await pg.wait_for_url('**/#probe*'); await pg.wait_for_function("document.body.innerText.includes('Probeschularbeit')",timeout=60000)
    # Kaputter Speicher legt nichts lahm
    await pg.evaluate("localStorage.setItem('om-koloss-2-v2','{kaputt');localStorage.setItem('om-licht-3-v1','[1,null]')"); await pg.goto(H+'#2-tag'); await pg.reload(); assert '0 von 44' in await tuer(0).inner_text()
    # Sonne ziehen, einrasten, Tastatur, Kindertext, Kacheln
    r=await pg.locator('#bahn input').bounding_box(); y=r['y']+30; await pg.mouse.move(r['x']+30,y); await pg.mouse.down(); await pg.mouse.move(r['x']+230,y,steps=8); await pg.mouse.up(); await pg.wait_for_timeout(1500); assert await pg.locator('#bahn input').input_value()=='100'
    await pg.locator('#bahn input').focus(); await pg.keyboard.press('Home'); await pg.wait_for_timeout(1500); assert await pg.locator('#bahn input').input_value()=='0'
    await pg.locator('#merk').click(); assert await pg.locator('dialog').is_visible(); await pg.locator('dialog button').click(); assert not await pg.locator('dialog').is_visible()
    for k in (1,2,3,4): await pg.locator('.kachel button',).nth(4-k).click(); assert f'{k}. Klasse'==await pg.locator('h2').first.inner_text()
    await pg.locator('footer a').click(); await pg.wait_for_url('**/impressum/')
    assert not fremd,fremd; fehler=[f for f in fehler if 'favicon' not in f]; assert not fehler,fehler; print('alles in Ordnung'); await b.close()
asyncio.run(main())
