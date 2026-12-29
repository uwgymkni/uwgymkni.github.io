# Zieht in allen 20 Stationen von hand.js wirklich mit dem Finger und prüft „Noch eine!“: python3 hand_test.py http://127.0.0.1:8791 [Bilderordner]
import asyncio,sys
from playwright.async_api import async_playwright
B=sys.argv[1]; BILD=sys.argv[2] if len(sys.argv)>2 else None
# Station: [(Zustand vorher, [(Griff, Ziel im Bild, Punkt am Griff)], Prüfung danach)]
F={2:{'1-2':[({},[('hb:0',(430,60))],'s.z==1')],
 '5-1':[({'N':5},[('hb:0',(675,200))],'s.l==0'),({'N':6},[('hb:0',(675,200))],'s.l==1')],
 '6-1':[({},[('ecke:0',(450,470)),('ecke:1',(470,480)),('ecke:2',(430,460))],'s.e==1')],
 '6-2':[({'a':7,'b':4,'c':9,'l':0,'_f':None},[('stab:0','T0'),('stab:1','T1')],'s.l==1&&s.ok'),({'a':3,'b':3,'c':9,'l':0,'_f':None},[('stab:0',(800,440)),('stab:1',(100,440))],'s.l==1&&!s.ok')],
 '9-2':[({'v':3},[('stk:0',(336,0),'rel')],'s.t==1'),({'v':-3},[('stk:0',(-336,0),'rel')],'s.t==1'),({'v':3,'t':0},[('stk:0',(100,-60),'rel')],'s.t==0&&s._o[0]>90')],
 '9-3':[({},[('hb:0','B0')],'s.t==1')],'9-4':[({},[('hb:0','B0')],'s.t==1'),({'m':1,'t':0},[('hb:0','B0')],'s.t==1')],
 '11-1':[({},[('bl:3',(557,300)),('bl:3',(117,300)),('bl:1',(557,300)),('bl:5',(777,300))],'s.t==1')]},
3:{'3-2':[({},[('kk:0',(-120,0),'rel')],'s.z==1'),({'r':'d','m':6,'n':4},[('str:0',(560,200))],'s.z==1'),({'r':'p','m':3,'n':4},[('hb:0','B0')],'s.z==1'),({'r':'q','n':3},[('hb:0','B0')],'s.z==1')],
 '4-3':[({},[('hb:0',(560,20))],'s.a==1')],'6-1':[({'f':f},[('hb:0','B0')],'s.z==1') for f in (1,2,3)],
 '6-2':[({},[('strf:0',(180,300)),('strf:0',(180,300))],'s.z==1'),({'k':8,'z':0},[('strf:0',(180,300)),('strf:1',(330,120))],'s.z==0&&s._u==0')],
 '7-1':[({'f':'p'},[('stk:0',(6*34,0),'rel')],'s.z==1')]+[({'f':f,'z':0},[('hb:0','B0')],'s.z==1') for f in 'dtx'],
 '13-4':[({},[('gi:0',(450,220))]*3,'s.n==3'),({'v':'w'},[('hb:0',(480,380))],'s.z==1')]},
4:{'2-1':[({},[('dr:1',(0,4*500/7),'rel'),('dr:2',(-4*500/7,-3*500/7),'rel'),('dr:3',(3*500/7,0),'rel')],'s.u==1')],
 '3-1':[({},[('hb:0','B0')],'s.t==1')],'3-2':[({},[('hb:0','B0')],'s.u==1')],'10-1':[({},[('hb:0','B0')],'s.u==1')],'10-2':[({},[('gi:0',(215,400))]*3,'s.n==3')],'10-3':[({},[('hb:0','B0')],'s.f==1')]}}
CLI="p=>{const s=document.querySelector('.buehne svg'),m=s.getScreenCTM();return[p[0]*m.a+m.e,p[1]*m.d+m.f]}"
async def griff(pg,n):  # Mitte des Griffs am Bildschirm, bei Flächen ein Punkt, der sicher trifft
    return await pg.evaluate("""n=>{const g=document.querySelector(`.buehne [data-h="${n}"]`);if(!g)return null;const b=g.getBoundingClientRect();for(const[a,c]of[[.5,.5],[.35,.65],[.65,.65],[.3,.8],[.7,.35],[.3,.35],[.85,.85],[.2,.9],[.5,.25],[.5,.8]]){const x=b.x+b.width*a,y=b.y+b.height*c,e=document.elementFromPoint(x,y);if(e&&e.closest('[data-h]')===g)return[x,y]}
      for(let i=1;i<20;i++)for(let j=1;j<20;j++){const x=b.x+b.width*i/20,y=b.y+b.height*j/20,e=document.elementFromPoint(x,y);if(e&&e.closest('[data-h]')===g)return[x,y]}return null}""",n)
async def zieh(pg,n,ziel,art=''):
    a=await griff(pg,n); assert a,('kein Griff',n); bahn=None
    if ziel=='B0': bahn=await pg.evaluate("()=>[...document.querySelectorAll('.buehne svg polyline')].find(p=>p.getAttribute('style')?.includes('2 11')).getAttribute('points').split(' ').map(q=>q.split(',').map(Number))")
    elif ziel in('T0','T1'): ziel=await pg.evaluate("()=>{const{a,b,c}=bu.s,w=Math.acos((b*b+c*c-a*a)/(2*b*c));return[450-c*20+b*40*Math.cos(w),440-b*40*Math.sin(w)]}")
    if art=='rel': m=await pg.evaluate("()=>document.querySelector('.buehne svg').getScreenCTM().a"); Q=[[a[0]+ziel[0]*m,a[1]+ziel[1]*m]]
    else: Q=[await pg.evaluate(CLI,q) for q in (bahn or [ziel])]
    await pg.mouse.move(*a); await pg.mouse.down()
    for q in Q: await pg.mouse.move(*q,steps=1 if bahn else 14)
    return Q[-1]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); c=await b.new_context(viewport={'width':1180,'height':746}); fehler=[]; c.on('weberror',lambda e:fehler.append(str(e.error)[:200]))
    await c.add_init_script("for(const k of ['om-koloss-2-v2','om-elster-3-v1','om-hotel-4-v1'])try{if(!localStorage[k])localStorage[k]='{\"film\":1}'}catch(e){}"); pg=await c.new_page()
    async def auf(k,q): await pg.goto('about:blank'); await pg.goto(f'{B}/unterstufe/{k}-lernen/#station-{q}'+('-p' if k>2 else '')); await pg.wait_for_function("typeof bu!=='undefined'&&bu&&bu._hand&&SC[0].tipp"); await pg.wait_for_timeout(150); await pg.evaluate("()=>{const b=document.querySelector('[data-ohne]');b&&b.click()}")
    n=0
    for k,S in F.items():
      for q,faelle in S.items():
        for vor,zuege,soll in faelle:
          await auf(k,q); await pg.evaluate("z=>{Object.assign(bu.s,z);bu.redraw();bu.commit()}",vor); await pg.wait_for_timeout(60)
          for i,z in enumerate(zuege):
            await zieh(pg,*z)
            if BILD and i==len(zuege)//2: await pg.locator('.buehne').screenshot(path=f'{BILD}/{k}_{q}_{n}.png')
            await pg.mouse.up(); await pg.wait_for_timeout(1050 if z[0]=='gi:0' else 380)
          ok=await pg.evaluate("t=>{const s=bu.s;return[!!eval(t),JSON.stringify(s)]}",soll); assert ok[0],(k,q,vor,soll,ok[1]); n+=1; assert not fehler,(k,q,fehler)
    # Der Knopf schließt den Auftrag jetzt auch ab, sobald die Bewegung zu Ende ist
    for k,q in ((2,'6-1'),(4,'2-1')):
      await auf(k,q); await pg.locator('.bar [data-b]').last.click(); await pg.wait_for_timeout(3600); t=await pg.locator('.auf').inner_text(); assert ('✓' in t) if k==2 else ('Nächster Auftrag' in t),(k,t)
    # „Noch eine!“: geschafft, zweite Lösung erkannt, dieselbe zählt nicht doppelt, Weiter führt zum nächsten Auftrag
    await auf(3,'7-2'); 
    await auf(2,'9-2'); await pg.evaluate("bu.s.v=3;bu.redraw();bu.commit()"); await pg.wait_for_timeout(80); assert 'Findest du noch eine' in await pg.locator('.us-noch').inner_text()
    await pg.evaluate("bu.commit()"); await pg.wait_for_timeout(80); assert 'Findest du noch eine' in await pg.locator('.us-noch').inner_text(); await pg.evaluate("bu.s.v=4;bu.redraw();bu.commit()"); await pg.wait_for_timeout(80); assert 'Noch eine!' in await pg.locator('.us-noch').inner_text()
    await pg.locator('.us-noch .btn').click(); await pg.wait_for_timeout(1600); assert '✓' in await pg.locator('.auf').inner_text() and await pg.locator('.us-noch').count()==0
    # Im ganzen Modul: Jeder Auftrag aus der Liste gibt es, und Lehrkräfte werden nicht gefragt
    for k,q,j in ((3,'7-1','bu.s.f="d",bu.s.a=8,bu.s.h=6,bu.s.z=1'),(4,'9-2',None)):
      await auf(k,q)
      if j: await pg.evaluate(j+';bu.redraw();bu.commit()'); await pg.wait_for_timeout(80); assert await pg.locator('.us-noch').is_visible(); BILD and await pg.screenshot(path=f'{BILD}/noch{k}.png'); await pg.locator('.us-noch .btn').click(); await pg.wait_for_timeout(1900); assert 'Auftrag 2 von' in await pg.locator('.auf').inner_text()
    assert not fehler,fehler; print(n,'Züge in 20 Stationen, Knopf und „Noch eine!“ in Ordnung'); await b.close()
asyncio.run(main())
