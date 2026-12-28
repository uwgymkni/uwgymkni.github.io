# Spielt alle 91 Ratefragen der Lernmodule 2 und 3 durch und stimmt in den Modulen 2 bis 4 ab: python3 raten_test.py http://127.0.0.1:8791 [webkit] [Bilderordner]
import asyncio,json,sys
from playwright.async_api import async_playwright
A=[a for a in sys.argv[1:] if a!='webkit']; B=A[0]; BILD=A[1] if len(A)>1 else None; KEY={2:'om-koloss-2-v2',3:'om-elster-3-v1',4:'om-hotel-4-v1'}
STAND="()=>JSON.stringify(bu.s,(k,v)=>typeof v==='function'||k[0]==='_'?undefined:v)"
async def main():
  async with async_playwright() as p:
    b=await (p.webkit if 'webkit' in sys.argv else p.chromium).launch(); fehler=[]
    async def seite(m,lehr=False):
      c=await b.new_context(viewport={'width':1180,'height':820},has_touch=True,reduced_motion='reduce'); c.on('weberror',lambda e:fehler.append((m,str(e.error)[:200])))
      await c.add_init_script(f"try{{if(!localStorage['{KEY[m]}'])localStorage['{KEY[m]}']='{{\"film\":1,\"m\":\"{'l' if lehr else 's'}\"}}'}}catch(e){{}}"); g=await c.new_page(); await g.goto(f'{B}/unterstufe/{m}-lernen/'); await g.wait_for_function("window.SC!==0&&typeof SC!=='undefined'&&!!SC[0].tipp&&!!document.querySelector('script[src$=\"raten.js\"]')"); await g.wait_for_timeout(200); return c,g
    hin=lambda g,q:g.evaluate("h=>{location.hash='x';location.hash='station-'+h}",q)
    for m in (2,3):
      c,g=await seite(m); ids=await g.evaluate("SC.map(s=>s.k+'-'+s.i)"); R=await g.evaluate(f"RATEFRAGEN[{m}]"); assert sorted(R)==sorted(i.replace('-','.') for i in ids),m
      for q in ids:
        f,o,r=R[q.replace('-','.')][:3]; assert len(set(o))==3 and 0<=r<3,q
        await hin(g,q); await g.wait_for_selector('[data-tp]'); vor=await g.evaluate(STAND); assert await g.locator('[data-tp]').count()==3,q
        await g.locator('[data-tp]').nth((r+1)%3).click(); await g.wait_for_selector('[data-zu]'); t=await g.locator('.us-ra' if m==2 else '.fuss .bla').inner_text(); assert len(t)>25 and 'undefined' not in t and 'NaN' not in t,(q,t)
        assert not await g.locator('.us-deck').count() and not await g.evaluate("/NaN|undefined/.test(document.querySelector('.buehne svg').innerHTML)"),q
        if BILD: await g.screenshot(path=f'{BILD}/{m}-{q}.png')
        await g.locator('[data-zu]').click(); s=await g.evaluate("()=>{const sc=bu.sc;return JSON.stringify(Object.assign(structuredClone(sc.st),structuredClone(sc.miss[0][2]||{})),(k,v)=>typeof v==='function'||k[0]==='_'?undefined:v)}"); nach=await g.evaluate(STAND)
        X,Y=json.loads(s),json.loads(nach); assert all(v in (None,'') or Y.get(k)==v or isinstance(v,dict) and v.items()<=Y[k].items() for k,v in X.items()),(q,s,nach); assert not await g.locator('.us-rate,.us-ra,.us-ohne').count(),q
        assert await g.evaluate("([k,i])=>ST(k,i).tp",q.split('-'))==(r+1)%3,q
        await hin(g,q); await g.wait_for_timeout(30); assert not await g.locator('[data-tp]').count(),('fragt zweimal',q)
      # Am Schluss steht der eigene Tipp noch einmal da
      q='1-1'; await hin(g,q); await g.evaluate("()=>bu.sc.miss.forEach(m=>{m[1]=()=>true})")
      for _ in range(16):
        if await g.locator('.us-rb').count(): break
        await g.evaluate("()=>{const b=document.querySelector('[data-wt]');b?b.click():bu.commit()}"); await g.wait_for_timeout(1400 if m==2 else 60)
      falsch=R['1.1'][1][(R['1.1'][2]+1)%3].rstrip('.'); assert falsch in (await g.locator('.us-rb').inner_text()).replace('\u00a0',' '),(m,await g.locator('.us-rb').inner_text())
      await c.close()
    # Vorführen: abstimmen, reden lassen, noch einmal, auflösen
    for m,q in ((2,'5-1'),(3,'8-2'),(4,'2-2')):
      c,g=await seite(m,True); await hin(g,q); await g.wait_for_selector('.us-st'); setz=lambda V:g.evaluate("V=>document.querySelectorAll('.us-st input').forEach((r,i)=>{r.value=V[i];r.dispatchEvent(new Event('input',{bubbles:true}))})",V)
      nk=g.locator('.us-nk'); assert not await nk.is_visible(); await g.locator('.us-st').nth(1).locator('[data-d="1"]').click(); assert await nk.is_visible()
      await setz([9,12,4]); await nk.click(); assert not await nk.is_visible() and 'vorher 12' in await g.locator('.us-st').nth(1).inner_text(); await setz([3,20,2]); await g.get_by_text('Auflösen',exact=True).click(); await g.wait_for_timeout(300)
      t=await g.locator('.fuss .bla' if m==3 else '.wahl').inner_text(); assert ('zuerst 12 von 25, nach dem Reden 20 von 25' if m==3 else '12 → 20') in t,(m,t)
      if m==2: await g.locator('[data-zu]').click(); assert await g.locator('ol.auf .on').is_visible()
      else: await g.locator('[data-n="1"]').click(); await g.wait_for_timeout(80); assert not await g.locator('.us-st').count(); await g.locator('[data-n="-1"]').click(); await g.wait_for_timeout(80); assert await g.locator('.us-st').count()==3
      if m==3: # Neben vielen Reglern darf die Sprechblase dem Bild nicht den Platz nehmen
        for q in ('7-1','9-2','9-4','13-3'):
          await hin(g,q); await g.wait_for_selector('.us-st'); await setz([9,12,4]); await nk.click(); await setz([3,20,2]); await g.get_by_text('Auflösen',exact=True).click(); await g.wait_for_timeout(200)
          assert await g.evaluate("document.querySelector('.buehne').offsetHeight")>400,(q,'Bühne zu klein')
      await c.close()
    assert not fehler,fehler; print('Raten in Ordnung'); await b.close()
asyncio.run(main())
