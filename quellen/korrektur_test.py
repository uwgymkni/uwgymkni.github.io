# „Punkt oder kein Punkt?“: jede Aufgabe einmal durchspielen, teils richtig, teils falsch. Aufruf: python3 korrektur_test.py 1180x748 (Seiten unter http://127.0.0.1:8794)
import sys
from playwright.sync_api import sync_playwright
B,H=map(int,sys.argv[1].split('x'))
with sync_playwright() as pw:
    b=pw.chromium.launch(); c=b.new_context(viewport={'width':B,'height':H},has_touch=True,is_mobile=B<900,reduced_motion='reduce'); pg=c.new_page(); f=[]
    pg.on('pageerror',lambda e:f.append('E '+str(e)[:300])); pg.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and f.append('K '+m.text[:200]))
    pg.goto('http://127.0.0.1:8794/heute/#korrigieren'); pg.wait_for_timeout(700)
    ids=pg.evaluate("()=>KORREKTUR.map(q=>q.id)"); ueb=0
    M=lambda:pg.evaluate("()=>{const w=document.querySelector('#w'),r=document.querySelector('#r'),l=document.querySelector('#l');const e=[...r.querySelectorAll('.gr')].pop()||r.lastElementChild;const q=e.getBoundingClientRect();return {roll:w.scrollHeight-w.clientHeight,breit:document.documentElement.scrollWidth-innerWidth,letzter:Math.round(q.bottom),h:innerHeight}}")
    for n,k in enumerate(ids):
        pg.goto('about:blank'); pg.goto(f'http://127.0.0.1:8794/heute/#korrigieren/{k}'); pg.wait_for_timeout(350); mr=0
        for a in range(4):
            t=pg.locator('.heft .hand').inner_text().replace('\u00a0',' '); p=pg.evaluate("([k,t])=>KORREKTUR.find(q=>q.id===k).a.find(x=>x[0]===t)[1]",[k,t]); z=p if (a+n)%3 else 1-p
            pg.locator('.pz').nth(z).tap(); pg.wait_for_timeout(60)
            if z==0 and p==0:
                pg.locator('#r .op button').nth((a+n)%3).tap(); pg.wait_for_timeout(60)
            m=M(); mr=max(mr,m['roll'])
            if m['breit']>0: f.append(f'{k} breit {m}')
            pg.locator('#r .gr').last.tap(); pg.wait_for_timeout(120)
        print(k,'größtes Rollen',mr,'| Übersicht',M(),'|',pg.locator('#r h2').first.inner_text())
    print(f); b.close()
