/* Gemischte Runden: Das Thema ist unbelichtet und entwickelt sich erst nach der Antwort (28.12.2026) */
function themaSpaeter(ty, frueh) {
  const L = typeof VLEARN !== 'undefined' && VLEARN[String(ty.id).split('#')[0]], bild = h('div', { class: 'ent-b' }, h('span', { class: 'ent-v' }, 'Thema noch unbelichtet'), h('b', { class: 'ent-h', 'aria-hidden': 'true' }, ty.title));
  const b = h('button', { type: 'button', class: 'ent-k', onclick: () => { auf(); frueh && frueh(); } }, 'Gleich entwickeln, zählt als Tipp'), e = h('div', { class: 'ent' }, bild, b);
  function auf() { if (e.classList.contains('entw')) return; e.classList.add('entw'); bild.lastChild.removeAttribute('aria-hidden'); bild.firstChild.setAttribute('aria-hidden', 'true'); b.remove(); if (L) setTimeout(() => e.append(h('a', { class: 'btn ghost', href: '#' + L }, 'Zur Station')), 1300); }
  return { el: e, auf };
}
