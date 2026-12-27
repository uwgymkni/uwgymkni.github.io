/* 6. Klasse: Ansichten statt Rollen, lesbare Schrift in den Bildern, ehrlicher Haken. Eingesetzt von quellen/umbau-2026-12-27 */
(function () {
  if (typeof STU === 'undefined' || typeof show !== 'function' || typeof BUILT === 'undefined') return;
  var NAM = { bild: 'Bild', auf: 'Aufgabe', weg: 'Lösungsweg', merk: 'Merken', mehr: 'Mehr' }, ORD = ['bild', 'auf', 'weg', 'merk', 'mehr'];
  function art(e) { return e.matches('.exc,.chain,.ggv,.predict') ? 'auf' : e.matches('.lwp,details.lw') ? 'weg' : e.matches('.msz,.block,.prose,.anna,.erk,.trap,.kern') ? 'merk' : 'mehr'; }
  function pan() { if (!CUR) return null; var B = BUILT[CUR.def.id]; return B && B.panels[CUR.i]; }
  function fertig() { return CUR && isDone(CUR.def.id, CUR.i); }
  function setz(p, v) {
    if (p.dataset.v === v) return; p.dataset.v = v; p.classList.toggle('zwei', !!p.querySelector('.scn-main.split .scn-pic') && !!p.querySelector('.werk-in>[data-k=auf]')); (p._ges = p._ges || {})[v] = 1; leiste(p);
    var w = p.querySelector(':scope>.werk'); if (w) w.scrollTop = 0;
    dispatchEvent(new Event('resize')); if (v !== 'bild') document.dispatchEvent(new Event('om-wake'));
  }
  function bau(p) {
    if (p._az || !p.classList.contains('scene')) return; p._az = 1;
    var g = p.querySelector('.goal'), w = p.querySelector('.werk-in');
    if (g) {
      var z = document.createElement('div'); z.className = 'az'; z.append(g);
      var b = document.createElement('button'); b.type = 'button'; b.className = 'zua'; b.textContent = 'Zur Aufgabe'; b.onclick = function () { setz(p, 'auf'); }; z.append(b); p.prepend(z);
      if (window.ResizeObserver) { var h0 = 0; new ResizeObserver(function () { var h = z.offsetHeight; if (h && Math.abs(h - h0) > 3) { h0 = h; dispatchEvent(new Event('resize')); } }).observe(z); }
    }
    if (w) { ordne(w); new MutationObserver(function () { ordne(w); leiste(p); }).observe(w, { childList: true }); }
    p.dataset.v = 'bild';
  }
  function ordne(w) { [].forEach.call(w.children, function (e) { var a = art(e); if (e.dataset.k !== a) e.dataset.k = a; }); }
  function leiste(p) {
    if (!CUR) return; var B = BUILT[CUR.def.id], s = CUR.def.steps[CUR.i], w = p.querySelector('.werk-in'), da = ['bild'], ok = fertig(), ges = p._ges || {};
    if (w) ORD.forEach(function (k) { if (k !== 'bild' && w.querySelector(':scope>[data-k=' + k + ']')) da.push(k); });
    var t = document.createElement('div'); t.className = 'atabs'; t.setAttribute('role', 'group'); t.setAttribute('aria-label', 'Ansicht dieses Schritts');
    if (da.length > 1) da.forEach(function (k) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = NAM[k]; b.setAttribute('aria-pressed', String(p.dataset.v === k));
      if (k === 'auf') b.className = ok ? 'gut' : 'neu'; else if (k === 'merk' && ok && !ges.merk) b.className = 'neu';
      b.onclick = function () { setz(p, k); }; t.append(b);
    });
    else t.innerHTML = '<span class="nurb">' + (ok ? 'Erledigt' : 'Schritt ' + (CUR.i + 1) + ' von ' + CUR.def.steps.length) + '</span>';
    B.info.innerHTML = ''; B.info.append(t);
    var z = p.querySelector('.zua'); if (z) z.hidden = ok || p.dataset.v !== 'bild' || da.indexOf('auf') < 0;
    var pg = B.sec, tr = B.trail, cs = getComputedStyle(pg); pg.style.setProperty('--ax', cs.paddingRight); pg.style.setProperty('--atw', (tr.offsetWidth || 0) + 'px');
  }
  /* Station sitzt erst mit dem Kurzcheck: zwei von drei richtig */
  function kcOffen(d) { if (typeof CHECK === 'undefined' || !CHECK[d.id] || !CHECK[d.id].length) return false; var r = (LS.get(PK.replace('-prog-', '-stars-'), {}) || {})[d.id]; return !r || (r.b || 0) < 2; }
  function kcKnopf(d) { var B = BUILT[d.id]; return B && B.kst && B.kst.querySelector('.kbtn'); }
  if (STU) {
    var _show = show; show = function (id, i) { _show(id, i); var p = pan(); if (p) { bau(p); leiste(p); requestAnimationFrame(function () { leiste(p); }); } };
    var _nav = updNav; updNav = function (def, i) {
      _nav(def, i); var p = pan(); if (p && p._az) leiste(p);
      if (i === def.steps.length - 1 && ratio(def) >= 1 && kcOffen(def) && !updNav['z' + def.id]) BUILT[def.id].next.innerHTML = '<small>Sitzt es?</small><span>Kurzcheck, drei Fragen</span>';
    };
    var _by = stepBy; stepBy = function (r) {
      if (r > 0 && CUR && CUR.i === CUR.def.steps.length - 1 && ratio(CUR.def) >= 1 && kcOffen(CUR.def) && !updNav['z' + CUR.def.id]) { updNav['z' + CUR.def.id] = 1; var k = kcKnopf(CUR.def); updNav(CUR.def, CUR.i); if (k) return k.click(); }
      _by(r);
    };
    var _rail = updRail; updRail = function () { _rail(); if (typeof RAIL !== 'undefined') RAIL.forEach(function (x) { if (kcOffen(x[0])) x[1].classList.remove('full'); }); };
    document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.tolw')) { var p = pan(); if (p && p._az) setz(p, 'weg'); } }, true);
  }
  /* Schrift in den Bildern: nie kleiner als 12 px (Nebenzeichen 11 px), auch wenn das Bild schmal ist */
  var MIN = 12, MINS = 11, t0 = 0;
  function schrift() {
    t0 = 0; document.querySelectorAll('.page.on .sp.on svg').forEach(function (sv) {
      if (sv.closest('button,.gi,.lwi') || !sv.viewBox || !sv.viewBox.baseVal || sv.viewBox.baseVal.width < 120 || !sv.getClientRects().length) return;
      var m = sv.getScreenCTM(); if (!m) return; var k = Math.hypot(m.a, m.b); if (!k) return;
      if (sv.classList.contains('plot')) {
        var a = Math.min(24, Math.max(14.5, MIN / k)), b = Math.min(21, Math.max(12.5, MINS / k));
        if (sv._k !== k) { sv._k = k; sv.style.setProperty('--st-plot-fs', a.toFixed(1) + 'px'); sv.style.setProperty('--st-plot-fs-sm', b.toFixed(1) + 'px'); }
      }
      sv.querySelectorAll('text').forEach(function (x) {
        if (x.textContent === 'ziehen') { x.style.fontSize = '14.5px'; return; }
        var e = x._fs; if (e === undefined) { e = x.style.fontSize || x.getAttribute('font-size') || (sv.classList.contains('plot') ? '' : getComputedStyle(x).fontSize); e = x._fs = parseFloat(e) || 0; }
        if (!e || e * k >= MINS || e * k < 4) { if (e && x._gr) { x.style.fontSize = e + 'px'; x._gr = 0; } return; }
        var z = Math.min(e * 1.7, MINS / k); if (x._gr !== z) { x._gr = z; x.style.fontSize = z.toFixed(1) + 'px'; }
      });
    });
  }
  function bald() { if (!t0) t0 = setTimeout(schrift, 120); }
  addEventListener('resize', bald); addEventListener('hashchange', function () { setTimeout(schrift, 250); setTimeout(schrift, 900); });
  new MutationObserver(function (L) { for (var i = 0; i < L.length; i++) if (L[i].addedNodes.length && L[i].target.closest && L[i].target.closest('svg')) return bald(); }).observe(document.body, { childList: true, subtree: true });
  setTimeout(function () { if (CUR) show(CUR.def.id, CUR.i); schrift(); }, 60); setTimeout(schrift, 900);
})();
