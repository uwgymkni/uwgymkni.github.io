/* ================= Eigene Zifferntasten für Finger und Stift (28.12.2026) =================
   Die Zifferntastatur am iPhone kennt kein Minus und keinen Bruchstrich. Mit Maus und echter Tastatur bleibt alles wie gewohnt.
   Der Block liegt neben oder unter dem Feld und zeigt auch in Fenstern (dialog) nach vorne. */
(() => {
  const FELD = 'input.num:not(.such),input.vin,input.pc,input.wdi', da = e => e.isConnected && e.getClientRects().length > 0 && !e.closest('.locked');
  let zeiger = matchMedia('(pointer:coarse)').matches ? 'touch' : 'mouse', feld = null, uhr = null;
  const nachbarn = () => { const w = feld.closest('.vt,.exc,.kq,.calc,.pasc,.wdw,.scn,dialog') || document.body; return [...w.querySelectorAll(FELD)].filter(da); };
  const schreib = (v, p) => { feld.value = v; try { feld.setSelectionRange(p, p); } catch (_) { } feld.dispatchEvent(new Event('input', { bubbles: true })); };
  const taste = t => {
    if (!feld) return; const v = feld.value; let a = v.length, b = a; try { a = feld.selectionStart ?? a; b = feld.selectionEnd ?? b; } catch (_) { }
    if (t === '→') { const L = nachbarn(); L[(L.indexOf(feld) + 1) % L.length].focus({ preventScroll: true }); return; }
    if (t === 'ok') { const n = nachbarn().find(i => !i.value.trim()); if (n && n !== feld) return n.focus({ preventScroll: true }); const f = feld; f.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); f.blur(); return zu(); }
    if (t === '⌫') { if (a === b) { if (!a) return; a--; } return schreib(v.slice(0, a) + v.slice(b), a); }
    if (t === '−') { const m = /^[−-]/.test(v); return schreib(m ? v.slice(1) : '−' + v, m ? Math.max(0, b - 1) : b + 1); }
    schreib(v.slice(0, a) + t + v.slice(b), a + t.length);
  };
  const NAME = { '⌫': 'Löschen', '−': 'Minus', '/': 'Bruchstrich', ',': 'Komma', '→': 'Nächstes Feld', ok: 'Fertig' };
  const pad = h('div', { class: 'zt', role: 'group', 'aria-label': 'Zifferntasten' }, ['7', '8', '9', '⌫', '4', '5', '6', '−', '1', '2', '3', '/', '0', ',', '→', 'ok'].map(t => h('button', { type: 'button', tabindex: '-1', class: 'zt-' + ({ '→': 'n', ok: 'ok', '⌫': 'f', '−': 'f', '/': 'f' }[t] || 'z'), 'aria-label': NAME[t] || null, onclick: () => taste(t) }, t === 'ok' ? 'Fertig' : t)));
  pad.setAttribute('popover', 'manual'); pad.addEventListener('pointerdown', e => e.preventDefault());
  function zu() { clearInterval(uhr); feld = null; try { pad.hidePopover && pad.hidePopover(); } catch (_) { } pad.remove(); document.body.classList.remove('mitzt'); }
  function auf(f) {
    if (feld === f && pad.isConnected) return; const wirt = f.closest('dialog') || document.body; feld = f; if (pad.parentNode !== wirt) { zu(); feld = f; wirt.append(pad); try { pad.showPopover && pad.showPopover(); } catch (_) { } }
    pad.classList.toggle('eins', nachbarn().length < 2); pad.classList.remove('links');
    const r = f.getBoundingClientRect(), ueber = () => { const p = pad.getBoundingClientRect(); return r.right + 24 > p.left && r.left - 24 < p.right && r.bottom + 70 > p.top; };
    if (ueber()) { pad.classList.add('links'); if (ueber()) pad.classList.remove('links'); }
    /* passt es auf keiner Seite, rückt das Feld über die Tasten */
    if (ueber()) { document.body.classList.add('mitzt'); requestAnimationFrame(() => { let e = f.parentElement, d = f.getBoundingClientRect().bottom + 66 - pad.getBoundingClientRect().top; while (e && e !== document.body && d > 0) { const o = getComputedStyle(e).overflowY; if ((o === 'auto' || o === 'scroll') && e.scrollHeight > e.clientHeight + 2) { const s = e.scrollTop; e.scrollTop += d; d -= e.scrollTop - s; } e = e.parentElement; } if (d > 0) scrollBy(0, d); }); }
    clearInterval(uhr); uhr = setInterval(() => { if (!feld || !da(feld)) zu(); }, 300);
  }
  document.addEventListener('pointerdown', e => { zeiger = e.pointerType || 'mouse'; const f = e.target.closest && e.target.closest(FELD); if (f) f.inputMode = zeiger === 'mouse' ? 'decimal' : 'none'; }, true);
  document.addEventListener('focusin', e => { if (e.target.matches && e.target.matches(FELD) && zeiger !== 'mouse') { e.target.inputMode = 'none'; auf(e.target); } });
  document.addEventListener('focusout', () => setTimeout(() => { const a = document.activeElement; if (feld && !(a && a.matches && a.matches(FELD))) zu(); }, 120));
  /* eine echte Tastatur am iPad: beim ersten Tastendruck machen die Tasten Platz */
  document.addEventListener('keydown', e => { if (e.isTrusted && feld && e.key.length === 1) { zeiger = 'mouse'; zu(); } });
})();
