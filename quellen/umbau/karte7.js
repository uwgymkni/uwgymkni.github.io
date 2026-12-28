/*@mc*/
/* Ankreuzaufgabe (x aus n). Nach zwei Versuchen steht die Lösung da: Durchprobieren hilft nicht (28.12.2026) */
function mc(q, items, pick, expl, onOk) {
  const fb = h('div', { class: 'fb', role: 'status' }), why = h('div', { class: 'hint', hidden: true, html: expl || '' }), liste = h('div'); let sel, n, zu, L, bs;
  const neu = () => {
    sel = new Set(); n = 0; zu = false; L = shuffle(items); why.hidden = true; fb.textContent = ''; fb.className = 'fb'; chk.textContent = 'Prüfen';
    bs = L.map((it, i) => { const b = h('button', { class: 'chk', type: 'button', 'aria-pressed': 'false' }, h('span', { class: 'bx' }), h('span', { html: it[0] })); b.onclick = () => { if (zu) return; if (sel.has(i)) sel.delete(i); else { if (pick === 1) sel.clear(); sel.add(i); } bs.forEach((x, j) => { x.setAttribute('aria-pressed', String(sel.has(j))); x.classList.remove('ok', 'no'); }); fb.textContent = ''; }; return b; }); liste.replaceChildren(...bs); if (chk.isConnected) liste.after(chk);
  };
  const chk = btn('Prüfen', () => {
    if (zu) return neu(); if (sel.size !== pick) { fb.className = 'fb no'; fb.textContent = pick === 1 ? 'Kreuze genau eine Antwort an.' : `Kreuze genau ${pick} Antworten an.`; return; }
    const S = [...sel], gut = S.filter(i => L[i][1]).length, ok = gut === pick, w = S.find(i => !L[i][1]), g = w == null ? '' : MCW[strip(L[w][0])] || ''; n++;
    if (ok || n > 1) { zu = true; bs.forEach((b, j) => { b.classList.toggle('ok', !!L[j][1]); b.classList.toggle('no', sel.has(j) && !L[j][1]); }); why.hidden = !expl; } else if (pick === 1) bs[w].classList.add('no');
    fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = ok ? 'Richtig.' : n > 1 ? (g ? g + ' ' : '') + 'So geht es:' : (pick === 1 ? 'Noch nicht. ' : gut ? `${['', 'Eine', 'Zwei', 'Drei'][gut]} von deinen ${pick} Antworten ${gut === 1 ? 'stimmt' : 'stimmen'}. ` : 'Von deinen Antworten stimmt noch keine. ') + (g && pick > 1 ? `Zu „${strip(L[w][0]).length < 60 ? L[w][0].replace(/[.]$/, '') : 'einer davon'}“: ${g} ` : g ? g + ' ' : '') + 'Du hast noch einen Versuch.';
    chk.hidden = ok; if (!ok && n > 1) { chk.textContent = 'Noch einmal'; why.after(chk); } if (ok && onOk) onOk(); insSicht(ok ? null : fb);
  }, 'primary');
  neu(); return h('div', { class: 'exc' }, h('p', { class: 'q', html: q }), liste, chk, fb, why);
}
/* nach dem Prüfen: nur so weit rollen wie nötig */
const insSicht = e => e && setTimeout(() => { if (e.isConnected && e.getClientRects().length) e.scrollIntoView({ block: 'nearest', behavior: RM.matches ? 'auto' : 'smooth' }); }, 60);
/* Deine Antwort im Bild, auch in den Stationen und im Kurzcheck: SB[Station/Schritt] in saetze7.js */
const antwort = (f, V) => { let r = null; if (f && V.every(isFinite)) try { r = VB.el(VB.ehrlich(f(V))); } catch (e) { console.error(e); } return r; };
/*@numq*/
/* Zahleneingabe mit Toleranz */
function numq(q, fields, sol, onOk) {
  const fb = h('div', { class: 'fb', role: 'status' }), bi = h('div'), why = h('div', { class: 'hint', hidden: true, html: sol || '' }), bild = SB[BUILD_ID.replace(/\d+$/, n => +n + 1)];
  const ins = fields.map(f => h('input', { class: 'num', type: 'text', inputmode: 'decimal', autocomplete: 'off', 'aria-label': f.l.replace(/<[^>]+>/g, '') || 'Antwort' }));
  let tries = 0;
  const check = () => {
    const V = ins.map(x => parseNum(x.value)); if (!V.every(isFinite)) { fb.className = 'fb no'; fb.textContent = 'Bitte in jedes Feld eine Zahl eingeben.'; return; }
    const ok = fields.every((f, i) => Math.abs(V[i] - f.a) <= (f.tol ?? .011)), r = ok ? null : antwort(bild, V), dt = ok || r ? '' : fields.length > 1 ? deute(V, fields.map(f => f.a)) : deute(V[0], fields[0].a);
    tries++; bi.replaceChildren(...(r ? [r] : [])); fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.textContent = ok ? 'Richtig.' : tries < 2 ? 'Noch nicht. ' + (dt ? dt + ' ' : '') + 'Versuch es noch einmal.' : (dt ? dt + ' ' : '') + 'So geht es:';
    if (ok || tries >= 2) why.hidden = false; if (ok && onOk) onOk(); insSicht(ok ? null : r || fb);
  };
  ins.forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter') check(); }));
  return h('div', { class: 'exc' }, h('p', { class: 'q', html: q }), h('div', { class: 'ansrow' }, fields.map((f, i) => h('label', { class: 'nqf' }, h('span', { html: f.l }), ins[i], f.u ? h('span', { html: f.u }) : null)), btn('Prüfen', check, 'primary')), fb, bi, why);
}
/*@check*/
/* Kurzcheck: echte Minuszeichen und Hochzahlen, auch wo die Frage aus Zahlen zusammengesetzt ist */
const kcSatz = s => typeof s !== 'string' ? s : s.split(/(<[^>]+>)/).map(t => t[0] === '<' ? t : t.replace(/\(x − \(-(\d+)\)\)/g, '(x + $1)').replace(/(^|[^\wäöüß)])-(?=\d)/g, '$1−').replace(/\^(\d+)/g, '<sup>$1</sup>').replace(/ 1x/g, ' x')).join('');
/* q: {q, o:[...], a} oder {q, n, tol, l, u, bild}; dazu tip, why. Zweiter Versuch außer im Einstiegscheck (opt.dunno).
   onAns(richtig, mit Hilfe oder im zweiten Versuch, erst im zweiten Versuch angekreuzt) */
function qWidget(q, onAns, opt = {}) {
  q = kcMisch(q); q = Object.assign({}, q, { q: kcSatz(q.q), l: kcSatz(q.l), why: kcSatz(q.why), tip: kcSatz(q.tip), o: q.o && q.o.map(kcSatz) });
  const box = h('div', { class: 'kq' }), fb = h('div', { class: 'kfb', hidden: true, role: 'status' }), bi = h('div'); let zu = false, hilfe = false, n = 0;
  const sag = (art, t) => { fb.hidden = false; fb.className = 'kfb ' + art; fb.innerHTML = t; }, tipp = () => { if (!tb || !tb.isConnected) return; hilfe = true; tb.replaceWith(h('div', { class: 'tip' }, h('small', {}, 'Tipp'), h('p', { html: q.tip }))); };
  const fin = (ok, vor) => { if (zu) return; zu = true; sag(ok ? 'ok' : 'no', (vor || (ok === null ? '<b>Kein Problem.</b> ' : ok ? n > 1 ? '<b>Jetzt stimmt es.</b> ' : '<b>Richtig.</b> ' : '<b>So geht es:</b> ')) + (q.why || '')); if (tb && tb.isConnected) tb.remove(); if (wn) wn.remove(); box.classList.add('locked'); onAns(ok, hilfe || n > 1, !!(ok && q.o && n > 1)); insSicht(fb); };
  const erster = !opt.dunno;
  box.append(h('p', { class: 'kqq', html: q.q }));
  if (q.o) {
    const bs = q.o.map((o, k) => { const b = h('button', { class: 'opt', type: 'button', html: o }); b.onclick = () => {
      if (zu || b.disabled) return; n++; if (k !== q.a) { b.classList.add('no'); b.disabled = true; } if (k !== q.a && n < 2 && erster && q.o.length > 2) { sag('no', '<b>Noch nicht.</b> Du hast noch einen Versuch.'); return tipp(); }
      bs[q.a].classList.add('ok'); fin(k === q.a); }; return b; }); box.append(h('div', { class: 'opts' }, bs));
  } else {
    const inp = h('input', { class: 'num', type: 'text', inputmode: 'decimal', autocomplete: 'off', 'aria-label': 'Antwort' });
    const go = () => { if (zu) return; const v = parseNum(inp.value); if (!isFinite(v)) { inp.focus(); return; } n++; const ok = Math.abs(v - q.n) <= (q.tol ?? .011) + 1e-9, r = ok ? null : antwort(q.bild && (V => q.bild(V[0])), [v]); inp.classList.toggle('ok', ok); inp.classList.toggle('no', !ok); bi.replaceChildren(...(r ? [r] : []));
      if (ok) return fin(true); if (n < 2 && erster) { const d = r ? '' : deute(v, q.n); sag('no', '<b>Noch nicht.</b> ' + (d ? d + ' ' : '') + 'Versuch es noch einmal.'); if (!r && !d) tipp(); return insSicht(r || fb); }
      fin(false, `<b>So geht es:</b> Richtig ist ${fmt(q.n, 4)}${q.u ? ' ' + q.u : ''}. `); };
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); }); box.append(h('div', { class: 'ansrow' }, q.l ? h('span', { html: q.l }) : null, inp, q.u ? h('span', { html: q.u }) : null, btn('Prüfen', go, 'primary')));
  }
  const tb = q.tip && !opt.noTip ? btn('Tipp', tipp, 'ghost') : null, wn = opt.dunno ? btn('Weiß ich nicht', () => fin(null), 'ghost') : null;
  if (wn) box.append(wn); if (tb) box.append(tb); box.append(fb, bi); return box;
}
/* Jedes Fenster geht mit dem Kreuz, mit Esc und mit einem Tipp daneben zu */
const kreuz = zu => h('button', { class: 'shx', type: 'button', 'aria-label': 'Schließen', title: 'Schließen', onclick: zu, html: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>' });
function daneben(dlg) { let d = false; dlg.addEventListener('pointerdown', e => { d = e.target === dlg; }); dlg.addEventListener('click', e => { if (d && e.target === dlg) dlg.close(); }); return dlg; }
function sheet(title, kicker) {
  const body = h('div', { class: 'sbd kbody' }), foot = h('div', { class: 'sft' });
  const dlg = daneben(h('dialog', { class: 'sheet kc' }, h('div', { class: 'shd' }, h('div', { class: 'sk trivia' }, kicker), h('h4', { html: title }), kreuz(() => dlg.close())), body, foot));
  dlg.addEventListener('close', () => setTimeout(() => dlg.remove(), 50)); document.body.append(dlg); dlg.showModal ? dlg.showModal() : dlg.setAttribute('open', '');
  return { dlg, body, foot };
}
/*@regie*/
/* Regie: Die Klasse sieht mit. Was eine Antwort verrät, steht erst nach dem Tippen da. RGV[Station][Nummer] = Textstück, das verdeckt bleibt */
function regieBox(def) {
  const punkt = (r, i) => { const v = (RGV[def.id] || {})[i], k = v ? r.indexOf(v) : -1; if (v && k < 0) console.error('Regie: ' + def.id + ' ' + i); if (k < 0) return h('li', { html: r }); const a = h('span', { hidden: true, html: v }), b = h('button', { type: 'button', class: 'rgz', 'aria-expanded': 'false', onclick: () => { a.hidden = !a.hidden; b.textContent = a.hidden ? 'Antwort zeigen' : 'Antwort verdecken'; b.setAttribute('aria-expanded', String(!a.hidden)); } }, 'Antwort zeigen'); return h('li', {}, h('span', { html: r.slice(0, k) }), b, a, h('span', { html: r.slice(k + v.length) })); };
  return h('aside', { class: 'regie only-l' }, h('div', { class: 'rgk' }, h('b', {}, 'Regie'), kreuz(() => document.querySelector('[data-a=regie]').click())), h('ul', {}, def.regie.map(punkt)));
}
/*@record*/
function vRecord(ty, ok, help) {
  const eigen = !!VTY[ty.id] && vReg(VTY[ty.id]), id = eigen ? String(ty.id) : UEB[ty.id] || String(ty.id), r = VS.t[id] = VS.t[id] || { ok: 0, bad: 0 }, w = VTY[id] && vReg(VTY[id]) ? (VS.r[id] = VS.r[id] || { n: 0, d: 0 }) : null, day = vToday();
  /* Lösungsweg angesehen ist nicht gelöst: zählt wie ein Fehler und kommt wieder */
  if (ok && help === 'sol') { ok = false; r.sol = (r.sol || 0) + 1; }
  if (ok) { r.ok++; const g = help === 'spaet' ? 0 : help ? Math.ceil(VMIL[ty.lvl] / 2) : VMIL[ty.lvl]; VS.m += g;
    if (w && eigen) { if (help) w.d = day + 1; else { w.d = day + VIV[Math.min(w.n, VIV.length - 1)]; w.n++; } } if (!help && eigen) { VS.b = VS.b.filter(x => x !== id); if (VS.px) VS.px.ids = VS.px.ids.filter(x => x !== id); } vsave(); return g; }
  r.bad++; if (w) { w.n = 0; w.d = day + 1; } if (w && !VS.b.includes(id)) VS.b.push(id); vsave(); return 0;
}
/*@card*/
/* Zufall mit Startwert: dieselbe Zahl liefert dieselbe Aufgabe. Damit übersteht die Probeschularbeit das Neuladen. */
const saatNeu = () => Math.floor(Math.random() * 2147483647);
function mitSaat(s, f) { const R = Math.random; s = Math.imul(s | 0, 2654435761) | 0; Math.random = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; try { return f(); } finally { Math.random = R; } }
function vCard(ty, host, o = {}) {
  let saat, wahl = null, t, help = 0, tries = 0, done = false, api, MAX;
  const zieh = () => { saat = o.saat != null ? o.saat : saatNeu(); t = mitSaat(saat, () => ty.gen()); MAX = { mc: 2, luecke: 2, zuord: 2, offen: 1 }[t.fmt] || 3; };
  const card = h('article', { class: 'vcard' }), meta = h('div', { class: 'vmeta' }), body = h('div', { class: 'vbody' }), fb = h('div', { class: 'vfb', hidden: true, role: 'status' }), tipb = h('div', { class: 'vtips' }), bildb = h('div'), solb = h('div'), lk = h('div');
  const zeigBild = richtig => { const V = t.bild && api.werte && api.werte(); let r = null, e = null; if (V && V.length) try { r = t.bild(V, api.pl); if (!richtig) r = VB.ehrlich(r); e = VB.el(r); } catch (x) { console.error(ty.id, x); } bildb.replaceChildren(...(e ? [e] : [])); if (r && r.b && t.fmt === 'num' && VTY[ty.id] && !o.alt) { VS.f = (VS.f || []).filter(f => f.id !== ty.id).concat({ d: vToday(), id: ty.id, s: saat, V }).slice(-6); } return !!e; };
  /* nur so weit scrollen wie nötig */
  const sicht = () => setTimeout(() => { const z = tries >= MAX && !card.classList.contains('ok') && solb.firstChild || bildb.firstChild || (fb.hidden ? null : fb); if (!z) return; const r = z.getBoundingClientRect(); if (!r.height || r.bottom <= innerHeight - 8) return; z.scrollIntoView({ block: r.height > innerHeight - 140 ? 'start' : 'nearest', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }, 60);
  const chk = btn('Prüfen', () => { check(); sicht(); }, 'primary'), tip = btn('Tipp', () => giveTip(), 'ghost'), sol = btn('Lösungsweg', () => showSol(), 'ghost'), more = btn('Noch so eine', () => fresh(), 'ghost');
  const bar = h('div', { class: 'vrow vbar' }, chk, tip, sol, h('span', { class: 'vsp' }), more);
  const build = () => {
    const offen = o.spaeter && THEMA[ty.id];
    meta.innerHTML = ''; meta.append(h('span', { class: 'vchip f' }, VFMT(t)), h('span', { class: 'vchip l' + ty.lvl }, VLVL[ty.lvl]), ...(offen ? [] : [h('span', { class: 'vchip t' }, ty.title)]), h('span', { class: 'vmil' }, '+' + VMIL[ty.lvl] + ' ' + 'Lux'));
    wahl && wahl.el.remove(); wahl = offen ? themaWahl(ty) : null; if (wahl) body.before(wahl.el);
    body.innerHTML = ''; tipb.innerHTML = ''; bildb.innerHTML = ''; solb.innerHTML = ''; lk.innerHTML = ''; fb.hidden = true; card.classList.remove('ok', 'no'); help = 0; tries = 0; done = false; more.textContent = 'Noch so eine'; more.className = 'btn ghost'; chk.disabled = true; tip.disabled = !(t.tips && t.tips.length); sol.disabled = false;
    api = vRender(t, body, { onInput: () => { if (!done) chk.disabled = false; }, onEnter: () => { check(); sicht(); }, onSelf: () => check() });
  };
  const giveTip = () => { if (!t.tips || help >= t.tips.length) return; tipb.append(h('div', { class: 'vtip' }, h('b', {}, `Tipp ${help + 1}`), h('span', { html: t.tips[help] }))); help++; if (help >= t.tips.length) tip.disabled = true; };
  const melde = (art, s) => { fb.hidden = false; fb.className = 'vfb ' + art; fb.innerHTML = s; };
  /* Ende ohne eigene Lösung: selbst aufgemacht oder nach dem letzten Versuch */
  const showSol = letzter => { if (solb.firstChild) return; const b = vSolBox(t); solb.append(b); if (letzter === true) b.querySelectorAll('.vrow .btn')[1].click(); if (!done) { done = true; body.querySelector('.vt').classList.add('locked'); if (letzter !== true) api.solve(); api.mark && api.mark(); wahl && wahl.auf(); if (letzter !== true && bildb.firstChild) zeigBild(true); if (letzter !== true) { vRecord(ty, true, 'sol'); melde('info', 'Mit Lösungsweg zählt die Aufgabe noch nicht als gelöst.' + (more.hidden ? '' : ' Jetzt du: Die nächste ist gleich gebaut, nur mit anderen Zahlen.')); } if (!more.hidden) { more.textContent = 'Jetzt du: andere Zahlen'; more.className = 'btn primary'; } o.onDone && o.onDone(false); } sol.disabled = true; chk.disabled = true; tip.disabled = true; learn(); vTop(); };
  const check = () => {
    if (done) return; const r = api.check(); if (r === null) return melde('info', api.fehlt || 'Zuerst eine Antwort geben.'); if (r === 'self') return melde('info', 'Vergleiche mit der Musterlösung und entscheide selbst.');
    tries++; if (r) wahl && wahl.auf();
    if (r) { if (bildb.firstChild) zeigBild(true); done = true; body.querySelector('.vt').classList.add('locked'); api.mark && api.mark(); const g = vRecord(ty, true, tries > 2 ? 'spaet' : help || tries > 1), lux = g && MODE === 's'; card.classList.add('ok'); melde('ok', `<b>${pick(['Richtig.', 'Stimmt.', 'Genau so.', 'Sauber gelöst.'])}</b>` + (lux ? ` +${g} Lux` : '') + (t.why ? `<small>${t.why}</small>` : '')); chk.disabled = true; vTop(); o.onDone && o.onDone(true); return; }
    if (tries === 1) vRecord(ty, false); card.classList.add('no'); setTimeout(() => card.classList.remove('no'), 600);
    const mb = zeigBild(), dt = !mb && api.deut ? api.deut() : '', letzter = tries >= MAX;
    if (letzter) { melde('no', (dt ? dt + ' ' : '') + '<b>So geht es:</b>'); showSol(true); vsave(); return; }
    if (tries === 1 && !help && !mb && !dt) giveTip();
    melde('no', '<b>Noch nicht.</b> ' + (dt || (mb ? '' : 'Ein Hinweis steht jetzt dabei.')) + (tries === MAX - 1 ? ' Du hast noch einen Versuch.' : ' Versuch es noch einmal.')); vsave(); vTop();
  };
  /* führt genau zu dem Schritt, der diese Aufgabenart erklärt */
  const learn = () => { const L = VLEARN[VTY[ty.id] ? ty.id : UEB[ty.id]] || VLEARN[String(ty.id).split('#')[0]]; if (!L || lk.firstChild) return; const [sid, n] = L.split('/'), d = ST.find(x => x.id === sid); if (d) lk.append(h('a', { class: 'vlk', href: '#' + L }, 'Erklär mir das: ', h('b', {}, `${d.short}, Schritt ${n}`), h('span', { html: ARROW }))); };
  const fresh = () => { zieh(); build(); o.onFresh && o.onFresh(); };
  if (String(ty.id).includes('#') || o.alt) more.hidden = true;
  zieh(); card.append(meta, body, tipb, bar, fb, bildb, solb, lk); host.append(card); build();
  return { card, fresh };
}
/*@fehler*/
/* ---------- Finde den Fehler: Am nächsten Tag zeigt das Tagesbild eine eigene falsche Antwort noch einmal. Gewählt wird zwischen Sätzen, die das Bild deuten. ---------- */
function vFehlerSuche() {
  const day = vToday(), Z = s => /\d/.test(strip(s)), gross = s => strip(s);
  for (const f of (VS.f || []).slice().reverse()) {
    const ty = VTY[f.id]; if (!ty || f.d >= day || day - f.d > 7 || !vOn(ty.uk)) continue; let t, r; try { t = mitSaat(f.s, () => ty.gen()); r = t.bild(f.V); } catch (_) { continue; }
    if (!r || !r.b || Z(r.s) || /aufs Bild|weit/.test(r.s)) continue; const A = t.inputs.map(i => i.a), W = [], passt = s => !(/aber/.test(r.s) && /schneidet/.test(s)) && !(/waagrecht/.test(r.s) && /flach/.test(s));
    for (let k = 0; k < 90 && W.length < 2; k++) { let q; try { q = t.bild(A.map((a, i) => pick([a, f.V[i], -f.V[i], a + pick([-3, -1.5, -.6, .6, 1.5, 3]), a * pick([-1, .4, 1.8]), 0]))); } catch (_) { } if (!q || !q.b || Z(q.s) || /aufs Bild|weit/.test(q.s) || !passt(q.s) || [r, ...W].some(x => gross(x.s) === gross(q.s))) continue; W.push(q); }
    if (W.length === 2) return { f, ty, t, r, W };
  }
  return null;
}
function vFehlerKarte(host, F, weiter) {
  const { f, ty, t, r, W } = F, fb = h('div', { class: 'vfb', hidden: true, role: 'status' }), unten = h('div', { class: 'vrow' }), weg = () => { VS.f = (VS.f || []).filter(x => x !== f && x.id !== f.id); vsave(); }; let n = 0, zu = false;
  const ende = gut => { zu = true; bs.forEach(y => { y.disabled = true; y.classList.toggle('ok', y._r); }); fb.hidden = false; fb.className = 'vfb ' + (gut ? 'ok' : 'info'); fb.innerHTML = (gut ? '<b>Genau das war es.</b>' : '<b>Das war es.</b>') + ' Jetzt rechnest du dieselbe Aufgabe noch einmal.';
    unten.replaceChildren(btn('Noch einmal rechnen', () => { weg(); host.innerHTML = ''; const nx = h('div', { class: 'vrow vnext' }); vCard(ty, host, { saat: f.s, alt: true, onDone: () => nx.append(btn('Weiter zum Tagesbild', weiter, 'primary big')) }); host.append(nx); }, 'primary')); };
  const bs = shuffle([r, ...W]).map(x => { const b = h('button', { class: 'vopt', type: 'button' }, h('span', { class: 'vbox' }), h('span', { class: 'vtx', html: x.s })); b._r = x === r; b.onclick = () => { if (zu) return; if (x === r) return ende(!n); n++; b.classList.add('no'); b.disabled = true; if (n > 1) return ende(false); fb.hidden = false; fb.className = 'vfb no'; fb.textContent = 'Das passt nicht zum Bild. Schau auf das Rosa.'; }; return b; });
  const dt = vToday() - f.d;
  unten.append(btn('Überspringen', () => { weg(); weiter(); }, 'ghost'));
  host.append(h('article', { class: 'vcard' }, h('div', { class: 'vmeta' }, h('span', { class: 'vchip t' }, 'Finde den Fehler')), h('p', { class: 'vhint' }, (dt === 1 ? 'Gestern' : `Vor ${dt} Tagen`) + ' war deine Antwort auf diese Aufgabe noch nicht richtig:'), h('div', { class: 'vt' }, h('div', { class: 'vq', html: t.q }), h('p', { class: 'vfehl', html: t.inputs.map((x, i) => `${x.l || ''} <b class="dein">${vf(f.V[i], 4)}</b>${x.u ? ' ' + x.u : ''}`).join(', &nbsp;') }), h('div', { class: 'vfzwei' }, h('figure', { class: 'vpr nurb' }, h('div', { class: 'vprb dark' }, r.b)), h('div', {}, h('p', { class: 'vfq' }, 'Was stimmt daran nicht?'), h('div', { class: 'vopts' }, bs)))), fb, unten));
}
