/* Service Worker: haelt die App offline verfuegbar.
   Produktabfragen an Open Food Facts laufen bewusst immer ueber das Netz. */
const CACHE = "bordvorrat-v1";
const DATEIEN = ["./", "./index.html", "./zxing.min.js", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  // Produktdatenbanken nie aus dem Cache beantworten
  if (/openfoodfacts|openbeautyfacts|openproductsfacts/.test(url.hostname)) return;
  if (url.origin !== self.location.origin) return;

  e.respondWith(
    caches.match(e.request).then(hit => {
      if (hit) return hit;
      return fetch(e.request).then(res => {
        if (res && res.status === 200 && res.type === "basic") {
          const kopie = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, kopie));
        }
        return res;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
