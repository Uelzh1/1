/* 智慧山工院 · offline service worker
   Everything is local; the app never calls a network API. */
const VERSION = 'sgy-v1.9.2';
const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/css/app.css',
  './assets/js/icons.js',
  './assets/js/data.js',
  './assets/js/store.js',
  './assets/js/ui.js',
  './assets/js/pages.js',
  './assets/js/sgy.js',
  './assets/js/app.js',
  './assets/img/mine-hero.jpg',
  './assets/img/campus.jpg',
  './assets/img/avatar-student.png',
  './assets/img/avatar-home.png',
  './assets/img/school-seal.png',
  './assets/img/school-logo.jpg',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-512.png',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/apple-touch-icon-152.png',
  './assets/icons/favicon-32.png',
  './assets/icons/home/portrait.png',
  './assets/icons/home/sgy.png',
  './assets/icons/home/notice.png',
  './assets/icons/home/mailbox.png',
  './assets/icons/home/appeal.png',
  './assets/icons/home/lab.png',
  './assets/icons/home/map.png',
  './assets/icons/home/card.png',
  './assets/icons/home/ai.png',
  './assets/icons/home/labsafe.png',
  './assets/icons/home/bus.png',
  './assets/icons/home/guide.png',
  './assets/icons/home/schedule.png',
  './assets/icons/home/repair.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => cache.addAll(CORE))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // App shell navigation: always serve the cached document when offline.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put('./index.html', copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match('./index.html', { ignoreSearch: true }).then((r) => r || caches.match('./')))
    );
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: false }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => cached);
    })
  );
});
