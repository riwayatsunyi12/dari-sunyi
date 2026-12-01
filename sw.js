// Service worker: simpan file aplikasi agar bisa dipakai offline.
const CACHE = "darisunyi-v6";
const FILES = ["./", "index.html", "css/app.css", "js/core.js", "js/app.js", "js/content/grammar.js", "js/content/grammar-b1.js", "js/content/grammar-b2.js", "js/content/stories.js", "js/content/pronunciation.js", "js/content/speaking.js", "js/content/vocab.js", "icon.svg", "icon-192.png", "icon-512.png", "manifest.webmanifest"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Ambil versi terbaru dari jaringan; kalau offline, pakai cache.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request))
  );
});
