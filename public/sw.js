const CACHE = "quem-fiscaliza-ia-v2";
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["../", "../index.html", "../src/styles.css", "../src/main.js", "../src/lib/fiscalizacao.js"])));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
