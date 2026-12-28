/* Lernstand aller Module als Datei sichern und wieder einspielen. Lädt die Startseite */
(() => {
  'use strict';
  const MEIN = /^om-(1kl-(gesehen|zuletzt|geschafft|schritte|weiter|form)|unter-(auftrag|fehler|gedacht|klasse|immer|eins)|wabensaal-3-|zahlenwald-1-|koloss-2-|nachtschicht-2-|elster-3-|licht-3-|hotel-4-|bergwerk-4-)/, ART = 'Mathematik Unterstufe Lernstand';
  const packe = () => { const s = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (MEIN.test(k)) s[k] = localStorage.getItem(k); } return s; };
  /* Nur bekannte Einträge mit gültigen Daten und ohne HTML. Eine fremde Datei kann so nichts anderes anrichten, als falsche Sterne zu bringen */
  const lies = t => { try { const x = JSON.parse(t), s = {}; if (x.art !== ART || !x.stand) return null; for (const [k, v] of Object.entries(x.stand)) { if (!MEIN.test(k) || typeof v !== 'string' || v.length > 2e6 || /<\s*[a-z!/]/i.test(v)) continue; if (k !== 'om-unter-klasse') JSON.parse(v); s[k] = v; } return Object.keys(s).length ? { tag: String(x.tag || '').slice(0, 10), s } : null; } catch (e) { return null; } };
  window.omSichern = async () => {
    const d = new Date(), tag = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, s = packe(); if (!Object.keys(s).length) return 'Hier ist noch nichts gespeichert.';
    const f = new File([JSON.stringify({ art: ART, tag, stand: s })], `Mathe Lernstand ${tag}.txt`, { type: 'text/plain' }), pad = /iPad|iPhone/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    if (pad && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return 'Gesichert.'; } catch (e) { return e.name === 'AbortError' ? '' : 'Das hat nicht geklappt. Versuch es noch einmal.'; } }
    const u = URL.createObjectURL(f), a = document.createElement('a'); a.href = u; a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 4000); return 'Die Datei liegt bei den Downloads.';
  };
  window.omEinspielen = async datei => { const x = datei && datei.size < 8e6 ? lies(await datei.text()) : null; if (!x) return null; return { tag: x.tag, los() { Object.keys(packe()).forEach(k => localStorage.removeItem(k)); Object.entries(x.s).forEach(([k, v]) => localStorage.setItem(k, v)); } }; };
})();
