import asyncio
from playwright.async_api import async_playwright
B='http://127.0.0.1:8794/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
        for s in('welt','kurve'):
            c=await b.new_context(viewport={'width':1180,'height':820},has_touch=True); pg=await c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:160])); pg.on('response',lambda r:er.append(f'{r.status} {r.url}') if r.status>=400 and 'favicon' not in r.url else None)
            await pg.goto(B+s+'/'); await pg.wait_for_timeout(800)
            if s=='welt': print('Zeitraffer beim ersten Besuch:', await pg.inner_text('#raff')); await pg.wait_for_timeout(8200); print('danach:', await pg.inner_text('#raff'))
            for L in(0,1):
                await pg.click(f'.seg [data-l="{L}"]')
                for i,n in enumerate(['5. Klasse','6. Klasse','7. Klasse','8. Klasse','Matura']):
                    await pg.click(f'button[aria-label^="{n}"]',**({} if s=='welt' else {'position':{'x':20,'y':60}})); await pg.wait_for_timeout(900)
                    t=await pg.inner_text('#los'); tn=await pg.evaluate("[...document.querySelectorAll('nav a')].map(a=>a.getAttribute('href'))")
                    await pg.click('#los'); await pg.wait_for_timeout(2600); u=pg.url.replace(B,''); mode=await pg.evaluate("[localStorage['om5-hub-mode'],localStorage['om6-hub-mode'],localStorage['om8-mode'],document.body.className.slice(0,40)].join('|')")
                    if i==0 and not L:
                        f=[x for x in pg.frames if x!=pg.main_frame]; f=f[-1] if f else pg; await f.evaluate("location.hash=(typeof ST!=='undefined'?ST[1].id:'')"); await pg.wait_for_timeout(1800); await f.evaluate("typeof markDone==='function'&&markDone(ST[1],0)"); await pg.wait_for_timeout(300)
                    if i==3 and not L: 
                        f=[x for x in pg.frames if x.url.startswith('blob:')][-1]; await f.click('.pager a.nx'); await pg.wait_for_timeout(600)
                    # zurück zur Startseite des Moduls und über den Knopf heim
                    base={0:'mathematik_5kl/',1:'mathematik_6Kl/mathematik6.html',2:'mathematik_7Kl/',3:'mathematik_8Kl/mathematik8.html',4:'maturatrainer/'}[i]
                    await pg.goto(B+base); await pg.reload(); await pg.wait_for_timeout(1500); await pg.click('.portal-alle'); await pg.wait_for_timeout(900)
                    h=pg.url.replace(B,''); t2=await pg.inner_text('#los'); print(f'{s} {"L" if L else "S"} {n}: „{t}“ -> {u} [{mode}] -> {h} „{t2}“')
                    if not L and s=='welt':
                        for z in tn:
                            q=await c.new_page(); q.on('pageerror',lambda e:er.append(str(e)[:160])); await q.goto('http://127.0.0.1:8794'+z); await q.wait_for_timeout(1500); fr=[x for x in q.frames if x.url.startswith('blob:')]; tx=await (fr[-1] if fr else q).evaluate("(document.querySelector('h1,h2')||{}).innerText||document.title"); print('     ',z,'->',tx.replace('\n',' ')[:60]); await q.close()
            print('Fehler',er); await c.close()
        await b.close()
asyncio.run(main())
