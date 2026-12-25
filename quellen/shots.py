import asyncio,sys
from playwright.async_api import async_playwright
B='http://127.0.0.1:8794/'
L=[('5start','mathematik_5kl/'),('5kap','mathematik_5kl/#quad/schueler'),('5st','mathematik_5kl/#station/qnormal'),('5hm','mathematik_5kl/#uebung/alle'),('6start','mathematik_6Kl/mathematik6.html'),('6st','mathematik_6Kl/mathematik6.html#exp/halbwert/2'),('6lin','mathematik_6Kl/mathematik6.html#lin/k5L-1'),('6ggb','mathematik_6Kl/mathematik6.html#ggb'),('6heft','mathematik_6Kl/mathematik6.html#heft'),('7start','mathematik_7Kl/?schueler'),('7kap','mathematik_7Kl/?schueler#k-diff'),('7st','mathematik_7Kl/?schueler#sekante/2'),('8start','mathematik_8Kl/mathematik8.html'),('8int','mathematik_8Kl/mathematik8.html#integral/summen'),('8hue','mathematik_8Kl/mathematik8.html#huette/k1'),('Mstart','maturatrainer/'),('Mgeb','maturatrainer/grundkompetenzen.html#an3'),('Mst','maturatrainer/grundkompetenzen.html#an3-3'),('Mpm','maturatrainer/probematura.html'),('Mpml','maturatrainer/probematura.html#2026-05-lern'),('Msim','maturatrainer/simulator.html'),('Mallg','maturatrainer/allgemeines.html')]
async def main(tag,w,h,only,errs=[]):
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']); c=await b.new_context(viewport={'width':w,'height':h}); await c.add_init_script("try{localStorage.getItem('om6-hub-mode')||localStorage.setItem('om6-hub-mode','S')}catch(e){}")
        for n,u in L:
            if only and n not in only: continue
            pg=await c.new_page(); pg.on('pageerror',lambda e,n=n:print('FEHLER',n,str(e)[:200])); await pg.goto(B+u); await pg.wait_for_timeout(2300); await pg.screenshot(path=f'ana/{tag}-{n}.jpg',type='jpeg',quality=80); await pg.close()
        await b.close()
tag=sys.argv[1]; w,h=map(int,sys.argv[2].split('x')); asyncio.run(main(tag,w,h,sys.argv[3:]))
