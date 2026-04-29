self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("lifeos-cache-v1").then((cache) => {
      return cache.addAll([
        "/",
        "/manifest.json",
        "/globals.css",
      ]);
    }),
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    }),
  );
});
