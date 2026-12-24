// Hors connexion : on prend la version en ligne si possible, sinon la dernière copie gardée.
var CACHE = 'jeux-2';
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(['./', 'style.css', 'mots.js', 'grilles.js', 'jeux.js', 'icone.png', 'manifest.json']);
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(function (r) {
    var copie = r.clone();
    if (r.ok || r.type === 'opaque') e.waitUntil(caches.open(CACHE).then(function (c) { return c.put(e.request, copie); }));
    return r;
  }).catch(function () {
    return caches.match(e.request, { ignoreSearch: e.request.mode === 'navigate' });
  }));
});
