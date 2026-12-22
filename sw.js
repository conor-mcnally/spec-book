// Offline support. With signal, every file comes fresh from the network; the saved
// copy is only used when there's no signal (or the network takes over 3 seconds).
// Bump CACHE after every change so phones replace their saved copy straight away.
const CACHE = "spec-book-v8";
const FILES = ["./", "index.html", "drinks.js", "icons.js", "manifest.webmanifest", "icon.svg", "apple-touch-icon.png", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  // cache: "reload" skips the browser's HTTP cache, so a stale file can't be saved.
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, {cache: "reload"}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const net = fetch(e.request, {cache: "no-cache"}).then(r => {
      if (r.ok) c.put(e.request, r.clone());
      return r;
    });
    const timeout = new Promise(res => setTimeout(res, 3000));
    try {
      const r = await Promise.race([net, timeout]);
      if (r) return r;
    } catch (_) { /* offline: fall through to the saved copy */ }
    return (await c.match(e.request, {ignoreSearch: true})) || net;
  })());
});
