/* Offline-Unterstützung: App und Inhalte werden zwischengespeichert, Fortschritt kommt von Supabase. */
const VERSION = "ceh-v8";
const SHELL = ["./", "index.html", "style.css?v=8", "app.js?v=8", "config.js?v=8", "vendor/supabase.js", "content/modules.js?v=8", "content/m01.js?v=8", "content/m02.js?v=8", "content/m03.js?v=8", "content/m04.js?v=8", "content/m05.js?v=8", "content/m06.js?v=8", "content/m07.js?v=8", "content/m08.js?v=8", "content/m09.js?v=8", "content/m10.js?v=8", "content/m11.js?v=8", "content/m12.js?v=8", "content/m13.js?v=8", "content/m14.js?v=8", "content/m15.js?v=8", "content/m16.js?v=8", "content/m17.js?v=8", "content/m18.js?v=8", "content/m19.js?v=8", "content/m20.js?v=8", "content/w01.js?v=8", "content/w02.js?v=8", "content/w03.js?v=8", "content/w04.js?v=8", "content/w05.js?v=8", "content/w06.js?v=8", "content/w07.js?v=8", "content/w08.js?v=8", "content/cheats.js?v=8", "manifest.webmanifest?i=1", "icons/icon-192.png?i=1", "icons/icon-512.png?i=1", "icons/apple-touch-icon.png?i=1", "icons/icon.svg?i=1", "icons/favicon-32.png?i=1"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  const same = url.origin === self.location.origin;
  const fonts = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!same && !fonts) return;
  e.respondWith(fetch(e.request, same ? { cache: "no-cache" } : {}).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html"))));
});
