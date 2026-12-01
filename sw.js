const CACHE_NAME = 'phoner-v2';
const ASSETS = [
  './',
  './index.html',
  './ivr.mp3',
  './dummy_dialer_logo.png',
  './manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});