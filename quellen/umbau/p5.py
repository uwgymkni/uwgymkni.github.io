import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
p=P('/home/claude/portal/repos/mathematik_5kl/index.html')
if 'om5-blatt' in p.t: raise SystemExit('schon umgebaut')
# 1 Zahlen, Eingaben und Handschrift bleiben beim Neuladen
p.e("const frisch = (weg, nr) => { const a = WEG[weg].gen(nr), s = { weg, nr, a,","""/* Seit 27.12.2026: Jede Aufgabe entsteht aus einer Startzahl (sd). Damit bleibt sie samt Eingaben und Handschrift erhalten, wenn man die Seite neu lädt. */
const ZUF = Math.random, zufall = n => () => { n = n + 0x6D2B79F5 | 0; let t = Math.imul(n ^ n >>> 15, 1 | n); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const wuerfle = (weg, nr, sd) => { Math.random = zufall(sd); try { return WEG[weg].gen(nr); } finally { Math.random = ZUF; } };
const frisch = (weg, nr, sd = Math.floor(ZUF() * 2147483647)) => { const a = wuerfle(weg, nr, sd), s = { weg, nr, a, sd,""")
p.e("let S = null, SICHT = '', RAD = false, PEN = false;","""let S = null, SICHT = '', RAD = false, PEN = false;
const kurz = str => str.map(z => z.filter((q, i) => i % 2 === 0 || i === z.length - 1).map(q => [Math.round(q[0]), Math.round(q[1]), Math.round(q[2] * 10) / 10]));
let merkT = 0;
function sichere() { clearTimeout(merkT); merkT = setTimeout(sichereJetzt, 250); }
function sichereJetzt() {
  if (!S || SICHT !== S.weg) return; const A = lies('om5-blatt', {}), l = lauf(S.weg);
  if (S.ende) delete A[S.weg]; else { const { nr, sd, auf, offen, v, ok, fehl, tief, fertig, z, ohne, p, gez } = S;
    A[S.weg] = { t: Date.now(), nr, sd, auf, offen, v, ok, fehl, tief, fertig, z, ohne, p, gez, fl: S.fl ? [...S.fl] : null, str: kurz(S.str), serie: l.serie, spur: l.spur, f: l.fertig.filter(q => q !== S).slice(-2).map(q => ({ nr: q.nr, sd: q.sd, z: q.z, tief: q.tief, str: kurz(q.str) })) }; }
  Object.keys(A).sort((x, y) => A[y].t - A[x].t).slice(4).forEach(k => delete A[k]); if (JSON.stringify(A).length > 4e5) Object.values(A).forEach(q => { q.f.forEach(r => { r.str = []; }); }); merk('om5-blatt', A);
}
addEventListener('pagehide', sichereJetzt);
/* Angefangenes Blatt wieder hinlegen, höchstens drei Tage alt */
function hole(o) {
  const q = lies('om5-blatt', {})[o]; if (!q || !q.sd || Date.now() - q.t > 3 * TAG || L[o]) return null;
  try { const l = lauf(o); l.serie = q.serie; l.spur = q.spur || []; l.fertig = (q.f || []).map(r => Object.assign(frisch(o, r.nr, r.sd), { z: r.z, tief: r.tief, str: r.str, fertig: true }));
    const s = frisch(o, q.nr, q.sd); for (const k of ['auf', 'offen', 'v', 'ok', 'fehl', 'tief', 'fertig', 'z', 'ohne', 'str']) if (q[k] !== undefined) s[k] = q[k]; if (q.p) s.p = q.p; if (q.gez) s.gez = q.gez; if (q.fl) s.fl = new Set(q.fl);
    const P2 = s.a.paar; if (P2 && P2.some(id => s.ok[id] && !isNaN(zahl(s.v[id])) && wz(s.a.W[id]) !== null && !nah(zahl(s.v[id]), wz(s.a.W[id]), .01))) [s.a.W[P2[0]], s.a.W[P2[1]]] = [s.a.W[P2[1]], s.a.W[P2[0]]];
    if (s.fertig) { l.fertig.push(s); s.sagt = [1, 'Stimmt. ' + (s.a.s ? s.a.s[0] : '')]; } return s;
  } catch (_) { delete L[o]; return null; }
}""")
p.e("const l = lauf(o); if (!S || S.weg !== o || S.ende || vor === id + '-beispiel') { S = frisch(","const alt = !S || S.weg !== o ? hole(o) : null; const l = lauf(o); if (alt) S = alt; else if (!S || S.weg !== o || S.ende || vor === id + '-beispiel') { S = frisch(")
p.e("const aufhoeren = () => { Z0 = null; };","const aufhoeren = () => { Z0 = null; sichere(); };")
p.e("const gezogen = () => { S.gezogen = true; malBild(); };","const gezogen = () => { S.gezogen = true; malBild(); einAus(); sichere(); };")
p.e("rueck() { S.str.pop(); male(); }, leer() { S.str = []; male(); }","rueck() { S.str.pop(); male(); sichere(); }, leer() { S.str = []; male(); sichere(); }")
p.e("const tipp = i => { S.v[i.id] = i.value;","const tipp = i => { einAus(); sichere(); S.v[i.id] = i.value;")
p.e("  if (bild) malBild(); male();\n  const e = (","  if (bild) malBild(); male(); einstieg(); sichere();\n  const e = (")
p.e("S.str.push(Z0); zug(K, Z0); $('wort').hidden = true; });","S.str.push(Z0); zug(K, Z0); $('wort').hidden = true; einAus(); });")
# 2 Einstieg wählen
p.e("function teile(o) {","""/* Einstieg: Wer den Stoff noch nicht kennt, sieht zuerst ein Beispiel. Verschwindet, sobald man zu arbeiten beginnt. */
function einstieg() {
  const e = $('einstieg'), id = S.weg.split('-')[0], l = lauf(S.weg), da = !S.weg.includes('-') && !S.ende && !S.fertig && !$('blatt').hidden && $('zettel').hidden && !l.spur.length && !S.str.length && !S.fehl && !Object.keys(S.ok).length && !Object.values(S.v).some(x => String(x ?? '') !== '') && !lies('om5-ein', {})[id];
  e.hidden = !da; if (da) $('wort').hidden = true;
}
function einAus() { const e = $('einstieg'); if (!e || e.hidden) return; e.hidden = true; const A = lies('om5-ein', {}); A[S.weg.split('-')[0]] = 1; merk('om5-ein', A); }
$('einstieg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const id = S.weg.split('-')[0]; einAus(); if (b.dataset.e === 'bsp') { lauf(id).naechste = 0; location.hash = 'station/' + id + '-beispiel'; } else if (b.dataset.e === 'szene') $('erkl').click(); else { $('wort').hidden = false; const f1 = $('streifen').querySelector('.feld'); if (f1) f1.focus({ preventScroll: true }); } });
function teile(o) {""")
p.e("""mit dem Stift auch ins Bild.</p></div>""","""mit dem Stift auch ins Bild.</p></div>
 <div class="einstieg" id="einstieg" hidden><b>Kennst du das schon?</b><button type="button" class="schild" data-e="bsp">Zeig es mir zuerst<small>Ein Beispiel, Zeile für Zeile</small></button><button type="button" class="leise" data-e="los">Ich probiere es gleich</button><button type="button" class="leise" data-e="szene">Szene aus dem Unterricht</button></div>""")
p.e("$('platz').addEventListener('focusin'","$('platz').addEventListener('click', e => { if (e.target.closest('#streifen button,.zettel button')) einAus(); }, true);\n$('platz').addEventListener('focusin'")
p.e("$('wort').hidden = !!(an && (S.str.length || !$('zettel').hidden)); }","$('wort').hidden = !!(an && (S.str.length || !$('zettel').hidden || !$('einstieg').hidden)); }")
# 3 Halber Bildschirm: Antwortzeile bleibt sichtbar
i=p.t.find('@media(min-width:600px) and (max-width:899px) and (min-height:900px){.platz{height:100dvh}')
assert i>0
css=""".einstieg{position:absolute;z-index:3;right:0;top:50%;transform:translateY(-54%);width:calc(100% - var(--bb,0px));display:grid;justify-items:center;gap:.7rem;text-align:center;pointer-events:none}.einstieg>*{pointer-events:auto}.einstieg[hidden]{display:none}.einstieg .schild small{display:block}.einstieg b{font-size:1.25rem;background:#fff;padding:.1rem .6rem}.einstieg .leise{background:#fff;min-height:44px;padding:0 .6rem}
@media(min-width:900px){.tisch:has(>.bild:not([hidden])) .einstieg{width:56%}}
@media(max-width:899px){.tisch:has(>.bild:not([hidden])) .einstieg{top:auto;bottom:.6rem;transform:none}.einstieg{gap:.35rem}.tisch:has(.einstieg:not([hidden])) .geraet{display:none}}
@media(min-width:480px) and (max-width:899px) and (min-height:600px) and (max-height:899px){[data-e=szene]{display:none}.platz{height:100dvh;min-height:0}.tisch{height:auto}.bild{flex:0 0 57%;height:auto}.blatt{flex:1;height:auto;min-height:5rem}.bild.hoch{flex-basis:62%}.angabe{font-size:1.0625rem;line-height:1.3}.streifen{padding-block:.35rem .5rem;gap:.2rem}.tasten button{min-height:2.5rem}.blatt>.wort{display:none}}
"""
p.t=p.t[:i]+css+p.t[i:]; p.n+=1
# 4 Höhenmeter: Fehler benennen
exec(open('/home/claude/portal/umbau/p6lin.py').read().split("ZVD='''")[0].replace('ZV=re','_=re'))
ZVD=open('/home/claude/portal/umbau/p6lin.py').read().split("ZVD='''")[1].split("'''")[0].replace('\\\\','\\')
p.e("function zvOK(sp){ return",DEUTE+ZVD+"function zvOK(sp){ return")
p.e("""var zv=!cx.exam&&!cx.once&&!force&&!tries&&zvOK(sp)?zvSnap(R):null;""","""var zv=!cx.exam&&!cx.once&&!force&&!tries&&zvOK(sp)?zvSnap(R):null, dt=zv&&R.rows?zvDeut(R):"";""")
p.e("""if(!tipN&&tips.length) tipB.click();
      fb.hidden=false; fb.className="fb zv"; fb.innerHTML="<b class='v'>Noch nicht.</b> "+zm+" "+(tipN?"Der Tipp hilft dir weiter. ":"")+"Du hast noch einen Versuch.";""","""if(!dt&&!tipN&&tips.length) tipB.click();
      fb.hidden=false; fb.className="fb zv"; fb.innerHTML="<b class='v'>Noch nicht.</b> "+(dt?dt+" ":"")+(dt&&zm.indexOf("Eingaben")<0?"":zm)+" "+(tipN&&!dt?"Der Tipp hilft dir weiter. ":"")+"Du hast noch einen Versuch.";""")
p.e("""        if(cx.onSol) cx.onSol();
        try{ pl.scrollIntoView({block:"nearest",behavior:"smooth"}); }catch(x){}
      },res.ok?"":"prim");
      post.append(sb);
    }
    if(cx.onMore) post.append(btn(IC.more+"<span>"+(cx.moreLabel||"Noch so eine")+"</span>",cx.onMore,""));""","""        if(cx.onSol) cx.onSol();
        if(!res.ok&&twB){ twB.className+=" prim"; twB.lastChild.textContent="Jetzt du: gleiche Art, andere Zahlen"; }
        try{ pl.scrollIntoView({block:"nearest",behavior:"smooth"}); }catch(x){}
      },res.ok?"":"prim");
      post.append(sb);
    }
    var twB=cx.onMore?btn(IC.more+"<span>"+(cx.moreLabel||"Noch so eine")+"</span>",cx.onMore,""):null; if(twB) post.append(twB);""")
# 5 Beschriftung neben statt auf der Dreiecksseite
p.e("var ma=mid(B,C,18,0), mb=mid(A,C,-18,-2), mc=mid(A,B,0,28);","var lp=function(t){ return 18+Math.max(0,String(t||'a').replace(/<[^>]+>/g,'').length-1)*5.4; }, ma=mid(B,C,lp(lab.a||nm.a),0), mb=mid(A,C,-lp(lab.b||nm.b),-2), mc=mid(A,B,0,28);")
p.aus()
