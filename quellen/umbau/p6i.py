# Neunter Umbau der 6. Klasse (29.12.2026): Fehler aus der Analyse. Läuft nach p6h.py.
#   python3 p6i.py <mathematik6.html>     danach wieder schutz.py
import sys,base64,gzip,os,re
sys.path.insert(0,os.environ.get('UMBAU',os.path.dirname(os.path.abspath(__file__))))
from lib import P
p=P(sys.argv[1])
def auf(id_):
    m=re.search(r'(<script type="application/octet-stream" id="om-'+id_+r'">)([^<]+)(<)',p.t); q=P.__new__(P); q.pfad='om-'+id_; q.n=0; q.t=gzip.decompress(base64.b64decode(m[2])).decode(); return q
def zu(q):
    m=re.search(r'(<script type="application/octet-stream" id="'+q.pfad+r'">)([^<]+)(<)',p.t); b=base64.b64encode(gzip.compress(q.t.encode(),9,mtime=0)).decode(); p.t=p.t[:m.start(2)]+b+p.t[m.end(2):]; p.n+=q.n; print(q.pfad,q.n,'Änderungen')
M={k:auf(k) for k in ('fun','poly','exp','vek3')}
if 'om6i' in M['exp'].t: raise SystemExit('schon umgebaut')

# 1 Autofahrten: die Zahl neben dem Regler läuft mit, der Regler hat nicht mehr andere Farben als die Straße
q=M['fun']
q.e("sl.querySelector('input').value = x; rangeFill(sl.querySelector('input')); upd(); }); }, 'primary');","sl.set(x); upd(); }); }, 'primary');")
q.e("snap(v, .1, 0, 20); upd(); sl.querySelector('input').value = x; rangeFill(sl.querySelector('input'));","snap(v, .1, 0, 20); upd(); sl.set(x);")
q.e("short: 'Function Lab'","short: 'Unbekannte Funktion'")
q=M['poly']
q.e("x = -3 + 6 * u; inp.value = x; rangeFill(inp); upd(); }); }, 'primary');","x = -3 + 6 * u; sl.set(x); upd(); }); }, 'primary');")
q.e("setup(); inp.value = -3; rangeFill(inp); }, 'Grad');","setup(); sl.set(-3); }, 'Grad');")
q.e("v => fmt(v, 1)), inp = sl.querySelector('input');\n        const play = btn(ICON.play + 'Losfahren'","v => fmt(v, 1)); sl.classList.remove('bi');\n        const play = btn(ICON.play + 'Losfahren'")

# 2 Anrede und Latein
q=M['exp']
q.e("Wählt eine Antwort und löst auf. Faltet danach bis zum Mond.","Wähl eine Antwort und löse auf. Falte danach bis zum Mond.")
q.e("Wählt eine Antwort und löst auf. Schaut euch danach die letzten zehn Tage genau an.","Wähl eine Antwort und löse auf. Schau dir danach die letzten zehn Tage genau an.")
q.e("Wählt eine Antwort und löst auf. Schaut euch dann beide Grenzen des Modells an.","Wähl eine Antwort und löse auf. Schau dir dann beide Grenzen des Modells an.")
q.e("'Wählt eine Antwort und löst auf.'","'Wähl eine Antwort und löse auf.'")
q.e("„Fama crescit eundo“: Das Gerücht wächst, während es läuft. Vergil hat das schon gewusst.","Ein Gerücht wächst, während es läuft.")

# 3 Koffein, vierter Schritt: Bild und Aufgabe handeln jetzt vom Koffein, die zweite Aufgabe hat ihre Angabe
i=q.t.index("task: 'Bestimme f(3) und die mittlere Abbaurate des Koffeins.',"); j=q.t.index("\n    }\n  ]\n});",i)
q.t=q.t[:i]+r"""task: 'Berechne, wie viel Koffein der Körper im Schnitt pro Stunde abbaut. Löse dann die zweite Aufgabe.',
      build(el, s) { /* om6i */
        let t1 = 2, t2 = 8, d1 = false, d2 = false; const E = t => 80 * Math.pow(.5, t / 5);
        const pl = eplot({ x0: -.6, x1: 12.5, y0: -6, y1: 90, H: 430, xl: 't in h', yl: 'mg', ax: { xt: 1, yt: 20, xf: v => fmt(v, 0), yf: v => fmt(v, 0) } });
        pl.path('curve', { stroke: 'var(--dx)', 'stroke-width': 4 }).f(E, 0, 12.5);
        const sec = pl.line('curve', { stroke: 'var(--gold)', 'stroke-width': 3 }), dx = pl.line('over', { stroke: 'var(--left)', 'stroke-width': 3 }), dy = pl.line('over', { stroke: 'var(--right)', 'stroke-width': 3 });
        const tx = pl.text('top', { class: 'lb', style: 'fill:var(--left)', 'text-anchor': 'middle' }), ty = pl.text('top', { class: 'lb', style: 'fill:var(--right)' });
        const GA = grip(pl, 'var(--dy)', 'A'), GB = grip(pl, 'var(--dy)', 'B'), out = h('div', { class: 'gq' });
        const draw = () => {
          const a = E(t1), b = E(t2), m = (b - a) / (t2 - t1);
          sec.to(t1 - .5, a - .5 * m, t2 + .5, b + .5 * m); dx.to(t1, b, t2, b); dy.to(t1, a, t1, b); GA.at(t1, a); GB.at(t2, b);
          tx.at((t1 + t2) / 2, b, `${fmt(t2 - t1, 1)} h`, 0, 24); ty.at(t1, (a + b) / 2, `${fmt(b - a, 1)} mg`, -12, 5); ty.setAttribute('text-anchor', t1 < 1.5 ? 'start' : 'end'); if (t1 < 1.5) ty.at(t1, b, `${fmt(b - a, 1)} mg`, 10, -10);
          out.innerHTML = `${FR(fmt(b, 1) + ' mg − ' + fmt(a, 1) + ' mg', fmt(t2 - t1, 1) + ' h')} ≈ <b>${fmt(m, 2)} mg pro Stunde</b>`;
        };
        handles(pl, [{ at: () => [t1, E(t1)], move: x => { t1 = snap(x, .5, 0, t2 - .5); draw(); } }, { at: () => [t2, E(t2)], move: x => { t2 = snap(x, .5, t1 + .5, 12); draw(); } }]);
        draw();
        el.append(h('p', { class: 'q', html: `Das ist Lenas erster Drink: <span style="white-space:nowrap">${V('E')}(${V('t')}) = 80 · 0,87055${h('sup', { html: V('t') }).outerHTML}</span>. Zieh A und B auf zwei Zeitpunkte. Die Gerade dazwischen zeigt, wie viel pro Stunde im Schnitt verschwindet.` }),
          stage(h('div', { class: 'wl2' }, out), pl.svg), prose('Der Differenzenquotient ist die Steigung der Verbindungsgeraden: Änderung der Menge durch vergangene Zeit. Je weiter rechts das Zeitstück liegt, desto flacher wird die Gerade.'),
          numq('1. Koffein vom ersten Drink: Berechne die mittlere Änderungsrate von E im Intervall [0; 5] in mg pro Stunde.', [{ l: 'mittlere Änderungsrate =', a: -8, tol: .01, u: 'mg/h' }], '(E(5) − E(0)) : (5 − 0) = (40 − 80) : 5 = −8 mg pro Stunde. In den ersten 5 Stunden wird im Schnitt 8 mg Koffein pro Stunde abgebaut. Das Minus zeigt die Abnahme.', () => { d2 = true; if (d1) s.done(); }),
          numq('2. Umgekehrt gefragt: Der Graph einer anderen Funktion f geht durch A = (−1 | 2) und B = (3 | f(3)). Bestimme f(3) so, dass der Differenzenquotient von f im Intervall [−1; 3] den Wert 1 hat.', [{ l: 'f(3) =', a: 6 }], '(f(3) − 2) : 4 = 1, also f(3) − 2 = 4 und f(3) = 6.', () => { d1 = true; if (d2) s.done(); }));
      }"""+q.t[j:]; q.n+=1
q.e("3: ol('Differenzenquotient: (f(3) − f(−1)) : (3 − (−1)) = (f(3) − 2) : 4.', 'Gleich 1 setzen: f(3) − 2 = 4, also f(3) = 6.', 'Koffein: (40 − 80) : 5 = −8 mg pro Stunde.')","3: ol('Koffein: E(0) = 80 und E(5) = 40, denn 5 Stunden sind eine Halbwertszeit.', '(40 − 80) : 5 = −8 mg pro Stunde.', 'Umgekehrt: (f(3) − f(−1)) : (3 − (−1)) = (f(3) − 2) : 4.', 'Gleich 1 setzen: f(3) − 2 = 4, also f(3) = 6.')")
q.e("'Setze den Quotienten gleich dem gegebenen Wert und forme nach f(3) um.'","'Nach 5 Stunden ist die Hälfte weg. Bei der zweiten Aufgabe: Setze den Quotienten gleich 1 und forme nach f(3) um.'")
q.e("'Formel: (f(b) − f(a)) : (b − a). Hier ist die Rate gegeben, gesucht ist ein Funktionswert.'","'Formel: (f(b) − f(a)) : (b − a). In der ersten Aufgabe ist die Rate gesucht, in der zweiten ist sie gegeben.'")

# 4 Kondensstreifen: „Flug abspielen“ steht oben beim Bild statt unter dem Rand
q=M['vek3']
q.e("ovl('tl', h('div', { class: 'fsub' }, 'Höhen fünffach überhöht')), ovl('bl', btn(ICON.play + 'Flug abspielen', go, 'primary'))","ovl('tl', btn(ICON.play + 'Flug abspielen', go, 'primary'), h('div', { class: 'fsub' }, 'Höhen fünffach überhöht'))")
for q in M.values(): zu(q)
p.aus()
