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
    await pg.wait_for_timeout(3500); assert 'rgba(0, 0, 0, 0.2)' in await pg.evaluate("document.querySelectorAll('.kachel img')[1].style.maskImage")
    # 1. Klasse merkt sich angesehene Seiten, der Rückweg stimmt
    await tuer(0).click(); await pg.wait_for_selector('.us-rail'); L=await pg.evaluate("[...document.querySelectorAll('.rail a.st')].map(a=>a.getAttribute('href'))"); assert len(L)>=170,len(L)
    for h in L[:3]: await pg.evaluate('h=>{location.hash=h}',h); await pg.wait_for_timeout(250)
    assert len(await lies('om-1kl-gesehen'))==3; await pg.evaluate("document.querySelector('.us-rail a').click()"); await pg.wait_for_url('**/unterstufe/#1-tag'); assert f'0 von {len(L)}' in await tuer(0).inner_text(); await pg.locator('#heute').click(); await pg.wait_for_url('**/rechnen/'+L[2]); await pg.go_back()
    # Zählung wie im Modul: Stand setzen, Modul und Startseite vergleichen
    o=lambda n,k,x:{f'{a}.{i}':x for a in range(1,k+1) for i in range(1,n+1)}
    for k,seite,key,d,soll in [(2,'2-lernen','om-koloss-2-v2',{'st':o(2,3,{'e':1})},6),(2,'2-ueben','om-nachtschicht-2-v1',{'st':o(2,3,{'s':1}),'kp':{'1':1}},6),(3,'3-ueben','om-licht-3-v1',{'st':o(2,3,{'l':[1,1,0]})},12),(4,'4-ueben','om-bergwerk-4-v1',{'st':o(2,3,{'l':[1,0,0]})},6)]:
        await pg.evaluate('([k,d])=>localStorage.setItem(k,JSON.stringify({film:1,...d}))',[key,d]); await pg.goto(H+f'#{k}-tag'); await pg.reload(); n=int('ueben' in seite); t=re.search(r'(\d+) von (\d+)',await tuer(n).inner_text()); assert int(t[1])==soll,(seite,t[0])
        await tuer(n).click(); await pg.wait_for_url(f'**/{seite}/#karte'); await pg.wait_for_selector('.us-b'); assert t[0] in await pg.locator('.karte').inner_text(),(seite,t[0])
        await pg.locator('.us-b').nth(1).click(); await pg.wait_for_url('**/'+(seite.replace('ueben','lernen') if n else seite.replace('lernen','ueben'))+'/')
        await pg.locator('.us-r a').first.click(); await pg.wait_for_url(f"**/unterstufe/#{k}-{'tag' if n else 'nacht'}")
    # Nur Ausprobiertes zählt in der 3. und 4. Klasse nicht als geschafft
    for k,key in [(3,'om-elster-3-v1'),(4,'om-hotel-4-v1')]:
        for x,soll in (({'e':1},0),({'e':1,'m':1,'a':1},6)):
            await pg.evaluate('([k,d])=>localStorage.setItem(k,JSON.stringify(d))',[key,{'film':1,'st':o(2,3,x)}]); await pg.goto(H+f'#{k}-tag'); await pg.reload(); assert f'{soll} von' in await tuer(0).inner_text(),(k,x)
    # Heute dran: Wiederholen, Angefangenes, Gelerntes üben, Neues. Jedes Ziel öffnet die richtige Ansicht
    hd=await pg.evaluate("(d=>Math.floor((d-d.getTimezoneOffset()*6e4)/864e5))(new Date())")
    for k,l,u,art in [(2,'om-koloss-2-v2','om-nachtschicht-2-v1',{'s':1}),(3,'om-elster-3-v1','om-licht-3-v1',{'l':[1,0,0]}),(4,'om-hotel-4-v1','om-bergwerk-4-v1',{'l':[1,0,0]})]:
        alles={'e':1,'m':1,'a':1,'v':1,'u':5}
        for dl,du,text,ziel in [({'st':{'1.1':alles}},{'b':{'x':{'k':1,'i':1,'id':'gibtsnicht','d':hd}}},'1 Aufgabe wiederholen',{2:'#rundgang',3:'#fund',4:'#risse'}[k]),({'st':{'1.1':{'e':1}}},{},'Station 1.1 fertig machen','#ueben-1-1' if k==2 else '#station-1-1-m'),({'st':{'1.1':alles}},{},' üben','#uebe-1-1-1' if k==2 else '#ue-1-1-1'),({'st':{'1.1':alles}},{'st':{'1.1':art}},'Neu: ','#station-1-2')]:
            await pg.evaluate('([a,b])=>{localStorage.setItem(a[0],JSON.stringify({film:1,...a[1]}));localStorage.setItem(b[0],JSON.stringify({film:1,...b[1]}))}',[[l,dl],[u,du]]); await pg.goto(H+f'#{k}-tag'); await pg.reload()
            da=await pg.locator('#heute small').inner_text()
            if k==4 and text=='Neu: ' and da.startswith('Bauplan'): continue # jeden zweiten Tag ist dort ein Bauplan dran
            assert text in da,(k,text,da); await pg.locator('#heute').click(); await pg.wait_for_url('**'+ziel); await pg.wait_for_timeout(900); assert await pg.locator('.view').count() and not await pg.locator('.start,.karte').count(),(k,ziel)
        await pg.evaluate('([a,b])=>{localStorage.removeItem(a);localStorage.removeItem(b)}',[l,u])
    # Vollbild am Computer bleibt beim Wechsel ins Modul und zurück an
    await pg.goto(H+'#2-tag'); await pg.reload(); voll=lambda:pg.evaluate('!!document.fullscreenElement'); await pg.locator('#voll').click(); await pg.wait_for_timeout(500); assert await voll(); await tuer(1).click(); r=pg.frame_locator('#rahmen'); await r.locator('.us-r a').nth(1).click(); await pg.wait_for_timeout(2000); assert await voll()
    await r.locator('[data-a^="los"]').first.click(); await pg.wait_for_timeout(700); assert await voll(); await r.locator('.us-b').first.evaluate('b=>{setTimeout(()=>b.click(),0)}'); await pg.wait_for_timeout(500); assert await voll() and not await pg.locator('#rahmen').count(); await pg.locator('#voll').click(); await pg.wait_for_timeout(300); assert not await voll()
    # Unterrichten: öffnet die Vorführansicht, der Lernstand bleibt, zurück zu Lernen
    for k,key in [(2,'om-koloss-2-v2'),(3,'om-elster-3-v1'),(4,'om-hotel-4-v1')]:
        for wer,m in [('l','l'),('','s')]:
            await pg.goto(H+f'#{k}-tag'); await pg.reload(); vor=(await lies(key) or {}).get('st',{}); await pg.locator(f'.seg [data-l="{wer}"]').click(); assert ('Vorführen' if wer else 'Lernen') in await tuer(0).inner_text()
            await tuer(0).click(); await pg.wait_for_selector('.sw,.start'); assert (await lies(key) or {}).get('m','s')==m,(k,wer); assert (await lies(key) or {}).get('st',{})==vor
            if wer: assert await pg.locator('.sw .on').inner_text()=='Vorführen'
    # Probeschularbeit, Lehrkräfte
    for k in (1,2,3,4):
        await pg.goto(H+f'#{k}-nacht'); await pg.reload(); await pg.locator('#probe').click(); await pg.wait_for_url('**/#probe*'); await pg.wait_for_function("document.body.innerText.includes('Probeschularbeit')",timeout=60000)
    # Falsche Zahl: Tipp statt Zufallssatz, nach dem zweiten Mal die Erklärung
    await pg.goto(H+'4-ueben/#ue-2-1-3'); await pg.wait_for_timeout(1500)
    while await pg.locator('.feld').count()!=1: await pg.reload(); await pg.wait_for_timeout(1500)  # Aufgabe ist zufällig
    for n in (1,2):
        for z in '7777': await pg.keyboard.press(z)
        await pg.keyboard.press('Enter'); await pg.wait_for_timeout(500); assert (await pg.locator('.spr').inner_text()).startswith('Noch nicht. '),await pg.locator('.spr').inner_text(); assert await pg.locator('[data-u=erk]').inner_text()==('Erklärung','Zeig mir das noch einmal')[n-1]
        for z in '7777': await pg.keyboard.press('Backspace')
    # 1. Klasse in Schritten: jeder Schritt zeigt etwas, fast alle passen auf den Schirm, Tasten schreiben ins Feld
    await pg.goto(H+'../rechnen/#nz-s1'); await pg.wait_for_selector('#us-leiste')
    r=await pg.evaluate("""async()=>{let n=0,ue=0,leer=0;const w=t=>new Promise(r=>setTimeout(r,t));for(const d of OM.pages){location.hash='#'+d.id;await w(60);const N=document.querySelectorAll('#us-punkte button').length;for(let i=0;i<N;i++){document.querySelectorAll('#us-punkte button')[i].click();const L=[...document.querySelector('.page.on').children].filter(e=>e.offsetHeight);n++;if(!L.length)leer++;else if(L.at(-1).getBoundingClientRect().bottom>document.querySelector('#us-leiste').getBoundingClientRect().top)ue++}}return [n,ue,leer]}"""); print('1. Klasse: Schritte, zu hoch, leer',r); assert r[2]==0 and r[1]<r[0]*.08,r
    # Von der Lernseite in den Zahlenwald und zurück
    assert await pg.evaluate("Object.keys(KL1).every(id=>OM.pages.some(d=>d.id===id))"); await pg.goto('about:blank'); await pg.goto(H+'../zahlenwald/#ue-h3'); await pg.wait_for_function("document.querySelector('#view')?.innerText.includes('Erst sammeln')",timeout=20000)
    # Auftrag: Code eingeben, Fortschritt; Fehler des Tages
    await pg.goto(H+'#code=3U-1.1-1.3'); await pg.reload(); await pg.wait_for_timeout(600); assert '0 von 2 fertig' in await pg.locator('#heute').inner_text(); await pg.locator('#code').click(); await pg.locator('#ci').fill('1u h3'); await pg.locator('#cf .haupt').click(); await pg.wait_for_timeout(300); assert (await pg.locator('#heute').get_attribute('href')).endswith('#ue-h3')
    await pg.locator('#code').click(); await pg.locator('#cw').click(); await pg.goto(H+'fehler/#4'); assert await pg.evaluate("Object.values(FEHLER).every(f=>f.L.length===12)") and await pg.locator('#heft button').count()>1
    # Fehler des Tages: nur Rechnungen zu Gesehenem. Fehler der Stunde: über den Code genau die gewählte
    await pg.evaluate("localStorage.setItem('om-1kl-gesehen',JSON.stringify(['rz-k1']));localStorage.removeItem('om-elster-3-v1');localStorage.removeItem('om-licht-3-v1')"); await pg.goto(H+'fehler/#1'); await pg.reload(); assert '36 + 4' in await pg.locator('#heft').inner_text(); await pg.goto('about:blank'); await pg.goto(H+'fehler/#3'); assert '(−3)' in await pg.locator('#heft').inner_text()
    await pg.goto(H+'#code=2F-9'); await pg.reload(); await pg.wait_for_timeout(500); assert 'Fehler der Stunde' in await pg.locator('#heute').inner_text(); await pg.locator('#heute').click(); await pg.wait_for_url('**/fehler/#2-9'); assert '34' in await pg.locator('#heft').inner_text() and 'Stunde' in await pg.locator('h1').inner_text()
    assert await pg.evaluate("[1,2,3,4].every(k=>FEHLER_ZU[k].length===12)")
    # 1. Klasse: kräftig erst mit Stern im Zahlenwald
    for z,soll in ((0,0),(1,1)):
        await pg.evaluate("z=>{localStorage.setItem('om-1kl-geschafft',JSON.stringify(['rz-k1']));localStorage.setItem('om-zahlenwald-1-v1',JSON.stringify({st:{k2:{stars:z}}}))}",z); await pg.goto(H+'#1-tag'); await pg.reload(); assert ('rgb(0, 0, 0)' in await pg.evaluate("document.querySelector('.kachel').children[1].style.maskImage"))==bool(soll),z
    # Lernstand sichern, löschen, laden. Fremdes und HTML bleiben draußen
    vor=await pg.evaluate("localStorage['om-1kl-geschafft']"); await pg.locator('#merk').click(); await pg.wait_for_timeout(300)
    async with pg.expect_download() as dl: await pg.locator('#gs').click()
    datei='/tmp/lernstand-test.txt'; await (await dl.value).save_as(datei); x=json.load(open(datei)); x['stand'].update({'om-fremd':'1','om-1kl-zuletzt':'["<img src=x>"]'}); json.dump(x,open(datei,'w'))
    await pg.evaluate("localStorage.clear()"); await pg.locator('#gd').set_input_files(datei); await pg.locator('#gx button').click(); assert await pg.evaluate("localStorage['om-1kl-geschafft']")==vor and await pg.evaluate("!localStorage['om-fremd']&&!localStorage['om-1kl-zuletzt']"); await pg.locator('#gl form button').click()
    # Rate zuerst kommt am Ende wieder; Tafelfrage erst festlegen, dann auflösen
    await pg.evaluate("localStorage.setItem('om-unter-ansicht','s');localStorage.setItem('om-1kl-form','\"s\"')"); await pg.goto(H+'../rechnen/#nz-s6'); await pg.wait_for_selector('#us-punkte button'); await pg.locator('#us-punkte button').first.click(); await pg.locator('.page.on .us-rate button').first.click(); await pg.locator('#us-punkte button').last.click(); assert '99 999' in await pg.locator('.page.on .us-nach p').first.inner_text(); await pg.locator('.page.on .us-nach button').nth(1).click(); assert 'Dazugelernt' in await pg.locator('.page.on .us-nach').inner_text()
    # Zu zweit: erst begründen, dann prüfen
    await pg.goto(H); await pg.locator('.seg [data-l="z"]').click(); await pg.goto(H+'2-lernen/#ueben-3-1'); await pg.wait_for_selector('.us-2t'); assert await pg.evaluate("localStorage['om-unter-ansicht']")=='s'; await pg.evaluate("localStorage.setItem('om-unter-zwei','0')")
    # Wörter: in jeder Station der Knopf, jedes Muster gültig
    await pg.goto(H+'4-ueben/#ue-2-2-2'); await pg.wait_for_selector('.top [data-w]'); await pg.wait_for_timeout(400); await pg.locator('.top [data-w]').click(); assert await pg.locator('.us-wo').is_visible(); await pg.evaluate("WOERTER.forEach(w=>new RegExp(w[1]))")
    # Für Lehrkräfte: Zauberwörter wie im Zahlenwald, Durchsicht zum Abhaken
    await pg.goto(H+'lehrkraefte/#durchsicht'); W=await pg.evaluate("ZAUBER.flatMap(z=>z[1].map(w=>w[1]))"); await pg.locator('#listen summary').first.click(); await pg.locator('.d input').first.check(); assert '1 von 51' in await pg.locator('#listen summary').first.inner_text()
    await pg.goto(H+'../zahlenwald/'); assert sorted(W)==sorted(await pg.evaluate("['geo','bru','dez','bahn','hafen','kristall','mosaik','klotz'].flatMap(k=>__ZW.topOf(k).map(t=>t.word))"))
    # Kaputter Speicher legt nichts lahm
    await pg.evaluate("localStorage.setItem('om-koloss-2-v2','{kaputt');localStorage.setItem('om-licht-3-v1','[1,null]')"); await pg.goto(H+'#2-tag'); await pg.reload(); assert '0 von 44' in await tuer(0).inner_text()
    # Sonne ziehen, einrasten, Tastatur, Kindertext, Kacheln
    r=await pg.locator('#bahn input').bounding_box(); y=r['y']+30; await pg.mouse.move(r['x']+30,y); await pg.mouse.down(); await pg.mouse.move(r['x']+230,y,steps=8); await pg.mouse.up(); await pg.wait_for_timeout(1500); assert await pg.locator('#bahn input').input_value()=='100'
    await pg.locator('#bahn input').focus(); await pg.keyboard.press('Home'); await pg.wait_for_timeout(1500); assert await pg.locator('#bahn input').input_value()=='0'
    await pg.locator('#merk').click(); assert await pg.locator('dialog').first.is_visible(); await pg.locator('#gl form button').click(); assert not await pg.locator('dialog').first.is_visible()
    for k in (1,2,3,4): await pg.locator('.kachel button',).nth(k-1).click(); assert f'{k}. Klasse'==await pg.locator('h2').first.text_content()
    await pg.locator('footer a').first.click(); await pg.wait_for_url('**/impressum/')
    assert not fremd,fremd; fehler=[f for f in fehler if 'favicon' not in f]; assert not fehler,fehler; print('alles in Ordnung'); await b.close()
asyncio.run(main())
