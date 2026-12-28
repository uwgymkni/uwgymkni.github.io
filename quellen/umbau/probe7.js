/* ---------- Probeschularbeit: liegt mit Startwerten, Antworten und Uhr im Speicher und übersteht das Neuladen (28.12.2026) ---------- */
const VMATF = t => ['mc', 'luecke', 'zuord', 'grafisch', 'offen'].includes(t.fmt) || (t.fmt === 'num' && t.lvl >= 2);
const PRK = 'om7-via-probe', PRW = 'om7-via-probewahl', PREB = '<a href="#via">Dunkelkammer</a> · <a href="#via/probe">Probeschularbeit</a>';
const prLies = () => { const S = LS.get(PRK, null); return S && S.v === 1 && Array.isArray(S.ids) && S.ids.concat(S.t2 || []).every(id => VTY[id]) ? S : null; };
const prMerk = L => { let q = 7; for (const c of L.map(t => t.q + (t.o || []).join('') + (t.zr || []).join('')).join('|')) q = Math.imul(q, 31) + c.charCodeAt(0) | 0; return q; };
/* Aufgabenarten, die mit neuen Zahlen wiederkommen */
const prNoch = () => ((VS.px || {}).ids || []).filter(id => VTY[id]);
function vProbe() {
  const P = vShell('Probeschularbeit', '<a href="#via">Dunkelkammer</a> · Probeschularbeit'); vRail('via/probe'); const S = prLies(), einst = h('div');
  P.append(h('div', { class: 'vehead' }, h('h1', {}, 'Probeschularbeit'), h('p', {}, 'Teil 1 mit kurzen Aufgaben wie bei der Matura, auf Wunsch Teil 2 mit langen Aufgaben. Während der Arbeit gibt es keine Rückmeldung, erst nach dem Abgeben, dann mit Lösungsweg und Auswertung nach Themen.')));
  if (S && !S.ab) {
    const n = S.a.filter(x => x != null).length, m = S.n || S.a.length, kart = h('div', { class: 'prwieder' }, h('div', {}, h('b', {}, 'Du hast eine angefangene Probeschularbeit.'), h('p', {}, `${n} von ${m} Aufgaben beantwortet` + (S.bis ? S.bis > Date.now() ? `, noch ${Math.ceil((S.bis - Date.now()) / 6e4)} Minuten` : ', die Zeit ist um' : '') + '.')), h('a', { class: 'btn primary big', href: '#via/probe/laeuft' }, 'Weitermachen', h('span', { html: ARROW })), btn('Neu beginnen', () => { kart.remove(); einst.hidden = false; }, 'ghost')); einst.hidden = true; P.append(kart);
  } else if (S) P.append(h('p', { class: 'prletzt' }, h('a', { class: 'btn ghost', href: '#via/probe/laeuft' }, 'Letzte Auswertung ansehen'), prNoch().length ? h('a', { class: 'btn', href: '#via/genau' }, `Genau das üben: ${prNoch().length} ${prNoch().length === 1 ? 'Aufgabenart' : 'Aufgabenarten'}`) : null));
  /* Stoff: ein Tipp auf ein Kapitel wählt nur dieses, jeder weitere nimmt eines dazu */
  const W = LS.get(PRW, {}), uks = VUK.filter(u => vOn(u.id)), alle = uks.map(u => u.id), alt = (W.uk || []).filter(id => alle.includes(id)); let sel = new Set(alt.length ? alt : alle);
  const cfg = Object.assign({ n: 12, t2: 1, min: 50 }, W.cfg), merk = () => LS.set(PRW, { uk: sel.size === alle.length ? [] : [...sel], cfg });
  const segs = (lab, key, opts) => h('div', { class: 'vcfg' }, h('b', {}, lab), h('div', { class: 'vsegs' }, opts.map(([v, l]) => { const b = h('button', { type: 'button', class: 'vseg', 'aria-pressed': String(cfg[key] === v) }, l); b.onclick = () => { cfg[key] = v; merk(); b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); }; return b; })));
  const kap = VIAE.map(v => [v, uks.filter(u => u.via === v.id).map(u => u.id)]).filter(x => x[1].length), hat = I => I.filter(id => sel.has(id)).length, kb = h('div', { class: 'prkap', role: 'group', 'aria-label': 'Kapitel' }), einz = h('details', { class: 'preinz' }, h('summary', {}, 'Einzelne Themen'), h('div', { class: 'vptree' })), start = btn('Probeschularbeit erstellen', () => vExam(alle.filter(id => sel.has(id)), cfg), 'primary big');
  const zeig = () => {
    merk(); const voll = sel.size === alle.length; kb.replaceChildren(h('button', { type: 'button', class: 'prk7', 'aria-pressed': String(voll), onclick: () => { sel = new Set(alle); zeig(); } }, h('b', {}, 'Alles')), ...kap.map(([v, I]) => { const n = hat(I); return h('button', { type: 'button', class: 'prk7', 'aria-pressed': String(!voll && n > 0), onclick: () => { if (voll) sel = new Set(I); else if (n) I.forEach(id => sel.delete(id)); else I.forEach(id => sel.add(id)); if (!sel.size) sel = new Set(alle); zeig(); } }, h('b', {}, v.chapter), h('small', {}, voll ? `${I.length} Themen` : n && n < I.length ? `${n} von ${I.length} Themen` : `${I.length} Themen`)); }));
    einz.lastChild.replaceChildren(...kap.filter(([, I]) => voll || hat(I)).map(([v, I]) => h('div', { class: 'vptv' }, h('b', {}, v.chapter), I.map(id => { const b = h('input', { type: 'checkbox', checked: sel.has(id) }); b.onchange = () => { b.checked ? sel.add(id) : sel.delete(id); if (!sel.size) { sel.add(id); b.checked = true; } zeig(); }; return h('label', {}, b, vukOf(id).short); }))));
  };
  einst.append(h('div', { class: 'vpcfg' }, h('div', {}, h('b', { class: 'vcl' }, 'Stoff'), kb, einz), h('div', {}, segs('Teil 1', 'n', [[8, '8 Aufgaben'], [12, '12 Aufgaben'], [16, '16 Aufgaben']]), segs('Teil 2', 't2', [[0, 'ohne'], [1, '1 lange Aufgabe'], [2, '2 lange Aufgaben']]), segs('Zeit', 'min', [[50, '50 min'], [100, '100 min'], [0, 'ohne Uhr']]), start))); zeig(); P.append(einst);
}
/* Falsches kommt nach „Noch unscharf“ und in „Genau das üben“, eigene Vorlagen und Teil 2 als verwandte Aufgabenart (UEB) */
const prFalsch = it => { vRecord(it.ty, it.ok, false); if (it.ok) return; const id = VTY[it.ty.id] && vReg(VTY[it.ty.id]) ? it.ty.id : UEB[it.ty.id]; VS.px = VS.px || { d: vToday(), ids: [] }; if (id && !VS.px.ids.includes(id)) VS.px.ids.push(id); };
/* neu: vExam(Themen, Einstellungen) · fortsetzen: vExam(null, null, gespeicherter Stand) */
function vExam(ukIds, cfg, S) {
  const P = vShell('Probeschularbeit', PREB + ' · läuft'); vRail('via/probe'); let frisch = !S;
  if (frisch) {
    const types = ukIds.flatMap(id => vukOf(id).types).filter(t => t.fmt !== 'teil2' && VMATF(t));
    if (!types.length) { P.append(h('p', {}, 'Für diese Auswahl gibt es keine Aufgaben. Bitte mehr Stoff wählen.'), h('a', { class: 'btn', href: '#via/probe' }, 'Zurück')); return; }
    /* reihum über die Themen, Maturastufe zuerst */
    const byU = shuffle(ukIds).map(id => shuffle(types.filter(t => t.uk === id)).sort((a, b) => (b.exam ? 1 : 0) - (a.exam ? 1 : 0) || b.lvl - a.lvl)).filter(a => a.length), pickT = []; let r = 0;
    while (pickT.length < cfg.n && byU.some(a => a.length)) { const a = byU[r++ % byU.length]; if (a.length) pickT.push(a.shift()); if (r > 400) break; }
    const ord = id => VUK.findIndex(u => u.id === id); pickT.sort((a, b) => ord(a.uk) - ord(b.uk));
    S = { v: 1, s: saatNeu(), ids: pickT.map(t => t.id), t2: shuffle(ukIds.flatMap(id => vukOf(id).types).filter(t => t.fmt === 'teil2')).slice(0, cfg.t2).map(t => t.id), bis: cfg.min ? Date.now() + cfg.min * 6e4 : 0, a: [], ab: 0 };
  }
  history.replaceState(null, '', '#via/probe/laeuft');
  const pickT = S.ids.map(id => VTY[id]), t2s = S.t2.map(id => VTY[id]), items = [], list = h('div', { class: 'vexam' }), sichern = () => LS.set(PRK, S); let gone = false, iv = null;
  P.append(h('div', { class: 'vehead' }, h('h1', {}, 'Probeschularbeit'), h('p', {}, `Teil 1: ${pickT.length} Aufgaben zu je 1 Punkt.` + (t2s.length ? ` Teil 2: ${t2s.length} lange ${t2s.length === 1 ? 'Aufgabe' : 'Aufgaben'}, jede Teilaufgabe 1 Punkt.` : '') + ' Taschenrechner und GeoGebra sind erlaubt. Deine Antworten werden laufend gespeichert' + (S.bis ? ', die Uhr läuft auch weiter, wenn du kurz weg bist.' : '.'))));
  const timer = h('div', { class: 'vtimer', role: 'status' }), sub = btn('Abgeben', () => frage('Probeschularbeit jetzt abgeben?', 'Abgeben', () => submit()), 'primary big'); let zuletzt = Date.now();
  const tick = () => { if (gone || !S.bis) return; const l = Math.round((S.bis - Date.now()) / 1000), weg = Date.now() - zuletzt > 5000; zuletzt = Date.now(); if (l > 0) { timer.innerHTML = `<b>${Math.floor(l / 60)}:${String(l % 60).padStart(2, '0')}</b> verbleibend`; return; } clearInterval(iv); if (!weg && !frischGeladen) return submit(); timer.replaceChildren(h('b', {}, 'Die Zeit ist um.'), ' ', btn('Ohne Uhr fertig machen', () => { S.bis = 0; sichern(); timer.innerHTML = 'Ohne Uhr'; }, 'sm')); };
  let frischGeladen = !frisch; if (S.ab) timer.innerHTML = ''; else if (S.bis) { iv = setInterval(() => { if (!timer.isConnected) return clearInterval(iv); tick(); }, 1000); } else timer.innerHTML = 'Ohne Uhr';
  P.append(timer, h('h2', { class: 'vexh' }, 'Teil 1'), list);
  const neuA = (ty, uk, t, w, k, host) => { const it = { ty, uk, t, w }, i = items.length; it.a = vRender(t, host, { onInput: () => { S.a[i] = it.a.stand(); if (!gone) { sichern(); sub.disabled = false; } }, onSelf: () => { if (!gone) return; S.a[i] = it.a.stand(); sichern(); it.ok = it.a.check() === true; w.classList.toggle('ok', it.ok); w.classList.toggle('no', !it.ok); prFalsch(it); vsave(); werte(); } }); items.push(it); };
  pickT.forEach((ty, i) => { const t = mitSaat(S.s + i, () => ty.gen()), inner = h('div'), w = h('div', { class: 'vexi' }, h('div', { class: 'vexn' }, h('b', {}, `Aufgabe ${i + 1}`), h('span', { class: 'vchip f' }, VFMT(t)), h('small', {}, vukOf(ty.uk).short)), inner); list.append(w); neuA(ty, ty.uk, t, w, i, inner); });
  if (t2s.length) { P.append(h('h2', { class: 'vexh' }, 'Teil 2')); t2s.forEach((ty, i) => { const w = h('div', { class: 'vexi t2' }, h('div', { class: 'vexn' }, h('b', {}, `Aufgabe ${pickT.length + i + 1}`), h('span', {}, ty.title))); P.append(w); vTeil2(ty.id, w, { saat: S.s + 100 + i, neu: (p, inner, k) => neuA({ id: ty.id + '#' + k, uk: ty.uk, lvl: 3 }, ty.uk, p, inner, k, inner) }); }); }
  /* Haben sich die Aufgaben mit einer neuen Fassung der Seite geändert, passen alte Antworten nicht mehr dazu */
  const mk = prMerk(items.map(x => x.t)); if (frisch) S.q = mk; else if (S.q !== mk) { S.a = []; S.q = mk; S.ab = 0; P.insertBefore(h('p', { class: 'vfb info' }, 'Die Aufgaben sind seit dem letzten Mal erneuert worden. Deine früheren Antworten passen nicht mehr dazu.'), timer); }
  S.n = items.length; items.forEach((it, i) => { if (S.a[i] != null) try { it.a.setz(S.a[i]); } catch (_) { S.a[i] = null; } }); sichern(); vsave();
  const res = h('div', { class: 'vres' }), schluss = h('div', { class: 'vrow vnext' }, sub); P.append(schluss);
  /* Punkte zählen; offene Antworten bewertet man selbst, das Ergebnis rechnet sich dann neu */
  function werte() {
    const per = {}, wart = items.filter(x => x.ok == null).length; let got = 0; items.forEach(it => { const k = it.uk; per[k] = per[k] || [0, 0]; per[k][1]++; if (it.ok) { got++; per[k][0]++; } }); const max = items.length, pct = Math.round(100 * got / max), N = prNoch();
    res.replaceChildren(h('div', { class: 'vresh' }, h('b', {}, `${got} von ${max} Punkten`), h('span', {}, `${pct} %`)), h('p', {}, wart ? wart === 1 ? 'Eine offene Antwort vergleichst du unten selbst mit der Musterlösung, dann zählt sie mit.' : `${wart} offene Antworten vergleichst du unten selbst mit der Musterlösung, dann zählen sie mit.` : pct >= 88 ? 'Summa cum laude. Das sitzt.' : pct >= 75 ? 'Magna cum laude. Ein paar Kleinigkeiten, siehe unten.' : pct >= 50 ? 'Bestanden, aber noch nicht überall scharf. Die Auswertung zeigt, wo.' : 'Noch nicht. Die Auswertung zeigt, welche Themen zuerst dran sind.'),
      ...(N.length ? [h('div', { class: 'prueb' }, h('a', { class: 'btn primary big', href: '#via/genau' }, 'Genau das üben', h('span', { html: ARROW })), h('span', {}, `${N.length} ${N.length === 1 ? 'Aufgabenart' : 'Aufgabenarten'} mit neuen Zahlen. Sie ${N.length === 1 ? 'liegt' : 'liegen'} auch unter „Noch unscharf“.`))] : []),
      h('div', { class: 'vresu' }, Object.entries(per).map(([k, [a, b]]) => { const u = vukOf(k); return h('div', { class: 'vresr' + (a < b ? ' weak' : '') }, h('span', {}, u ? u.short : k), h('span', { class: 'vbarw' }, h('i', { style: `width:${100 * a / b}%` })), h('b', {}, `${a}/${b}`), a < b && u ? h('span', { class: 'vrow' }, u.st ? h('a', { class: 'btn ghost sm', href: '#' + [].concat(u.st)[0] }, 'Nochmal erklären') : null, h('a', { class: 'btn sm', href: '#via/tr/' + k }, 'Gezielt üben')) : null); })));
  }
  const submit = nochmal => {
    if (gone) return; gone = true; clearInterval(iv); if (nochmal !== true) { S.ab = Date.now(); sichern(); VS.px = { d: vToday(), ids: [] }; } timer.innerHTML = '<b>Abgegeben.</b>'; P.querySelector('.vcrumb').innerHTML = PREB + ' · Auswertung'; P.querySelector('.vehead p').textContent = 'Unter jeder Aufgabe steht, was richtig war, mit Lösungsweg. Die Auswertung bleibt gespeichert, bis du eine neue Probeschularbeit erstellst.';
    items.forEach(it => { const r = it.a.check(), ok = it.ok = r === 'self' ? null : r === true, w = it.w; if (ok !== null) w.classList.add(ok ? 'ok' : 'no'); const ve = w.querySelector('.vt'); ve && ve.classList.add('locked'); ve && ve.querySelectorAll('input,textarea').forEach(x => { x.readOnly = true; }); if (it.t.fmt !== 'offen') it.a.mark && it.a.mark();
      if (ok === false && it.t.bild && it.a.werte) { const V = it.a.werte(); if (V && V.length) try { const b = VB.el(it.t.bild(V, it.a.pl)); b && w.append(b); } catch (e) { console.error(e); } }
      if (ok !== true) { const sb = h('div', { class: 'vexsol' }); sb.append(btn(it.t.fmt === 'offen' ? 'Musterlösung und Lösungsweg' : 'Lösungsweg ansehen', () => { sb.innerHTML = ''; if (it.t.fmt === 'offen') it.a.mark(); sb.append(vSolBox(it.t)); }, 'ghost')); w.append(sb); }
      if (nochmal !== true && ok !== null) prFalsch(it); });
    vsave(); werte(); P.insertBefore(res, timer); schluss.replaceChildren(h('a', { class: 'btn', href: '#via/probe' }, 'Neue Probeschularbeit'), h('a', { class: 'btn ghost', href: '#via' }, 'Zur Übersicht')); window.scrollTo({ top: 0, behavior: nochmal === true ? 'auto' : 'smooth' }); vRail('via/probe'); vTop();
  };
  if (S.ab) submit(true); else { tick(); frischGeladen = false; }
}
