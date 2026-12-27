const CACHE = 'veto-alliance-v05';

const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k =>
          k.startsWith('veto-alliance-') &&
          k !== CACHE
        ).map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' ||
      !FILES.map(f =>
        new URL(f, self.registration.scope).href
      ).includes(e.request.url)) return;

  e.respondWith(
    caches.match(e.request)
      .then(r => r || fetch(e.request))
  );
});
