/* 1. Klasse, Lernen: zeigt jede Seite in Schritten, die auf einen Schirm passen. Lädt modul.js, das Lernmodul selbst bleibt unverändert.
   Dazu: „Rate zuerst“ am Anfang eines Themas, Tafelfragen zum Selberprüfen, eigene Zifferntasten, was geschafft ist (om-1kl-geschafft).
   „Ganze Seite“ zeigt alles wie bisher, das ist bei „Ich unterrichte“ voreingestellt. */
(() => {
  'use strict';
  /* Frage, Antworten, richtige Antwort, Auflösung */
  const RATE = {
    'nz-s3': ['Hopsi sitzt bei 4 und springt immer 3 weiter. Landet er genau auf der 15?', ['Ja', 'Nein, er springt darüber'], 1, 'Er landet auf 7, 10, 13 und 16. Die 15 überspringt er.'],
    'nz-s6': ['Welche Zahl ist größer?', ['99 999', '100 000'], 1, 'Mehr Stellen gewinnen, auch wenn bei der anderen lauter Neuner stehen.'],
    'nz-s9': ['Wie viele Zehner stecken in 1 000?', ['10', '100', '1 000'], 1, '10 Zehner sind 100, und 100 passt zehnmal in 1 000.'],
    'nz-s13': ['Runde 3 449 auf Tausender.', ['3 000', '3 500', '4 000'], 0, 'Es zählt nur die Ziffer gleich rechts davon. Das ist die 4, also abrunden.'],
    'rz-a4': ['17 + 48 + 83: Welche zwei Zahlen rechnest du am besten zuerst zusammen?', ['17 und 48', '48 und 83', '17 und 83'], 2, '17 + 83 = 100. Dann ist der Rest ganz leicht.'],
    'rz-b1': ['Wie rechnest du 402 − 398 am schnellsten?', ['398 wegnehmen', 'von 398 bis 402 weiterzählen', 'untereinander schreiben'], 1, 'Von 398 bis 402 sind es nur vier Schritte.'],
    'rz-c1': ['Was ist mehr: 5 · 4 oder 4 · 5?', ['5 · 4', '4 · 5', 'beides ist gleich viel'], 2, 'Man dreht nur das Feld mit den Punkten.'],
    'rz-d1': ['12 Nüsse: an 3 Kinder verteilen oder in Dreiersäckchen packen. Kommt beide Male dieselbe Zahl heraus?', ['Ja', 'Nein'], 0, 'Jedes Kind bekommt 4 Nüsse, und es werden 4 Säckchen.'],
    'rz-d3': ['Wie viel ist 5 : 0?', ['0', '5', 'Das geht nicht'], 2, 'Keine Zahl mal 0 ergibt 5.'],
    'rz-e0': ['In einer Textaufgabe steht „mehr“. Muss man dann immer addieren?', ['Ja, immer', 'Nein, nicht immer'], 1, 'Tom hat 8 Karten, das sind 3 mehr als Eva. Eva hat 5, da wird subtrahiert.'],
    'rz-bt': ['Du hast 20 € und kaufst etwas um 7 € und etwas um 9 €. Ist es egal, was du zuerst bezahlst?', ['Ja', 'Nein'], 0, 'Am Ende bleiben immer 4 €.'],
    'rz-k1': ['Wie viel ist 3 + 2 · 4?', ['20', '11', 'beides stimmt'], 1, 'Zuerst mal, dann plus: 3 + 8 = 11.'],
    'geo-s1': ['Welche Linie kann man messen?', ['eine mit zwei Enden', 'eine mit nur einem Ende', 'eine ohne Ende'], 0, 'Nur wenn beide Enden da sind, weiß man, von wo bis wo man misst.'],
    'geo-n1': ['Wie weit ist die Steckdose vom Boden weg? Wie misst man das?', ['schräg zur nächsten Ecke', 'gerade hinunter', 'ganz egal wie'], 1, 'Gerade hinunter ist der Weg am kürzesten.'],
    'geo-p1': ['Viele Punkte liegen alle 3 cm über einer Geraden. Was bilden sie zusammen?', ['einen Kreis', 'noch eine Gerade', 'ein Zickzack'], 1, 'Sie bleibt überall gleich weit weg.'],
    'geo-k1': ['Du zeichnest die Schenkel eines Winkels länger. Wird der Winkel größer?', ['Ja', 'Nein'], 1, 'Es zählt nur, wie weit er offen ist.'],
    'geo-c1': ['Pony Paul hängt an einem 3 m langen Seil und frisst alles Gras, das er erreicht. Welche Form hat die kahle Stelle?', ['ein Quadrat', 'ein Dreieck', 'ein Kreis'], 2, 'Der Rand ist überall gleich weit vom Pflock weg.'],
    'br-d1': ['Eine Pizza ist in 4 Stücke geschnitten. Ist jedes Stück ein Viertel?', ['Ja, immer', 'Nur wenn alle gleich groß sind'], 1, 'Viertel sind vier gleich große Teile.'],
    'br-d4': ['Was ist mehr Schokolade?', ['zwei Drittel der Tafel', 'vier Sechstel der Tafel', 'beides ist gleich viel'], 2, 'Die Stücke sind halb so groß, dafür sind es doppelt so viele.'],
    'br-d6': ['Was ist mehr Pizza?', ['ein Fünftel', 'ein Drittel'], 1, 'Je mehr Teile, desto kleiner ist jeder Teil.'],
    'br-d7': ['Zwei Achtel und drei Achtel: Wie viel ist das zusammen?', ['fünf Achtel', 'fünf Sechzehntel'], 0, 'Achtel bleiben Achtel. Du zählst nur, wie viele es sind.'],
    'dz-d1': ['Liegen zwischen 3 und 4 noch andere Zahlen?', ['Nein', 'Ja, genau eine', 'Ja, sehr viele'], 2, 'Zum Beispiel 3,5 und 3,51 und 3,512. Man findet immer noch eine.'],
    'dz-d3': ['Welche Zahl liegt näher bei 1?', ['0,9', '1,2'], 0, 'Von 0,9 fehlt nur 1 Zehntel, 1,2 ist 2 Zehntel darüber.'],
    'dz-d4': ['Welche Zahl ist größer?', ['0,8', '0,35'], 0, '8 Zehntel sind mehr als 3 Zehntel. Wie viele Ziffern dastehen, ist egal.'],
    'dz-d5': ['Was ist mehr: 0,3 oder 0,30?', ['0,3', '0,30', 'beides ist gleich viel'], 2, '3 Zehntel sind 30 Hundertstel.'],
    'dz-d6': ['Runde 4,96 auf Zehntel.', ['4,9', '4,10', '5,0'], 2, 'Rechts steht eine 6, also aufrunden. 9 Zehntel und 1 Zehntel sind ein Ganzes.'],
    'rd-r1': ['Du schreibst 2,5 und 1,25 zum Addieren untereinander. Was muss genau untereinander stehen?', ['die letzten Ziffern', 'die Kommas'], 1, 'Dann stehen auch Zehntel unter Zehnteln.'],
    'rd-r4': ['Du rechnest 8 · 0,1. Wird die Zahl größer oder kleiner?', ['größer', 'kleiner'], 1, 'Mal 0,1 ist dasselbe wie durch 10.'],
    'rd-r7': ['2 Kinder teilen 7 € gerecht. Wie viel bekommt jedes?', ['3 €', '3,50 €', '4 €'], 1, 'Den letzten Euro wechselt man in kleinere Münzen.'],
    'rd-r9': ['Wie viele halbe Meter passen in 6 m? Das ist 6 : 0,5.', ['3', '12'], 1, 'In jeden Meter passen zwei. Beim Dividieren kann also mehr herauskommen.'],
    'gr-g1': ['Ein Film beginnt um 17:45 Uhr und dauert 90 Minuten. Wann ist er aus?', ['18:35 Uhr', '19:15 Uhr', '19:45 Uhr'], 1, 'Eine Stunde später ist es 18:45, dann fehlen noch 30 Minuten.'],
    'gr-g2': ['Wie viele Minuten sind 2,5 Stunden?', ['150', '205', '250'], 0, 'Eine Stunde hat 60 Minuten: 60 + 60 + 30.'],
    'gr-g3': ['Wie schreibt man 3 Euro und 5 Cent?', ['3,5 €', '3,05 €', '3,50 €'], 1, 'Nach dem Komma stehen die Cent immer mit zwei Stellen.'],
    'gr-g4': ['Du legst das Lineal bei 1 statt bei 0 an und liest am Ende 7 cm ab. Wie lang ist die Strecke?', ['6 cm', '7 cm', '8 cm'], 0, 'Der erste Zentimeter gehört nicht dazu.'],
    'gr-g6': ['Maßstab 1 : 1 000. Ein Weg ist auf der Karte 1 cm lang. Wie lang ist er in echt?', ['1 m', '10 m', '1 km'], 1, '1 000 cm sind 10 m.'],
    'gr-g7': ['Was ist schwerer?', ['1 kg Federn', '1 kg Eisen', 'beides ist gleich schwer'], 2, 'Ein Kilogramm ist ein Kilogramm. Die Federn brauchen nur mehr Platz.'],
    'st-s3': ['Fünf Zahlen stehen der Größe nach in einer Reihe. Die größte wird noch viel größer. Ändert sich die Zahl in der Mitte?', ['Ja', 'Nein'], 1, 'In der Mitte steht noch immer dieselbe Zahl.'],
    'st-s4': ['Anna hat 2 €, Ben hat 10 €. Sie legen zusammen und teilen gerecht. Wie viel hat jedes Kind?', ['5 €', '6 €', '8 €'], 1, 'Zusammen sind es 12 €, für jedes Kind 6 €.'],
    'st-s5': ['3 T-Shirts und 2 Hosen: Wie viele verschiedene Outfits gibt es?', ['5', '6', '9'], 1, 'Jedes T-Shirt passt zu 2 Hosen: 2 + 2 + 2.'],
    'va-v1': ['x + 3 = 10. Welche Zahl versteckt sich hinter x?', ['3', '7', '13'], 1, '7 + 3 = 10.'],
    'va-v2': ['Eine Waage steht gerade. Du nimmst links 2 kg weg. Was musst du tun, damit sie wieder gerade steht?', ['nichts', 'rechts auch 2 kg wegnehmen', 'rechts 2 kg dazulegen'], 1, 'Links und rechts muss immer dasselbe passieren.'],
    'va-v4': ['Ein Taxi kostet 4 € beim Einsteigen und 2 € für jeden Kilometer. Kostet die doppelte Strecke doppelt so viel?', ['Ja', 'Nein, weniger als das Doppelte'], 1, 'Die 4 € beim Einsteigen zahlt man nur einmal.'],
    'fi-j1': ['Ist jedes Quadrat auch ein Rechteck?', ['Ja', 'Nein'], 0, 'Es hat vier rechte Winkel. Mehr braucht ein Rechteck nicht.'],
    'fi-j3': ['Eine Ameise läuft einmal um ein Rechteck, das 5 cm lang und 3 cm breit ist. Wie weit läuft sie?', ['8 cm', '15 cm', '16 cm'], 2, 'Sie läuft an vier Seiten entlang: 5 + 3 + 5 + 3.'],
    'fi-j4': ['1 cm sind 10 mm. Wie viele mm² sind 1 cm²?', ['10', '20', '100'], 2, '10 Reihen mit je 10 kleinen Quadraten.'],
    'fi-j5': ['Zwei Rechtecke haben denselben Umfang. Haben sie immer auch denselben Flächeninhalt?', ['Ja', 'Nein'], 1, '6 mal 2 und 4 mal 4 Kästchen haben beide den Umfang 16. Die Flächen sind aber 12 und 16 Kästchen groß.'],
    'ko-k1': ['Hat ein Würfel mehr Ecken oder mehr Kanten?', ['mehr Ecken', 'mehr Kanten', 'gleich viele'], 1, '8 Ecken und 12 Kanten.'],
    'ko-k3': ['Du schaust genau von oben auf ein Haus aus Würfeln. Siehst du, wie hoch es ist?', ['Ja', 'Nein'], 1, 'Dafür brauchst du auch einen Blick von vorne oder von der Seite.'],
    'ko-k4': ['Aus wie vielen Quadraten besteht das Netz eines Würfels?', ['4', '6', '8'], 1, 'Für jede Fläche des Würfels eines.'],
    'ko-k6': ['Ein Würfel ist 10 cm lang, breit und hoch. Wie viele Zentimeterwürfel passen hinein?', ['30', '100', '1 000'], 2, 'In eine Schicht passen 100, und es gibt 10 Schichten.'],
    'ko-k7': ['Bei einem Würfel werden alle Kanten doppelt so lang. Wie oft passt der kleine Würfel in den großen?', ['2-mal', '4-mal', '8-mal'], 2, '2 nebeneinander, 2 hintereinander, 2 übereinander.']
  };
  const D = document, W = window, body = D.body, $ = (s, e = D) => e.querySelector(s), $$ = (s, e = D) => [...e.querySelectorAll(s)];
  const LS = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } };
  const neu = (t, k, x) => { const e = D.createElement(t); if (k) e.className = k; if (x != null) e.textContent = x; return e; };
  const knopf = (x, k, f) => { const b = neu('button', k, x); b.type = 'button'; b.onclick = f; return b; };
  let lehr = false; try { lehr = localStorage.getItem('om-unter-ansicht') === 'l'; } catch (e) { }
  let form = LS('om-1kl-form') || (lehr ? 'g' : 's'), seite = null, S = [], n = 0, stand = LS('om-1kl-schritte') || {};
  D.head.append(Object.assign(neu('style'), { textContent: `
.us-weg{display:none!important}
#us-leiste{display:none;position:fixed;left:0;right:0;bottom:0;z-index:50;align-items:center;gap:10px;padding:8px max(14px,env(safe-area-inset-right)) calc(8px + env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left));background:var(--panel);border-top:1px solid var(--line);color:var(--ink)}
body.us-s #us-leiste{display:flex}
#us-leiste .btn,.us-form{min-height:50px;justify-content:center;margin:0}#us-leiste .prim{min-width:130px}#us-leiste a.btn{text-decoration:none}
#us-punkte{flex:1;display:flex;justify-content:center;gap:2px;min-width:0}#us-punkte button{border:0;background:none;padding:0;min-width:24px;flex:0 1 40px;height:44px;display:grid;place-items:center;cursor:pointer}
#us-punkte i{width:14px;height:14px;border-radius:7px;background:none;border:2.5px solid var(--ink-2);transition:width .2s}#us-punkte .w i{background:var(--ink-2)}#us-punkte .ok i{background:#1F8A5B;border-color:#1F8A5B}#us-punkte [aria-current=step] i{width:26px;border-color:var(--ink)}
body.us-s main{padding-bottom:80px!important}body.us-s .page>.pager,body.us-s .us-e,body.us-s #recht-link,body.us-s .sheet.lehrer,body.us-s #fsOff,body.us-s #fsOn{display:none!important}
body.us-s .page.on{padding-top:0}body.us-s .page.on>*{margin-top:0}body.us-s .page.on>*+*{margin-top:12px}body.us-s .page.on>h1{margin-bottom:4px}
.us-rate{max-width:820px}.us-rate .btn{display:flex;width:100%;min-height:60px;margin:10px 0 0;justify-content:flex-start;text-align:left;font-size:21px;white-space:normal}.us-rate p{margin:0 0 6px}.us-rate .us-f{font-size:26px;line-height:1.3;font-weight:600;margin-bottom:16px}.us-rate .r{opacity:1!important;background:#1F8A5B!important;color:#fff!important;border-color:#1F8A5B!important}.us-rate .f{opacity:.55}.us-rate .btn:disabled{cursor:default}.us-auf{margin-top:16px!important;font-size:20px}
body:not(.us-s) .us-rate{display:none}
body.us-s .tafel .ctl>span:not(.us-j),body.us-s .tafel .ctl .go,body.us-s .tafel .ctl .cbtn:last-of-type:not(.us-c),body.us-s .tafel .up{display:none!important}body.us-s .tafel .tt{font-size:0}body.us-s .tafel .tt::before{content:"Überleg zuerst, dann schau nach";font-size:16px}
.tafel .us-j{display:none}body.us-s .tafel .us-j{display:inline-flex;flex-wrap:wrap;gap:8px;align-items:center;color:var(--chalk);font:600 17px var(--ff)}.tafel .cbtn.us-c[aria-pressed=true]{background:var(--chalk-y);color:#243}
#us-mehr{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(76px + env(safe-area-inset-bottom));z-index:49;padding:8px 18px;border-radius:20px;background:var(--ink);color:var(--panel);font:600 16px var(--ff);pointer-events:none}#us-mehr[hidden],body:not(.us-s) #us-mehr,body.us-t #us-mehr{display:none}
#us-tasten{display:none;position:fixed;left:0;right:0;bottom:0;z-index:70;gap:6px;justify-content:center;flex-wrap:wrap;padding:8px 10px calc(8px + env(safe-area-inset-bottom));background:var(--panel);border-top:1px solid var(--line);touch-action:manipulation}body.us-t #us-tasten{display:flex}
#us-tasten button{flex:0 1 66px;min-width:44px;height:52px;border:2px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink);font:600 23px var(--ff);-webkit-user-select:none;user-select:none}#us-tasten .fertig{flex-basis:110px;background:#1F8A5B;border-color:#1F8A5B;color:#fff;font-size:19px}
@media (max-width:620px){#us-tasten button{flex-basis:46px}#us-leiste .btn{padding:0 12px}#us-leiste .prim{min-width:0}#us-punkte button{min-width:14px}.us-form{font-size:15px}}
@media print{#us-leiste,#us-tasten{display:none!important}}` }));

  /* ---------- Schritte ---------- */
  const leiste = neu('nav'), punkte = neu('div'), zur = knopf('Zurück', 'btn', () => geh(n - 1)), wei = knopf('Weiter', 'btn prim', () => n < S.length - 1 ? geh(n + 1) : (location.hash = '#' + next().id)), ueb = neu('a', 'btn', 'Jetzt genau das üben');
  leiste.id = 'us-leiste'; leiste.setAttribute('aria-label', 'Schritte'); punkte.id = 'us-punkte'; leiste.append(zur, punkte, ueb, wei); body.append(leiste);
  const mehr = neu('div', '', 'Unten geht es weiter ↓'); mehr.id = 'us-mehr'; mehr.hidden = true; body.append(mehr); addEventListener('scroll', () => { if (scrollY > 30) mehr.hidden = true; }, { passive: true });
  const next = () => W.OM.pages[W.OM.pages.findIndex(d => d.id === seite.id) + 1], hoehe = () => innerHeight - $('.fsbar').offsetHeight - leiste.offsetHeight - 24;
  const sicht = e => !e.classList.contains('us-weg') && getComputedStyle(e).display !== 'none';
  const alles = p => { p.style.zoom = p.style.maxWidth = p.style.marginTop = ''; $$('.us-weg', p).forEach(e => e.classList.remove('us-weg')); };
  const hoch = p => { const a = $$(':scope>*', p).filter(sicht); return a.length ? a.at(-1).getBoundingClientRect().bottom - a[0].getBoundingClientRect().top : 0; };
  /* Zusammengehöriges bleibt beisammen: Überschriften und kurze Sätze kleben am Nächsten, Aufgabenreihen an ihren Knöpfen */
  function teile(p) {
    alles(p); p.style.maxWidth = '940px'; const H = hoehe(), max = H / .8, G = []; let kopf = [], reihe = null;
    for (const e of p.children) {
      if (e.matches('.kicker,.pager,h1,.lead,.us-rate,.sheet.lehrer,script')) continue;
      if (e.matches('.rk-nav')) { reihe = [...kopf, e]; kopf = []; G.push(reihe); continue; }
      if (reihe && e.matches('.panel,.rk-weiter')) { reihe.push(e); if (e.matches('.rk-weiter')) reihe = null; continue; }
      if (!sicht(e)) { (G.at(-1) || kopf).push(e); continue; }
      const h = e.offsetHeight; if (h < 70 && !e.matches('.sheet') && !e.querySelector('button,input')) { kopf.push(e); continue; }
      if (h < 80 && G.length && e.matches('.sheet')) { G.at(-1).push(e); continue; }
      const l = G.at(-1); if (l && !kopf.length && l.every(x => x.matches('.merk')) && e.matches('.merk') && l.reduce((a, x) => a + x.offsetHeight + 12, h) < H) { l.push(e); continue; }
      if (l && !kopf.length && l.every(x => x.matches('.tafel')) && e.matches('.tafel') && l.reduce((a, x) => a + x.offsetHeight + 12, h) < H) { l.push(e); continue; }
      if ((e.matches('.block') || !e.className) && h > max) { const T = zerleg(e, max); if (T) { T.forEach((t, i) => G.push(Object.assign([...(i ? [] : kopf), e], { nur: t, wo: T.wo }))); kopf = []; continue; } }
      G.push([...kopf, e]); kopf = [];
    }
    if (kopf.length) (G.at(-1) || (G.push([]), G[0])).push(...kopf);
    const titel = [$(':scope>h1', p), $(':scope>.lead', p)].filter(Boolean), r = $(':scope>.us-rate', p);
    if (r) { G.unshift([...titel.slice(0, 1), r]); if (titel[1]) G[1] && G[1].unshift(titel[1]); } else if (G[0]) G[0].unshift(...titel);
    return G;
  }
  /* Ein Block, der auch verkleinert nicht passt, wird zwischen seinen großen Teilen getrennt. Überschrift und Anleitung bleiben stehen */
  function zerleg(b, max) {
    let wo = b, h0 = 0, K; for (;;) { K = [...wo.children].filter(sicht); const g = K.filter(e => e.offsetHeight > 110); if (g.length !== 1 || g[0].className || g[0].tagName !== 'DIV') break; h0 += wo.offsetHeight - g[0].offsetHeight; wo = g[0]; }
    let i = K.findIndex(e => e.offsetHeight > 110 || e.querySelector('button,input')); if (i < 0) return null;
    const k = K.slice(0, i); h0 += k.reduce((a, e) => a + e.offsetHeight + 12, 0); const T = [[]]; let h = h0;
    if (!K.slice(i).every(e => e.matches('.panel,.stage,.rf,.tafel,.merk,.tips,.block,.rk-nav,.rk-weiter,.fb,p') || e.offsetHeight < 110 || e.querySelector('.tafel,.rf,.fb'))) return null;
    for (const e of K.slice(i)) { const x = e.offsetHeight + 12; if (T.at(-1).length && h + x > max && x > 110) { T.push([]); h = h0; } T.at(-1).push(e); h += x; }
    return T.length > 1 ? Object.assign(T.map(t => new Set([...k, ...t])), { wo }) : null;
  }
  function passt() {
    const p = seite, H = hoehe(); let best = [1e9, 1100]; p.style.zoom = p.style.marginTop = '';
    const M = [1100, 940, 800, 680].filter(m => m < innerWidth + 100); for (const m of M.length ? M : [innerWidth]) { p.style.maxWidth = m + 'px'; const h = hoch(p); if (h < best[0] - 8) best = [h, m]; if (h <= H) break; }
    p.style.maxWidth = best[1] + 'px'; if (best[0] > H) p.style.zoom = Math.max(.8, H / best[0] - .005); else p.style.marginTop = Math.min(48, (H - best[0]) / 3) + 'px';
    return best[0] * .8 - H;
  }
  function geh(i, still) {
    n = Math.max(0, Math.min(S.length - 1, i)); const p = seite, an = new Set(S[n]), alle = new Set(S.flat());
    alles(p); for (const e of p.children) if (!an.has(e) && (alle.has(e) || e.matches('h1,.lead,.kicker,.pager,.us-rate'))) e.classList.add('us-weg');
    if (S[n].nur) for (const e of S[n].wo.children) if (!S[n].nur.has(e) && S.some(s => s.nur && s.nur.has(e))) e.classList.add('us-weg');
    /* Der Titel steht auch in der Leiste oben. Wird es eng, macht er Platz */
    if (passt() > 0 && $(':scope>h1:not(.us-weg)', p)) { $(':scope>h1', p).classList.add('us-weg'); passt(); }
    W.scrollTo(0, 0); mehr.hidden = hoch(p) <= hoehe() + 30; merk('u', n); male(); dispatchEvent(new Event('resize')); if (!still) tasten(null);
    const h = $(':scope>h1:not(.us-weg),:scope>.block:not(.us-weg) h3', p); if (!still && h) { h.tabIndex = -1; h.style.outline = 'none'; h.focus({ preventScroll: true }); }
  }
  function male() {
    const T = aufgaben(seite), z = stand[seite.id] || {};
    punkte.replaceChildren(...S.map((s, i) => { const t = T.filter(e => s.some(x => x.contains(e)) && (!s.nur || [...s.nur].some(x => x.contains(e)))), b = knopf('', (t.length && t.every(e => geloest.has(e)) ? 'ok ' : '') + ((z.u || []).includes(i) ? 'w' : ''), () => geh(i)); b.append(neu('i')); b.setAttribute('aria-label', `Schritt ${i + 1} von ${S.length}`); if (i === n) b.setAttribute('aria-current', 'step'); return b; }));
    zur.style.visibility = n ? '' : 'hidden'; const letzt = n === S.length - 1, d = next(); wei.textContent = letzt ? 'Nächste Seite' : 'Weiter'; wei.style.display = letzt && !d ? 'none' : '';
    const st = W.KL1[seite.id]; ueb.style.display = letzt && st ? '' : 'none'; if (st) ueb.href = '/zahlenwald/#ue-' + st;
  }

  /* ---------- Was ist geschafft? Alle Schritte gesehen und mindestens die Hälfte der Aufgaben gelöst ---------- */
  const geloest = new WeakSet(), aufgaben = p => $$('.fb,.tafel', p).filter(e => !e.closest('.us-rate') && !(e.matches('.fb') && e.closest('.tafel')));
  function merk(art, i) {
    const id = seite.id, z = stand[id] = stand[id] || {}, L = z[art] = z[art] || []; if (!L.includes(i)) L.push(i); z.s = form === 's' ? S.length : 0; if (form === 's') z.n = n; LS('om-1kl-schritte', stand);
    const T = aufgaben(seite).length, gesehen = form !== 's' || S.every((_, j) => (z.u || []).includes(j)); if (!gesehen || (z.f || []).length < T / 2) return;
    const g = new Set(LS('om-1kl-geschafft') || []); if (!g.has(id)) { g.add(id); LS('om-1kl-geschafft', [...g]); }
  }
  function pruef() { if (!seite) return; const T = aufgaben(seite), z = stand[seite.id] || {}; let neuL = false; T.forEach((e, i) => { if ((e.matches('.fb.ok') || e._ja || (z.f || []).includes(i)) && !geloest.has(e)) { geloest.add(e); neuL = true; if (!(z.f || []).includes(i)) merk('f', i); } }); if (neuL && form === 's' && S.length) male(); }
  /* Tafelfragen gehören in den Unterricht. Allein beantwortet das Kind sie für sich und sagt danach ehrlich, ob es gestimmt hat */
  function tafeln(p) {
    $$('.tafel', p).forEach(t => {
      if (t._us) return; t._us = 1; const a = $('.a', t), b = $$('.cbtn', t).find(x => x.textContent === 'Auflösen'); if (!a || !b) return;
      const j = neu('span', 'us-j', 'Hattest du es?'), ja = knopf('Ja', 'cbtn us-c', () => ant(1)), no = knopf('Noch nicht', 'cbtn us-c', () => ant(0)); j.append(ja, no); j.style.display = 'none';
      const ant = v => { t._ja = v; ja.setAttribute('aria-pressed', String(!!v)); no.setAttribute('aria-pressed', String(!v)); pruef(); };
      $('.ctl', t).append(j); b.addEventListener('click', () => { j.style.display = a.classList.contains('on') ? '' : 'none'; if (form === 's') passt(); });
    });
  }
  function rate(p) {
    const q = RATE[p.id]; if (!q || $('.us-rate', p)) return; const e = neu('div', 'panel us-rate'), auf = neu('p', 'us-auf'), B = q[1].map((x, i) => knopf(x, 'btn', () => { B.forEach((b, j) => { b.disabled = true; b.classList.add(j === q[2] ? 'r' : 'f'); }); auf.innerHTML = `<b>${i === q[2] ? 'Gut geraten.' : 'Das glauben viele.'}</b> `; auf.append(q[3]); passt(); }));
    auf.setAttribute('aria-live', 'polite'); e.append(neu('p', '', 'Rate zuerst'), neu('p', 'us-f', q[0]), ...B, auf); $(':scope>h1', p).after(e);
  }
  const sieh = new MutationObserver(() => pruef());
  function auf() {
    const p = $('.page.on'), s = form === 's' && !!p; if (seite && seite !== p) alles(seite); body.classList.toggle('us-s', s); if (s) body.classList.add('fs'); else if (form === 's') body.classList.remove('fs');
    seite = p; tasten(null); schalter(); sieh.disconnect(); if (!p) { S = []; return; }
    tafeln(p); rate(p); felder(p); sieh.observe(p, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
    const d = next(), st = W.KL1[p.id], z = stand[p.id] || {}; LS('om-1kl-weiter', { id: p.id, st, next: d && [d.id, (d.short || '').replace(/<[^>]+>/g, '')] });
    if (!s) { alles(p); merk('u', 0); pruef(); return; }
    S = teile(p); const fertig = (LS('om-1kl-geschafft') || []).includes(p.id); geh(fertig || z.s !== S.length ? 0 : z.n || 0, true); pruef();
  }

  /* ---------- Umschalten ---------- */
  function schalter() {
    const bar = $('.fsbar'); if (!$('#us-form')) {
      const b = knopf('', 'btn us-form', () => { form = form === 's' ? 'g' : 's'; LS('om-1kl-form', form); if (form === 'g') body.classList.remove('fs'); auf(); }); b.id = 'us-form'; const c = knopf('', 'btn us-form', b.onclick); c.id = 'us-form2'; c.style.cssText = 'width:100%;margin:0 0 10px'; const r = $('.rail .brand'); r.after(c);
      const v = knopf('⛶', 'btn', () => D.fullscreenElement ? D.exitFullscreen() : D.documentElement.requestFullscreen().catch(() => { })); v.setAttribute('aria-label', 'Vollbild'); if (!D.fullscreenEnabled || !D.documentElement.requestFullscreen || matchMedia('(max-width:620px)').matches) v.style.display = 'none'; bar.append(b, v); const i = neu('a', '', 'Impressum, Datenschutz'); i.href = '/impressum/'; if (W.top !== W) i.target = '_top'; i.style.cssText = 'display:flex;align-items:center;min-height:44px;font-size:14px;color:inherit;margin-top:8px'; $('.rail').append(i);
    }
    $('#us-form').textContent = 'Ganze Seite'; $('#us-form2').textContent = form === 's' ? 'Ganze Seite zeigen' : 'Schritt für Schritt zeigen'; $('#us-form').style.display = form === 's' ? '' : 'none';
  }

  /* ---------- Zifferntasten statt der iPad-Tastatur ---------- */
  const T = neu('div'); let feld = null; T.id = 'us-tasten'; T.setAttribute('role', 'group'); T.setAttribute('aria-label', 'Zifferntasten'); body.append(T);
  const art = e => e.matches('input.in:not([type=search])') && !/^Name|Einheiten/.test(e.getAttribute('aria-label') || '') ? (e._im || e.getAttribute('inputmode') ? 'z' : /Rechnung/.test(e.getAttribute('aria-label') || '') || /\d/.test(e.value) ? 'r' : '') : '';
  const grob = matchMedia('(pointer:coarse)').matches;
  function felder(p) { if (grob) $$('input.in', p).forEach(e => { if (e._im || !art(e)) return; const a = art(e); e._im = a; e.inputMode = 'none'; }); }
  function tasten(e) {
    feld = e; body.classList.toggle('us-t', !!e); if (!e) return;
    const r = e._im === 'r', K = [...'1234567890', ',', '−', ...(r ? ['+', '·', ':', '(', ')'] : []), '⌫', 'Fertig'];
    T.replaceChildren(...K.map(k => { const b = neu('button', k === 'Fertig' ? 'fertig' : '', k); b.type = 'button'; if (k === '⌫') b.setAttribute('aria-label', 'Löschen'); b.addEventListener('pointerdown', x => { x.preventDefault(); druck(k); }); b.addEventListener('mousedown', x => x.preventDefault()); return b; }));
    requestAnimationFrame(() => { if (e._im === 'z') e.select(); const u = e.getBoundingClientRect(), t = T.getBoundingClientRect(); if (u.bottom > t.top - 8 || u.top < 70) e.scrollIntoView({ block: 'center' }); });
  }
  function druck(k) {
    const e = feld; if (!e) return; if (D.activeElement !== e) e.focus();
    if (k === 'Fertig') { const ev = t => new KeyboardEvent(t, { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true }); e.dispatchEvent(ev('keydown')); e.dispatchEvent(ev('keyup')); e.dispatchEvent(new Event('change', { bubbles: true })); if (feld === e) e.blur(); return; }
    let a = e.selectionStart ?? e.value.length, b = e.selectionEnd ?? a; if (k === '⌫') { if (a === b) a = Math.max(0, a - 1); k = ''; } if (e.maxLength > 0 && e.value.length - (b - a) + k.length > e.maxLength) return;
    e.setRangeText(k, a, b, 'end'); e.dispatchEvent(new InputEvent('input', { bubbles: true, data: k || null, inputType: k ? 'insertText' : 'deleteContentBackward' }));
  }
  D.addEventListener('focusin', e => { if (!grob || !e.target.matches) return; if (e.target.matches('input.in')) felder(e.target.parentNode); tasten(e.target._im ? e.target : null); });
  D.addEventListener('focusout', () => setTimeout(() => { if (feld && D.activeElement !== feld) tasten(null); }, 0));

  D.addEventListener('keydown', e => { if (form !== 's' || !seite || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return; e.preventDefault(); e.stopImmediatePropagation(); if (e.key === 'ArrowRight') wei.click(); else if (n) geh(n - 1); }, true);
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(x => D.addEventListener(x, () => setTimeout(() => { if (form === 's' && seite) { body.classList.add('fs'); geh(n, true); } }, 60)));
  let rt = 0, bw = innerWidth, bh = innerHeight; addEventListener('resize', e => { if (!e.isTrusted) return; clearTimeout(rt); rt = setTimeout(() => { if (form !== 's' || !seite || bw === innerWidth && Math.abs(bh - innerHeight) < 4 || feld) return; bw = innerWidth; bh = innerHeight; const alt = S[n]; S = teile(seite); geh(Math.max(0, S.findIndex(s => alt && s.includes(alt.at(-1)))), true); }, 200); });
  addEventListener('hashchange', auf); auf();
})();
