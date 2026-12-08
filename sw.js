// Offline-Speicher für die Chronik.
// Seite und daten.js: erst Netz (immer aktuell), ohne Netz aus dem Speicher.
// Schriften und Symbole: aus dem Speicher, im Hintergrund aktualisiert.
const SPEICHER = "wf-chronik-v1";
const GRUNDDATEIEN = [
  "./", "index.html", "daten.js", "manifest.webmanifest",
  "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/favicon-32.png",
  "fonts/barlow-latin-400-normal.woff2", "fonts/barlow-latin-500-normal.woff2", "fonts/barlow-latin-600-normal.woff2",
  "fonts/barlow-condensed-latin-500-normal.woff2", "fonts/barlow-condensed-latin-600-normal.woff2"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SPEICHER).then(c => c.addAll(GRUNDDATEIEN)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== SPEICHER).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;

  const istDaten = url.pathname.endsWith("/daten.js");
  const istSeite = e.request.mode === "navigate" || url.pathname.endsWith("/index.html");

  if (istDaten || istSeite) {
    const schluessel = istDaten ? new URL("daten.js", self.registration.scope).href
                                : new URL("index.html", self.registration.scope).href;
    e.respondWith(
      fetch(e.request, { cache: "no-store" })
        .then(antwort => {
          if (antwort.ok) { const kopie = antwort.clone(); caches.open(SPEICHER).then(c => c.put(schluessel, kopie)); }
          return antwort;
        })
        .catch(() => caches.match(schluessel))
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then(gespeichert => {
      const netz = fetch(e.request).then(antwort => {
        if (antwort.ok) { const kopie = antwort.clone(); caches.open(SPEICHER).then(c => c.put(e.request, kopie)); }
        return antwort;
      }).catch(() => gespeichert);
      return gespeichert || netz;
    })
  );
});
