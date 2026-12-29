/* Lernmodule 2 bis 4: zuerst raten, dann ausprobieren. Lädt modul.js.
   Lernen, 2. und 3. Klasse: Vor den Aufträgen einer neuen Station steht eine Frage mit drei Antworten. Dann zeigt das Bild, was stimmt, und beim Merksatz steht der eigene Tipp noch einmal da. In der 4. Klasse gehört das schon zum Modul.
   Vorführen, 2. bis 4. Klasse: dieselbe Frage zum Abstimmen mit Reglern, auf Wunsch ein zweites Mal nach dem Reden mit dem Nachbarn.
   Der Tipp steht beim Lernstand der Station (tp, −1 heißt übersprungen). Fragen: ratefragen.js. Prüfung: quellen/raten_test.py */
(() => {
  'use strict';
  if (typeof SC === 'undefined' || typeof vStation !== 'function') return;
  const M = +location.pathname.match(/([234])-lernen/)[1], P = typeof RATEFRAGEN === 'undefined' ? {} : RATEFRAGEN[M] || {}, kopie = z => structuredClone(z || {}), nr = sc => sc.k + '.' + sc.i;
  /* Satzzeichen bleiben beim Bruch in der Zeile */
  const F = t => (M === 2 ? nb(String(t).replace(/‹([^›\/]+)\/([^›]+)›/g, (_, z, n) => B(z, n))) : T(t)).replace(/(<span class="br">(?:(?!<\/span>).)*<\/span>)\u2060?([.,?!:;)]+)/g, '<span style="white-space:nowrap">$1$2</span>');
  /* Form wie in der 4. Klasse: q Frage, o Antworten, r richtige, an und zu Bild vorher und nachher, t Auflösung */
  SC.forEach(sc => {
    const p = P[nr(sc)]; if (!p) return; const [q, o, r] = p;
    if (M === 2) { sc.tipp = { q, o, r, an: p[3], zu: p[4], t: p[5] }; return; }
    const v = sc.vor[p[3]], an = p[5] || v[1]; sc.tipp = { q, o, r, an, zu: v[3], t: p[4] || v[2] }; sc.vor = [[q, an, sc.tipp.t, v[3]], ...sc.vor.filter(x => x !== v)];
  });
  /* Zugedeckte Stellen liegen als zweites SVG über der Bühne, denn die zeichnet sich ständig neu */
  const DE = typeof RATEDECKEL === 'undefined' ? {} : RATEDECKEL[M] || {}, deckel = (sc, v, an) => {
    $$('.us-deck', v).forEach(e => e.remove()); v.classList.toggle('us-ohne', !!an); const R = an && DE[nr(sc)]; if (!R) return; const s = bu.svg.cloneNode(false); s.removeAttribute('role'); s.removeAttribute('aria-label'); s.setAttribute('aria-hidden', 'true'); s.classList.add('us-deck');
    s.innerHTML = R.map(([x, y, b, h]) => { const g = Math.min(64, h * .8); return `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="9"/><text x="${x + b / 2}" y="${y + h / 2 + g * .36}" font-size="${g}">?</text>`; }).join(''); bu.svg.after(s);
  };

  const css = document.createElement('style'); css.textContent = `.us-ra{display:grid;gap:9px;align-content:start;min-width:0}.us-ra .wahl{margin:0}.us-ra .wahl button:disabled{opacity:1;color:inherit;cursor:default}.us-ra .wahl small,.us-zahl{float:right;margin-left:10px;font-weight:600;opacity:.75}.us-ra p{line-height:1.35;font-weight:600}
.us-in{display:contents}.us-ra .reihe,.us-kn{display:flex;flex-wrap:wrap;gap:8px}.us-rb{display:block;margin-top:9px;font-size:var(--f2);font-weight:500;line-height:1.35}
.us-rate .buehne{pointer-events:none}.us-ohne .out,.us-rate .buehne .bar{visibility:hidden}.us-deck{pointer-events:none}.us-deck rect{fill:var(--p,#fff);stroke:var(--t);stroke-width:2.6;stroke-dasharray:2 7;stroke-linecap:round}.us-deck text{text-anchor:middle;font-weight:800;fill:var(--t)}.us-rate .side{max-height:none}.us-rate .side>.auf,.us-rate .side>.kz{display:none}.us-kind .unten>[data-a="zeig"],.us-kind .unten>[data-a^="ov:"],.us-kind .unten>.us-werk{visibility:hidden}
.us-rate .tabs,.us-ab .tabs,.us-rate .fuss>.bar,.us-rate .fuss>.we,.us-ab .fuss>.bar,.us-lehr .lotz,.us-nk[hidden]{display:none!important}.akte .reihe:has(>[data-auf]){position:sticky;bottom:0;padding:6px 0;background:var(--pa);z-index:2}.us-lehr .us-kn{position:sticky;bottom:0;padding:5px 0;background:var(--p);z-index:2}.us-lang:not(.us-ab) .kopfz h1{font-size:var(--f3);line-height:1.2}.us-rate .fuss>.us-ra{align-self:end}.us-rate .fuss .wahl,.us-ab .fuss>.us-zt{display:flex;gap:10px;align-items:stretch}.us-rate .fuss .wahl button{max-width:250px;min-width:84px}.us-rate .fuss .wahl button:not(.r):not(.f){background:#fff}.us-rate .fuss>.us-we{justify-self:end}
.us-zt{display:grid;gap:8px}.us-st{display:grid;gap:4px;padding:8px 12px 5px;background:#fffc;border-radius:9px;color:inherit;align-content:end}.us-st b{font-size:var(--f2);line-height:1.2}.us-st>div{display:flex;align-items:center;gap:7px}.us-st .btn{width:44px;min-height:44px;min-width:44px;padding:0!important;font-size:24px;line-height:1}
.us-st output{min-width:34px;text-align:center;font-size:var(--f3);font-weight:800}.us-st input{flex:1;min-width:70px;width:90px;height:44px;margin:0;-webkit-appearance:none;appearance:none;background:linear-gradient(var(--t),var(--t)) center/100% 4px no-repeat;cursor:pointer}.us-st input::-webkit-slider-thumb{-webkit-appearance:none;width:30px;height:30px;background:var(--y,var(--gold));border:3px solid var(--t);border-radius:50%}.us-st input::-moz-range-thumb{width:25px;height:25px;background:var(--y,var(--gold));border:3px solid var(--t);border-radius:50%}
.us-st small{font-size:var(--f1);opacity:.8}.us-st small>i{display:block;height:7px;background:currentColor;opacity:.45;border-radius:4px;min-width:2px}.us-ab .fuss{grid-template-columns:auto minmax(0,1fr) auto}.us-ab .fuss>.auf{flex-direction:column;align-items:stretch}.us-ab .fuss>.us-zt{justify-content:center}.fuss .us-st{flex:0 1 270px}.fuss .us-st .btn{--pf:var(--c)}.fuss .us-st>div{flex-wrap:wrap;justify-content:center;row-gap:0}.fuss .us-st input{flex:1 0 100%}
@media(max-width:920px),(orientation:portrait){.us-rate .fuss>.us-ra,.us-ab .fuss>.us-zt{grid-column:1/-1;grid-row:1}.us-rate .fuss .wahl button,.fuss .us-st{flex:1;max-width:none}}
@media(min-width:921px) and (orientation:landscape){.us-breit .fuss{grid-template-columns:minmax(0,1fr) auto}.us-breit .fuss>.auf{grid-column:1/-1}.us-breit .fuss>.bar{grid-column:1;justify-self:center;max-width:none}.us-breit .fuss .bla{display:block;max-width:none;min-height:0}.us-breit .fuss .bla>*+*{margin-left:.5em}.us-breit .fuss .us-rb{display:inline;margin:0 0 0 .45em}.us-breit .fuss .us-rb[hidden]{display:none}}
@media(max-width:560px){.us-rate .fuss .wahl,.us-ab .fuss>.us-zt{flex-direction:column}.us-rate .fuss>.auf{grid-column:1/-1;grid-row:2}.us-rate .fuss>.us-we{grid-column:1/-1;grid-row:3}}`; document.head.append(css);

  /* 3. Klasse: Neben vielen Reglern wird die Sprechblase schmal und hoch, und für das Bild bleibt nichts. Dann steht sie in einer eigenen Zeile darüber */
  const breit = v => { const f = M === 3 && v && $('.fuss', v); if (!f) return; v.classList.remove('us-breit'); if (!$('.bla', f)) return; const h = f.offsetHeight; v.classList.add('us-breit'); if (f.offsetHeight >= h) v.classList.remove('us-breit'); };
  addEventListener('resize', () => { const b = $('.us-rb'); if (b) breit(b.closest('.view')); });

  const neu = (kl, h) => { const e = document.createElement('div'); e.className = kl; e.innerHTML = h; return e; }, ohnePunkt = t => F(String(t).replace(/\.$/, ''));

  /* Lernen: Ablauf in einer neuen Station. In der 2. Klasse auch beim Vorführen, dort mit Reglern statt Antwortknöpfen */
  function raten(sc, v, klasse) {
    const t = sc.tipp, a = bu, id = nr(sc), alt = kopie(a.s), h = $(M === 2 ? '.side h1' : '.kopfz h1', v), h0 = h.innerHTML, A = $(M === 2 ? '.sprech' : '.fuss .auf', v), A0 = A.innerHTML, img = $('.lotz img', v), i0 = img && img.src;
    const merk = j => { if (klasse) return; const s = D.st[sid(sc.k, sc.i)] = ST(sc.k, sc.i); s.tp = j; sichern(); };
    const sag = (x, m) => { if (M === 2) v._say(x, m === 'ja' ? 'freude' : 'zeigt'); else A.innerHTML = `${elster(m)}<div class="bla pa" aria-live="polite"><span>${x}</span></div>`; };
    const Z = klasse && zettel(t), kasten = neu('us-ra', klasse ? '' : `<div class="wahl">${t.o.map((o, j) => `<button type="button" data-tp="${j}">${F(o)}</button>`).join('')}</div>`), kn = neu(M === 2 ? 'us-kn' : 'us-we', `<button type="button" class="btn ${M === 2 ? 's' : ''}" data-ohne>${klasse ? 'Überspringen' : 'Gleich ausprobieren'}</button>`);
    v.classList.add('us-rate', klasse ? 'us-lehr' : 'us-kind'); v._zeig = 1; h.innerHTML = F(t.q);
    if (M === 2) { h.after(kasten); if (klasse) { kasten.append(Z.d); kn.prepend(neu('us-in', '<button type="button" class="btn v" data-los>Auflösen</button>'), Z.noch); } kasten.append(kn); } else $('.fuss .auf', v).after(kasten, kn);
    sag(klasse ? 'Zuerst abstimmen, dann begründen, dann auflösen.' : DE[id] ? 'Rate zuerst. Was verdeckt ist, kommt gleich.' : 'Rate zuerst. Falsch raten macht nichts, du siehst gleich, was stimmt.', 'denk');
    a.halt(); Object.assign(a.s, kopie(sc.st), kopie(t.an)); a.redraw(); deckel(sc, v, 1); const s0 = $('.side', v); if (s0) s0.scrollTop = 0;
    const schluss = () => {
      if (!kasten.isConnected) return; deckel(sc, v); a.halt(); for (const q in a.s) delete a.s[q]; Object.assign(a.s, alt); h.innerHTML = h0; A.innerHTML = A0; if (img) img.src = i0; kasten.remove(); kn.remove(); v.classList.remove('us-rate', 'us-lehr', 'us-kind'); v._zeig = 0; a.redraw();
    };
    const auf = j => {
      const r = j === t.r; if (klasse) kasten.innerHTML = `<div class="wahl">${t.o.map((o, i) => `<button type="button" disabled class="${i === t.r ? 'r' : ''}">${F(o)}${Z.stand(i)}</button>`).join('')}</div>`;
      else { merk(j); $$('[data-tp]', kasten).forEach((b, i) => { b.disabled = true; if (i === t.r) { b.classList.add('r'); b.insertAdjacentHTML('beforeend', '<small>✓</small>'); } else if (i === j) { b.classList.add('f'); b.insertAdjacentHTML('beforeend', '<small>dein Tipp</small>'); } else b.style.display = 'none'; }); }
      klasse || r ? klang.ok() : klang.tap(); kn.innerHTML = ''; deckel(sc, v);
      a.go(kopie(typeof t.zu === 'function' ? t.zu(r || klasse) : t.zu), 1500, () => {
        if (bu !== a || !kasten.isConnected) return; const x = (r ? 'Gut geraten. ' : '') + F(t.t);
        if (M === 2) { kasten.insertAdjacentHTML('beforeend', `<p aria-live="polite">${x}</p>`); if (!klasse) sag(r ? 'Das hast du gut gesehen.' : 'Schau dir das Bild noch einmal an.', r ? 'ja' : ''); } else sag(x, r ? 'ja' : '');
        kn.innerHTML = `<button type="button" class="btn v" data-zu>${klasse ? 'Zu den Aufträgen' : 'Jetzt ausprobieren'} ${I.re}</button>`; if (M === 2) kasten.append(kn); kn.scrollIntoView({ block: 'nearest' });
      });
    };
    v.addEventListener('click', e => { if (!kasten.isConnected) return; const c = x => e.target.closest(x); let q; if ((q = c('[data-tp]'))) { if (!q.disabled) auf(+q.dataset.tp); } else if (c('[data-los]')) auf(-2); else if (c('[data-ohne]')) { merk(-1); klang.tap(); schluss(); } else if (c('[data-zu]')) { klang.tap(); schluss(); } else if (c('[data-a="zeig"]')) schluss(); }, true);
    v._raten = { auf, schluss };
  }

  /* Regler je Antwort. Die zweite Runde zeigt die erste darüber */
  function zettel(t) {
    const V = [t.o.map(() => 0)], d = neu('us-zt', ''), noch = document.createElement('button'), W = () => V[V.length - 1], summe = () => W().reduce((a, b) => a + b, 0); noch.type = 'button'; noch.className = 'btn us-nk' + (M === 2 ? ' s' : ''); noch.textContent = 'Reden lassen, neu abstimmen'; noch.hidden = true;
    const mal = () => {
      const m = Math.max(...V[0], 1); d.innerHTML = t.o.map((o, i) => `<div class="us-st"><b>${F(o)}</b>${V[1] ? `<small>vorher ${V[0][i]}<i style="width:${V[0][i] / m * 100}%"></i></small>` : ''}<div><button type="button" class="btn" data-d="-1" aria-label="weniger">−</button><output>${W()[i]}</output><button type="button" class="btn" data-d="1" aria-label="mehr">+</button><input type="range" min="0" max="30" value="${W()[i]}" aria-label="Stimmen"></div></div>`).join('');
      /* Nach dem Ziehen den Fokus abgeben, sonst verschiebt die nächste Pfeiltaste den Regler */
      [...d.children].forEach((k, i) => { const r = $('input', k), setz = n => { W()[i] = Math.min(30, Math.max(0, n)); r.value = W()[i]; $('output', k).textContent = W()[i]; noch.hidden = V.length > 1 || !summe(); }; r.oninput = () => setz(+r.value); r.onpointerup = () => r.blur(); k.onclick = e => { const b = e.target.closest('[data-d]'); if (b) setz(W()[i] + +b.dataset.d); }; });
    };
    /* Eine zweite Runde ohne Stimmen zählt nicht */
    const zwei = () => V[1] && V[1].some(Boolean), letzte = () => zwei() ? V[1] : V[0], voll = () => V[0].some(Boolean);
    noch.onclick = e => { e.stopPropagation(); V.push(t.o.map(() => 0)); noch.hidden = true; mal(); }; mal();
    return { d, noch, voll, stand: i => voll() ? `<small class="us-zahl">${zwei() ? `${V[0][i]} → ` : ''}${letzte()[i]}</small>` : '', satz: () => { const n = V.map(x => x[t.r]), g = V.map(x => x.reduce((a, b) => a + b, 0)); return zwei() ? `Richtig waren zuerst ${n[0]} von ${g[0]}, nach dem Reden ${n[1]} von ${g[1]}.` : `Richtig: ${n[0]} von ${g[0]}.`; } };
  }

  /* Am Schluss der eigene Tipp vom Anfang */
  function rueckblick(sc, v) {
    const A = $(M === 2 ? '.kz' : '.fuss .auf', v); if (!A) return;
    new MutationObserver(() => {
      const k = $(M === 2 ? '.kern' : '.bla[style*="--y"]', A), j = ST(sc.k, sc.i).tp; if (!k || !(j >= 0) || $('.us-rb', A)) return; const o = `„${ohnePunkt(sc.tipp.o[j])}“`;
      (M === 2 ? A : k).insertAdjacentHTML('beforeend', `<span class="us-rb">${j === sc.tipp.r ? `Dein Tipp vom Anfang war richtig: ${o}.` : `Die Frage am Anfang: ${F(sc.tipp.q)} Du hast auf ${o} getippt. Kannst du jetzt sagen, was daran nicht stimmt?`}</span>`); breit(v);
    }).observe(A, { childList: true });
  }

  /* Die Sprechblase der 3. Klasse ist ein Raster. Ohne Hülle steht dort jeder Bruch und jede Hochzahl in einer eigenen Zeile */
  const fasse = b => { if (![...b.childNodes].some(n => n.nodeType === 3 && n.data.trim()) || !b.querySelector(':scope>sup,:scope>sub,:scope>.br,:scope>.w')) return; let s = null; [...b.childNodes].forEach(n => { if (n.nodeType !== 3 && !n.matches('sup,sub,b,i,.br,.w')) { s = null; return; } if (!s) { s = document.createElement('span'); n.before(s); } s.append(n); }); };

  /* Vorführen, 3. und 4. Klasse: Regler zur ersten Frage */
  function abstimmen(sc, v) {
    const A = $('.auf', v), Z = zettel(sc.tipp), h = M === 3 && $('.kopfz h1', v), h0 = h && h.innerHTML, erste = () => M === 3 ? h.innerHTML === h0 : !!$('.wahl', A) || Z.d.isConnected && A.contains(Z.d);
    const setz = () => {
      const los = $('[data-auf]', A), offen = erste() && los; v.classList.toggle('us-ab', !!offen); if (M === 3) { v.classList.toggle('us-lang', erste() && sc.tipp.q.length > 48); if (!!offen !== v.classList.contains('us-ohne')) deckel(sc, v, offen); }
      if (offen) { if (M === 3) { if (!Z.d.isConnected) A.after(Z.d); } else { const w = $('.wahl', A); if (w) w.replaceWith(Z.d); } if (!Z.noch.isConnected) los.after(Z.noch); return; }
      if (M === 3) { Z.d.remove(); const b = $('.bla:not(.kern)', A); if (b) fasse(b); setTimeout(breit, 0, v); if (b && erste() && !$('.us-rb', b)) { const x = neu('', ohnePunkt(sc.tipp.o[sc.tipp.r])); if (!b.textContent.trim().startsWith(x.textContent.trim())) b.insertAdjacentHTML('afterbegin', `<b>${F(sc.tipp.o[sc.tipp.r])}</b>`); if (Z.voll()) b.insertAdjacentHTML('beforeend', `<span class="us-rb">${Z.satz()}</span>`); else b.insertAdjacentHTML('beforeend', '<span class="us-rb" hidden></span>'); } }
      else if (Z.voll()) $$('.wahl>span', A).forEach((e, i) => { if (!$('.us-zahl', e)) e.insertAdjacentHTML('beforeend', Z.stand(i)); });
    };
    new MutationObserver(setz).observe(A, { childList: true }); setz();
  }

  const V0 = window.vStation;
  window.vStation = (k, i, sch) => {
    V0(k, i, sch); const sc = SC.find(s => s.k == k && s.i == i), v = $$('.view').pop(), l = lehr(); if (!sc || !sc.tipp || !v) return;
    if (M > 2 && l && sch !== 'v') return abstimmen(sc, v);
    if (M === 4 || M === 3 && (l || sch)) return; if (M === 3) { const A = $('.fuss .auf', v); if (A) { new MutationObserver(() => breit(v)).observe(A, { childList: true }); breit(v); } }
    if (!l) rueckblick(sc, v); if (l || !ST(k, i).e && ST(k, i).tp == null) raten(sc, v, l);
  };
  if (/^#station-\d+-\d+$/.test(location.hash)) route();
})();
