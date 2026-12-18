const CACHE_NAME = 'english-a2-study-lab-v20';
const ASSETS = [
  './',
  './index.html',
  './styles.css?v=20',
  './data-guide.js?v=20',
  './data-questions.js?v=20',
  './data-unit1.js?v=20',
  './data-unit2.js?v=20',
  './data-unit3.js?v=20',
  './data-work-hotel.js?v=20',
  './dictionary.js?v=20',
  './chapters.js?v=20',
  './vault.js?v=20',
  './generator.js?v=20',
  './app.js?v=20',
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
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Never pass a second init arg to fetch(event.request) on navigate requests —
  // iOS Safari & Chromium throw TypeError on Request(navigateRequest, init)!
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
