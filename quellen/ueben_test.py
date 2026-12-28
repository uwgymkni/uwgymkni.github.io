# Prüft ueben.js in den Übungsmodulen 3 und 4: alle Bilder zu falschen Antworten in Massen, das Mischen und einmal die echte Bedienung: python3 ueben_test.py http://127.0.0.1:8791 [Aufgaben je Art]
import asyncio,sys
from playwright.async_api import async_playwright
B=sys.argv[1]+'/unterstufe/'; N=int(sys.argv[2]) if len(sys.argv)>2 else 25; KEY={'3-ueben':'om-licht-3-v1','4-ueben':'om-bergwerk-4-v1'}
MASSE=r"""(N)=>{const {bild}=__ueben,F=[],B={};window.__antF=t=>F.push(t);
 for(const g of new Set([...UEB,...GEN]))for(let i=0;i<N;i++){const L=1+i%3;let a;try{a=voll(g.f(L))}catch(e){F.push('Generator '+g.k+g.id+e.message);continue}
  if(!a.f||a.teile)continue;const id=g.k+'.'+g.i+'.'+g.id,f=a.f[0],W=[];if(a.f.length>1&&a.f.some(x=>x.te))continue;
  if(a.f.some(x=>x.te)){for(const x of(f.x||[]))W.push({v:null,t:[[f,x[0].replace(/ /g,'')]]});W.push({v:null,t:[[f,'2x']]})}
  else if(a.f.length>1)W.push({v:a.f.map(x=>({v:Z(x.v+1)})),t:[]});
  else if(f.b)for(const q of[[f.b[0]+1,f.b[1]],[-f.b[0],f.b[1]],[f.b[1],Math.max(1,Math.abs(f.b[0]))],[1,2],[3,1]])W.push({v:[{z:Z(q[0]),n:String(q[1])}],t:[]});
  else for(const v of[...(a.x||[]).filter(x=>!Array.isArray(x[0])).map(x=>x[0]),f.v+1,f.v-1,f.v*2,f.v/2,-f.v,f.v*10,f.v/10,0,1,100])W.push({v:[{v:Z(v)}],t:[]});
  for(const w of W){if(!w.t.length&&pruefe({f:a.f,x:[]},w.v)[0]===true)continue;const b=bild(a,w);if(!b)continue;B[id]=1;
   for(const u of[0,.4,1])if(/NaN|undefined|Infinity/.test(b[1](u))){F.push(id+' u='+u+' '+JSON.stringify(w));break}
   if(/NaN|undefined|Infinity|<b><\/b>/.test(b[2]))F.push(id+' Text '+b[2])}}
 return[F.slice(0,20),Object.keys(B).length]}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for m in KEY:
      c=await b.new_context(viewport={'width':1180,'height':820},has_touch=True); fehler=[]; c.on('weberror',lambda e:fehler.append(str(e.error)[:200])); g=await c.new_page()
      await g.goto(B+m+'/'); await g.wait_for_function('window.__ueben',timeout=20000); F,n=await g.evaluate(MASSE,N); assert not F,F; assert n>=50,(m,n)
      # Zwei von sechs Aufgaben stammen aus anderen Stationen, in der ersten Stufe keine
      await g.evaluate("k=>{const st={};for(const s of STA)if(s.k<8)st[s.k+'.'+s.i]={l:[1,1,0],r:2,n:12,ok:9,e:8,tp:0,w:0,d:20000+s.k};localStorage.setItem(k,JSON.stringify({...D,st,film:1}))}",KEY[m])
      for z,fremd in (('ue-3-1-2',2),('ue-3-1-1',0)):
        await g.goto('about:blank'); await g.goto(B+m+'/#'+z); await g.wait_for_function('window.__ueben&&__ueben.akt()',timeout=20000); await g.wait_for_timeout(300)
        n2=0
        for _ in range(6):
          n2+=await g.evaluate("()=>{const x=__ueben.akt().a._g;return x.k+'.'+x.i!=='3.1'}"); await g.evaluate("()=>{const A=__ueben.akt(),v=document.querySelector('.view');if(v._t)v._t().c.loes();A.K.fertig()}"); await g.wait_for_timeout(120); q=g.locator('.ablage [data-u=next]')
          if await q.count(): await q.click(); await g.wait_for_timeout(150)
        assert n2==fremd,(m,z,n2)
      # Falsch antworten, Bild ansehen, schließen
      ok=0; weiter="()=>{const A=__ueben.akt(),v=document.querySelector('.view');if(v._t)v._t().c.loes();A.K.fertig()}"
      for i in range(36):
        if i%6==0: await g.goto('about:blank'); await g.goto(B+m+'/#ue-5-1-2'); await g.wait_for_function('window.__ueben&&__ueben.akt()',timeout=20000)
        await g.wait_for_timeout(200); w=await g.evaluate("()=>{const a=__ueben.akt().a,f=a.f;return f&&!a.teile&&f.length===1&&!f[0].te&&!f[0].b&&__ueben.bild(a,{v:[{v:Z(f[0].v+1)}],t:[]})?f[0].v+1:null}")
        if w is None: await g.evaluate(weiter); await g.wait_for_timeout(120); q=g.locator('.ablage [data-u=next]'); await q.click() if await q.count() else None; continue
        for z in str(w).replace('.',',').replace('-','−'): await g.evaluate("c=>[...document.querySelectorAll('.ablage [data-t]')].find(b=>b.dataset.t===c)?.click()",z)
        await g.click('.ablage [data-u=pr]'); await g.wait_for_timeout(200); k=g.locator('.us-zeig')
        if await k.count(): await k.click(); await g.wait_for_timeout(300); assert await g.locator('.us-ant svg').count(); await g.locator('.ovl [data-a=zu]').first.click(); ok=1; break
        await g.evaluate(weiter); await g.wait_for_timeout(120); q=g.locator('.ablage [data-u=next]'); await q.click() if await q.count() else None
      assert ok,(m,'Knopf „Zeig mir meine Antwort“ nie gefunden'); print(m,'Bilder für',n,'Aufgabenarten'); assert not fehler,fehler; await c.close()
    print('Üben in Ordnung'); await b.close()
asyncio.run(main())
