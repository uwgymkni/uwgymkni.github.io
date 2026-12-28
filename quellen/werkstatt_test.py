# Prüft die Werkstatt: Inhalte rechnerisch, dann jede Seite einmal durchgespielt: python3 werkstatt_test.py http://127.0.0.1:8791 [webkit]
import asyncio,sys
from playwright.async_api import async_playwright
B=sys.argv[1]; U=B+'/unterstufe/werkstatt/'
async def main():
  async with async_playwright() as p:
    b=await (p.webkit if 'webkit' in sys.argv else p.chromium).launch(); c=await b.new_context(viewport={'width':1180,'height':746},has_touch=True); fehler=[]; c.on('weberror',lambda e:fehler.append(str(e.error)[:200])); pg=await c.new_page()
    async def auf(s): await pg.goto('about:blank'); await pg.goto(U+s); await pg.wait_for_timeout(350)
    # Jeder Gedanke führt zu einer anderen Antwort, auch bei den Zahlen zum Vorhersagen
    await auf('gedacht.html#1'); r=await pg.evaluate("""()=>{const z=v=>v&&v.n!==undefined?'q'+v.z/v.n:typeof v==='number'?'q'+Math.round(v*1e6)/1e6:String(v),A=[];let n=0;for(const k in GEDACHT)for(const x of GEDACHT[k].L){n++;for(const p of x.P){const V=[x.r,x.w,...x.a.map(a=>a[1])].map(f=>z(f(...p)));if(new Set(V).size<4||V.some(v=>/NaN|undefined|Infinity/.test(v)))A.push(k+x.z+p)}}return[n,A]}"""); assert r[0]==67 and not r[1],r
    for k in range(1,5):
      await auf(f'gedacht.html#{k}-1'); g=await pg.evaluate(f"GEDACHT[{k}].L[0].g"); await pg.locator('.wahl button',has_text=g).click()
      for _ in range(4):
        if await pg.locator('.wahl button',has_text='Nachschauen').count(): break
        await pg.locator('.wahl button:not([disabled])').first.click()
      await pg.locator('.wahl button',has_text='Nachschauen').click(); assert 'Richtig wäre' in await pg.locator('#re').inner_text()
    # Regenbogen-Reihe: jede Mischung geht auf, in jeder Reihe sind alle Werte verschieden, dieselbe Karte auf jedem Gerät
    await auf('reihe.html#2'); r=await pg.evaluate("""()=>{const A=[];for(const d of REIHE.K)for(const n of [4,9,13,16,17,20,25,26,28,32,33,36])for(let s=0;s<100;s+=3){const T=REIHE.teile({d,n,s});if(T.length!==n||T.some(q=>!q.t)){A.push([d.b,n,s]);continue}if(d.art==='g'){const G={};T.forEach(q=>G[q.gruppe]=(G[q.gruppe]||0)+1);if(Object.values(G).some(x=>x<2)||new Set(T.map(q=>q.t)).size<n)A.push([d.b,n,s]);continue}
      for(const j of new Set(T.map(q=>q.reihe)))for(const z of(d.x?[0,1,2]:[-1])){const v=T.filter(q=>q.reihe===j).map(q=>z<0?q.v:q.w[z]).sort((a,b)=>a-b);if(v.some((x,i)=>i&&x-v[i-1]<1e-6))A.push([d.b,n,s,j,z])}}return A}"""); assert not r,r[:5]
    await auf('reihe.html#C2647'); await pg.fill('#pl','7'); await pg.locator('#kid .kn').click(); a=await pg.locator('#gross').inner_text(); await pg.locator('#farbe').click(); assert 'Du bist' in await pg.locator('#satz').inner_text(); await pg.locator('#zu').click(); await pg.fill('#pl','30'); await pg.locator('#kid .kn').click(); assert 'zwischen 1 und 26' in await pg.locator('#sagt').inner_text()
    await auf('reihe.html#C2647'); await pg.fill('#pl','7'); await pg.locator('#kid .kn').click(); assert a==await pg.locator('#gross').inner_text()
    # Knoten: verknoten, weitergeben, zurück
    await auf('knoten.html#3'); o=lambda t:pg.locator('#ops .kn',has_text=t).first.click(); m=lambda t:pg.locator('#mehr .kn',has_text=t).click()
    for t in ('+ 3','· 3','+ x'): await o(t)
    await m('Weitergeben'); assert await pg.locator('#heft .z').count()==1; await m('Ich bin dran'); await o('− x'); await pg.locator('[aria-label="Zahl größer"]').click(click_count=2); await o(': 3'); await o('− 3'); assert await pg.locator('#wege .z').count()==8
    # Messer: Flächen bleiben erhalten, Parallelogramm und Pythagoras gehen auf
    await auf('messer.html#2-1'); assert await pg.evaluate("""()=>{for(let i=0;i<1500;i++){let t=[{P:MESSER.AUF[3+i%2].P}];const S=t=>t.reduce((s,x)=>s+MESSER.flaeche(x.P),0),a=S(t);for(let j=0;j<4;j++){const q=()=>[Math.random()*14,Math.random()*9],z=MESSER.schneide(t,q(),q());if(z)t=z.T}if(Math.abs(S(t)-a)>1e-6)return false}return true}""")
    async def zug(a,z):
      f="p=>{const m=document.querySelector('#tisch svg').getScreenCTM();return[p[0]*m.a+m.e,p[1]*m.d+m.f]}"; await pg.mouse.move(*await pg.evaluate(f,a)); await pg.mouse.down(); await pg.mouse.move(*await pg.evaluate(f,z),steps=8); await pg.mouse.up(); await pg.wait_for_timeout(50)
    await zug([6,1.4],[6,7.8]); await pg.locator('[data-m=l]').click(); await zug([5,6],[12.1,6.1]); assert 'Ein Rechteck! 7 mal 5' in await pg.locator('#sagt').inner_text()
    await auf('messer.html#4-1'); await zug([8.05,9.3],[4.85,4.9]); await zug([7.8,9.1],[12.2,5.9]); await pg.locator('[data-m=l]').click()
    for q in (([6,8.2],[10.05,5.1]),([11,8],[8,4.05]),([8.7,8.8],[5.7,4.85])): await zug(*q)
    assert 'Ein Quadrat! 16 + 9 = 25' in await pg.locator('#sagt').inner_text()
    # Übersicht: für jede Klasse, nichts rollt zur Seite
    for s in ('','reihe.html','knoten.html','gedacht.html','messer.html','immer.html','eins.html','blick.html','namenlos.html','punkte.html','labyrinth.html','gitter.html','foto.html'):
      for w in (1180,820,390):
        await pg.set_viewport_size({'width':w,'height':800}); await auf(s+'#3'); assert await pg.evaluate("document.documentElement.scrollWidth<=innerWidth"),(s,w)
    for k,n in ((1,12),(2,13),(3,14),(4,13)): await auf(f'#{k}'); assert await pg.locator('#L a:visible').count()==n,k
    assert not fehler,fehler; print('Werkstatt in Ordnung'); await b.close()
asyncio.run(main())
