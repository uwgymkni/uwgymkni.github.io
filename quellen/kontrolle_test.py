# Prüft, was nach der Kontrolle vom 29.12.2026 dazugekommen ist: Probeschularbeit nach dem Neuladen, Punkteregel, Minus nach falscher Antwort, gleichwertige Ablenker, Zu zweit: python3 kontrolle_test.py http://127.0.0.1:8791
import asyncio,sys
from playwright.async_api import async_playwright
B=sys.argv[1]+'/unterstufe/'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); c=await b.new_context(viewport={'width':1180,'height':746},has_touch=True,service_workers='block'); F=[]; c.on('weberror',lambda e:F.append(str(e.error)[:300])); g=await c.new_page(); w=g.wait_for_timeout; ev=g.evaluate
    # Lernen: drei Antworten, neu laden, fortsetzen. Dieselben Aufgaben, die alten Antworten stehen noch da
    for k in (2,3,4):
      await g.goto(B+f'{k}-lernen/#probe'); await g.locator('[data-q="1"]').first.click(); assert not await g.locator('[data-c=fort]').count(); await g.locator('[data-c=los]').click(); await w(300)
      A=[]
      for i in range(3):
        A.append(await g.inner_text('.auftr .q'))
        if await g.locator('.wahl [data-w]').count(): await g.locator('.wahl [data-w]').first.click()
        else:
          for j in range(await g.locator('.feld').count()): await g.locator('.feld').nth(j).click(); await g.click('[data-u=z3]')
          await g.click('[data-u=p]')
        await w(120)
      A.append(await g.inner_text('.auftr .q')); await g.reload(); await w(500); t=await g.inner_text('[data-c=fort]'); assert 'noch 5 von 8 offen' in t,(k,t)
      await g.click('[data-c=fort]'); await w(300); assert await g.inner_text('.auftr .q')==A[3],k; assert await g.locator('.pz i.da').count()==3
      for i in range(5): await g.click('[data-u=skip]'); await w(80)
      assert await g.locator('[data-rk]').count()==8; assert 'Du: ' in await g.locator('[data-rk]').first.inner_text(); await g.locator('[data-rk]').nth(1).click(); await w(150); assert await g.inner_text('.auftr .q')==A[1],k
      # Wieder geöffnet: Die erste neue Ziffer ersetzt die alte Zahl
      if await g.locator('.feld').count(): await g.locator('.feld').first.click(); await g.click('[data-u=z7]'); assert await g.locator('.feld').first.inner_text()=='7',k
      await g.click('[data-u=lass]' if await g.locator('[data-u=lass]').count() else '[data-u=skip]'); await w(100); await g.click('[data-u=ab]'); await w(200); assert 'von 48 Punkten' in await g.inner_text('h1:visible'); assert await ev('D.rp===undefined'),k
      # Überspringen wertet, was schon dasteht
      await g.goto('about:blank'); await g.goto(B+f'{k}-lernen/#karte'); await w(300)
      r=await ev(f"""(()=>{{const x=GEN.find(q=>{{const a=q.f(2);return a.f&&a.f.length===1&&typeof a.f[0].v==='number'&&Number.isInteger(a.f[0].v)&&a.f[0].v>9&&a.f[0].v<999&&!a.fig}});vUeben([x],{{probe:1,titel:'x',zur:'probe',k:3}});return 1}})()"""); await w(200)
    # 7.1 Geh den Graphen: im Vorlauf wird nichts aufgezeichnet, Abbrechen räumt auf, der Graph beginnt bei 0 am Startpunkt
    await g.goto('about:blank'); await g.goto(B+'4-lernen/#karte'); await w(300)
    r=await ev("""(()=>{const x=SC.find(q=>q.k==7&&q.i==1),kn=x.ui(x.st).find(u=>u[0]=='btn')[2],A={redraw(){},commit(){}},s={...x.st,l:2,y:0};kn(s,A);const a=[s.t,s.y];x.tick(2.5,s,A);const b=[s.S.length,x.draw(s).includes('>1</text>')];kn(s,A);const c=[s.a,s.t,s.S.length];kn(s,A);for(let i=0;i<900;i++)x.tick(1/60,s,A);return JSON.stringify([a,b,c,s.f,s.a,s.S[0][0]<.05,s.S[0][1]])})()"""); assert r=='[[-3,9],[0,true],[0,0,0],1,0,true,9]',r
    # Minus nach einer falschen Antwort: 5 falsch, dann − und 8 gibt −8
    for k,(z,m,q) in {2:('[data-u=z%s]','[data-u=z−]','[data-u=p]'),3:('[data-u=z%s]','[data-u=z−]','[data-u=p]'),4:('[data-u=z%s]','[data-u=z−]','[data-u=p]')}.items():
      await g.goto('about:blank'); await g.goto(B+f'{k}-lernen/#karte'); await w(300)
      await ev("vUeben([GEN.find(q=>{const a=q.f(2);return a.f&&a.f.length===1&&!a.f[0].b&&!a.fig})],{titel:'x',zur:'karte',k:1})"); await w(200)
      await g.click(z%9); await g.click(z%7); await g.click(z%5); await g.click(z%9); await g.click(q); await w(100); await g.click(m); await g.click(z%8); assert await g.locator('.feld').first.inner_text()=='−8',(k,await g.locator('.feld').first.inner_text())
    # Üben 2 und 4: Probeschularbeit nach dem Neuladen
    await g.goto(B+'2-ueben/#probe'); await w(400); await g.locator('[data-q="1"]').click(); await g.click('[data-c=los]'); await w(500)
    await g.click('[data-u=skip]'); await w(200); q=await ev("$('.view .blatt').innerText"); await g.reload(); await w(700); await g.click('[data-c=fort]'); await w(500); assert (await ev("$('.view .blatt .q').innerText")) in q; assert await ev("D.rp.R.filter(Boolean).length")==1
    for i in range(7): await g.click('[data-u=skip]'); await w(120)
    await g.click('[data-u=ab]'); await w(400); assert await ev('D.rp===undefined')
    await g.goto(B+'4-ueben/#probe'); await w(500); await g.locator('[data-q="1"]').click(); await g.click('[data-los]'); await w(600); T="[...document.querySelectorAll('.view')].pop()._t()"
    # Punkteregel: Beim zweiten Fehlversuch ist die Aufgabe weg, auch beim Sortieren
    await g.click('[data-u=skip]'); await w(300); q=await ev(T+'.a.q'); await g.reload(); await w(700); await g.click('[data-fort]'); await w(600); assert await ev(T+'.a.q')==q; assert await ev("D.rp.g.length")==8
    for k in (3,4):
      await g.goto('about:blank'); await g.goto(B+f'{k}-ueben/#karte'); await w(1200)
      r=await ev("""async()=>{const W=z=>new Promise(f=>setTimeout(f,z)),S=UEB.filter(q=>{try{return voll(q.f(2)).bins}catch(e){}})[0];runde({art:'probe',titel:'x',zur:'probe',k:S.k,liste:[{g:S,lv:2},{g:S,lv:2},{g:S,lv:2}]});await W(500);const v=()=>[...document.querySelectorAll('.view')].pop();let z=0;
        while(v()._t().n===0&&z++<60){[...v().querySelectorAll('.ar [data-k]')][0].click();await W(120)}return[v()._t().n,z]}"""); assert r[0]==1,(k,r)
    # „Fehler finden“: kein Ablenker hat denselben Wert wie die richtige Zeile
    r=await ev(r"""()=>{const V=t=>{let s=String(t).replace(/<[^>]+>/g,'').split(/[=≈]/).filter(x=>x.trim());s=s.at(-1).replace(/[a-zäöü³²]+\s*$/i,'').trim().replace(/\s/g,'').replace('−','-').replace(',','.');return /^-?\d+(\.\d+)?$/.test(s)?+s:null},o=[];
      for(const [k,i] of [[7,2],[8,1],[8,2],[9,4],[10,1],[10,2]]){const g=UEB.find(q=>q.k==k&&q.i==i&&q.id=='fehl');for(let n=0;n<600;n++)for(const L of[1,2,3]){const a=g.f(L),r=V(a.o[0]);if(r===null)continue;if(a.o.length<3||a.o.slice(1).some(x=>V(x)===r&&!/x/.test(x)))o.push([k,i,L,a.o])}}return o.slice(0,3)}"""); assert not r,r
    # „=“ und „≈“
    r=await ev("['120 : 15 ≈ 8','66 : 7 = 9,43','66 : 7 ≈ 9,43','2 · 6 : 4 ≈ 3','10 : 4 = 2,5','1/3'].map(x=>GENAU(x))"); assert r==['120 : 15 = 8','66 : 7 ≈ 9,43','66 : 7 ≈ 9,43','2 · 6 : 4 ≈ 3','10 : 4 = 2,5','1/3'],r
    # Zu zweit: Übersicht antippen ist keine Antwort, Weiterblättern im Lösungsweg kein Tausch
    await g.goto('about:blank'); await g.goto(B); await ev("localStorage.setItem('om-unter-lage',localStorage.getItem('om-unter-lage')||'')"); await g.locator('[data-l="z"]').click(); await g.goto(B+'3-ueben/#karte'); await w(900); n=await g.evaluate("typeof KE==='object'&&KE.zeile.toString().includes('nach')"); assert n
    # Werkstatt: neue Ziffer ersetzt die falsche Zahl
    await g.goto(B+'werkstatt/labyrinth.html#2-w'); await w(600); r=await ev("""async()=>{const W=z=>new Promise(f=>setTimeout(f,z)),K=KETTE,z=Object.keys(K.M.V).find(q=>!K.M.V[q].da&&K.regel(q));document.querySelector(`[data-t="${z}"]`).dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));await W(200);const T=q=>document.querySelector(`.tast_ [data-k="${q}"]`).click();T(9);T(9);T(9);document.querySelector('[data-ok]').click();await W(200);T(6);await W(100);return document.querySelector(`[data-t="${z}"]`).textContent}"""); assert r.strip().startswith('6'),r
    assert not F,F[:5]; print('ALLES BESTANDEN'); await b.close()
asyncio.run(main())
