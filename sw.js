/* Unterstufe und Oberstufe ohne WLAN: Was einmal offen war, bleibt am Gerät. Mit Netz kommt immer zuerst die neueste Fassung.
   Liegt in der Wurzel, weil die Module in drei Ordnern liegen. Alles andere lässt es unberührt.
   Abschalten: Inhalt durch  self.registration.unregister()  ersetzen. */
const FACH = 'unterstufe-1', OBER = 'oberstufe-1';
/* Oberstufe seit 27.12.2026 dabei, in einem eigenen Fach. PDFs und Videos bleiben draußen. */
const OBEN = /^\/(kurve|heute|labor|mathematik_5kl|mathematik_6Kl|mathematik_7Kl|mathematik_8Kl|maturatrainer)\/|^\/(portal|lern)\.js$|^\/(symbol\.png|oberstufe\.webmanifest)$|^\/$/;
const MEINS = { test: p => /^\/(unterstufe|rechnen|zahlenwald|impressum)\/|^\/recht\.js$/.test(p) || OBEN.test(p) };
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || !MEINS.test(u.pathname) || /\.(mp4|pdf)$/.test(u.pathname) || r.headers.has('range')) return;
  const key = u.origin + u.pathname, netz = fetch(r).then(async a => { if (a.ok && a.status === 200 && !a.redirected) { const k = a.clone(); e.waitUntil(caches.open(OBEN.test(u.pathname) ? OBER : FACH).then(c => c.put(key, k)).catch(() => { })); } return a; });
  e.respondWith((async () => {
    const alt = await caches.open(OBEN.test(u.pathname) ? OBER : FACH).then(c => c.match(key)).catch(() => null); if (!alt) return netz;
    /* Gerade erst geholt (auch von laden.js auf der Startseite): gleich zeigen. GitHub selbst hält eine Fassung zehn Minuten vor */
    if (r.mode === 'navigate' && Date.now() - Date.parse(alt.headers.get('date')) < 6e5) { e.waitUntil(netz.catch(() => { })); return alt; }
    /* Schwaches WLAN: nach 4 Sekunden die gemerkte Fassung nehmen, die neue lädt im Hintergrund fertig */
    e.waitUntil(netz.catch(() => { })); return Promise.race([netz.then(a => a.ok ? a : alt), new Promise(f => setTimeout(f, 4000, alt))]).catch(() => alt);
  })());
});
