# Siebenter Umbau der 5. Klasse (29.12.2026): bestätigte Funde der Tester 51 bis 54 und des Kontrollagenten. Läuft nach p5f.py, auch auf der Artefaktfassung.
# Aufruf: python3 p5g.py …/mathematik_5kl/index.html. Bricht ab, wenn eine Stelle nicht passt.
import sys,os; sys.dont_write_bytecode=True; H=os.path.dirname(os.path.abspath(__file__)); sys.path[:0]=[H,'/home/claude/portal/repos/uwgymkni.github.io/quellen/umbau']
from lib import *
p=P(sys.argv[1] if len(sys.argv)>1 else '/home/claude/portal/repos/mathematik_5kl/index.html')
if 'function tippschutz(' in p.t: raise SystemExit('schon umgebaut')
e=p.e
BURG=r"""/* ===== Die Burgen ===== */
.burg{display:grid;gap:12px;margin-top:12px}
.bpbar{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:10px 18px}
.bpick{display:flex;flex-wrap:wrap;gap:10px 18px}
.bw small{display:block;font:600 .72rem var(--ui);letter-spacing:.04em;color:var(--ink-3);margin-bottom:5px}
.bwr{display:flex;gap:5px}
.blb{display:flex;flex-direction:column;align-items:center;min-width:46px;padding:5px 6px;border-radius:0;border:1.5px solid var(--line);background:var(--panel);font:650 .86rem var(--ui);color:var(--ink);cursor:pointer}
.blb small{font-size:.62rem;color:var(--gold);letter-spacing:.02em;margin:0}
.blb.cur{border-color:var(--ink);box-shadow:0 0 0 3px color-mix(in srgb,var(--ink) 12%,transparent)}
.blb.lock{opacity:.6}.blb.lock small{color:var(--ink-3)}
.bcoin{display:inline-flex;align-items:center;gap:8px;font:600 .9rem var(--ui);color:var(--ink-2);padding:8px 12px;border-radius:999px;background:var(--panel);border:1px solid var(--line)}
.bcoin i{width:18px;height:18px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFF1A8,#E0A21A 60%,#A0720C);box-shadow:inset 0 0 0 2px rgba(255,255,255,.35)}
.bstage{position:relative;border-radius:0;overflow:hidden;box-shadow:0 20px 44px -26px rgba(15,30,46,.55);line-height:0;user-select:none;-webkit-user-select:none;touch-action:none}
.bgcv{display:block;width:100%;cursor:grab}
.bh{position:absolute;line-height:1.3;font-family:var(--ui);pointer-events:none}
.bh.tl{left:14px;top:12px;display:flex;flex-direction:column;gap:3px;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.45);max-width:55%}
.bh.tl small{font:600 .72rem var(--ui);opacity:.85}
.bh.tl b{font:700 1.15rem var(--ui)}
.btask{align-self:flex-start;margin-top:4px;padding:5px 10px;border-radius:999px;background:rgba(15,30,46,.55);font:600 .78rem var(--ui);text-shadow:none;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.btask .m{color:#FFE27A}
.bh.tr{right:14px;top:12px;display:flex;flex-direction:column;align-items:flex-end;gap:6px}
.bscore{font:800 1.5rem var(--ui);color:#fff;text-shadow:0 2px 4px rgba(0,0,0,.4);font-variant-numeric:tabular-nums}
.bbirds{display:flex;gap:4px}.bbirds i{width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFE27A,#E9B21F);box-shadow:inset -3px -3px 0 rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.3)}
.bbirds i.used{opacity:.25;filter:grayscale(1)}
.bh.eq{left:50%;top:12px;transform:translateX(-50%);padding:9px 16px 8px;border-radius:0;background:rgba(15,30,46,.82);color:#F2F6F8;font:400 clamp(1.05rem,2vw,1.35rem)/1.3 var(--serif);text-align:center;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);white-space:nowrap}
.bh.eq .m{color:inherit}.bh.eq .ka{color:#F7A6C8}.bh.eq .kb{color:#7FD3E3}.bh.eq .kc{color:#FFD36B}
.bh.eq small{display:block;font:500 .72rem var(--ui);color:#AFC2CE;margin-top:2px}
.bh.eq.hidepts small{display:none}
.bh.br{right:12px;bottom:12px;display:flex;gap:8px;pointer-events:auto}
.bh.br .btn{min-height:36px;font-size:.82rem;background:rgba(255,255,255,.9)}
.bov{position:absolute;inset:0;display:grid;place-items:center;background:rgba(10,20,32,.38);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);line-height:1.4;padding:16px;overflow:auto}
.bcard{width:min(560px,100%);max-height:100%;overflow:auto;padding:20px 22px;border-radius:0;background:var(--panel);box-shadow:0 24px 60px -20px rgba(0,0,0,.6);animation:clIn .4s both;display:flex;flex-direction:column;gap:8px}
.bcard>small{font:600 .74rem var(--ui);letter-spacing:.05em;color:var(--gold)}
.bcard h3{font:700 1.5rem/1.15 var(--ui);margin:0}
.bcard p{margin:0;font:400 1rem/1.5 var(--serif);color:var(--ink-2)}
.bst3{display:flex;flex-direction:column;gap:3px}.bst3 span{font:500 .88rem var(--ui);color:var(--ink-2)}
.bhow{font-size:.92rem !important}
.bbtns{display:flex;gap:8px;justify-content:flex-end;margin-top:6px;flex-wrap:wrap}
.bstars{display:flex;gap:6px;justify-content:center;margin:4px 0}
.bstars i{font-style:normal;font-size:2.6rem;line-height:1;color:var(--line);animation:popIn .5s cubic-bezier(.2,1.6,.4,1) both;animation-delay:var(--d)}
.bstars i.on{color:#F2B705;text-shadow:0 2px 10px rgba(242,183,5,.45)}
.bsc{text-align:center;font:600 .95rem var(--ui) !important}
.bmiss{font-size:.88rem !important;color:var(--ink-3) !important;text-align:center}
.bfc{margin-top:6px;padding:12px 14px;border-radius:0;background:var(--panel-2);display:flex;flex-direction:column;gap:8px}
.bfc small{font:600 .72rem var(--ui);color:var(--ink-3);letter-spacing:.03em}
.bopts{display:grid;gap:6px}
.bopt{text-align:left;padding:10px 12px;border-radius:0;border:1.5px solid var(--line);background:var(--panel);font:400 .98rem/1.4 var(--serif);color:var(--ink);cursor:pointer}
.bopt:hover{border-color:var(--ink-3)}
.bopt.ok{border-color:#2C7A52;background:color-mix(in srgb,#2C7A52 12%,var(--panel))}
.bopt.no{border-color:#AB2B69;background:color-mix(in srgb,#AB2B69 10%,var(--panel))}
.bopt.mc.sel{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.bwhy{font-size:.92rem !important}
@media (max-width:700px){.bh.tl{max-width:70%}.bh.tl b{font-size:.95rem}.btask{font-size:.68rem}.bscore{font-size:1.1rem}.bh.eq{font-size:.95rem;top:auto;bottom:56px;white-space:normal;width:86%}}

.bcard.win{width:min(880px,100%);display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:14px 20px;align-items:start}
.bwl{display:flex;flex-direction:column;gap:6px}
.bwl .bbtns{justify-content:flex-start}
.bcard.win .bfc{margin-top:0}
.bcard.win .bopt{padding:7px 11px;font-size:.92rem}
.bcard.win .bstars i{font-size:2.2rem}
@media (max-width:700px){.bcard.win{grid-template-columns:1fr}}

.bwl>small{font:600 .74rem var(--ui);letter-spacing:.05em;color:var(--gold)}
.bcard.gate{width:min(820px,100%)}
.bcard.gate .bopts{grid-template-columns:1fr 1fr}
.bcard.gate .bopt{padding:8px 11px;font-size:.92rem}
@media (max-width:700px){.bcard.gate .bopts{grid-template-columns:1fr}}
"""

# ================= 1. Lernstationen =================
# 900 − 60t und −60t + 900 sind gleich lang: Das Minus ganz vorne zählt nicht mit
e("if (p.length > q.length) return /(^|[^\\d,])1[a-z]/","if (p.replace(/^-/, '').length > q.replace(/^-/, '').length) return /(^|[^\\d,])1[a-z]/")
# dieselbe Lösung zweimal eingetragen
e("  if (n === null || z === null) return n === z ? '' : M(","  if (a.paar && a.paar.includes(id) && n !== null && !nah(n, z, tol)) { const an = a.paar.find(x => x !== id), y = wz(a.W[an]); if (S.ok[an] && y !== null && nah(n, y, tol)) return M('Die ' + f(n) + ' steht schon da. Gesucht ist noch eine zweite, andere Zahl.'); }\n  if (n === null || z === null) return n === z ? '' : M(")
e("n1 => f(n1) + '² = ' + f(ru(n1 * n1)) + '. Es soll '","n1 => kl(n1) + '² = ' + f(ru(n1 * n1)) + '. Es soll '",p.t.count("n1 => f(n1) + '² = ' + f(ru(n1 * n1)) + '. Es soll '"))
e("n1 => f(n1) + '² = ' + f(ru(n1 * n1)) + ', nicht '","n1 => kl(n1) + '² = ' + f(ru(n1 * n1)) + ', nicht '",2)
# Bruchgleichung: „links Infinity“
e("x: n => 'Probe: links ' + f(ru(a / n))","x: n => nah(n, 0, 1e-9) || nah(n, -c1, 1e-9) ? 'Das ist eine verbotene Zahl. Dort wird ein Nenner null.' : 'Probe: links ' + f(ru(a / n))")
# indirekt proportional: 19 heißt dazugezählt, 17 abgezogen, egal ob es mehr oder weniger Pumpen werden
e("[b * k - (c - a), 'Du hast den Unterschied abgezogen.","[b * k - Math.abs(c - a), 'Du hast den Unterschied abgezogen."); e("[b * k + (a - c), 'Du hast den Unterschied dazugezählt.","[b * k + Math.abs(c - a), 'Du hast den Unterschied dazugezählt.")
# „eines von Zehner“
WERT="({ Erwachsene: 'Wie viel zahlt eine erwachsene Person?', Kinder: 'Wie viel zahlt ein Kind?', Autos: 'Wie viele Räder hat ein Auto?', Motorräder: 'Wie viele Räder hat ein Motorrad?', Zehner: 'Wie viel ist ein Zehner wert?', Fünfer: 'Wie viel ist ein Fünfer wert?', 'große Zimmer': 'Wie viele Betten hat ein großes Zimmer?', 'kleine Zimmer': 'Wie viele Betten hat ein kleines Zimmer?' })"
e("'Wie viel zählt jeweils eines von ' + A + '?'",WERT+"[A]"); e("'Wie viel zählt jeweils eines von ' + B1 + '?'",WERT+"[B1]")
# „Auf dem 4arkplatz“: Das P von „Parkplatz“ wurde durch die Zahl ersetzt
e("t: t.replace('#', n).replace('P', p).replace('Q', q)","t: t.replace('#', n).replace(/\\bP\\b/, p).replace(/\\bQ\\b/, q)")
# vor dem Start stößt nichts zusammen
e("s: s === t ? 'Gleiche Zeit, gleicher Ort: Hier stoßen die Kugeln wirklich zusammen.'","s: s === t && s < 0 ? 'Die Bahnen kreuzen einander, aber bei ' + s + ' Sekunden, also vor dem Start. Die Kugeln stoßen nicht zusammen.' : s === t ? 'Gleiche Zeit, gleicher Ort: Hier stoßen die Kugeln wirklich zusammen.'")
# Brüche: −8/3 statt 8/−3, Minus statt Bindestrich
e("f(Q[1] - P[1]) + '/' + f(v[1]) }","f((Q[1] - P[1]) * Math.sign(v[1])) + '/' + f(Math.abs(v[1])) }")
e("wz(w) === null ? w.keine : w.zeig || f(wz(w)); };","wz(w) === null ? w.keine : w.zeig ? String(w.zeig).replace(/-/g, '−') : f(wz(w)); };")
# fertige Zeile: x² − 12x + 35 statt x² + −12x + 35, |x + 2| statt |x − −2|
e("SPEC.frei = { frei: 1,","const glatt = s => s.replace(/([+−]) (<(?:span class=\"wert|b)[^>]*>)−/g, (m, v, t) => (v === '+' ? '−' : '+') + ' ' + t);\nSPEC.frei = { frei: 1,")
e("z.map(x => { let s = setzein(x);","z.map(x => { let s = setzein(x); if (S.fertig) s = glatt(s);"); e("'<span class=\"zl\">' + setzein(z[0] || '') + '</span>'; }","'<span class=\"zl\">' + (S.fertig ? glatt(setzein(z[0] || '')) : setzein(z[0] || '')) + '</span>'; }")
e("a.k.filter(Boolean).slice(0, 2).map(x => x.replace(/<f (\\w+)>/g, (m, id) => '<b>' + anzeige(a, id) + '</b>'))","a.k.filter(Boolean).slice(0, 2).map(x => glatt(x.replace(/<f (\\w+)>/g, (m, id) => '<b>' + anzeige(a, id) + '</b>')))")
# |x + 4| = 3: Die Zahl steht über dem Punkt, nicht auf der Achsenzahl
e("bPu(m - r, 0, f(m - r), 'g', 'u'), z.fertig || z.bsp > 1 ? bPu(m + r, 0, f(m + r), 'g', 'u') : ''","bPu(m - r, 0, '', 'g', 'u'), z.fertig || z.bsp > 1 ? bPu(m + r, 0, '', 'g', 'u') : ''")
# „Rückgängig“ nach dem Radieren: Jeder Schritt merkt sich, wie das Blatt vorher war
e("if (RAD) { Z0 = 'rad'; wisch(p); return; } Z0 = [p,","vorher(); if (RAD) { Z0 = 'rad'; wisch(p); return; } Z0 = [p,")
e("const aufhoeren = () => { Z0 = null; sichere(); };","const vorher = () => { (S.alt = S.alt || []).push(S.str.slice()); if (S.alt.length > 80) S.alt.shift(); };\nconst aufhoeren = () => { if (Z0 === 'rad' && S.alt && S.alt.length && S.alt[S.alt.length - 1].length === S.str.length) S.alt.pop(); Z0 = null; sichere(); };")
e("rueck() { if (!S.str.length && S.weg0) { S.str = S.weg0; S.weg0 = null; } else S.str.pop(); male(); sichere(); }, leer() { if (S.str.length) S.weg0 = S.str; S.str = [];","rueck() { if (S.alt && S.alt.length) S.str = S.alt.pop(); else S.str.pop(); male(); sichere(); }, leer() { if (S.str.length) vorher(); S.str = [];")

# ================= 2. Doppeltipp, für Stationen, Kapitel und Übungsteil =================
# Der zweite Tipp auf dieselbe Stelle traf schon den nächsten Knopf: zweiter Versuch weg oder die Rückmeldung übersprungen
e('function lade(mod, mode, inner) {','''/* Wer doppelt auf „Prüfen“ oder „Nächste Aufgabe“ tippt, meint es einmal. Tastatur und Skript (detail 0) sind nicht betroffen */
function tippschutz(w) {
  var t0 = 0, x0 = 0, y0 = 0;
  function zuFrueh(e) { return Date.now() - t0 < 450 && Math.hypot(e.clientX - x0, e.clientY - y0) < 40; }
  w.addEventListener("pointerdown", function (e) { if (zuFrueh(e)) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  w.addEventListener("click", function (e) {
    if (!e.detail) return; if (zuFrueh(e)) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    var b = e.target.closest && e.target.closest("button"); if (b && /^(Prüfen|Noch einmal prüfen|Nächste Aufgabe|Nächste Baustelle|Seil weitergeben)$/.test(b.textContent.trim())) { t0 = Date.now(); x0 = e.clientX; y0 = e.clientY; }
  }, true);
}
tippschutz(window);
function lade(mod, mode, inner) {''')
e("frame.onload = function () { load.hidden = true; };","frame.onload = function () { load.hidden = true; try { tippschutz(frame.contentWindow); } catch (e) { } };")

# ================= 3. Übungsteil =================
# „Üben“ bei Sätzen ohne feste Aufgaben: ins Training mit genau diesen Aufgabenarten
e('return; } return show(home); } }\n  if(hsh==="alle")','return; } if(LI&&FOCUS.kinds.length){ location.replace("#k"+GEN[FOCUS.kinds[0]].ch+"T"); return; } return show(home); } }\n  if(hsh==="alle")')
e("if(!routeVis(ch)){ var kr=","if(!routeVis(ch)&&!(FOCUS&&FOCUS.kinds.some(function(k){ return GEN[k].ch===ch; }))){ var kr=")
e('if(!KV.length) view.append(h("div",{class:"sempty"},h("b",{},"Im eingestellten','if(!KV.length&&FOCUS&&FOCUS.kinds.length) view.append(h("div",{class:"sempty"},h("b",{},"Dazu gibt es Aufgaben mit immer neuen Zahlen."),h("a",{class:"btn prim",href:"#k"+GEN[FOCUS.kinds[0]].ch+"T"},"Aufgaben öffnen")));\n  else if(!KV.length) view.append(h("div",{class:"sempty"},h("b",{},"Im eingestellten')
e('  pickKind("*");','  pickKind(kinds.length===1?kinds[0]:"*");',p.t.count('  pickKind("*");'))
# „Lösungsweg Schritt für Schritt“ bei Ungleichungen und Beträgen: Die Zahlengerade fehlte
e("var IV_TIP=[","/* Zahlengerade, auf die das Intervall passt */\nfunction ivBild(o){ var u=isFinite(o.a)?o.a:o.b, v=isFinite(o.b)?o.b:o.a, d=Math.max(2,Math.ceil((v-u)/4)), s=[1,2,5,10,20,50,100].filter(function(q){ return (v-u+2*d)/q<=14; })[0]; return vIv(Math.floor((u-d)/s)*s,Math.ceil((v+d)/s)*s,s); }\nvar IV_TIP=[")
e('sol:{viz:ivSol(iv),merk:"Ungleichungen','sol:{viz:ivBild(iv),merk:"Ungleichungen'); e('+" "+fk(x0))},\n      {t:"Als Intervall.",m:ivM(iv)}]}};','+" "+fk(x0))},\n      {t:"Als Intervall.",m:ivM(iv),a:ivSol(iv)}]}};')
e('sol:{viz:ivSol(IV(0,n,false,false)),merk:','sol:{viz:ivBild(IV(0,n,false,false)),merk:'); e('{t:"Mit "+M("x >= 0")+".",m:ivM(IV(0,n,false,false))}','{t:"Mit "+M("x >= 0")+".",m:ivM(IV(0,n,false,false)),a:ivSol(IV(0,n,false,false))}')
e('sol:{viz:ivSol(iv),merk:M("|x - a| <= r")','sol:{viz:ivBild(iv),merk:M("|x - a| <= r")'); e('steps:[{t:"Mittelpunkt "+num(a)+", Abstand "+r+".",m:ivM(iv)}]','steps:[{t:"Mittelpunkt "+num(a)+", Abstand "+r+".",m:ivM(iv),a:ivSol(iv)}]')

# Brüche in Lösungsmengen: {4; −5/4}, auch auf der eingebauten Tastatur
e('if(!/^[+-]?\\d+([.,]\\d+)?$/.test(p)) return null; out.push(parseFloat(p.replace(",","."))); }','var q=/^([+-]?\\d+(?:[.,]\\d+)?)(?: ?\\/ ?(\\d+))?$/.exec(p); if(!q||q[2]&&!+q[2]) return null; out.push(parseFloat(q[1].replace(",","."))/(+q[2]||1)); }')
e('["0",",","−",";","∞"],["∅","del","next3"]]','["0",",","−",";","∞"],hatM?["∅","/","del","next2"]:["∅","del","next3"]]')
e('var K=anySet?[["7"','var hatM=sp.fields.some(function(f){ return f.kind==="menge"; }), K=anySet?[["7"')
e('else if(k==="next3"){','else if(k==="next2"){ pad.append(rows.length>1?key("nächstes Feld",nextField,"fn w2"):h("span",{class:"w2"})); }\n      else if(k==="next3"){')
e('hasM?["{","}",";","−","∅"]','hasM?["{","}",";","−","/","∅"]')
# leeres Feld: nichts vorwerfen, was niemand geschrieben hat
e('  function judge(f,raw){\n','  function judge(f,raw){\n    if(!String(raw).trim()) return {ok:false,note:"Keine Eingabe. "};\n')
# Pfeil über SL als rohes HTML
e('w:M("|"+VN("SL")+"| = √("','w:"|"+VN("SL")+"| = "+M("√("')
# „1a = 4“
e('m:M(fk(d*d)+"a = "+fk(py-v))+" &nbsp; "+M("a = "+fk(a))','m:(d*d===1?"":M(fk(d*d)+"a = "+fk(py-v))+" &nbsp; ")+M("a = "+fk(a))'); e('w:M(fk(d*d)+" * a = "+fk(py-v))+"."','w:d*d===1?"":M(fk(d*d)+" * a = "+fk(py-v))+"."')
e('m:M(q*q+"a = "+k*q*q)+" &nbsp; "+M("a = "+k)','m:(q===1?"":M(q*q+"a = "+k*q*q)+" &nbsp; ")+M("a = "+k)'); e('w:M("a * "+(q*q)+" = "+(k*q*q))+"."','w:q===1?"":M("a * "+(q*q)+" = "+(k*q*q))+"."')
# [−5; −1] hat keine umgedrehte Schreibweise
e('  out.push({s:ivMU(o),r:true,w:"Umgedrehte Klammern, dasselbe Intervall."});','  if(o.ao||o.bo) out.push({s:ivMU(o),r:true,w:"Umgedrehte Klammern, dasselbe Intervall."});')
# Sprache
e('"Zum Preis kommt "+B[0]+" des Preises "+(up?"dazu":"weg")+"."','up?"Zum Preis kommt "+B[0]+" des Preises dazu.":"Vom Preis kommt "+B[0]+" weg."')
e('G("pz.aussage",3,','/* „die Anzahl der erwachsenen Mitglieder“ */\nfunction derPl(s){ return s.replace(/^(Jugendliche|erwachsene|jugendliche) /,"$1n "); }\nG("pz.aussage",3,')
for i,j in ((1,2),(2,1)): e(f'"Die Anzahl der "+sc[{i}]+" ist um "+N+" % größer als die Anzahl der "+sc[{j}]+"."',f'"Die Anzahl der "+derPl(sc[{i}])+" ist um "+N+" % größer als die Anzahl der "+derPl(sc[{j}])+"."',2 if i==1 else 0)
e('"Die Anzahl der "+sc[1]+" ist um "+N+" größer als die Anzahl der "+sc[2]+"."','"Die Anzahl der "+derPl(sc[1])+" ist um "+N+" größer als die Anzahl der "+derPl(sc[2])+"."',2)
e('"Die Anzahl der "+sc[2]+" ist um "+N+" größer als die Anzahl der "+sc[1]+"."','"Die Anzahl der "+derPl(sc[2])+" ist um "+N+" größer als die Anzahl der "+derPl(sc[1])+"."')
e('"Die Anzahl der "+sc[1]+" ist um "+N+" % kleiner als die Anzahl der "+sc[2]+"."','"Die Anzahl der "+derPl(sc[1])+" ist um "+N+" % kleiner als die Anzahl der "+derPl(sc[2])+"."')
e('Aufgabe zu den Routen 9 und 10, mit Intervallen','Aufgabe zu quadratischen Funktionen und Gleichungen, mit Intervallen')
e('+". Lies ihn noch einmal aus dem Funktionsterm ab. ")','+". Vergleich ihn noch einmal mit der Angabe. ")')
# Zahlen ins Venn-Diagramm: Nach „Lösung zeigen“ stehen die falschen rot im richtigen Feld
e('place={}, cur=null, done=false, res=false;\n  var tray=h("div",{class:"numtray"})','place={}, rot={}, cur=null, done=false, res=false;\n  var tray=h("div",{class:"numtray"})')
e('B.many(k,list.map(lab),function(v){ if(!res) return "--ink"; var it=sp.items.filter(function(x){ return lab(x)===v; })[0]; return it.k===k?"--rise":"--fall"; });','B.many(k,list.map(lab),function(v){ return !res?"--ink":sp.items.some(function(x,i){ return rot[i]&&lab(x)===v; })?"--fall":"--rise"; });')
e('if(place[i]!==it.k){ bad++; whys.append(','if(place[i]!==it.k){ bad++; rot[i]=1; place[i]=it.k; whys.append(')
e('msg:bad?(bad===1?"Eine Zahl liegt falsch.":bad+" Zahlen liegen falsch.")+" Sie sind im Bild rot, darunter steht, wohin sie gehören.":""','msg:bad?bad===1?"Eine Zahl stimmt nicht. Sie steht jetzt rot im richtigen Feld.":bad+" Zahlen stimmen nicht. Sie stehen jetzt rot im richtigen Feld.":""')
e('vsort:"Unten steht, wohin die roten Zahlen gehören."','vsort:"Die roten Zahlen stehen jetzt im richtigen Feld."')
# Prozentstreifen: Strich nicht durch die Beschriftung
e('S("line",{x1:X(sp.target),y1:92,x2:X(sp.target),y2:140,','S("line",{x1:X(sp.target),y1:92,x2:X(sp.target),y2:sp.step&&Math.abs(sp.target/sp.step-Math.round(sp.target/sp.step))<1e-9?104:132,')

# Klassenmodus: Venn-Diagramm mit Feldern zeigen, „Aufzählen oder Intervall?“ mit Lösung
e('} else if(sp.fields){ var fl=h("div",{class:"exkfields"});','} else if(sp.fields&&sp.fmt==="input"){ var fl=h("div",{class:"exkfields"});')
e('fd.kind==="iv"?ivM(fd.r):fd.kind==="menge"?mM(fd.r):fd.kind==="term"?M(fd.r):M(num(fd.r));\n        fl.append(','fd.kind==="mi"?(fd.iv?ivM(fd.iv):mM(fd.menge)):fd.kind==="iv"?ivM(fd.r):fd.kind==="menge"?mM(fd.r):fd.kind==="term"?M(fd.r):M(num(fd.r));\n        fl.append(')
e('sp.pick>1?"Hier sind "+sp.pick+" Antworten richtig."','sp.pick==="x"?"Es können mehrere Antworten richtig sein. Stimmen mit + zählen, dann auflösen.":sp.pick>1?"Hier sind "+sp.pick+" Antworten richtig."')
# Baustellen: Die Liste oben geht mit
e('var list=h("ul",{class:"exlist"}); all.sort(','var list=h("ul",{class:"exlist"}); function liste(){ clr(list); BAU.all().sort('); e('(e.n>1?" · "+e.n+"-mal danebengegangen":"")))); });\n','(e.n>1?" · "+e.n+"-mal danebengegangen":"")))); }); }\n  liste();\n')
e('function next(){ clr(host); due=BAU.due();','function next(){ clr(host); liste(); due=BAU.due();')
# Ich-kann-Liste: warum trotz 83 % nicht grün
e("if (S.weg && c === 'g') c = 'y';","var dan = S.weg && c === 'g'; if (dan) c = 'y';",3); e("Math.round(rate * 100) + ' % richtig';","Math.round(rate * 100) + ' % richtig' + (dan && c === 'y' ? '. Die Frage nach der Pause ging daneben, sie kommt noch einmal' : '');",3)

# Probeschularbeit: keine Aufgabe zweimal, lange Aufgaben höchstens zu einem Viertel außerhalb des Stoffs
e('  var t1=p1Pick(routes,kinds,n1).map(function(p){ var sp=p.make(), g=0; while(fmtKey(sp)!==p.key&&g++<20) sp=p.make(); return {kind:p.kind,ch:p.ch,sp:sp}; });','''  var schon={}, pool=null;
  function sig(sp){ return sp.fmt+sp.q+(sp.items||[]).map(function(x){ return String(x.s); }).sort().join("|")+(sp.fields||[]).map(function(x){ return x.l; }).join("|")+(sp.fig?String(sp.fig):""); }
  function neue(p){ for(var g=0;g<25;g++){ var sp=p.make(), s=sig(sp); if(fmtKey(sp)===p.key&&!schon[s]){ schon[s]=1; return {kind:p.kind,ch:p.ch,sp:sp}; } } return null; }
  var t1=p1Pick(routes,kinds,n1).map(function(p){ var a=neue(p); if(!a){ pool=pool||p1Pool(routes,kinds); var L=shuffle(pool.slice()); L=L.filter(function(q){ return q.key===p.key; }).concat(L.filter(function(q){ return q.key!==p.key; })); for(var i=0;i<L.length&&!a;i++) a=neue(L[i]); } return a||{kind:p.kind,ch:p.ch,sp:p.make()}; }).sort(function(a,b){ return a.ch-b.ch; });''')
i=p.t.rindex('function p2Pick(routes){'); a='if(tourOK(T,i,ks,routes)) el.push(i);'; assert p.t.count(a,i)==1; p.t=p.t[:i]+'/* Wie viel von einer Gipfeltour im gewählten Stoff liegt, gemessen an den Ich-kann-Sätzen ihrer Teilaufgaben */\nfunction p2Anteil(T,ks){ var n=0, g=0; T.parts.forEach(function(p,i){ if(p.uk&&!ukOn(p.uk,ks)) return; var it=IK5.byId[TIK(T.id,i)]; n++; if(!it||it.k.some(function(k){ return ks.indexOf(k)>=0; })) g++; }); return n?g/n:0; }\n'+p.t[i:].replace(a,'if(tourOK(T,i,ks,routes)&&p2Anteil(T,ks)>=.75) el.push(i);',1); p.n+=1

# ================= 4. Kapitel und Lehreransicht =================
# „6 − 2 = 4 · 6 − 5 = 1“
e("`<span class=\"cgo\">${fmt(u, 2)} − ${vieSgn(x1)} = ${fmt(a, 2)}</span> · <span style=\"color:var(--dy)\">${fmt(u, 2)} − ${vieSgn(x2)} = ${fmt(b, 2)}</span>`","`<span class=\"cgo\">(${fmt(u, 2)} − ${vieSgn(x1)})</span> · <span style=\"color:var(--dy)\">(${fmt(u, 2)} − ${vieSgn(x2)})</span> = <span class=\"cgo\">${vieSgn(a)}</span> · <span style=\"color:var(--dy)\">${vieSgn(b)}</span>`")
# Grundlagen „Prozent als Dezimalzahl“: roher Quelltext statt Bruch, und ein Malpunkt zwischen zwei Gleichungen
e("h('div', { class: 'gq' }, '23 % = ', FR('23', '100'), ' = 0,23   ·   0,06 = 6 %')","h('div', { class: 'gq', html: '23 % = ' + FR('23', '100') + ' = 0,23<br>0,06 = 6 %' })")
# Beschriftung des Schnittpunkts dorthin, wo keine Gerade läuft; echtes Minus in der Lösung
e("'var(--ink)', ZU ? 'S' : `S(${fmt(x, 2)} | ${fmt(y, 2)})`);","'var(--ink)', ZU ? 'S' : `S(${fmt(x, 2)} | ${fmt(y, 2)})`, k1 * k2 < 0 ? { dx: 26, dy: 7 } : Math.max(k1, k2) > 0 ? { dx: 16, dy: 28 } : {});")
e("sol: `<i>x</i> = ${x}, <i>y</i> = ${y}. Probe:","sol: `<i>x</i> = ${fmt(x, 0)}, <i>y</i> = ${fmt(y, 0)}. Probe:")
# Koordinaten nicht mitten im Punkt umbrechen
e("const vr = (x, y, d = 2) => `(${typeof x === 'number' ? nm(x, d) : x}\u2009|\u2009${typeof y === 'number' ? nm(y, d) : y})`;","const vr = (x, y, d = 2) => `(${typeof x === 'number' ? nm(x, d) : x}\\u202f|\\u2060\\u202f${typeof y === 'number' ? nm(y, d) : y})`;")

# ================= 5. Aussehen =================
# Overpass macht aus „|v“ einen Pfeil nach unten
e('body,button,input,select,textarea{font-family:var(--ui)}','*{font-variant-ligatures:none!important}\nbody,button,input,select,textarea{font-family:var(--ui)}',p.t.count('body,button,input,select,textarea{font-family:var(--ui)}'))
# Handy: lange Formeln brechen um statt die Seite breiter zu machen
i=p.t.index('\n.nw{white-space:nowrap}\n',p.t.index('id="src-hm">')); p.t=p.t[:i]+'\n@media(max-width:480px){.stem .m,.zq .m,.zopt .m,.qitem .m,.opt .m,.qitem .m .nw{white-space:normal}}'+p.t[i:]; p.n+=1
# Ausdruck: Bildschirmknöpfe weg, Schreibfeld neben statt hinter der Abbildung, Abbildung größer
e('  .pans .digitpad,.pans .kbd,.pans .pad{display:none!important}','  .pans .digitpad,.pans .kbd,.pans .pad,.pans .ivctl,.pans .fig>.small{display:none!important}')
e('  .pfig svg{width:200px;max-height:170px;height:auto;display:block}','  .pfig svg{width:270px;max-height:230px;height:auto;display:block}'); e('  .pspace{height:28mm;','  .pspace{overflow:hidden;height:28mm;')
# Spielmodus: Im Duell galt die dreispaltige Regel einer anderen Seite, das Spielfeld war daumengroß. „Die Burgen“ hatte gar keine Gestaltung
e('.fwst.duel .fwinbox{--acc:var(--pc)}','.fwst.duel{display:block;padding:0}\n.fwst.duel .fwinbox{--acc:var(--pc)}\n'+BURG)
p.aus()
