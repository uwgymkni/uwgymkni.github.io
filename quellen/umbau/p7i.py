# 7. Klasse, nach p7h.py (29.12.2026): Die Tippfrage zum Koffein nennt die Halbwertszeit, dann lässt sich überlegen statt raten.
# Aufruf: python3 p7i.py …/mathematik_7Kl/index.html
import sys,os; sys.dont_write_bytecode=True; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
p=P(sys.argv[1])
p.e("""'expln/5': ['Eine Dose um 17 Uhr, 80 mg Koffein. Wie viel ist um 23 Uhr noch im Körper?', ['fast nichts mehr', 'etwa 10 mg', 'etwa 35 mg'], 2, 'Nach 5 Stunden ist die Hälfte da, nach 6 Stunden noch rund 35 mg.']""",
"""'expln/5': ['Eine Dose um 17 Uhr, 80 mg Koffein. Der Körper baut in 5 Stunden die Hälfte ab. Wie viel ist um 23 Uhr noch da?', ['etwa 20 mg', 'etwa 35 mg', 'etwa 45 mg'], 1, 'Nach 5 Stunden sind es 40 mg, eine Stunde später noch rund 35 mg.']""")
p.e("`Noch ${fmt(v, 0)} mg. Die Dose war zu spät.`","`Noch ${fmt(v, 1)} mg. Die Dose war zu spät.`")   # bei 25,2 stand „Noch 25 mg … zu spät“
p.e("`Nur ${fmt(v, 0)} mg. Es ginge","`Nur ${fmt(v, 1)} mg. Es ginge")
p.aus()
