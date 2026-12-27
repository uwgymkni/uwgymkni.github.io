/* „Zu zweit“: Ein Kind rechnet, das andere prüft und sagt, warum es stimmt. Erst dann wird geprüft, bei der nächsten Aufgabe wird getauscht.
   Lädt modul.js, wenn auf der Startseite „Zu zweit“ gewählt ist. Braucht in den Modulen nur Knöpfe mit „Prüfen“ und „Weiter“ oder „Nächste“. */
(() => {
  'use strict';
  const D = document, ART = ['die Sonne', 'der Mond'], /* Beim Üben kommt nach jedem „Weiter“ eine neue Aufgabe, beim Lernen nur nach einer geprüften */ ueben = /-ueben|zahlenwald/.test(location.pathname); let r = 0, frei = false, geprueft = false, uhr = 0;
  const st = D.createElement('style'); st.textContent = '.us-2t{position:fixed;left:50%;bottom:calc(22px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:90;padding:12px 22px;border-radius:24px;background:#17222E;color:#fff;font:600 18px/1.3 system-ui,sans-serif;pointer-events:none;text-align:center;max-width:calc(100% - 32px)}.us-2 p{font-size:19px}'; D.head.append(st);
  const gross = x => x[0].toUpperCase() + x.slice(1), sag = t => { D.querySelectorAll('.us-2t').forEach(e => e.remove()); const e = D.createElement('div'); e.className = 'us-2t'; e.setAttribute('role', 'status'); e.textContent = t; D.body.append(e); clearTimeout(uhr); uhr = setTimeout(() => e.remove(), 4200); };
  D.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('button'); if (!b || b.closest('.us-d')) return; const t = b.textContent.trim();
    if (/^(Weiter|Nächste)/.test(t) && (geprueft || ueben)) { geprueft = false; r = 1 - r; sag(`Tauschen! Jetzt rechnet ${ART[r]}, ${ART[1 - r]} prüft.`); return; }
    if (!/^Prüfen/.test(t) || b.disabled) return; if (frei) { frei = false; geprueft = true; return; }
    e.preventDefault(); e.stopImmediatePropagation(); const d = D.createElement('dialog'); d.className = 'us-d us-2'; d.setAttribute('aria-label', 'Zu zweit prüfen');
    d.innerHTML = `<b>${gross(ART[1 - r])} prüft</b><p>Stimmt das? Sag laut, warum. ${gross(ART[r])} hört zu.</p><form method="dialog"><button type="button" data-j>Ja, weil …</button><button type="button" value="n">Da stimmt etwas nicht</button></form>`;
    D.body.append(d); d.addEventListener('close', () => d.remove()); d.querySelector('[data-j]').onclick = () => { d.close(); if (b.isConnected) { frei = true; b.click(); frei = false; } }; d.querySelector('[value=n]').onclick = () => { d.close(); sag('Schaut es euch noch einmal gemeinsam an.'); }; d.showModal();
  }, true);
  sag('Zu zweit: Die Sonne rechnet, der Mond prüft. Danach wird getauscht.');
})();
