/* Gemeinsamer Knopf „Alle Klassen“ für die Module der Oberstufe.
   Einbinden mit <script src="/portal.js" defer></script>. Fehlt die Datei, läuft das Modul unverändert weiter. */
(function () {
  var p = location.pathname, s = 'welt'; try { if (localStorage.getItem('portal.start') === 'kurve') s = 'kurve'; } catch (e) { }
  var IC = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true" style="flex:none"><rect x="3.500" y="3.500" width="7" height="7" rx="1.500"/><rect x="13.500" y="3.500" width="7" height="7" rx="1.500"/><rect x="3.500" y="13.500" width="7" height="7" rx="1.500"/><rect x="13.500" y="13.500" width="7" height="7" rx="1.500"/></svg>';
  function q(x) { return document.querySelector(x); }
  function a(cls, text, css) { var e = document.createElement('a'); e.href = '/' + s + '/'; e.className = (cls || '') + ' portal-alle'; e.innerHTML = text ? (text === 1 ? 'Alle Klassen' : IC + '<span>Alle Klassen</span>') : IC; e.title = 'Alle Klassen'; e.setAttribute('aria-label', 'Alle Klassen'); if (css) e.style.cssText = css; return e; }
  var bau = {
    mathematik_5kl: function () { var h = [].slice.call(document.querySelectorAll('header.auf button')).filter(function (e) { return e.textContent.trim() === 'Höhenmeter'; })[0], r = [].slice.call(document.querySelectorAll('header.auf button')).filter(function (e) { return e.textContent.trim() === 'Ich lerne selbst'; })[0]; if (!h || !r) return; var b = document.createElement('button'); b.type = 'button'; b.className = h.className + ' portal-alle'; b.textContent = 'Alle Klassen'; b.onclick = function () { location.href = '/' + s + '/'; }; r.parentNode.insertBefore(b, r); },
    mathematik_6Kl: function () { var b = q('header.hb .sp'); if (b) b.after(a('tgl ib', 0, 'text-decoration:none')); },
    mathematik_7Kl: function () { var b = q('header.topbar .tb-n'); if (b) b.before(a('tbtn', 0, 'color:inherit;display:inline-grid;place-items:center')); },
    mathematik_8Kl: function () { var b = q('#such'); if (b) b.before(a('k', 2)); },
    maturatrainer: function () { var b = q('header.top .brand'); if (b) b.before(a('', 0, 'color:inherit;display:inline-grid;place-items:center;width:44px;height:44px;margin:0 2px 0 -10px')); }
  };
  var k = Object.keys(bau).filter(function (n) { return p.indexOf('/' + n + '/') === 0; })[0]; if (!k) return;
  function los() { if (!q('.portal-alle')) bau[k](); if (k === 'mathematik_8Kl') { var e = q('.portal-alle'), m = q('#marke'); if (e && m) e.hidden = m.hidden; } }
  los(); var t = 0; new MutationObserver(function () { if (!t) t = setTimeout(function () { t = 0; los(); }, 60); }).observe(document.body, k === 'mathematik_8Kl' ? { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] } : { childList: true, subtree: true });
})();
