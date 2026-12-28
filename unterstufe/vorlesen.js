/* Vorlesen und Wörter erklären in der 2. bis 4. Klasse. Lädt modul.js. Liest, was gerade am Schirm steht.
   Nur Stimmen, die am Gerät liegen: Netzstimmen würden den Text an fremde Server schicken. */
(() => {
  'use strict';
  const D = document, S = window.speechSynthesis, stimme = () => { const V = S && S.getVoices ? S.getVoices().filter(v => v.localService && /^de/i.test(v.lang)) : []; return V.find(v => /AT/i.test(v.lang)) || V.find(v => /Anna|Helena|Petra|Marlene/i.test(v.name)) || V[0]; };
  if (S && S.addEventListener) { S.getVoices(); S.addEventListener('voiceschanged', () => setz()); }
  const TEIL = ['', '', 'Halbe', 'Drittel', 'Viertel', 'Fünftel', 'Sechstel', 'Siebtel', 'Achtel', 'Neuntel', 'Zehntel', 'Elftel', 'Zwölftel'], sichtbar = e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden';
  /* Brüche, Hochzahlen, Felder in Worte fassen */
  function text(e) {
    if (e.nodeType === 3) return e.data; if (e.nodeType !== 1 || !sichtbar(e) || e.matches('svg,img,canvas,script,style,input,.tast,.tasten,.rbw,.us-les,.fs,.hinw,.blatt>.btn,[aria-hidden=true]') || e.tagName === 'BUTTON' && !e.matches('.feld') && e.textContent.trim().length < 2) return '';
    if (e.matches('.wu')) return ` Wurzel aus ${[...e.childNodes].map(text).join('')} `;
    if (e.matches('.br') && e.children.length === 2) { const [z, n] = [...e.children].map(x => text(x).trim()), t = TEIL[+n]; return t && /^\d+$/.test(z) ? ` ${z === '1' ? (n === '2' ? 'ein Halb' : 'ein ' + t) : z + ' ' + t} ` : ` ${z} durch ${n} `; }
    const i = [...e.childNodes].map(text).join(''); if (e.tagName === 'SUP') return i.trim() ? ` hoch ${i} ` : ''; if (e.matches('.feld')) return i.trim() ? i : ' Lücke ';
    return /^inline/.test(getComputedStyle(e).display) ? i : !/[a-zäöü]{3}/i.test(i.replace(/Lücke|durch|hoch|Wurzel aus/g, '')) ? ` ${i} ` : i + (/[.!?:,]\s*$/.test(i) ? ' ' : '. ');
  }
  const sauber = t => t.replace(/\u00ad/g, '').replace(/(^|[\s=·])\?(?=[\s·)]|$)/g, '$1 was ').replace(/(\d)[\u00a0\u202f ](?=\d{3}\b)/g, '$1').replace(/√/g, ' Wurzel aus ').replace(/²/g, ' hoch 2 ').replace(/³/g, ' hoch 3 ').replace(/·/g, ' mal ').replace(/(wie \d+) ?: ?(?=\d)/g, '$1 zu ').replace(/(\d|\)|(?:^|[^a-zäöüß])[a-z]|Achtel|Viertel|Drittel|Halbe)\s*:\s*(?=[\d(−]|[a-z](?![a-zäöüß]))/g, '$1 dividiert durch ').replace(/(\d|\)|[a-z])\/(?=[\d(a-z])/g, '$1 durch ').replace(/−/g, ' minus ').replace(/≈/g, ' ungefähr ').replace(/≤/g, ' kleiner oder gleich ').replace(/≥/g, ' größer oder gleich ').replace(/</g, ' kleiner als ').replace(/>/g, ' größer als ').replace(/=/g, ' ist gleich ').replace(/(\d)\s?°/g, '$1 Grad').replace(/€/g, ' Euro').replace(/%/g, ' Prozent').replace(/\|(-?\S+)\|/g, ' Betrag von $1 ').replace(/[→←✓⌫]/g, ' ').replace(/\s+([.,!?])/g, '$1').replace(/([.!?:])\s*\./g, '$1').replace(/\s+/g, ' ').trim();
  /* Ein offenes Fenster geht vor. Sonst Frage, Auftrag, Antworten */
  const WO = '.side,.auftr,.two .bl,.kopfz h1,.fuss .auf,.us-ra,.akte,.blatt .q,.inh,.buehne .sagt';
  const stelle = () => { const o = [...D.querySelectorAll('.ov,.vor_')].filter(sichtbar).pop(); return o ? [o] : [...D.querySelectorAll(WO)].filter(sichtbar).filter((e, i, A) => !A.some(x => x !== e && x.contains(e))); };
  const roh = () => stelle().map(e => text(e) + ' ').join(''); let an = false;
  function lies(t) { const v = stimme(); if (!v) return; S.cancel(); const u = new SpeechSynthesisUtterance(sauber(t)); u.voice = v; u.lang = v.lang; u.rate = .9; u.onend = u.onerror = () => { an = false; male(); }; an = true; S.speak(u); male(); }
  const halt = () => { if (S) S.cancel(); an = false; male(); }, male = () => D.querySelectorAll('.us-les[data-l]').forEach(b => { b.setAttribute('aria-pressed', String(an)); b.setAttribute('aria-label', an ? 'Vorlesen beenden' : 'Vorlesen'); });
  const svg = d => `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const LAUT = svg('<path d="M4 9.500h3.500L12 5.500v13l-4.500-4H4z"/><path d="M15.500 9.500a4 4 0 0 1 0 5M18 7a7.500 7.500 0 0 1 0 10"/>'), BUCH = svg('<path d="M4 5.500A2.500 2.500 0 0 1 6.500 3H20v15H6.500A2.500 2.500 0 0 0 4 20.500z"/><path d="M4 20.500A2.500 2.500 0 0 0 6.500 21H20M9 13l3-7 3 7M10 11h4"/>');
  const finde = () => { const t = roh().replace(/\u00ad/g, ''); return (window.WOERTER || []).filter(w => new RegExp(w[1], 'i').test(t)); };
  function zeig() {
    const W = finde(), d = D.createElement('dialog'); d.className = 'us-d us-wo'; d.setAttribute('aria-label', 'Wörter'); d.innerHTML = '<b>Wörter auf dieser Seite</b><div></div><form method="dialog"></form>';
    const L = d.children[1], k = (x, f, w) => { const b = D.createElement('button'); b.type = 'button'; b.textContent = x; b.onclick = f; if (w) b.value = w; return b; }, zu = k('Schließen', () => d.close());
    if (!W.length) L.innerHTML = '<p>Hier steht kein Wort aus unserer Liste. Frag nach, wenn du eines nicht verstehst.</p>';
    W.forEach(([w, , e]) => { const p = D.createElement('p'), s = D.createElement('strong'); s.textContent = w; p.append(s, ' ' + e); if (stimme()) { const b = k('', () => lies(w + '. ' + e)); b.className = 'us-les'; b.innerHTML = LAUT; b.setAttribute('aria-label', w + ' vorlesen'); p.prepend(b); } L.append(p); });
    if (stimme()) d.querySelector('form').append(k('Alles vorlesen', () => { d.close(); lies(roh()); }, 'x')); d.querySelector('form').append(zu); D.body.append(d); d.addEventListener('close', () => d.remove()); d.onclick = e => { if (e.target === d) d.close(); }; d.showModal(); zu.focus({ preventScroll: true });
  }
  const st = D.createElement('style'); st.textContent = `.us-les{flex:none}.us-les[aria-pressed=true]{outline:3px solid currentColor;outline-offset:-5px}.us-wo>div{max-height:56vh;overflow:auto;margin-top:6px}.us-wo p{padding:10px 0;border-top:1px solid #D5DCE2;margin:0!important;min-height:56px}.us-wo p strong{display:inline;margin-right:4px}.us-wo p .us-les{float:right;min-height:44px;width:48px;padding:0;margin:0 0 4px 12px;background:#E8ECF0;color:#17222E;display:grid;place-items:center}
@media (max-width:900px){.top .us-les[data-l]{display:none!important}}@media (max-width:480px){.top .us-les{display:none!important}}`; D.head.append(st);
  /* Knöpfe in die Leiste der Station setzen, nicht auf Start und Karte. Die 2. Klasse Üben liest ihre Aufgaben schon selbst vor */
  function setz() {
    const t = D.querySelector('.view:not(.karte,.start) .top'); if (!t || t.querySelector('[data-w]') && (t.querySelector('[data-l]') || !stimme())) return; const v = t.querySelector('[data-a="voll"]') || t.querySelector('[data-a="einst"]'); if (!v) return;
    const kn = (art, bild, name, f) => { if (t.querySelector(`[data-${art}]`)) return; const b = D.createElement('button'); b.type = 'button'; b.className = 'btn ic us-les'; b.dataset[art] = ''; b.innerHTML = bild; b.title = name; b.setAttribute('aria-label', name); b.addEventListener('click', e => { e.stopPropagation(); f(); }); v.before(b); };
    kn('w', BUCH, 'Wörter erklären', zeig); if (stimme() && !D.querySelector('.laut')) { kn('l', LAUT, 'Vorlesen', () => an ? halt() : lies(roh())); t.querySelector('[data-w]').before(t.querySelector('[data-l]') || ''); }
  }
  let w = 0; new MutationObserver(() => { w = w || requestAnimationFrame(() => { w = 0; setz(); }); }).observe(D.body, { childList: true, subtree: true }); setz();
  addEventListener('hashchange', halt); addEventListener('pagehide', halt); window.omLies = { text: roh, sauber, finde };
})();
