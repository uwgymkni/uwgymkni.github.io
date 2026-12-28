/* om6g: siebter Umbau der 6. Klasse (28.12.2026) */
/* Regie für die Lehrperson: schmale Leiste unten in der Mitte. Ein Hinweis öffnet sich erst beim Antippen, damit die Klasse nichts vorab liest. */
let RG6 = null;
function regie6(def) {
  if (STU) return;
  if (RG6) { RG6.remove(); RG6 = null; }
  if (!document.body.classList.contains('regie-on')) return;
  def = def || (CUR && CUR.def); const L = def && REGIE_L[def.id]; if (!L) return;
  const T = h('p', { class: 'rg6-t', hidden: true }), B = L.map((t, i) => h('button', { type: 'button', 'aria-label': 'Hinweis ' + (i + 1), 'aria-expanded': 'false', onclick: () => {
    const zu = B[i].getAttribute('aria-expanded') === 'true'; B.forEach((b, j) => b.setAttribute('aria-expanded', String(!zu && j === i))); T.hidden = zu; T.innerHTML = t; } }, String(i + 1)));
  RG6 = h('aside', { class: 'rg6', 'aria-label': 'Regie für die Lehrperson' }, T, h('div', {}, h('b', {}, 'Regie'), B, h('button', { type: 'button', class: 'x', 'aria-label': 'Regie schließen', onclick: () => document.querySelector('[data-a=regie]').click() }, '×')));
  document.body.append(RG6);
}
