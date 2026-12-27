# Zweiter Umbau der 5. Klasse (27.12.2026, abends): eigene Zeilen am Faden, Links direkt in eine Szene. Läuft nach p5.py.
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
p=P(sys.argv[1] if len(sys.argv)>1 else '/home/claude/portal/repos/mathematik_5kl/index.html')
if 'fadenLink' in p.t: raise SystemExit('schon umgebaut')
p.e("function zeige() {\n  const Z = WEG[S.weg]","""/* Steht in der Angabe genau eine Gleichung oder Ungleichung in x, kann man sie im Labor mit eigenen Zeilen rechnen */
const FADENST = ['waage', 'bruch', 'ungl', 'kurz', 'eckchen', 'klein', 'gross'];
function fadenLink(id, t) {
  if (!FADENST.includes(id)) return ''; const d = document.createElement('div'); d.innerHTML = t; d.querySelectorAll('.br').forEach(b => { const [z, n] = b.children; const k = e => /^\\d+$/.test(e.textContent.trim()) ? e.textContent.trim() : '(' + e.textContent + ')'; b.replaceWith(k(z) + '/' + k(n)); });
  const g = (d.textContent.replace(/\\u00a0/g, ' ').match(/[-−\\d(x√][-−+·*/()\\d,x²³√ ]*[=<>≤≥][-−+·*/()\\d,x²³√ ]*/g) || []).map(s => s.trim()).filter(s => s.includes('x')); if (g.length !== 1) return '';
  return '<a class="leise" style="color:inherit" target="' + (/github\\.io$|^127\\.|^localhost$/.test(location.hostname) ? '_self' : '_blank') + '" href="' + (/^127\\.|^localhost$/.test(location.hostname) ? '' : 'https://uwgymkni.github.io') + '/labor/#faden/g/' + id + '/' + encodeURIComponent(g[0]) + '">Mit eigenen Zeilen rechnen</a>';
}
function zeige() {
  const Z = WEG[S.weg]""")
p.e("'<button class=\"leise\" data-w=\"bsp\">Ganzes Beispiel zeigen</button>' : '') + '</div>'; }\n  h += ","'<button class=\"leise\" data-w=\"bsp\">Ganzes Beispiel zeigen</button>' : '') + fadenLink(S.weg, a.t) + '</div>'; }\n  h += ")
# Schritt 2 aufwärts oder „/szene“ am Ende: gleich in die Szene statt aufs Übungsblatt
p.e("  var zs = mode === \"schueler\" && zurStation(mod, inner);","  var ip = inner.split(\"/\"); if (mode === \"schueler\" && (+ip[1] > 1 || ip[2] === \"szene\")) { ERKL = ip[0]; inner = ip.slice(0, 2).join(\"/\"); }\n  var zs = mode === \"schueler\" && zurStation(mod, inner);")
p.aus()
