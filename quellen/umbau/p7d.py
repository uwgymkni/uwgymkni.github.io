# Vierter Umbau der 7. Klasse (28.12.2026): Nach dem Prüfen in der Dunkelkammer kommen Rückmeldung und Bild ins Fenster. Läuft nach p7c.py.
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
p=P(sys.argv[1] if len(sys.argv)>1 else '/home/claude/portal/repos/mathematik_7Kl/index.html')
if 'const sicht = () =>' in p.t: raise SystemExit('schon umgebaut')
p.e("const chk = btn('Prüfen', () => check(), 'primary'), tip = btn('Tipp', () => giveTip(), 'ghost')","""/* nur so weit scrollen wie nötig */
  const sicht = () => setTimeout(() => { const z = bildb.firstChild || (fb.hidden ? null : fb); if (!z) return; const r = z.getBoundingClientRect(); if (!r.height || r.bottom <= innerHeight - 8) return; z.scrollIntoView({ block: r.height > innerHeight - 140 ? 'start' : 'nearest', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }, 60);
  const chk = btn('Prüfen', () => { check(); sicht(); }, 'primary'), tip = btn('Tipp', () => giveTip(), 'ghost')""")
p.e("onEnter: () => check(), onSelf: () => check() });\n  };\n  const giveTip","onEnter: () => { check(); sicht(); }, onSelf: () => check() });\n  };\n  const giveTip")
p.e('\n.vpr{display:grid;','\n.vpr,.vfb{scroll-margin:70px 0 16px}\n.vpr{display:grid;')
p.aus()
