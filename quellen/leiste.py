import asyncio,sys
from playwright.async_api import async_playwright
B='http://127.0.0.1:8794/'
L=[l for l in open('/home/claude/portal/ana/shots.py').read().split('L=')[1].split('\n')[0:1]][0]
L=eval(L)
bad=0
def ok(c,t):
    global bad
    if not c: bad+=1; print('  NEIN',t)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
        for w,h in ([(1180,820),(1080,810),(820,1180),(390,844)] if len(sys.argv)<2 else []):
            c=await b.new_context(viewport={'width':w,'height':h})
            for n,u in L:
                pg=await c.new_page(); pg.on('pageerror',lambda e,n=n:ok(False,f'{n} {w} Skript {str(e)[:120]}')); await pg.goto(B+u); await pg.wait_for_timeout(1700)
                r=await pg.evaluate("""()=>{const P=document.querySelector('#portal');if(!P)return null;const b=[...P.querySelectorAll('a,button')].filter(e=>e.offsetWidth).map(e=>{const r=e.getBoundingClientRect();return [e.textContent,Math.round(r.left),Math.round(r.right),Math.round(r.height)]});return {ueber:b.filter(x=>x[2]>innerWidth+1||x[1]<0||x[3]<40),stoss:b.filter((x,i)=>i&&x[1]<b[i-1][2]-1),t:b.map(x=>x[0]),quer:document.documentElement.scrollWidth-innerWidth,bar:getComputedStyle(P).backgroundColor}}""")
                ok(r,f'{n} {w} keine Leiste')
                if not r: continue
                ok(not r['ueber'],f"{n} {w} ragt hinaus {r['ueber']}"); ok(not r['stoss'],f"{n} {w} überlappt {r['stoss']}"); ok(r['quer']<=0,f"{n} {w} quer {r['quer']}")
                if w==1180: print(n,r['t'],r['bar'])
                await pg.click('#portal .me'); await pg.wait_for_timeout(120)
                m=await pg.evaluate("()=>{const m=document.querySelector('#portal-mehr'),r=m.getBoundingClientRect();return [m.hidden,[...m.children].filter(e=>e.offsetHeight).map(e=>e.textContent),Math.round(r.right-innerWidth),m.scrollWidth-m.clientWidth]}")
                ok(not m[0] and m[2]<=0 and m[3]<=0,f'{n} {w} Mehr {m}')
                if w==1180: print('    Mehr:',m[1])
                await pg.keyboard.press('Escape'); await pg.close()
            await c.close()
        # Bedienung
        c=await b.new_context(viewport={'width':1180,'height':820}); pg=await c.new_page(); pg.on('pageerror',lambda e:ok(False,'Skript '+str(e)[:160]))
        async def zu(u): await pg.goto(B+u); await pg.wait_for_timeout(1700)
        async def kl(s,t=900): await pg.click(s); await pg.wait_for_timeout(t)
        async def ort(): return pg.url.replace(B,'')
        async def ti(): return await pg.evaluate("()=>(document.querySelector('#portal .ti')||{}).textContent")
        rows=[('mathematik_5kl/#quad/schueler/qnormal/1','5'),('mathematik_6Kl/mathematik6.html#exp/halbwert/2','6'),('mathematik_7Kl/?schueler#sekante/2','7'),('mathematik_8Kl/mathematik8.html#integral/summen','8')]
        for u,k in rows:
            await zu(u); t=await ti(); await kl('#portal .me',150)
            fr=pg.frames[-1] if k!='7' else pg.main_frame
            th=lambda: fr.evaluate("()=>document.documentElement.dataset.theme||document.documentElement.className"); a=await th(); c0=await pg.evaluate("getComputedStyle(document.querySelector('#portal')).backgroundColor")
            await pg.click("#portal-mehr >> text=Dunkel"); await pg.wait_for_timeout(500); d=await th(); ok(a!=d,f'{k} dunkel {a} {d}')
            await pg.click("#portal-mehr >> text=Hell >> nth=0"); await pg.wait_for_timeout(400); ok(await th()==a,f'{k} wieder hell')
            v=await pg.inner_text('#portal-mehr output'); await pg.click('#portal-mehr [aria-label="Schrift größer"]'); await pg.wait_for_timeout(300); v2=await pg.inner_text('#portal-mehr output'); ok(v!=v2,f'{k} Schrift {v} {v2}'); await pg.click('#portal-mehr [aria-label="Schrift kleiner"]'); await pg.wait_for_timeout(200)
            await pg.click('#portal-mehr >> text=Ich unterrichte'); await pg.wait_for_timeout(1500); w=await pg.evaluate("()=>[...document.querySelectorAll('#portal-mehr .portal-seg button')].filter(b=>b.getAttribute('aria-pressed')=='true').map(b=>b.textContent)"); ok('Ich unterrichte' in w,f'{k} Ansicht {w}'); print(k,'unterrichte:',await ti(),await ort())
            await pg.click('#portal-mehr >> text=Ich lerne'); await pg.wait_for_timeout(1500); await pg.mouse.click(300,600)
            await pg.wait_for_timeout(200)
            if await pg.locator('#portal .ti:enabled').count(): await kl('#portal .ti',700); await pg.screenshot(path=f'/home/claude/portal/ana/liste-{k}.jpg',type='jpeg',quality=80); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
            await zu(u); await pg.reload(); await pg.wait_for_timeout(1500)
            await kl('#portal .qu',1800); q=await ort(); t2=await ti(); print(k,'quer:',q,t2, await pg.evaluate("()=>(document.querySelector('#portal .qu')||{}).textContent"))
            if await pg.locator('#portal .qu').count(): await kl('#portal .qu',1500); print(k,'zurück quer:',await ort(),await ti())
            await kl('#portal .kl',900); z=await pg.evaluate("()=>!!document.querySelector('#portal .hier')"); ok(z,f'{k} Klassenübersicht {await ort()}')
            await kl('#portal .al',1200); ok('welt' in await ort(),f'{k} Alle Klassen {await ort()}')
        await zu('mathematik_5kl/#station/qnormal'); await kl('#portal .qu',1500); print('5 Station erklären:',await ort())
        await zu('maturatrainer/grundkompetenzen.html#an3-3'); await kl('#portal .qu',1800); print('M üben:',await ort()); await kl('#portal .qu',1800); print('M erklären:',await ort(),await ti()); await kl('#portal .ti',900); print('M Liste:',await ort()); await kl('#portal .kl',1500); ok('index.html' in await ort(),'M Übersicht'); await pg.click('#portal >> text=Simulator'); await pg.wait_for_timeout(1000); print('M',await ort())
        await b.close(); print('Befunde',bad)
asyncio.run(main())
