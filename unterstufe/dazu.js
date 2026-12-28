/* Von der Station in die Werkstatt: was es dort zum selben Thema gibt. Gebraucht von modul.js, hand.js und schritte.js.
   DAZU[Klasse][Station] = Seiten der Werkstatt. Zur Adresse gehört die Station, außer nach einem Doppelpunkt steht etwas anderes.
   Ob es jede Adresse gibt, prüft quellen/methoden_test.py */
(() => {
  'use strict';
  const NAME = { immer: 'Immer, manchmal, nie', eins: 'Eins ändert sich', blick: 'Blickschule', namenlos: 'Diagramm ohne Namen', punkte: 'Punktemaschine', labyrinth: 'Labyrinth', gitter: 'Punktgitter', foto: 'Foto-Aufgabe', knoten: 'Selbst verknoten', messer: 'Schneiden und Legen', wabe: 'Warum gleich groß?' };
  const DAZU = window.DAZU = {
    1: { 'rz-a1': 'immer', 'rz-b1': 'eins', 'rz-k4': 'eins', 'geo-p1': 'blick', 'geo-k1': 'immer blick', 'br-d1': 'blick messer:', 'br-d2': 'eins', 'br-d6': 'immer', 'dz-d2': 'punkte blick', 'rd-r5': 'immer eins', 'rd-r9': 'eins', 'st-s2': 'namenlos', 'va-v1': 'immer', 'fi-j1': 'gitter:', 'fi-j3': 'immer blick', 'fi-j4': 'punkte', 'fi-j5': 'immer eins labyrinth: foto:', 'ko-k4': 'blick', 'ko-k6': 'punkte' },
    2: { '1.3': 'immer punkte', '1.6': 'immer eins', '2.1': 'immer', '2.2': 'eins', '3.2': 'immer', '3.3': 'blick', '4.3': 'blick labyrinth:w', '5.3': 'eins', '6.1': 'immer', '6.2': 'immer', '7.2': 'knoten: eins', '8.2': 'namenlos', '8.3': 'blick', '9.1': 'blick gitter:', '9.2': 'messer:1', '9.3': 'messer:2 immer eins blick', '9.4': 'messer:3 foto:', '10.1': 'eins blick', '10.3': 'immer', '11.1': 'immer', '11.3': 'namenlos' },
    3: { '1.1': 'immer', '1.3': 'eins', '2.1': 'immer', '3.1': 'immer eins blick', '4.1': 'eins', '4.2': 'blick', '5.1': 'knoten: eins blick', '5.2': 'immer', '6.1': 'immer', '7.1': 'wabe messer:1 blick foto:', '7.2': 'messer:2', '7.3': 'labyrinth:f', '8.2': 'immer eins', '9.2': 'namenlos', '9.4': 'blick', '10.2': 'eins', '10.4': 'namenlos', '11.1': 'immer', '13.3': 'punkte' },
    4: { '1.1': 'immer', '1.3': 'immer eins', '2.1': 'messer:1 immer eins blick', '2.3': 'immer labyrinth:p', '3.1': 'immer', '3.2': 'immer eins blick foto:', '4.1': 'eins', '4.2': 'immer blick', '5.1': 'knoten:', '7.3': 'namenlos', '8.5': 'eins blick', '8.7': 'namenlos', '9.2': 'immer', '9.4': 'eins', '10.1': 'punkte', '10.2': 'eins blick' }
  };
  const L = (k, z) => ((DAZU[k] || {})[z] || '').split(' ').filter(Boolean);
  const adr = (k, z, w, l) => { const [s, a] = w.split(':'); return s === 'wabe' ? `/unterstufe/wabensaal/#${l ? 'l' : 's'}-lernen-1` : `/unterstufe/werkstatt/${s}.html#${k}${a == null ? '-' + z : a && '-' + a}${l && s === 'immer' ? '-l' : ''}`; };
  const hin = (k, z, w, l) => { try { sessionStorage.setItem('om-zur', location.pathname + location.hash); } catch (e) { } location.href = adr(k, z, w, l); };
  /* text: Aufschrift des Knopfs oder leer, auf: gleich hin oder zuerst auswählen. l: beim Vorführen */
  window.omDazu = {
    adr, text: (k, z) => { const w = L(k, z); return !w.length ? '' : w.length > 1 ? 'Werkstatt' : NAME[w[0].split(':')[0]]; },
    auf(k, z, l) {
      const w = L(k, z); if (w.length < 2) return w.length && hin(k, z, w[0], l); const d = document.createElement('dialog'); d.className = 'us-d'; d.setAttribute('aria-label', 'In der Werkstatt');
      d.innerHTML = `<b>In der Werkstatt</b><p>Zum selben Thema, nur anders:</p><form method="dialog">${w.map((x, i) => `<button value="${i}" style="background:#FFD23F">${NAME[x.split(':')[0]]}</button>`).join('')}<button value="">Zurück</button></form>`;
      document.body.append(d); d.onclose = () => { const i = d.returnValue; d.remove(); if (i) hin(k, z, w[+i], l); }; d.onclick = e => { if (e.target === d) d.close(''); }; d.showModal();
    },
    knopf(n, k, z, l) { const t = this.text(k, z); if (!t || !n || n.parentNode.querySelector('.us-werk')) return; const b = document.createElement('button'); b.type = 'button'; b.className = n.className + ' us-werk'; b.textContent = l ? 'Werkstatt' : t; b.onclick = () => this.auf(k, z, l); n.after(b); }
  };
})();
