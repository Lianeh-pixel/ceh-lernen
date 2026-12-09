/* Offline-Unterstützung: App und Inhalte werden zwischengespeichert, Fortschritt kommt von Supabase. */
const VERSION = "ceh-v31";
const SHELL = ["./", "index.html", "style.css?v=31", "app.js?v=31", "config.js?v=31", "vendor/supabase.js", "content/modules.js?v=31", "content/m01.js?v=31", "content/m02.js?v=31", "content/m03.js?v=31", "content/m04.js?v=31", "content/m05.js?v=31", "content/m06.js?v=31", "content/m07.js?v=31", "content/m08.js?v=31", "content/m09.js?v=31", "content/m10.js?v=31", "content/m11.js?v=31", "content/m12.js?v=31", "content/m13.js?v=31", "content/m14.js?v=31", "content/m15.js?v=31", "content/m16.js?v=31", "content/m17.js?v=31", "content/m18.js?v=31", "content/m19.js?v=31", "content/m20.js?v=31", "content/w01.js?v=31", "content/w02.js?v=31", "content/w03.js?v=31", "content/w04.js?v=31", "content/w05.js?v=31", "content/w06.js?v=31", "content/w07.js?v=31", "content/w08.js?v=31", "content/w09.js?v=31", "content/w10.js?v=31", "content/w11.js?v=31", "content/w12.js?v=31", "content/w13.js?v=31", "content/w14.js?v=31", "content/w15.js?v=31", "content/w16.js?v=31", "content/w17.js?v=31", "content/w18.js?v=31", "content/w19.js?v=31", "content/w20.js?v=31", "content/x01.js?v=31", "content/x02.js?v=31", "content/x03.js?v=31", "content/x04.js?v=31", "content/x05.js?v=31", "content/x06.js?v=31", "content/x07.js?v=31", "content/x08.js?v=31", "content/x09.js?v=31", "content/x10.js?v=31", "content/x11.js?v=31", "content/x12.js?v=31", "content/x13.js?v=31", "content/x14.js?v=31", "content/x15.js?v=31", "content/x16.js?v=31", "content/x17.js?v=31", "content/x18.js?v=31", "content/x19.js?v=31", "content/x20.js?v=31", "content/cheats.js?v=31", "manifest.webmanifest?i=1", "icons/icon-192.png?i=1", "icons/icon-512.png?i=1", "icons/apple-touch-icon.png?i=1", "icons/icon.svg?i=1", "icons/favicon-32.png?i=1"];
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
