const CACHE_NAME = 'english-a2-study-lab-v18';
const ASSETS = [
  './',
  './index.html',
  './styles.css?v=18',
  './data-guide.js?v=18',
  './data-questions.js?v=18',
  './data-unit1.js?v=18',
  './data-unit2.js?v=18',
  './data-unit3.js?v=18',
  './data-work-hotel.js?v=18',
  './dictionary.js?v=18',
  './chapters.js?v=18',
  './vault.js?v=18',
  './generator.js?v=18',
  './app.js?v=18',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request, { cache: 'no-store' })
      .then((response) => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match('./index.html')))
  );
});
