/* يجعل التطبيق يعمل دون إنترنت: الشبكة أولًا ثم النسخة المخزنة */
const CACHE = "light-city-v2";
const FILES = ["./", "index.html", "style.css", "app.js", "level1.js", "level2.js", "level3.js", "extra1.js", "extra2.js", "extra3.js", "manifest.json", "icon.svg"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
