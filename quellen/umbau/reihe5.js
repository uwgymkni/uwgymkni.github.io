/* ================= Reihen: Von Zeile zu Zeile ändert sich genau eine Zahl (28.12.2026) =================
   Die Antwort wird zuerst ins Bild gesetzt, dann nachgesehen. Gelöste Zeilen bleiben stehen, am Schluss sieht man das Muster.
   Eine Reihe beschreibt sich selbst: ART[id] = { titel, zeilen, gl, loes, bau (Landschaft), zeig (was dazukommt), ort/greif (Bild ↔ Wert), Texte }. */
const REIHEN = (() => {
  const E = (t, a, p, txt) => { const e = document.createElementNS('http://www.w3.org/2000/svg', t); for (const k in a) if (a[k] != null) e.setAttribute(k, a[k]); if (txt != null) e.textContent = txt; if (p) p.append(e); return e; };
  const D = (t, c, ...k) => { const e = document.createElement(t); if (c) e.className = c; e.append(...k.filter(x => x != null)); return e; };
  const ruhig = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const zahl = (v, n = 2) => String(Math.round(v * 10 ** n) / 10 ** n).replace('.', ',').replace('-', '−'), und = e => e.map(x => zahl(x)).join(' und ');
  let saat = 1, lfd = 0; const zz = () => (saat = saat * 16807 % 2147483647) / 2147483647;
  const zack = (a, b, r, n) => { let p = [a, b]; for (let i = 0; i < n; i++, r *= .52) p = p.flatMap((q, j) => j ? [[(p[j - 1][0] + q[0]) / 2 + (zz() - .5) * r * .35, (p[j - 1][1] + q[1]) / 2 + (zz() - .5) * r], q] : [q]); return p; };
  const pfad = p => p.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L'), T = '#14275A', ROT = '#C9252D', GELB = '#FFC91F';
  const LS = 'om5-reihen', lies = () => { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch (e) { return {}; } }, merk = o => { try { localStorage.setItem(LS, JSON.stringify(o)); } catch (e) { } };

  /* ---------- Bausteine der Landschaft, im gestochenen Stil der Startseite ---------- */
  function schraff(S, d, x, y, w, n, dick, farbe) { const id = 'rs' + (++lfd); E('path', { d }, E('clipPath', { id }, S.hint)); const g = E('g', { 'clip-path': `url(#${id})`, stroke: farbe, 'stroke-width': dick }, S.hint); let s = ''; for (let j = 0; j < n; j++) { const px = x + zz() * w * 1.05, py = y + zz() * (S.yB + 20 - y), l = 18 + zz() * 46; s += `M${px.toFixed(1)} ${py.toFixed(1)}l${(-l * .42).toFixed(1)} ${l.toFixed(1)}`; } E('path', { d: s, fill: 'none' }, g); }
  function kette(S, a = 60, b = 128) { E('path', { d: `M-20 ${S.yB + 40}L` + pfad(zack([-20, S.yB - a], [S.VW + 30, S.yB - b], 90, 7)) + `L${S.VW + 30} ${S.yB + 40}Z`, fill: '#B5DBF2' }, S.hint); }
  function fern(S, x, y, w) { const li = zack([x - w, S.yB + 30], [x, y], 40, 5), re = zack([x, y], [x + w, S.yB + 30], 40, 5), mi = zack([x, y], [x + w * .1, S.yB + 30], 34, 4);
    E('path', { d: 'M' + pfad(li) + 'L' + pfad(re) + 'z', fill: '#DCEEF9' }, S.hint); const s = 'M' + pfad(re) + 'L' + pfad([...mi].reverse()) + 'z'; E('path', { d: s, fill: '#BBDBEE' }, S.hint); schraff(S, s, x, y, w, 26, .8, '#7C9BC2'); E('path', { d: 'M' + pfad(li) + 'L' + pfad(re.slice(1)), fill: 'none', stroke: '#7C9BC2', 'stroke-width': 1.3, 'stroke-linejoin': 'round' }, S.hint); }
  const tannen = (a, z, y, h0, h1, sch) => { let s = ''; for (let x = a; x < z; x += sch + zz() * sch * .8) { const h = h0 + zz() * h1, yy = typeof y === 'function' ? y(x) : y; s += `M${x.toFixed(0)} ${(yy - h).toFixed(1)}l${(h * .3).toFixed(1)} ${h.toFixed(1)}h${(-h * .6).toFixed(1)}z`; } return s; };
  function tal(S, wald = true) {
    E('path', { d: `M0 ${S.yB + 30}H${S.VW}V${S.VH}H0z` + (wald ? tannen(-10, S.VW + 15, S.yB + 36, 16, 16, 9) : ''), fill: '#1D5A45' }, S.hint);
    if (!S.hoch) { const he = S.VW * .43, y0 = S.hang, hang = x => y0 + (S.VH - y0 + 8) * Math.pow(Math.max(0, x) / he, 1.75); let d = `M0 ${S.VH + 8}V${hang(0)}`; for (let x = 0; x <= he; x += 12) d += `L${x} ${hang(x).toFixed(1)}`; E('path', { d: d + `L${he} ${S.VH + 8}z` + tannen(-8, he - 10, x => hang(x) + 7, 18, 20, 10), fill: '#174B3A' }, S.hint); }
  }
  const achse = (S, x, t, y = 42) => { E('path', { d: `M${x} ${S.yB + y}v7`, stroke: '#fff', 'stroke-width': 2 }, S.hint); E('text', { x, y: S.yB + y + 29, 'text-anchor': 'middle', class: 'zx' }, S.hint, t); };
  const hoehenschild = (S, y, t, an) => { const k = S.schmal ? 10 : 15, w = S.schmal ? 14 + t.length * 7.4 : 30 + t.length * 8.5, x = S.x0 - (S.hoch ? 40 : 22), s = E('g', { class: 'ht' + (an ? ' an' : '') + (S.schmal ? ' kl' : '') }, S.svg); E('path', { d: `M${x} ${y - k}h${w}l${k * .75} ${k}l${-k * .75} ${k}h${-w}z` }, s); E('text', { x: x + (S.schmal ? 6 : 10), y: y + (S.schmal ? 4.6 : 5.5) }, s, t); };
  const linie = (S, y, an) => { if (an) { E('path', { d: `M${S.x0} ${y}H${S.x1}`, class: 'an1' }, S.svg); E('path', { d: `M${S.x0} ${y}H${S.x1}`, class: 'an2' }, S.svg); } else E('path', { d: `M${S.x0} ${y}H${S.x1}`, class: 'hl' }, S.svg); };
  const weg = (S, d, p = S.svg) => { const w = E('g', {}, p); E('path', { d, class: 'rw0' }, w); E('path', { d, class: 'rw' }, w); return w; };
  /* Bild für Bild zeichnen, solange die Ansicht offen ist */
  const film = (S, dauer, f, aus) => { if (S.bild || ruhig()) { f(1); aus && aus(); return; } let t0 = null; const nr = ++S.film; const s = t => { if (nr !== S.film || !S.el.isConnected) return; if (t0 == null) t0 = t; const u = Math.min(1, (t - t0) / dauer); f(u); if (u < 1) requestAnimationFrame(s); else aus && aus(); }; requestAnimationFrame(s); };
  const ein = (e, ms = 700, spaet = 0) => { if (!ruhig()) e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ms, delay: spaet, fill: 'backwards' }); return e; };

  const ART = {};
  /*REIHEN*/

  /* ---------- Der Ablauf ---------- */
  function masse(S, r) {
    const hoch = r.width < 860, VW = Math.max(hoch ? 420 : 860, Math.min(hoch ? 700 : 1180, r.width)), VH = r.height * VW / r.width;
    Object.assign(S, { hoch, VW, VH, f: VW / r.width, x0: hoch ? 46 : VW * .4 + 18, x1: VW - (hoch ? 22 : 34), yB: VH - (hoch ? 176 : 88), oben: hoch ? (r.buch ? VH * .42 : Math.max(VH * .3, 100 + 66000 / VW)) : 74, schmal: VW < 560, buch: r.buch });
    [S.hint, S.mitte, S.svg].forEach(s => { s.replaceChildren(); s.setAttribute('viewBox', `0 0 ${VW} ${VH}`); });
  }
  function start(host, id, v0) {
    const A = ART[id]; let v = v0 || 0, V, Z, i, m, keine, versuch, zu, buch, ende, cur, br = 0, ho = 0;
    const S = { film: 0, hint: E('svg', { class: 'bn-h', 'aria-hidden': 'true' }), mitte: E('svg', { class: 'bn-n', 'aria-hidden': 'true' }), svg: E('svg', { class: 'bn-v', role: 'img', tabindex: 0 }) };
    const gl = D('p', 'bn-g'), wort = D('p', 'bn-w'), blatt = D('div', 'bn-buch'), pf = D('div', 'pfosten'), li = D('div', 'bn-l', D('h1', '', A.titel), gl, wort, blatt);
    const heim = D('button', 'leise bn-heim', 'Zurück zu den Höhenmetern'); heim.type = 'button'; heim.dataset.ort = 'uebung/reihen';
    wort.setAttribute('aria-live', 'polite'); const el = S.el = D('section', 'bn r-' + id, S.hint, S.mitte, S.svg, li, pf, heim); host.replaceChildren(el);
    const erg = e => A.erg ? A.erg(e, V) : e.length ? und(e) : 'keine', z = () => Z[Math.min(i, Z.length - 1)];

    function neu(n) { v = n % A.var.length; V = S.V = A.var[v]; Z = V.z; i = 0; m = []; keine = false; versuch = 0; zu = false; buch = []; ende = false; cur = A.mitte(Z[0], V); buchZeigen(); zeichne(); stand(); sag(A.los(V)); }
    function zeichne() {
      const r = el.getBoundingClientRect(); if (r.width < 50) return; S.film++; masse(S, { width: r.width, height: r.height, buch: blatt.offsetHeight > 0 }); saat = 41 + id.length * 7 + v; S.hang = Math.max(S.yB - 122, (li.offsetTop + li.offsetHeight) * S.f + 34);
      A.bau(S, V); buch.forEach((b, k) => A.weg && A.weg(S, b, k, true)); br = r.width; ho = r.height;
    }
    const marke = (g, x, art) => { const [px, py] = S.ort(z(), x), h = E('g', { class: 'mk ' + art, transform: `translate(${px} ${py})` }, g); E('circle', { r: 12 }, h);
      const t = A.marke(x, V), w = 22 + t.length * 8.2, fein = A.fein && art === 'neu', [dx, dy] = S.schild ? S.schild(z(), x) : [0, -36]; const s = E('g', { transform: `translate(${dx} ${dy})` }, h); E('rect', { x: -w / 2, y: -14, width: w, height: 28 }, s); E('text', { y: 6, 'text-anchor': 'middle' }, s, t);
      if (fein) [[-1, '−', -w / 2 - 22], [1, '+', w / 2 + 22]].forEach(([d, c, xx]) => { const k = E('g', { class: 'fein', 'data-d': d, transform: `translate(${xx} 0)` }, s); E('circle', { r: 17 }, k); E('text', { y: 7, 'text-anchor': 'middle' }, k, c); });
      if (art === 'falsch') E('path', { d: 'M-5 -5L5 5M5 -5L-5 5' }, h); return h; };
    function buchZeigen(frisch) {
      blatt.replaceChildren(D('h2', '', 'Gipfelbuch')); const t = D('table', ende ? 'viel' : ''), voll = ende ? A.mehr : [];
      t.innerHTML = `<tr><th>${A.kopf[0]}</th><th>${A.kopf[1]}</th>${voll.map(x => `<th>${x}</th>`).join('')}</tr>` + Z.map((zz, k) => { const b = buch[k]; return `<tr class="${b ? '' : 'leer'}"><td>${A.zell(zz, V)}</td><td>${b ? erg(b.e) : ''}</td>${ende ? A.extra(zz, b.e, V, k, buch).map(x => `<td>${x}</td>`).join('') : ''}</tr>`; }).join('');
      blatt.append(t); if (frisch) { const q = t.rows[buch.length]; q && q.classList.add('frisch'); }
    }
    function stand(frisch) {
      if (!S.VW) return; S.film++; S.svg.replaceChildren(); const c = z(); A.zeig(S, { z: c, buch, zu, ende, frisch, Z }, V);
      if (!zu) { m.forEach(x => marke(S.svg, x, 'neu')); const [px, py] = S.ort(c, cur); E('path', { d: `M${px} ${py - 16}l-7 -11h14z`, class: 'zeiger' }, S.svg); }
      S.svg.setAttribute('aria-label', zu ? A.titel + ' mit den gelösten Zeilen.' : `${A.titel}. Pfeiltasten bewegen den Zeiger, Eingabe setzt eine Marke.`);
      gl.innerHTML = A.gl(c, V); buchZeigen(frisch);
      const knopf = (t, fn, gelb, an) => { const k = D('button', 'schild' + (gelb ? '' : ' weiss'), t.replace(/ ([=+−]) /g, '\u00a0$1\u00a0')); k.type = 'button'; k.onclick = fn; if (an != null) k.setAttribute('aria-pressed', String(an)); return k; }, n2 = (v + 1) % A.var.length;
      pf.replaceChildren(...(ende ? [knopf(A.var.length > 1 ? A.var[n2].name : 'Noch einmal', () => neu(n2), 1), knopf('Alle Reihen', () => { location.hash = 'reihe'; })] : zu ? [knopf(`Weiter: ${A.schild(Z[i + 1], V)}`, weiter, 1)] : [knopf('Nachsehen', schau, 1), A.keine ? knopf(A.keine, () => { keine = !keine; m = []; stand(); }, 0, keine) : null].filter(Boolean)));
    }
    const sag = (h, art) => { wort.innerHTML = h.replace(/(\d) (km|m²|m|€|%)(?![a-zäöü])/g, '$1\u00a0$2'); wort.className = 'bn-w' + (art ? ' sagt' + (art === 'ja' ? ' ja' : '') : ''); };
    function weiter() { i++; m = []; keine = false; versuch = 0; zu = false; cur = A.mitte(Z[i], V); stand(); sag(A.weiter ? A.weiter(i, Z, V) : i === 1 ? 'Nur eine Zahl hat sich geändert. Was erwartest du?' : i === Z.length - 1 ? 'Die letzte Zeile. Überleg zuerst, was kommen muss.' : 'Und jetzt?'); }
    function schau() {
      const c = z(), e = A.loes(c, V), gut = x => e.some(y => Math.abs(x - y) < 1e-6), ok = keine ? !e.length : m.length === e.length && m.every(gut);
      if (!keine && !m.length) return sag(`Setz zuerst eine Marke ${A.wohin}${A.keine ? `, oder nimm das Schild „${A.keine}“` : ''}.`);
      if (ok) return fertig(e);
      versuch++; const f = m.find(x => !gut(x)); let h = keine ? A.doch(c, e, V) : f != null ? A.falsch(c, f, e, V) : A.fehlt(c, m[0], V);
      if (versuch > 1 || !e.length && !keine) return fertig(e, h + (e.length ? ` Richtig: ${erg(e)}.` : ' ' + A.leer));
      stand(); if (f != null) [...S.svg.querySelectorAll('.mk.neu')].forEach((g, k) => { if (!gut(m[k])) g.replaceWith(marke(S.svg, m[k], 'falsch')); }); sag(h, 'nein');
    }
    function fertig(e, h) {
      const c = z(), b = { z: c, e, ok: !h }; buch.push(b); zu = true; if (i === Z.length - 1) ende = true; try { IK5.log(A.kind, null, h ? 0 : versuch ? .5 : 1, 'hm', 0, null); } catch (x) { }
      A.weg && A.weg(S, b, i); stand(true); sag(h || A.ja(c, e, i, V), h ? 'nein' : 'ja');
      if (ende) { const M = lies(), alt = M[id] || {}; M[id] = { n: (alt.n || 0) + 1, best: Math.max(alt.best || 0, buch.filter(x => x.ok).length), z: Z.length }; merk(M); const mein = buch; setTimeout(() => { if (mein === buch && el.isConnected) sag(A.schluss(V, blatt.offsetHeight > 0), 'ja'); }, h ? 5200 : 3200); }
    }
    const setz = x => { keine = false; const n = A.n || 1; if (n === 1) m = [x]; else { const t = m.findIndex(y => Math.abs(y - x) < 1e-6 + (A.nah || 0)); if (t >= 0) m.splice(t, 1); else if (m.length < n) m.push(x); else m[Math.abs(m[0] - x) < Math.abs(m[1] - x) ? 0 : 1] = x; } cur = x; stand(); };
    let zieh = false; const ort = e => { const r = S.svg.getBoundingClientRect(); return [(e.clientX - r.left) * S.VW / r.width, (e.clientY - r.top) * S.VH / r.height]; };
    S.svg.onpointerdown = e => { if (zu || !S.VW) return; const f = e.target.closest('.fein'); if (f) { e.preventDefault(); return setz(A.klemm(m[0] + +f.dataset.d * A.fein, V)); } const x = S.greif(z(), ...ort(e)); if (x == null) return; setz(x); if ((A.n || 1) === 1) { zieh = true; try { S.svg.setPointerCapture(e.pointerId); } catch (_) { } e.preventDefault(); } };
    S.svg.onpointermove = e => { if (!zieh) return; const x = S.greif(z(), ...ort(e)); if (x != null && x !== m[0]) setz(x); }; S.svg.onpointerup = S.svg.onpointercancel = () => { zieh = false; };
    S.svg.onkeydown = e => { if (zu) return; const k = e.key, d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: 1, ArrowDown: -1 }[k]; if (d) { cur = A.klemm(cur + d * A.schritt, V); if ((A.n || 1) === 1) setz(cur); else stand(); } else if (k === 'Enter' || k === ' ') { if ((A.n || 1) > 1 || !m.length) setz(cur); else schau(); } else return; e.preventDefault(); };
    new ResizeObserver(() => { const r = el.getBoundingClientRect(); if (r.width < 50 || (Math.abs(r.width - br) < 2 && Math.abs(r.height - ho) < 2)) return; zeichne(); stand(); }).observe(el);
    neu(v);
  }

  /* ---------- Übersicht: jede Reihe zeigt ihr fertiges Bild ---------- */
  function bild(id) {
    const A = ART[id], V = A.var[0], S = { film: 0, bild: 1, V, el: { isConnected: true }, hint: E('svg', {}), mitte: E('svg', {}), svg: E('svg', { class: 'bn-v' }) }; masse(S, { width: 1180, height: 455 }); saat = 41 + id.length * 7; S.hang = 900;
    A.bau(S, V); const buch = V.z.map(z => ({ z, e: A.loes(z, V), ok: 1 })); buch.forEach((b, k) => A.weg && A.weg(S, b, k, true)); A.zeig(S, { z: V.z[V.z.length - 1], buch, zu: 1, ende: 1, Z: V.z }, V);
    const a = E('svg', { viewBox: `${S.x0 - 34} 35 ${S.VW - S.x0 + 34} 420`, class: 'rb', 'aria-hidden': 'true', preserveAspectRatio: 'xMidYMid slice' }); [[S.hint, 'bn-h'], [S.mitte, 'bn-n'], [S.svg, 'bn-v']].forEach(([s, c]) => { const g = E('g', { class: c }, a); g.append(...s.childNodes); }); return a;
  }
  function uebersicht(host) {
    const M = lies(), n = Object.keys(ART).filter(k => M[k]).length, heim = D('button', 'leise', 'Zu den Höhenmetern'); heim.type = 'button'; heim.dataset.ort = 'uebung/alle';
    host.replaceChildren(D('section', 'reihen', D('header', '', D('h1', '', 'Eine Zahl ändert sich'), D('p', '', 'Jede Reihe besteht aus fünf oder sechs kurzen Aufgaben. Setz zuerst deine Antwort ins Bild, dann schau nach. Am Schluss zeigt sich ein Muster.' + (n ? ` ${n} von ${Object.keys(ART).length} hast du schon.` : '')), heim),
      D('div', 'rk', ...Object.keys(ART).map(id => { const A = ART[id], b = D('button', 'rka', bild(id), D('b', '', A.titel), D('span', '', A.unter)); b.type = 'button'; b.dataset.ort = 'reihe/' + id; if (M[id]) b.append(D('em', '', M[id].best === M[id].z ? 'ohne Fehler geschafft' : `geschafft, ${M[id].best} von ${M[id].z} auf Anhieb`)); return b; }))));
  }
  return { ART, titel: id => (ART[id] || {}).titel || 'Reihen', kap: id => (ART[id] || {}).kap, oeffne: (host, id) => { if (ART[id]) start(host, id); else uebersicht(host); } };
})();
