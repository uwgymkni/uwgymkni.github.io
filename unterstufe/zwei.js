/* „Zu zweit“: Ein Kind rechnet, das andere prüft und sagt, warum es stimmt. Erst dann wird geprüft, bei der nächsten Aufgabe wird getauscht.
   Findet das prüfende Kind einen Fehler, tippt es die Stelle an. Die Frage steht in einer Leiste unten oder oben, je nachdem, wo die Antwort sichtbar bleibt.
   Lädt modul.js, wenn auf der Startseite „Zu zweit“ gewählt ist. Braucht in den Modulen nur Knöpfe mit „Prüfen“ und „Weiter“ oder „Nächste“ und beim Üben Antworten in .wahl. */
(() => {
  'use strict';
  const D = document, ART = ['die Sonne', 'der Mond'], /* Beim Üben kommt nach jedem „Weiter“ eine neue Aufgabe, beim Lernen nur nach einer geprüften */ ueben = /-ueben|zahlenwald/.test(location.pathname); let r = 0, frei = false, geprueft = false, uhr = 0, offen = null;
  const st = D.createElement('style'); st.textContent = `.us-2t{position:fixed;left:50%;top:calc(8px + env(safe-area-inset-top));transform:translateX(-50%);z-index:90;padding:10px 20px;border-radius:24px;background:#17222E;color:#fff;font:600 17px/1.3 system-ui,sans-serif;pointer-events:none;text-align:center;width:max-content;max-width:calc(100% - 32px)}
.us-2v{position:fixed;inset:0;z-index:91;background:none}.us-2v.zeig{cursor:crosshair}.us-2l{position:fixed;left:0;right:0;bottom:0;z-index:93;display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;justify-content:center;padding:14px 18px calc(14px + env(safe-area-inset-bottom));background:#17222E;color:#fff;font:500 19px/1.3 system-ui,sans-serif;box-shadow:0 -8px 30px rgba(8,12,40,.3)}
.us-2l.oben{top:0;bottom:auto;padding:calc(14px + env(safe-area-inset-top)) 18px 14px;box-shadow:0 8px 30px rgba(8,12,40,.3)}
.us-2l span{flex:0 1 auto}.us-2l button{all:unset;box-sizing:border-box;cursor:pointer;min-height:48px;padding:0 20px;display:inline-flex;align-items:center;border-radius:14px;background:#FFD23F;color:#17222E;font:600 18px/1.2 system-ui,sans-serif}.us-2l button+button{background:#E8ECF0}.us-2l button:focus-visible{outline:3px solid #fff;outline-offset:2px}
.us-2k{position:fixed;z-index:92;width:74px;height:74px;margin:-37px 0 0 -37px;border:5px solid #D93A30;border-radius:50%;box-shadow:0 0 0 3px #fff;pointer-events:none}.us-2w{outline:5px solid #FFD23F!important;outline-offset:2px}`; D.head.append(st);
  const gross = x => x[0].toUpperCase() + x.slice(1), weg = q => D.querySelectorAll(q).forEach(e => e.remove()), sag = t => { weg('.us-2t'); const e = D.createElement('div'); e.className = 'us-2t'; e.setAttribute('role', 'status'); e.textContent = t; D.body.append(e); clearTimeout(uhr); uhr = setTimeout(() => e.remove(), 3000); };
  const zu = () => { if (offen) offen.classList.remove('us-2w'); offen = null; weg('.us-2v,.us-2l,.us-2k'); };
  function frage(b, wahl) {
    zu(); offen = b; if (wahl) b.classList.add('us-2w'); const v = D.createElement('div'), l = D.createElement('div'); v.className = 'us-2v'; l.className = 'us-2l'; l.setAttribute('role', 'dialog'); l.setAttribute('aria-label', 'Zu zweit prüfen'); D.body.append(v, l);
    const los = () => { zu(); if (b.isConnected) { frei = true; b.click(); frei = false; } }, zeig = (t, K) => { l.innerHTML = `<span role="status">${t}</span>`; K.forEach(([n, f]) => { const k = D.createElement('button'); k.type = 'button'; k.textContent = n; k.onclick = f; l.append(k); }); };
    zeig(`<b>${gross(ART[1 - r])} prüft.</b> Stimmt das? Sag laut, warum.`, [['Ja, weil …', los], ['Da stimmt etwas nicht', () => {
      v.classList.add('zeig'); zeig(`<b>${gross(ART[1 - r])} zeigt hin:</b> Tipp auf die Stelle, die nicht stimmt.`, [['Doch alles richtig', los]]);
      v.onclick = e => { weg('.us-2k'); const k = D.createElement('div'); k.className = 'us-2k'; k.style.left = e.clientX + 'px'; k.style.top = e.clientY + 'px'; D.body.append(k); zeig(`Hier? ${gross(ART[1 - r])} sagt, was falsch ist. ${gross(ART[r])} rechnet nach.`, [['Wir bessern es aus', zu], ['Doch alles richtig', los]]); };
    }]]); /* Liegt das Antwortfeld unter der Leiste, kommt sie nach oben */
    if ([...D.querySelectorAll('.feld')].some(f => f.getBoundingClientRect().bottom > l.getBoundingClientRect().top)) l.classList.add('oben');
    l.querySelector('button').focus({ preventScroll: true });
  }
  D.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('button'); if (!b || b.closest('.us-d,.us-2l')) return; const t = b.textContent.trim();
    if (/^(Weiter|Nächste)/.test(t) && (geprueft || ueben)) { if (b.closest('.vor_,.ovl,.lesson-ov,.film')) return; geprueft = false; r = 1 - r; sag(`Tauschen! Jetzt rechnet ${ART[r]}, ${ART[1 - r]} prüft.`); return; }
    const wahl = ueben && b.matches('.wahl button:not([data-a],[data-rk],[data-l]),#view .opt') && !b.closest('.ovl,.lesson-ov'); if (!/^Prüfen/.test(t) && !wahl || b.disabled) return; if (frei) { frei = false; geprueft = true; return; }
    e.preventDefault(); e.stopImmediatePropagation(); frage(b, wahl);
  }, true);
  addEventListener('hashchange', zu); D.addEventListener('keydown', e => { if (offen && e.key === 'Escape') zu(); });
  sag('Zu zweit: Die Sonne rechnet, der Mond prüft. Danach wird getauscht.');
})();
