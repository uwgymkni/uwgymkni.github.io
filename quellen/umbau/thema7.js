/* Gemischte Runden: Nur wo die Angabe offen lässt, worum es geht, wählt man das Thema selbst. Freiwillig, zählt nicht, kostet nichts (28.12.2026).
   THEMA[Aufgabenart] = [zwei andere Themen aus demselben Kapitel, woran man das richtige erkennt] */
const THEMA = {
  d1c: [['d2', 'd3'], 'Schau auf den Bruch: Unterschied der Werte, dividiert durch die Zeit dazwischen.'],
  k4a: [['k5', 'k3'], 'Aus Eigenschaften des Graphen sollen Gleichungen werden.'], k4b: [['k5', 'k1'], 'Gesucht sind die Zahlen a und b, also die Funktion selbst.'],
  k5a: [['k4', 'k2'], 'Etwas soll so groß wie möglich werden, eine Bedingung steht fest.'], k5b: [['k4', 'k2'], 'Etwas soll so groß wie möglich werden, eine Bedingung steht fest.'], k5c: [['k4', 'k1'], 'Der Umfang ist fest, die Fläche hängt nur noch von x ab. Wozu braucht man so eine Funktion?'], k5d: [['k4', 'k2'], 'Etwas soll so groß wie möglich werden, eine Bedingung steht fest.'],
  n1b: [['n2', 'n4'], 'Gefragt ist nur, worauf die Funktionswerte zulaufen.'], n4c: [['n1', 'n2'], 'Im Exponenten steckt eine eigene kleine Funktion. Was heißt das beim Ableiten?'],
  s1c: [['s2', 's3'], 'Fair heißt: Auf lange Sicht gewinnt keine Seite.'], s3a: [['s4', 's1'], 'Hier wird nur gezählt. Eine Wahrscheinlichkeit kommt nicht vor.'],
  s4a: [['s1', 's2'], 'Viele gleiche Versuche, jeder mit zwei Ausgängen, unabhängig voneinander.'], s4h: [['s1', 's2'], 'Viele gleiche Versuche, jeder mit zwei Ausgängen, unabhängig voneinander.'], s4e: [['s1', 's2'], 'Viele gleiche Versuche, jeder mit zwei Ausgängen, unabhängig voneinander.']
};
function themaWahl(ty) {
  const [W, satz] = THEMA[ty.id], fr = h('span', { class: 'thw-f' }, 'Worum geht es?'), li = h('div', { class: 'thw-l' }), hin = h('p', { class: 'thw-h', role: 'status', hidden: true }), el = h('div', { class: 'thw', role: 'group', 'aria-label': 'Worum geht es?' }, fr, li, hin); let zu = false;
  const auf = () => { if (zu) return; zu = true; fr.textContent = 'Thema:'; hin.hidden = true; li.replaceChildren(h('b', { class: 'thw-r' }, vukOf(ty.uk).short)); };
  shuffle([ty.uk, ...W]).forEach(id => { const b = h('button', { type: 'button', class: 'thw-b' }, vukOf(id).short); b.onclick = () => { if (id === ty.uk) return auf(); b.disabled = true; b.classList.add('weg'); hin.hidden = false; hin.textContent = satz; }; li.append(b); });
  return { el, auf };
}
