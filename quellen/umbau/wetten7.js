/* Punkt im Diagramm, der von jeder Runde stehen bleibt; ältere Runden werden kleiner */
const altePunkte = G => { [...G.children].forEach(c => { c.setAttribute('r', 5); c.setAttribute('opacity', .55); }); };
/* ---------- Drei Schachteln: Schnittlänge stecken, falten, mit Reis füllen ---------- */
const SCHPKT = [];
function schachtelWette(el, s) {
  let K = [], u = 0, fu = 0, film = null; const L = BL / 10, B = BB / 10, FARBE = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const sc = scene3d({ h: 300, span: 10, c: [0, 0, .3], yaw: -.3, pitch: .74, dist: 26, drag: false }), cy = Math.cos(.3), sy = Math.sin(.3);
  const kiste = (g, d, k) => {
    const c = (k.v || 0) / 10, a = u * Math.PI / 2, co = Math.cos(a) * c, si = Math.sin(a) * c, P = ([x, y, z]) => [x - L / 2 + d * cy, y - B / 2 + d * sy, z], poly = (p, col, op) => g.poly(p.map(P), col, op), o = { sk: .55 }, F = FARBE(k.c);
    poly([[c, c, 0], [L - c, c, 0], [L - c, B - c, 0], [c, B - c, 0]], C3.card, { sk: .55, bias: .3 });
    if (c) {
      poly([[c, c, 0], [c, B - c, 0], [c - co, B - c, si], [c - co, c, si]], C3.card, o); poly([[L - c, c, 0], [L - c, B - c, 0], [L - c + co, B - c, si], [L - c + co, c, si]], C3.card, o); poly([[c, c, 0], [L - c, c, 0], [L - c, c - co, si], [c, c - co, si]], C3.card, o); poly([[c, B - c, 0], [L - c, B - c, 0], [L - c, B - c + co, si], [c, B - c + co, si]], C3.card, o);
      if (u < .98) for (const [x, y] of [[0, 0], [L - c, 0], [0, B - c], [L - c, B - c]]) poly([[x, y, 0], [x + c, y, 0], [x + c, y + c, 0], [x, y + c, 0]], F, { a: .8 * (1 - u), sa: 1 - u, flat: true, bias: .2 });
      if (fu > 0) { const z = si * fu; poly([[c, c, z], [L - c, c, z], [L - c, B - c, z], [c, B - c, z]], [246, 238, 216], { sk: .82, flat: true }); }
    }
    g.text(P([L / 2, -.42, 0]), k.n, F, { top: true, size: 15, w: 700 }); if (k.v != null) g.text(P([L / 2, B, si + .42]), fu >= 1 ? fmt(BV(k.v), 0) + ' cm³' : fmt(k.v, 1) + ' cm', fu >= 1 ? F : C3.ink, { top: true, size: fu >= 1 ? 19 : 15, w: 750 });
  };
  sc.set((g, st) => { const r = sc.cv.getBoundingClientRect(), n = Math.max(1, K.length); st.zoom = Math.min(r.width / (n * 3.3 + .5), r.height / 3.25) * 10 / Math.min(r.width, r.height * 1.7); K.forEach((k, i) => kiste(g, (i - (n - 1) / 2) * 3.3, k)); });
  const pl = new Plot({ H: 278, x0: 0, x1: 10.5, y0: 0, y1: 1250, pl: 64, pb: 60 }); pl.axes({ xt: 1, yt: 250, yl: 'Inhalt in cm³', yc: ' ' }); S('text', { x: pl.X(5.25), y: 270, 'text-anchor': 'middle', class: 'lb', text: 'Schnittlänge x in cm' }, pl.svg); const wp = S('g', {}, pl.g.over), wm = S('g', {}, pl.g.over), wf = S('g', {}, pl.g.top);
  const zeigP = F => { wm.innerHTML = ''; F.forEach(k => { const x = pl.X(k.v), y = pl.Y(BV(k.v) * fu); S('path', { d: `M${x} ${pl.Y(0)}V${y}`, stroke: k.c, 'stroke-width': 2.5, opacity: .55 }, wm); S('circle', { cx: x, cy: y, r: 9, fill: k.c, stroke: '#05070D', 'stroke-width': 2 }, wm); }); };
  const W = s.wette = wette(s, {
    solo: true, q: 'Wie lang soll der Schnitt sein, damit am meisten hineinpasst?', sub: 'An jeder Ecke eines A4-Blatts kommt ein Quadrat weg, dann werden die Ränder hochgeklappt.', von: 0, bis: 10.5, fein: .1, nah: .5, tipp: 'unten auf die Achse tippen', start: 'Falten und füllen', nochmal: 'Noch einmal, andere Schnitte', bleibt: 'Die Punkte von vorhin bleiben stehen.', laeuft: 'Gefüllt wird mit Reis, bis zum Rand.',
    sag: v => fmt(v, 1) + ' cm', wert: v => -BV(v), lies: v => fmt(BV(v), 0) + ' cm³', tausch: true, bei: 'Schnitt', gut: 'die größte',
    mal(k, an) { if (an >= 0 && (u || fu)) { u = fu = 0; wm.innerHTML = ''; } K = k; sc.render(); fahnen(wf, k, an, x => pl.X(x), pl.Y(0), pl.X(10.5)); },
    lauf(F, fertig) { altePunkte(wp); film = tween(1.7, a => { u = ease(a); sc.render(); }, () => { film = tween(2, a => { fu = Math.max(.001, a); sc.render(); zeigP(F); }, () => { fu = 1; sc.render(); wm.innerHTML = ''; F.forEach(k => { SCHPKT.push([k.v, k.c]); S('circle', { cx: pl.X(k.v), cy: pl.Y(BV(k.v)), r: 9, fill: k.c, stroke: '#05070D', 'stroke-width': 2 }, wp); }); fertig(); }); }); },
    halt() { film && film.stop(); u = fu = 0; wm.innerHTML = ''; sc.render(); },
    satz(F, b, klasse) { const z = BV(BXM) - BV(b.v), V = fmt(BV(b.v), 0); return (klasse && F.length > 1 ? `<b>${b.n} hat die größte Schachtel,</b> ${V} cm³. Was habt ihr euch überlegt?` : `<b>In ${klasse ? 'die' : 'deine'} Schachtel passen ${V} cm³ Reis.</b>`) + (z < 3 ? ' Mehr geht aus diesem Blatt fast nicht heraus.' : ` Es geht noch ${fmt(z, 0)} cm³ mehr.`); },
    fertig() { s.done('<b>Aus jedem Versuch ist ein Punkt geworden.</b> Im nächsten Schritt siehst du die ganze Kurve, auf der sie liegen.'); }
  });
  pl.drag((p, st) => W.greif(p.x, st), () => W.loslassen()); sym(pl.svg, d => W.taste(d), 'Schnittlänge, mit den Pfeiltasten in Millimetern verschiebbar');
  el.append(dstage(sc.el, pl.svg));
}
/* ---------- Sprung aus der Stratosphäre: Wann ist er am schnellsten? ---------- */
function sprungWette(el, s) {
  const { Tm, tmax, VV, HH } = STR, ch = 560, sv = S('svg', { viewBox: `0 0 300 ${ch}`, class: 'plot' }), id = 'hi' + (++_pid), lg = S('linearGradient', { id, x1: 0, x2: 0, y1: 0, y2: 1 }, S('defs', {}, sv)); let film = null;
  [[0, '#0A1220'], [.4, '#10294A'], [.75, '#2A5F92'], [1, '#8CC2E2']].forEach(([o, c]) => S('stop', { offset: o, 'stop-color': c }, lg)); const Yk = km => 20 + (40 - km) / 40 * (ch - 50); S('rect', { x: 70, y: 20, width: 110, height: ch - 50, rx: 10, fill: `url(#${id})` }, sv);
  for (let k = 0; k <= 40; k += 5) { S('line', { x1: 62, x2: 70, y1: Yk(k), y2: Yk(k), stroke: 'rgba(255,255,255,.4)' }, sv); S('text', { x: 56, y: Yk(k) + 4, 'text-anchor': 'end', text: k + ' km' }, sv); }
  [[11, 'Verkehrsflugzeug'], [8.85, 'Mount Everest'], [39, 'Absprung']].forEach(([k, l]) => { S('line', { x1: 70, x2: 180, y1: Yk(k), y2: Yk(k), stroke: 'rgba(255,255,255,.3)', 'stroke-dasharray': '3 4' }, sv); S('text', { x: 187, y: Yk(k) + 4, text: l, style: 'font-size:12.5px' }, sv); });
  const spur = S('line', { x1: 125, x2: 125, y1: Yk(38.97), y2: Yk(38.97), stroke: '#F2C14E', 'stroke-width': 2, opacity: .6 }, sv), jm = S('circle', { cx: 125, cy: Yk(38.97), r: 8, fill: '#F2C14E', stroke: '#05070D', 'stroke-width': 2.5 }, sv);
  const pl = new Plot({ W: 480, H: 650, x0: 0, x1: Tm, y0: 0, y1: 1500, pl: 62, pr: 22, pb: 40 }); pl.axes({ yl: 'Tempo in km/h', yc: ' ', xt: 60, yt: 250, xf: v => v + ' s' });
  const cu = pl.path('curve', { stroke: 'var(--dx)', 'stroke-width': 4 }), gm = pl.line('over', { stroke: 'var(--gold)', 'stroke-width': 2.5, 'stroke-dasharray': '7 6' }), dA = pl.dot('top', { fill: 'var(--dx)', r: 8 }), gt = pl.text('top', { class: 'lb', style: 'fill:var(--gold)' }), wf = S('g', {}, pl.g.top), v = t => sat(VV, t) * 3.6;
  const zeig = t => { jm.setAttribute('cy', Yk(sat(HH, t) / 1000)); spur.setAttribute('y2', Yk(sat(HH, t) / 1000)); if (t > 0) cu.f(v, 0, t, 400); else cu.setAttribute('d', ''); dA.at(t, v(t)); }, ende = an => { gm.style.display = gt.style.display = an ? '' : 'none'; if (an) { gm.to(tmax, 0, tmax, v(tmax)); gt.at(tmax, v(tmax), `nach ${fmt(tmax, 0)} s: ${fmt(v(tmax), 0)} km/h`, 6, -14); } }; let frisch = true; zeig(0); ende(false);
  const W = s.wette = wette(s, {
    solo: true, q: 'Wann ist er am schnellsten?', sub: 'Absprung in 39 km Höhe. Er fällt rund vier Minuten, dann geht der Schirm auf.', von: 0, bis: Math.floor(Tm), fein: 2, nah: 10, tipp: 'auf die Zeitachse tippen', start: 'Absprung', nochmal: 'Noch ein Sprung', laeuft: 'Fünfzigfaches Tempo.',
    sag: t => fmt(t, 0) + ' s', wert: t => Math.abs(t - tmax), lies: t => Math.abs(t - tmax) < 2 ? 'genau getroffen' : `${fmt(Math.abs(t - tmax), 0)} s zu ${t < tmax ? 'früh' : 'spät'}`, gut: 'am nächsten',
    mal(k, an) { if (an >= 0 && !frisch) { frisch = true; zeig(0); ende(false); } fahnen(wf, k, an, x => pl.X(x), pl.Y(0), pl.X(Tm)); },
    lauf(F, fertig) { frisch = false; film = tween(Tm / 50, u => zeig(u * Tm), () => { ende(true); fertig(); }); },
    halt() { film && film.stop(); zeig(0); ende(false); },
    satz: (F, b, klasse) => `<b>Schon nach rund ${Math.round(tmax / 10) * 10} Sekunden,</b> mit etwa ${fmt(Math.round(v(tmax) / 10) * 10, 0)} km/h. Danach fällt er noch über drei Minuten und wird dabei immer langsamer.${klasse ? ' Woran könnte das liegen?' : ''}`,
    fertig() { s.done(); }
  });
  pl.drag((p, st) => W.greif(p.x, st), () => W.loslassen()); sym(pl.svg, d => W.taste(d), 'Zeitpunkt, mit den Pfeiltasten verschiebbar');
  el.append(h('div', { class: 'cols left' }, dstage(sv), dstage(pl.svg)));
}
