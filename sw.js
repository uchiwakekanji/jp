const CACHE_NAME = 'uchiwake-kanji-v2';
const APP_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './html/css/kjwk.css',
  './html/local-resources/maxcdn.bootstrapcdn.com/bootstrap/3.4.1/css/bootstrap.min.css',
  './html/local-resources/cdnjs.cloudflare.com/ajax/libs/vis/4.21.0/vis.min.css',
  './html/local-resources/ajax.googleapis.com/ajax/libs/jquery/3.6.4/jquery.min.js',
  './html/local-resources/maxcdn.bootstrapcdn.com/bootstrap/3.4.1/js/bootstrap.min.js',
  './html/local-resources/cdnjs.cloudflare.com/ajax/libs/vis/4.21.0/vis.min.js',
  './html/local-resources/unpkg.com/wanakana/5.1.0/wanakana.min.js',
  './html/local-resources/cdn.rawgit.com/danang.priabada/kanji-dict2.js',
  './html/local-resources/images/favicon/favicon.png',
  './html/js/kjwk-unihan.js',
  './html/js/kjwk-unihan-variants.js',
  './html/js/kjwk-composition.js',
  './html/js/kjwk-radical-defs.js',
  './html/js/kjwk-ijidoukun.js',
  './html/js/kjwk-related.js',
  './html/js/kjwk-altforms.js',
  './html/js/kjwk-patch.js',
  './html/js/kjwk-cjk-strokes.js',
  './html/js/common.js',
  './html/js/kjwk-stroke-order.js',
  './html/js/kjwk-logic.js'
];

self.addEventListener('install', function(event) {
  event.waitUntil(caches.open(CACHE_NAME).then(function(cache) {
    return cache.addAll(APP_ASSETS);
  }).then(function() {
    return self.skipWaiting();
  }));
});

self.addEventListener('activate', function(event) {
  event.waitUntil(caches.keys().then(function(keys) {
    return Promise.all(keys.filter(function(key) {
      return key.indexOf('uchiwake-kanji-') === 0 && key !== CACHE_NAME;
    }).map(function(key) { return caches.delete(key); }));
  }).then(function() {
    return self.clients.claim();
  }));
});

self.addEventListener('fetch', function(event) {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then(function(response) {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(function(cache) { cache.put(request, copy); });
      }
      return response;
    }).catch(function() {
      return caches.match(request).then(function(cached) {
        return cached || caches.match(new URL('index.html', self.registration.scope).href);
      });
    }));
    return;
  }

  event.respondWith(caches.match(request).then(function(cached) {
    if (cached) return cached;
    return fetch(request).then(function(response) {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(function(cache) { cache.put(request, copy); });
      }
      return response;
    });
  }));
});
