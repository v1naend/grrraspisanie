const CACHE = 'schedule-v10';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => clients.claim())
));

self.addEventListener('fetch', (e) => {
  const req = e.request;
  // Только запросы к самому сайту (расширения браузера и чужие адреса пропускаем)
  if (req.method !== 'GET' || !(req.url.startsWith(self.location.origin) || /^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(req.url))) return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok || res.type === 'opaque') {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
  );
});
