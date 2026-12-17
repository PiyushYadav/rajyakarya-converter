const CACHE = "rajyakaryahindi-v100";
const ASSETS = [
  "./",
  "./index.html",
  "./app.css?v=100",
  "./converter.js?v=100",
  "./app.js?v=100",
  "./manifest.webmanifest",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./DevLys010.woff2"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => Promise.all(
        ASSETS.map(url =>
          fetch(new Request(url, { cache: "reload" }))
            .then(resp => {
              if (!resp.ok) throw new Error("Precache failed: " + url);
              return cache.put(url, resp);
            })
        )
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const isNavigate = event.request.mode === "navigate";
  const pathname = url.pathname.toLowerCase();
  const isAppShell = isNavigate ||
    pathname.endsWith("/") ||
    pathname.endsWith(".html") ||
    pathname.endsWith(".css") ||
    pathname.endsWith(".js");

  if (isAppShell) {
    // Network-first with HTTP revalidation so GitHub Pages updates apply immediately on refresh
    event.respondWith(
      fetch(new Request(event.request, { cache: "no-cache" }))
        .then(response => {
          if (response && response.ok && response.type === "basic") {
            const copy = response.clone();
            caches.open(CACHE)
              .then(cache => cache.put(event.request, copy))
              .catch(() => {});
          }
          return response;
        })
        .catch(() =>
          caches.match(event.request, { ignoreSearch: true }).then(cached => {
            if (cached) return cached;
            if (isNavigate) return caches.match("./index.html");
            return Response.error();
          })
        )
    );
    return;
  }

  // Cache-first for static fonts, icons, and manifest
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(cached => {
      const networkFetch = fetch(event.request)
        .then(response => {
          if (response && response.ok && response.type === "basic") {
            const copy = response.clone();
            caches.open(CACHE)
              .then(cache => cache.put(event.request, copy))
              .catch(() => {});
          }
          return response;
        })
        .catch(() => cached || Response.error());

      if (cached) {
        event.waitUntil(networkFetch);
        return cached;
      }
      return networkFetch;
    })
  );
});
// v100-synced
