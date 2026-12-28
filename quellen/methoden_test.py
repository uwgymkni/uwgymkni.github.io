"""Prüft die Werkstatt-Seiten rechnerisch und spielt sie durch: Immer–manchmal–nie, Blickschule, Eins ändert sich, Rätsel, Diagramm ohne Namen, Punktemaschine.
Aufruf: python3 methoden_test.py http://127.0.0.1:8791/unterstufe/ [Teil ...] (braucht playwright). Teile: immer eins dazu blick namenlos punkte raetsel schnell"""
import asyncio, re, sys
from playwright.async_api import async_playwright

BASIS = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8791/unterstufe/'
TEILE = sys.argv[2:]
fehler, los = [], []
def teil(f): los.append(f); return f
def ok(b, t):
    if not b: fehler.append(t); print('FEHLER', t)

async def seite(b, w=1180, h=820, ruhig='reduce'):
    c = await b.new_context(viewport={'width': w, 'height': h}, reduced_motion=ruhig, service_workers='block')
    g = await c.new_page(); g.set_default_timeout(6000)
    g.on('pageerror', lambda e: ok(False, f'{g.url}: {e}'))
    g.on('console', lambda m: m.type == 'error' and ok(False, f'{g.url}: {m.text}'))
    return g
async def auf(g, a):
    await g.goto('about:blank'); await g.goto(BASIS + 'werkstatt/' + a); await g.wait_for_function("document.querySelector('main').children.length>0")

@teil
async def immer(b):
    """Jede Reglerstellung: Passt „immer, manchmal, nie“ zu ok()? Dann jede Behauptung allein und mit der Klasse bis zum Schluss"""
    g = await seite(b); n = 0
    for k in range(1, 5):
        await auf(g, f'immer.html#{k}')
        L = await g.evaluate("""k=>IMMER[k].map(a=>{const W=a.F.map(([f,,x,y,s])=>{const r=[];for(let i=0;x+i*s<=y+1e-9;i++)r.push(rd(x+i*s,2));return r});let F=[[]];for(const w of W)F=F.flatMap(q=>w.map(x=>[...q,x]));
          const z=[0,0,0],B=[null,null],bad=[];for(const q of F){const v={};a.F.forEach((f,i)=>v[f[0]]=q[i]);const o=a.ok(v),t=a.t(v),s=a.bild(v);if(/NaN|undefined|Infinity/.test(t+s))bad.push(q.join());if(typeof o=='string')z[2]++;else{z[o?0:1]++;const j=o?0:1;B[j]=B[j]||[];if(B[j].length<4)B[j].push(q)}}
          return{s:a.s,r:a.r,z,B,bad:bad.slice(0,3),o:a.g.o.length,n:a.g.n.length,start:a.F.every(([f,,x,y,s,w])=>w>=x&&w<=y),h:a.hilf||''}})""", k)
        for i, a in enumerate(L):
            j, x, _ = a['z']; r = 0 if not x else 2 if not j else 1; n += 1
            ok(r == a['r'], f"Immer {k}.{i + 1} „{a['s']}“: hinterlegt {a['r']}, gerechnet {r} {a['z']}")
            ok(not a['bad'], f"Immer {k}.{i + 1}: kaputtes Bild bei {a['bad']}")
            ok(a['o'] == a['n'] == 3 and a['start'] and (a['r'] != 1 or a['h']), f'Immer {k}.{i + 1}: Begründung, Anfangswert oder Tipp fehlt')
            for klasse in (0, 1):
                await g.click(f'[data-kl="{klasse}"]'); await g.click(f'[data-n="{i}"]')
                if klasse: await g.click('text=Ausprobieren')
                else: await g.click('[data-u="0"]')
                faelle = [(q, 0) for q in a['B'][0] or []][:2] + [(q, 1) for q in a['B'][1] or []][:2]
                if len(faelle) < 3: faelle = [(q, s) for s in (0, 1) for q in a['B'][s] or []][:4]
                for q, s in faelle:
                    await g.evaluate("""q=>document.querySelectorAll('.regler input').forEach((e,i)=>{e.value=q[i];e.dispatchEvent(new Event('input'))})""", q)
                    await g.click(f'[data-f="{1 - s}"]'); ok(await g.locator('.spr.nein').count() == 1, f'Immer {k}.{i + 1}: falsches Einordnen wird nicht gemeldet')
                    await g.click(f'[data-f="{s}"]'); ok(await g.locator('.spr.ja').count() == 1, f'Immer {k}.{i + 1}: Fall {q} nicht angenommen')
                if klasse: await g.click('text=Noch einmal abstimmen'); await g.click('text=Auflösen'); ok(await g.locator('.stimmen .r').count() == 1, 'Auflösung fehlt'); await g.click('text=Warum?')
                else:
                    f = (a['r'] + 1) % 3; await g.click(f'[data-u="{f}"]'); ok(await g.locator('.spr.nein').count() == 1, f'Immer {k}.{i + 1}: falsches Urteil geht durch')
                    await g.click(f"[data-u=\"{a['r']}\"]")
                await g.click('text=Antworten ansehen')
                for w in (1, 2, 0): await g.click(f'.kart[data-i="{w}"]'); ok(await g.locator('.spr.ja' if not w else '.spr.nein').count() == 1, f'Immer {k}.{i + 1}: Antwort {w}')
                ok(await g.locator(f".pkt .u{a['r']}").count() >= 1, 'Punkt in der Leiste fehlt')
        await g.click('text=Zum Überblick'); ok(await g.locator('.drei li').count() == len(L), f'Überblick {k} unvollständig')
        await g.click('text=Von vorne'); ok(await g.locator('.pkt .u0,.pkt .u1,.pkt .u2').count() == 0, 'Von vorne räumt nicht auf')
    print('Immer, manchmal, nie:', n, 'Behauptungen')

RECHNE = r"""t=>{const s=t.replace(/[{}]/g,'').replace(/\[([^\/\]]+)\/([^\]]+)\]/g,'($1/$2)');const g=u=>{u=u.replace(/(\d+) % von (\d+)/,'($1/100)*$2').replace(/(\([^)]*\)) von (\d+)/,'$1*$2').replace(/−/g,'-').replace(/·/g,'*').replace(/:/g,'/').replace(/(\d),(\d)/g,'$1.$2').replace(/√(\(|[\d.]+)/g,(m,q)=>q=='('?'Math.sqrt(':`Math.sqrt(${q})`).replace(/⁴/g,'**4').replace(/³/g,'**3').replace(/²/g,'**2').replace(/(^|[^\d)])-(\d+)\*\*(\d)/g,'$1-1*($2**$3)');return Function('return '+u)()};
  let m;if(m=s.match(/^ggT\((\d+), (\d+)\)$/)){let[a,b]=[+m[1],+m[2]];while(b)[a,b]=[b,a%b];return a}
  if(/x.*=/.test(s)&&!/^y|und|^x =/.test(s)){const[l,r]=s.split('='),f=x=>{const e=q=>g(q.replace(/(\d)x/g,'$1*('+x+')').replace(/x/g,'('+x+')'));return e(l)-e(r)};return -f(0)/(f(1)-f(0))}
  if(m=s.match(/^x = (.+)$/)){const x=g(m[1]);return x*x-2*x}
  if(m=s.match(/^y = (.+)$/))return g(m[1].replace(/(\d|\))x/g,'$1*3').replace(/x/g,'3'));
  if(m=s.match(/Grundseite (\d+), Höhe (\d+)/))return m[1]*m[2]/2;if(m=s.match(/([\d,]+) cm lang, ([\d,]+) cm breit/))return g(m[1])*g(m[2]);if(m=s.match(/Katheten (\d+) und (\d+)/))return Math.hypot(m[1],m[2]);
  if(m=s.match(/Länge mal (.+), Breite mal (.+)/))return 6*g(m[1])*g(m[2]);if(m=s.match(/(Fläche|Umfang), r = ([\d,]+)/)){const r=g(m[2]);return m[1]=='Fläche'?r*r:2*r}
  if(m=s.match(/(Zylinder|Kegel), r = (\d+), h = (\d+)/))return m[2]*m[2]*m[3]/(m[1]=='Kegel'?3:1);
  if(/^200 €/.test(s)){let p=200;for(const[,v,q]of s.matchAll(/dann ([+−]) (\d+) %/g))p*=1+(v=='+'?1:-1)*q/100;return p}
  if(/ und /.test(s)){const[a,b]=s.split(' und ').map(t=>t.match(/^(2?)x \+ \1y = (\d+)$/)?[1,t.match(/= (\d+)/)[1]/(t[0]=='2'?2:1)]:[-1,+t.match(/(\d+)$/)[1]]);return(a[1]+b[1])/2}
  return g(s)}"""

@teil
async def eins(b):
    """Rechnet jede Aufgabe unabhängig nach und spielt jede Reihe durch, einmal mit falscher und einmal mit richtiger Erwartung"""
    g = await seite(b); n = 0
    for k in range(1, 5):
        await auf(g, f'eins.html#{k}')
        L = await g.evaluate(f"EINS[{k}]" + ".map(r=>({t:r.t,z:r.z,ax:r.ax,s:r.s,f:r.f,e:r.e,L:r.L,b:r.b?r.L.map((_,i)=>r.b(i)):[]}))")
        for i, r in enumerate(L):
            ok(len(r['f']) == 2 and r['e'] and len(set([r['s'], *r['f']])) == 3 and all(len(q) == (3 if j else 2) for j, q in enumerate(r['L'])), f"Eins {k}.{i + 1}: unvollständig")
            ok(not any('NaN' in q or 'undefined' in q for q in r['b']), f'Eins {k}.{i + 1}: kaputtes Bild')
            for j, q in enumerate(r['L']):
                n += 1; e = await g.evaluate(f't=>({RECHNE})(t)', q[0]); ok(abs(e - q[1]) < 1e-9, f"Eins {k}.{i + 1}: {q[0]} = {e}, hinterlegt {q[1]}")
                ok(r['ax'][0] <= q[1] <= r['ax'][1], f"Eins {k}.{i + 1}: {q[1]} liegt neben dem Zahlenstrahl"); ok((j > 0) == ('{' in q[0]), f"Eins {k}.{i + 1}: {q[0]} ohne Markierung")
            await g.click(f'[data-n="{i}"]')
            for j, q in enumerate(r['L']):
                if j: await g.focus('[data-h="f"]'); await g.keyboard.press('ArrowRight' if j % 2 else 'ArrowLeft'); await g.click('[data-sch]')
                async def tipp(v):
                    for c in (await g.evaluate('v=>Z(v,4)', v)).replace('\u2009', ''): await g.click(f'.tasten [data-k="{c}"]')
                if j == 1: await tipp(9 if q[1] != 9 else 8); await g.click('[data-ok]'); ok(await g.locator('.spr.nein').count() == 1, 'falsche Zahl geht durch'); await g.click('[data-ok]')
                await tipp(q[1]); await g.click('[data-ok]'); await g.wait_for_selector('.feld.r'); await g.wait_for_timeout(40); await g.click('[data-ok]')
            ok(await g.locator('.rueck li').count() == len(r['L']), 'Rückblick unvollständig'); await g.click(f'.kart:has-text("{r["f"][0]}")'); ok(await g.locator('.spr.nein').count() == 1, 'falscher Satz geht durch')
            await g.click(f'.kart:has-text("{r["s"]}")'); ok(await g.locator('.spr.ja').count() == 1, f'Eins {k}.{i + 1}: Schluss fehlt')
        ok(await g.locator('.pkt .u0').count() == len(L), 'Leiste nicht voll'); await g.click('text=Noch einmal von vorne'); ok(await g.locator('.pkt .u0').count() == 0, 'von vorne räumt nicht auf')
    print('Eins ändert sich:', n, 'Aufgaben')

@teil
async def dazu(b):
    """Verweise von den Stationen: Jede Station gibt es, jede Adresse führt zur richtigen Aufgabe, und nichts aus der Werkstatt bleibt ohne Verweis"""
    g = await seite(b); n = 0
    await auf(g, 'immer.html#1'); await g.add_script_tag(url=BASIS + 'stationen.js'); await g.add_script_tag(url=BASIS + 'klasse1-liste.js'); await g.add_script_tag(url=BASIS + 'dazu.js')
    for f in ('eins', 'blick', 'namenlos', 'punkte'): await g.add_script_tag(url=BASIS + f'werkstatt/{f}.js')
    T = await g.evaluate("({DAZU,ST:Object.fromEntries([1,2,3,4].map(k=>[k,k<2?Object.values(KL1L).map(x=>x[0]):Object.keys(STATIONEN[k])])),D:Object.fromEntries([1,2,3,4].map(k=>[k,{immer:IMMER[k].map(a=>a.z),eins:EINS[k].map(a=>a.z),blick:BLICK[k].map(a=>a.z),namenlos:NAMEN[k].map(a=>a.z),punkte:PUNKTE[k].map(a=>a[1]).filter(Boolean)}]))})")
    for k in '1234':
        for art, Z in T['D'][k].items():
            ok(not set(Z) - set(T['ST'][k]), f'{art} {k}: Stationen gibt es nicht: {set(Z) - set(T["ST"][k])}')
            V = {z for z, w in T['DAZU'][k].items() if art in w.split()}; ok(V == set(Z), f'Verweise auf {art} in der {k}. Klasse: fehlen {set(Z) - V}, zu viel {V - set(Z)}')
        ok(not set(T['DAZU'][k]) - set(T['ST'][k]), f'Verweis von einer Station, die es nicht gibt: {k} {set(T["DAZU"][k]) - set(T["ST"][k])}')
        for z, w in T['DAZU'][k].items():
            for x in w.split():
                a = await g.evaluate('([k,z,x])=>omDazu.adr(k,z,x,false)', [int(k), z, x]); n += 1
                if a.startswith('/unterstufe/wabensaal'): continue
                h = await b.new_page(); h.on('pageerror', lambda e: ok(False, f'{a}: {e}')); await h.goto(BASIS.replace('/unterstufe/', '') + a); await h.wait_for_function("document.querySelector('main').children.length>0"); art = x.split(':')[0]
                r = await h.evaluate("""([k,z,art])=>{const on=(q,a)=>{const i=[...document.querySelectorAll(q)].findIndex(b=>b.classList.contains('on'));return a[i]};return art=='immer'?on('.pkt button',IMMER[k]).z==z:art=='eins'?on('.pkt button',EINS[k]).z==z:art=='namenlos'?on('.pkt button',NAMEN[k]).z==z:art=='punkte'?on('.sw button',PUNKTE[k])[1]==z:art=='blick'?document.querySelector('.wab span').textContent==BLICK[k].find(q=>q.z==z).t:true}""", [int(k), z, art])
                ok(r, f'{a} öffnet etwas anderes'); await h.close()
    print('Verweise:', n)

def faltet(P):
    """Lässt sich das Netz zu einem Würfel falten? Rollt den Würfel über die Quadrate und schaut, ob jede Seite genau einmal unten liegt"""
    P = {tuple(q) for q in P}; start = next(iter(P)); wo, off = {start: (0, 1, 2, 3, 4, 5)}, [start]  # unten, oben, links, rechts, vorne, hinten
    while off:
        x, y = off.pop(); u, o, l, r, v, h = wo[(x, y)]
        for d, n in (((1, 0), (r, l, u, o, v, h)), ((-1, 0), (l, r, o, u, v, h)), ((0, 1), (v, h, l, r, o, u)), ((0, -1), (h, v, l, r, u, o))):
            q = (x + d[0], y + d[1])
            if q in P and q not in wo: wo[q] = n; off.append(q)
    return len(wo) == 6 and len({w[0] for w in wo.values()}) == 6

@teil
async def blick(b):
    """Blickschule: jede Reihe hundertmal erzeugen und nachrechnen, was sich nachrechnen lässt, dann je Klasse einen Durchgang spielen"""
    g = await seite(b); n = 0
    def rechne(t, x=1.7): return eval(re.sub(r'(\d)(?=[a-z(])', r'\1*', re.sub(r'<sup>(\d+)</sup>', r'**\1', t).replace('²', '**2').replace('³', '**3').replace('−', '-').replace('·', '*').replace(':', '/').replace(',', '.').replace('π', '3.14159')), {'x': x, 'a': x, 'y': x})
    for k in range(1, 5):
        await auf(g, f'blick.html#{k}')
        for i, R in enumerate(await g.evaluate(f"BLICK[{k}].map(r=>({{z:r.z,t:r.t,L:Array.from({{length:100}},()=>{{const a=r.f();return{{...a,gross:0,g0:a.gross?a.gross(0):'',g1:a.gross?a.gross(1):''}}}})}}))")):
            wo = f"Blick {k}.{i + 1} „{R['t']}“"; T = lambda a: re.findall(r'<text[^>]*>([^<]*)</text>', a['g0'])
            for a in R['L']:
                n += 1; o, r = a['o'], a['r']; ok(len(set(o)) == len(o) in (2, 3) and 0 <= r < len(o) and a['erk'] and a['q'], f'{wo}: {o}'); ok(not re.search('NaN|undefined|Infinity', ''.join(o) + a['g0'] + a['g1'] + a['erk']), f'{wo}: kaputt')
                w = re.sub(r'</?div[^>]*>', '', a['g0'])
                if R['t'] == 'Wird das ein Würfel?': ok([faltet(q) for q in a['netze']] == [True, False, False], f"{wo}: {a['netze']}")
                if R['t'] == 'Was ist die Ziffer wert?': d = w.replace('<mark>', '*').replace('</mark>', ''); v = d.index('*'); ok(o[r] == (['Hunderter', 'Zehner', 'Einer'] + [None] + ['Zehntel', 'Hundertstel', 'Tausendstel'])[v if v < 3 else v], f'{wo}: {d} {o[r]}')
                if k == 2 and 'Hälfte' in R['t']: z, e = map(int, re.findall(r'<i>(\d+)</i>', a['g0'])[:2]); ok(r == (2 * z > e) - (2 * z < e) + 1, f'{wo}: {z}/{e} {o[r]}')
                if R['t'] == 'Wie hängt das zusammen?': y = [float(q.replace(',', '.')) for q in T(a) if re.match(r'[\d,]+$', q)][1::2]; ok(r == (0 if y[1] == 2 * y[0] and y[2] == 2 * y[1] else 1 if y[0] == 2 * y[1] and y[1] == 2 * y[2] else 2), f'{wo}: {y} {o[r]}')
                if R['t'] == 'Wie viel Prozent?': q = [list(map(float, m)) for m in re.findall(r'width="([\d.]+)" height="([\d.]+)"', a['g0'])]; ok(abs(100 * q[1][0] * q[1][1] / q[0][0] / q[0][1] - int(o[r].split()[0])) < .1, f'{wo}: {q} {o[r]}')
                if R['t'] == 'Plus oder minus?': ok((rechne(w) < 0) == (r == 1), f'{wo}: {w} {o[r]}')
                if R['t'] == 'Was passt zusammen?':
                    teile = lambda t: len({re.sub(r'^\d+', '', q) for q in re.split(r' [+−] ', t)}); ok([teile(q) == 1 for q in o] == [j == r for j in range(3)], f'{wo}: {o}')
                if R['t'] == 'Welche binomische Formel?': ok([abs(rechne(w) - rechne(re.sub(r'\)²', ')**2', q))) < 1e-9 for q in o] == [j == r for j in range(3)], f'{wo}: {w} {o}')
                if R['t'] == 'Was zuerst?' and '<i>' not in w:
                    l, x = w.split(' = '); f = o[r][2:]; ok(bool(re.search(r'x', x)) and f.replace('− ', '') in x.split(' + ')[0] or re.search(r'x [+−] \d+$|^\d+ \+', l) and int(re.findall(r'\d+', f)[0]) == int(re.search(r'(?:x [+−] )(\d+)$|^(\d+) \+', l).group(1) or re.search(r'^(\d+) \+', l).group(1)) and (f[0] == '+') == ('−' in l), f'{wo}: {w} {o[r]}')
                if R['t'] == 'Umfang oder Fläche?': q = next(q for q in T(a) if '=' in q); rad = int(q.split('= ')[1]) / (2 if q[0] == 'd' else 1); ok([abs(rechne(q) - 3.14159 * (rad ** 2 if 'Fläche' in a['q'] else 2 * rad)) < 1e-6 for q in o] == [j == r for j in range(3)], f'{wo}: {q} {o}')
                if R['t'] == 'Welche Gerade?':
                    x1, y1, x2, y2 = map(float, re.search(r'x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)" class="sb', a['g0']).groups()); m = -(y2 - y1) / (x2 - x1); d = (210 - y1) / 40 - m * (x1 - 360) / 40
                    t = re.sub(r'<span class="br"><i>1</i><i>2</i></span> ', '0,5', o[r]).split('= ')[1]; ok(abs(rechne(re.sub(r'(^|−)x', r'\g<1>1x', t), 0) - d) < .02 and abs(rechne(re.sub(r'(^|−)x', r'\g<1>1x', t), 1) - d - m) < .02, f'{wo}: {m} {d} {o[r]}')
        await g.evaluate("window.__R=[];for(const L of Object.values(BLICK))for(const r of L){const f=r.f;r.f=()=>{const a=f();__R.push(a.r);return a}}"); await g.evaluate('dispatchEvent(new Event("hashchange"))')
        for z in range(40):
            if await g.locator('.tafel.ende').count(): break
            r = await g.evaluate('__R.at(-1)'); falsch = z == 1; await g.click(f'.dreiw [data-i="{(r + 1) % 2 if falsch and r < 2 else 0 if falsch else r}"]')
            if falsch: ok(await g.locator('.spr.nein').count() == 1, 'Fehler ohne Erklärung'); await g.click('.eing .btn')
            else: await g.wait_for_timeout(940)
        ok(await g.locator('.tafel.ende').count() == 1, f'Blick {k}: Durchgang endet nicht'); await g.click('[data-nochmal]'); ok(await g.locator('.dreiw button').count() > 1, 'Noch einmal geht nicht')
    print('Blickschule:', n, 'Bilder')

async def tippe(g, v):
    for c in (await g.evaluate('v=>Z(v,4)', v)).replace('\u2009', ''): await g.click(f'.tasten [data-k="{c}"]')

@teil
async def namenlos(b):
    """Diagramme ohne Namen: Bei jeder Angabe fällt genau eine Geschichte weg, jeder Auftrag ist erreichbar und am Anfang nicht schon erfüllt"""
    g = await seite(b); n = 0
    for k in range(1, 5):
        await auf(g, f'namenlos.html#{k}')
        L = await g.evaluate(f"""NAMEN[{k}].map(D=>({{G:D.G,S:D.S.length,R:D.R.join(''),n:D.G[3][0],A:D.A.map(a=>{{let w=null,t=0;if(a.d){{const u=D.ab||D.x[0],o=D.bis||D.x[1],s=D.st||(D.x[1]-D.x[0])/60;for(const x of [...D.P,...Array.from({{length:Math.round((o-u)/s)+1}},(_,i)=>u+i*s)])if(a.ok(x)){{t++;w=w??x}}}}return{{...a,ok:0,d:!!a.d,w:a.d?w:a.w,t}}}})}}))""")
        for i, D in enumerate(L):
            n += 1; ok([q[1] for q in D['G']] == [1, 2, 3, 9] and all(q[2] for q in D['G'][:3]) and all(q[3] for q in D['G'][1:]) and D['S'] == 3 and set(D['R']) == set('xyn'), f'Namenlos {k}.{i + 1}: unvollständig')
            await g.click(f'[data-n="{i}"]'); await g.click('[data-g="2"]')
            for s in range(3):
                await g.wait_for_timeout(30); await g.click(f'[data-g="3"]'); ok(await g.locator('.spr.nein').count() == 1, f'Namenlos {k}.{i + 1}: falsche Geschichte fällt weg')
                await g.click(f'[data-g="{s}"]'); ok(await g.locator('.spr.ja').count() == 1 and await g.locator('.gesch .w').count() == s + 1, f'Namenlos {k}.{i + 1}: Schritt {s + 1}'); await g.click('.spr .btn')
            for j, a in enumerate(D['A']):
                if a['d']:
                    ok(a['t'] > 0, f'Namenlos {k}.{i + 1}: Auftrag {j + 1} nicht erreichbar'); ok(await g.evaluate(f"!NAMEN[{k}][{i}].A[{j}].ok(+document.querySelectorAll('.svgw text.tr')[0].textContent.replace(',','.'))"), f'Namenlos {k}.{i + 1}: Auftrag {j + 1} ist schon erfüllt')
                    P = await g.evaluate("""([k,i,x])=>{const D=NAMEN[k][i],q=document.querySelector('.svgw svg').getScreenCTM(),p=document.querySelector('[data-h=p] circle').getBoundingClientRect(),X=v=>(84+(v-D.x[0])/(D.x[1]-D.x[0])*500)*q.a+q.e;return[p.x+p.width/2,p.y+p.height/2,X(x)]}""", [k, i, a['w']])
                    await g.mouse.move(P[0], P[1]); await g.mouse.down(); await g.mouse.move((P[0] + P[2]) / 2, P[1], steps=3); await g.mouse.move(P[2], P[1], steps=3); await g.mouse.up()
                elif a.get('o'): ok(len(a['o']) == len(a['n']), 'Rückmeldung fehlt'); await g.click('.karten [data-i="1"]'); ok(await g.locator('.spr.nein').count() == 1, 'falsch geht durch'); await g.click('.karten [data-i="0"]')
                else: await tippe(g, a['w'] + 1); await g.click('[data-ok]'); ok(await g.locator('.spr.nein').count() == 1, 'falsche Zahl geht durch'); await tippe(g, a['w']); await g.click('[data-ok]')
                ok(await g.locator('.spr.ja').count() == 1, f'Namenlos {k}.{i + 1}: Auftrag {j + 1} nicht angenommen'); await g.click('.spr.ja .btn')
            ok('Dein erster Tipp' in await g.inner_text('.spr'), 'Schluss fehlt')
    print('Diagramme ohne Namen:', n)

@teil
async def schnell(b):
    """Mit laufenden Bewegungen sofort weitertippen: Die alte Bewegung darf die neue Aufgabe nicht verraten und keine Angabe blass lassen"""
    g = await seite(b, ruhig='no-preference')
    for k in range(1, 5):
        await auf(g, f'eins.html#{k}'); w = await g.evaluate(f'Z(EINS[{k}][0].L[0][1])')
        for c in w: await g.click(f'.tasten [data-k="{c}"]')
        await g.click('[data-ok]'); await g.click('.feld.r~[data-ok],.eing:has(.feld.r) [data-ok]'); await g.wait_for_timeout(900)
        ok(await g.locator('[data-sch]').count() == 1 and await g.locator('.svgw .tg').count() == 0, f'Eins {k}: Lösung steht schon beim Schätzen da')
        await auf(g, f'namenlos.html#{k}'); await g.click('[data-g="2"]')
        for s in range(3): await g.click(f'[data-g="{s}"]'); await g.click('.spr .btn')
        await g.wait_for_timeout(100); ok(await g.evaluate("[...document.querySelectorAll('.svgw g[opacity]')].every(q=>+q.getAttribute('opacity')===1)"), f'Namenlos {k}: blasse Angabe')
    print('Schnell weitergetippt')

ZIEL = {'komma': {0: (0, 1, 0), 1: (2, 0, 5), 2: (2, 3, 0), 3: (0, 7, 0)}, 'flaeche': {1: (0, 1, 0), 2: (0, 3, 40)}, 'raum': {1: (0, 1, 0), 2: (0, 2, 50)}, 'neuner': {0: (0, 2, 3), 2: (0, 4, 5)}, 'zwei': {0: (0, 0, 1, 0, 1), 2: (0, 1, 1, 0, 1), 3: (1, 0, 0, 0, 0)}}
@teil
async def punkte(b):
    """Punktemaschine: Knallen und Zerlegen ändern den Wert nie, jeder Auftrag ist lösbar"""
    g = await seite(b); n = 0
    stand = lambda: g.evaluate("[...document.querySelectorAll('.felder output')].map(o=>+o.textContent)")
    for k in range(1, 5):
        await auf(g, f'punkte.html#{k}'); P = await g.evaluate(f"PUNKTE[{k}].map(q=>({{m:q[0],...MASCH[q[0]],s:0,A:MASCH[q[0]].A.map(a=>({{...a,ok:0,d:!!a.d}}))}}))")
        for j, M in enumerate(P):
            await g.click(f'[data-j="{j}"]'); N = len(M['F']); wert = lambda q: round(sum(a * b for a, b in zip(q, M['v'])) * 100)
            for i, a in enumerate(M['A']):
                n += 1
                if a['d']:
                    z = ZIEL[M['m']][i]; q = await stand(); ok(q == (a.get('st') or [0] * N) and q != list(z), f"{M['t']} {i + 1}: Anfang {q}")
                    vorher = wert(q); knalle = 0
                    if i == (2 if M['m'] in ('flaeche', 'raum') else 0) or M['m'] == 'neuner' or a.get('st') and M['m'] in ('zwei',):  # alles ganz rechts hinein und knallen lassen
                        fehlt = (wert(z) - vorher) // round(M['v'][-1] * 100)
                        while fehlt or max((await stand())[1:]) >= M['b']:
                            q = await stand()
                            if await g.locator('[data-k_]').count(): w = wert(q); await g.locator('[data-k_]').last.click(); await g.wait_for_timeout(60); ok(wert(await stand()) == w, f"{M['t']}: Knall ändert den Wert"); knalle += 1; continue
                            s = max(x for x in (1, 10, 100) if x <= fehlt and x < M['b']); await g.click(f'[data-p="{N - 1}"][data-w="{s}"]'); fehlt -= s
                        ok(knalle > 0, f"{M['t']} {i + 1}: hat nicht geknallt")
                    else:
                        for f in range(N - 1):  # einmal zerlegen, der Wert bleibt
                            if (await stand())[f]: w = wert(await stand()); await g.click(f'[data-z="{f}"]'); await g.wait_for_timeout(60); ok(wert(await stand()) == w, f"{M['t']}: Zerlegen ändert den Wert"); break
                        for f in range(N):
                            while not await g.locator('.spr.ja').count() and (await stand())[f] != z[f]: d = z[f] - (await stand())[f]; await (g.click(f'[data-m="{f}"]') if d < 0 else g.click(f'[data-p="{f}"][data-w="{max(x for x in (1, 10, 100) if x <= d and x < M["b"])}"]'))
                    ok(await stand() == list(z), f"{M['t']} {i + 1}: {await stand()} statt {z}")
                elif a.get('o'): ok(len(a['o']) == len(a['n']) == 3, 'Rückmeldung fehlt'); await g.click('.karten [data-i="2"]'); ok(await g.locator('.spr.nein').count() == 1, 'falsch geht durch'); await g.click('.karten [data-i="0"]')
                else: await tippe(g, a['w'] + 1); await g.click('[data-ok]'); await tippe(g, a['w']); await g.click('[data-ok]')
                ok(await g.locator('.spr.ja').count() == 1, f"{M['t']} {i + 1}: nicht angenommen"); await g.click('.spr.ja .btn')
            ok('Geschafft' in await g.inner_text('.spr'), f"{M['t']}: Schluss fehlt")
    print('Punktemaschine:', n, 'Aufträge')

@teil
async def raetsel(b):
    """Labyrinthe: hundert je Art und Stufe nur mit den Regeln lösen. Punktgitter: genau eine Lösung. Foto-Aufgabe: jede Figur einmal stellen und lösen"""
    g = await seite(b)
    await auf(g, 'labyrinth.html#4-p')
    F = await g.evaluate("""()=>{const bad=[];for(const st of[1,2,3])for(let n=0;n<100;n++){const M=labNeu(st),da=new Set(Object.keys(M.V).filter(k=>M.V[k].da));for(let weiter=1;weiter&&!da.has(M.ziel);){weiter=0;for(const f of M.F){const[a,b]=f.u;for(const[x,y]of[[a,b],[b,a]])if(da.has(x)&&!da.has(y)){const w=f.A*(f.d?2:1)/M.V[x].w;if(w!==M.V[y].w||w%1)bad.push(['Fläche',st,y,w,M.V[y].w]);da.add(y);weiter=1}}}if(!da.has(M.ziel))bad.push(['Fläche ohne Weg',st])}
      for(const[art,neu]of[['Winkel',winkelNeu],['Pythagoras',pythNeu]])for(const st of[1,2,3])for(let n=0;n<100;n++){const M=neu(st),da=new Set(Object.keys(M.V).filter(k=>M.V[k].da)),w=k=>M.V[k].w;if(da.has(M.ziel))bad.push([art,'Ziel schon bekannt']);let s=0;for(let weiter=1;weiter&&!da.has(M.ziel);){weiter=0;for(const r of M.R){const o=r.u.filter(k=>!da.has(k));if(o.length!=1)continue;const[p,q,z]=r.u,k=o[0],soll=art=='Pythagoras'?(k==z?Math.hypot(w(p),w(q)):Math.sqrt(w(z)**2-w(k==p?q:p)**2)):r.u.length==2?w(k==p?q:p):180-r.u.filter(x=>x!=k).reduce((t,x)=>t+w(x),0);if(Math.abs(soll-w(k))>1e-9)bad.push([art,st,k,soll,w(k)]);da.add(k);weiter=1;s++}}if(!da.has(M.ziel))bad.push([art+' ohne Weg',st])}return bad.slice(0,8)}""")
    ok(not F, f'Labyrinth: {F}')
    for k, art, stufen in ((1, 'f', 2), (2, 'w', 2), (3, 'f', 3), (4, 'p', 3), (4, 'w', 3)):
        await auf(g, f'labyrinth.html#{k}-{art}')
        await g.evaluate("for(const f of ['labNeu','winkelNeu','pythNeu']){const o=window[f];window[f]=(...a)=>window.__M=o(...a)}")
        for st in range(1, stufen + 1):
            await g.click(f'[data-st="{st}"]')
            for _ in range(20):
                q = await g.evaluate("""()=>{const M=__M,L=M.R?M.R.map(r=>r.u):M.F.map(f=>f.u);if(M.V[M.ziel].da)return null;for(const u of L){const o=u.filter(k=>!M.V[k].da);if(o.length==1)return[o[0],M.V[o[0]].w]}}""")
                if not q: break
                await g.click(f'[data-t="{q[0]}"] rect'); await tippe(g, q[1] + 1 if q[1] < 9 or q[1] > 9 and q[1] % 10 < 9 else q[1] - 1); await g.click('[data-ok]'); ok(await g.locator('.spr.nein').count() == 1, f'Labyrinth {k}{art}: falsche Zahl geht durch')
                for _ in range(3): await g.click('.tasten [data-k="<"]')
                await tippe(g, q[1]); await g.click('[data-ok]')
            ok('Gefunden' in await g.inner_text('.spr'), f'Labyrinth {k}{art} Stufe {st}: nicht zu Ende')
    for k in (1, 2, 3):
        await auf(g, f'gitter.html#{k}')
        F = await g.evaluate("""()=>{const bad=[];for(let st=1;st<=GX;st++)for(let n=0;n<40;n++){const M=gitNeu(st),A=M.A;let z=0;for(let a=0;a<A.length;a++)for(let b=a+1;b<A.length;b++)for(let c=b+1;c<A.length;c++)for(let d=c+1;d<A.length;d++){const Q=ordne([A[a],A[b],A[c],A[d]]);if(Q&&!IST[M.t](sei(Q)))z++}if(z!=1)bad.push([st,M.t,z])}return bad.slice(0,5)}"""); ok(not F, f'Punktgitter {k}: {F}')
        await g.evaluate("{const o=gitNeu;window.gitNeu=(...a)=>window.__M=o(...a)}0")
        for st in range(1, 3):
            await g.click(f'[data-st="{st}"]')
            for i in await g.evaluate("__M.P.map(p=>__M.A.findIndex(q=>q.join()==p.join()))"): await g.click(f'[data-t="{i}"]')
            if k > 1: await tippe(g, await g.evaluate('flG(__M.P)')); await g.click('[data-ok]')
            await g.wait_for_selector('.spr.ja'); await g.wait_for_timeout(50)
    n = 0
    for k, A in ((1, 'ru'), (2, 'rdp'), (3, 'dp'), (4, 'kt')):
        for x in A:
            n += 1; await auf(g, f'foto.html#{k}'); await g.click('text=Diese Hütte nehmen'); await g.click('.eing .btn.v')
            if await g.locator(f'[data-x="{x}"]').count(): await g.click(f'[data-x="{x}"]')
            await g.click('.eing .btn.v')
            if x != 'k': await g.click('[data-z="h"]')
            await g.click('.eing .btn.v'); m = [float(t.replace(',', '.')) for t in re.findall(r'>([\d,]+) m<', await g.inner_html('.svgw'))]; e = {'r': lambda: m[0] * m[1], 'u': lambda: 2 * (m[0] + m[1]), 'd': lambda: m[0] * m[1] / 2, 'p': lambda: m[0] * m[1], 'k': lambda: m[0] ** 2 * 3.14159, 't': lambda: (m[0] ** 2 + m[1] ** 2) ** .5}[x]()
            await tippe(g, 99); await g.click('[data-ok]'); ok(await g.locator('.spr.nein').count() == 1, 'Foto: falsche Zahl geht durch'); await g.click('[data-ok]'); await tippe(g, round(e, 2)); await g.click('[data-ok]'); ok(await g.locator('.spr.ja').count() == 1, f'Foto {k} {x}: {m} {e}')
    print('Rätsel: 900 Labyrinthe, Punktgitter,', n, 'Foto-Aufgaben')

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for f in los:
            if not TEILE or f.__name__ in TEILE:
                try: await f(b)
                except Exception as e: ok(False, f'{f.__name__}: {str(e)[:1500]}')
        await b.close()
    print('Methoden in Ordnung' if not fehler else f'{len(fehler)} Fehler'); sys.exit(bool(fehler))
asyncio.run(main())
