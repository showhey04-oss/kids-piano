importScripts("./cache-policy.js");

const CACHE_REVISION = "v0.2.0-rc4";
const CACHE_NAME = self.KidsPianoCachePolicy.currentCacheName(
  self.registration.scope,
  CACHE_REVISION,
);
const APP_SHELL = [
  "./",
  "./index.html",
  "./cache-policy.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
];

async function cacheAppShell() {
  const cache = await caches.open(CACHE_NAME);
  await cache.addAll(APP_SHELL);

  const indexUrl = new URL("./index.html", self.registration.scope);
  const indexResponse = await fetch(indexUrl, { cache: "reload" });
  const html = await indexResponse.clone().text();
  await cache.put(indexUrl, indexResponse);

  const assetUrls = [...html.matchAll(/(?:src|href)="([^"]+)"/g)]
    .map((match) => new URL(match[1], indexUrl))
    .filter((url) => url.origin === self.location.origin)
    .filter((url) => url.href.startsWith(self.registration.scope));

  await Promise.all(
    assetUrls.map(async (url) => {
      const response = await fetch(url, { cache: "reload" });
      if (response.ok) {
        await cache.put(url, response);
      }
    }),
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(cacheAppShell().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(
          self.KidsPianoCachePolicy
            .staleCachesForScope(names, self.registration.scope, CACHE_NAME)
            .map((name) => caches.delete(name)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(async (response) => {
          if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(new URL("./index.html", self.registration.scope), response.clone());
          }
          return response;
        })
        .catch(async () => {
          const cache = await caches.open(CACHE_NAME);
          return cache.match(new URL("./index.html", self.registration.scope));
        }),
    );
    return;
  }

  event.respondWith(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.match(request))
      .then(
        (cached) =>
          cached ??
          fetch(request).then(async (response) => {
            if (response.ok) {
              const cache = await caches.open(CACHE_NAME);
              await cache.put(request, response.clone());
            }
            return response;
          }),
      ),
  );
});
