const CACHE = "roboscore-v1";
const FILES = [
  "./",
  "index.html",
  "style.css",
  "script.js",
  "manifest.json",
  "icons/icon-180.png",
  "icons/icon-192.png",
  "icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(
        names
          .filter((name) => name.startsWith("roboscore-") && name !== CACHE)
          .map((name) => caches.delete(name))
      )
    )
  );
  self.clients.claim();
});


self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || !request.url.startsWith(self.registration.scope)) return;

  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(request, { ignoreSearch: true });
      const update = fetch(request, { cache: "no-cache" }).then(async (response) => {
        if (response.ok) await cache.put(request, response.clone());
        return response;
      });

      if (!cached) return update;
      event.waitUntil(update.catch(() => {}));
      return cached;
    })
  );
});
