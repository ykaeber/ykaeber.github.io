// Legt die Seite auf dem Gerät ab. Zuerst die Ablage, damit sie im Wald auch bei schwachem Netz sofort öffnet. Neue Fassungen kommen im Hintergrund.
const NAME = "durchforstung-16f36ed819", DATEIEN = ["./", "index.html", "manifest.webmanifest", "icon.svg", "Arbeitsblatt_Exkursion.pdf"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(DATEIEN)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith("durchforstung-") && n !== NAME).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => { if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return; e.respondWith(caches.open(NAME).then((c) => c.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request)))); });
