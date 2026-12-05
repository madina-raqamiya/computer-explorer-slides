var C = 'slides-v4';
var ASSETS = [
  './', 'index.html', 'style.css', 'app.js', 'manifest.json',
  'image-00721d64.jpg',
  'image-0333a08d.jpg',
  'image-1ee4e31a.jpg',
  'image-26929b2c.jpg',
  'image-349cc001.jpg',
  'image-4333bee3.jpg',
  'image-89bdd7de.jpg',
  'image-91b4cb44.jpg',
  'image-92766b89.jpg',
  'image-9a00685c.jpg',
  'image-bea27ab6.jpg',
  'image-e551b959.jpg',
  'image-f2352b71.jpg',
  'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(C).then(function (c) {
    return Promise.all(ASSETS.map(function (a) {
      var u = a + (a.indexOf('?') >= 0 ? '&' : '?') + 'sw=' + C;
      return fetch(u, { cache: 'reload' }).then(function (r) {
        if (r && r.ok) return c.put(a, r);
      }).catch(function () {});
    }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== C; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var nav = e.request.mode === 'navigate';
  if (nav) {
    e.respondWith(fetch(e.request, { cache: 'reload' }).then(function (res) {
      var cp = res.clone();
      caches.open(C).then(function (c) { c.put(e.request, cp); });
      return res;
    }).catch(function () { return caches.match(e.request).then(function (r) { return r || caches.match('index.html'); }); }));
    return;
  }
  e.respondWith(caches.match(e.request).then(function (r) {
    var net = fetch(e.request).then(function (res) {
      var cp = res.clone();
      caches.open(C).then(function (c) { c.put(e.request, cp); });
      return res;
    }).catch(function () { return r; });
    return r || net;
  }));
});
