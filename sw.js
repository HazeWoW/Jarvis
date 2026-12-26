/* Jarvis – Hintergrund: Offline-Start und Mitteilungen.   Version 1.2.0 */
const LAGER = "jarvis-1.2.0";
const DATEIEN = ["./", "index.html", "style.css", "zeit.js", "app.js", "stimme.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(LAGER).then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith("jarvis-") && k !== LAGER).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  /* Erst Netz (3 s), sonst Lager: so kommen Updates sofort an. */
  e.respondWith((async () => {
    const lager = await caches.open(LAGER);
    const alt = await lager.match(e.request, { ignoreSearch: true });
    const netz = fetch(e.request, { cache: "no-cache" }).then(r => { if (r.ok) lager.put(u.origin + u.pathname, r.clone()); return r; });
    if (!alt) return netz;
    netz.catch(() => {});
    return Promise.race([netz.catch(() => alt), new Promise(r => setTimeout(() => r(alt), 3000))]);
  })());
});
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data.json(); } catch { d = { titel: "Jarvis", text: "Es liegt etwas an." }; }
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.titel || "Jarvis", { body: d.text || "", tag: d.id || "jarvis", renotify: true, icon: "icon-192.png", data: { id: d.id || "" }, lang: "de" }),
    d.zahl && self.navigator.setAppBadge ? self.navigator.setAppBadge(d.zahl).catch(() => {}) : null,
  ]));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const id = e.notification.data && e.notification.data.id || "";
  e.waitUntil((async () => {
    const f = (await self.clients.matchAll({ type: "window", includeUncontrolled: true }))[0];
    if (f) { f.postMessage({ oeffne: id }); return f.focus(); }
    return self.clients.openWindow("./" + (id ? "?e=" + encodeURIComponent(id) : ""));
  })());
});
