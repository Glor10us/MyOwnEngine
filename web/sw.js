// Cho phép mở trang khi mất mạng. Luôn ưu tiên bản mới trên mạng; bản lưu chỉ dùng khi không tải được.
// tools/build-web.js điền danh sách tệp và đặt tệp này ở gốc trang.
const FILES = [/* FILES */];
const CACHE = 'myownengine-2';

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
});
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const name of await caches.keys()) if (name !== CACHE) await caches.delete(name);
  await self.clients.claim();
})()));

self.addEventListener('fetch', (e) => {
  const { request } = e, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/api/')) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(request);
      if (res.status === 200) e.waitUntil(cache.put(request, res.clone()));
      return res;
    } catch (error) {
      const saved = await cache.match(request, { ignoreSearch: true });
      if (saved) return saved;
      throw error;
    }
  })());
});
