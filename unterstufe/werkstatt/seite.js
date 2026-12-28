/* Gemeinsames der Werkstatt-Seiten: Klasse aus der Adresse (#3), Rückweg (auch zur Station, siehe ../dazu.js), Farbe. WS.start(f) ruft f(klasse, rest) bei jedem Wechsel */
window.WS = (() => {
  'use strict';
  const LUFT = ['#BEDEF0', '#CDC8E4', '#B2DEE0', '#F6D896'], $ = s => document.querySelector(s); let k = 1;
  const el = (t, x, c) => { const e = document.createElement(t); if (x != null) e.innerHTML = x; if (c) e.className = c; if (t === 'button') e.type = 'button'; return e; };
  const kopf = f => { document.body.style.setProperty('--l', LUFT[k - 1]); const z = $('#zur'); let von = ''; try { if (z && z.dataset.heim) sessionStorage.removeItem('om-zur'); else von = sessionStorage.getItem('om-zur') || ''; } catch (e) { } if (z) { z.href = von || (z.dataset.heim ? `../#${k}-tag` : `./#${k}`); if (von) z.textContent = 'Zur Station'; } document.querySelectorAll('[data-k]').forEach(b => { b.setAttribute('aria-pressed', String(+b.dataset.k === k)); b.onclick = () => { history.replaceState(null, '', '#' + b.dataset.k); los(f); }; }); };
  const los = f => { const m = location.hash.match(/^#([1-4])(?:-(.+))?$/); if (m) k = +m[1]; kopf(f); f(k, m && m[2]); };
  /* Im Vollbild am Computer läuft die Seite in einem Rahmen der Startseite */
  if (window.top !== window) document.addEventListener('click', e => { const a = e.target.closest('a[href^="../#"]'); try { if (a && window.top.omHeim) { e.preventDefault(); window.top.omHeim(a.hash); } } catch (x) { } });
  const lies = x => { try { return JSON.parse(localStorage.getItem(x)) || {}; } catch (e) { return {}; } };
  /* War das Kind schon in dieser Station? */
  const kennt = (k, z) => { if (k === 1) { const G = lies('om-1kl-gesehen'); return !!(G.includes && G.includes(z)); } const a = (lies(['om-koloss-2-v2', 'om-elster-3-v1', 'om-hotel-4-v1'][k - 2]).st || {})[z], b = (lies(['om-nachtschicht-2-v1', 'om-licht-3-v1', 'om-bergwerk-4-v1'][k - 2]).st || {})[z]; return !!(a && (a.e || a.m || a.v || a.a) || b && (b.s || (b.l || []).some(Boolean))); };
  const misch = (a, r = Math.random) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const Z = (x, n = 2) => { if (typeof x !== 'number') return String(x); const t = String(Math.abs(Math.round(x * 10 ** n) / 10 ** n)).split('.'); return (x < -1e-9 ? '−' : '') + (t[0].length > 4 ? t[0].replace(/\B(?=(\d{3})+$)/g, '\u202f') : t[0]) + (t[1] ? ',' + t[1] : ''); };
  const B = (z, n) => `<span class="br"><i>${z}</i><i>${n}</i></span>`;
  return { $, el, lies, kennt, misch, Z, B, start: f => { addEventListener('hashchange', () => los(f)); los(f); } };
})();
