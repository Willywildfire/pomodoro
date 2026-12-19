const CACHE_NAME = "pomodoro-cozy-cache-v23";

const CORE_ASSETS = [
  "./", "./subjects.js?v=23", "./subjects.css?v=23",
  "./index.html",
  "./styles.css",
  "./styles.css?v=23",
  "./canela-esquerra.css",
  "./canela-esquerra.css?v=23",
  "./app.js",
  "./app.js?v=23",
  "./manifest.json",
  "./manifest.json?v=19",
  "./apple-touch-icon.png",
  "./apple-touch-icon.png?v=19",
  "./apple-touch-icon-precomposed.png",
  "./apple-touch-icon-precomposed.png?v=19",
  "./icon-192.png",
  "./icon-192.png?v=19",
  "./icon-512.png",
  "./icon-512.png?v=19"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        CORE_ASSETS.map((url) =>
          cache.add(new Request(url, { cache: "reload" })).catch(() => {})
        )
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith("pomodoro-cozy-cache-") && key !== CACHE_NAME)
          .map((oldKey) => caches.delete(oldKey))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // Navegación HTML: Network-first con respaldo offline a ./index.html
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((networkRes) => {
          if (networkRes && networkRes.ok) {
            const copy = networkRes.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put("./index.html", copy));
          }
          return networkRes;
        })
        .catch(() => caches.match("./index.html").then((cached) => cached || caches.match("./")))
    );
    return;
  }

  // Recursos locales o Google Fonts: Cache-first con actualización en segundo plano
  if (
    url.origin === self.location.origin ||
    url.hostname === "fonts.googleapis.com" ||
    url.hostname === "fonts.gstatic.com"
  ) {
    event.respondWith(
      caches.match(req).then((cachedRes) => {
        const fetchPromise = fetch(req)
          .then((networkRes) => {
            if (networkRes && (networkRes.ok || networkRes.type === "opaque")) {
              const copy = networkRes.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
            }
            return networkRes;
          })
          .catch(() => cachedRes);

        return cachedRes || fetchPromise;
      })
    );
  }
});
