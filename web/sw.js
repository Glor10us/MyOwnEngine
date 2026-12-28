// Tệp chạy nền: giữ sẵn cả trang trong máy để mở nhanh, và vẫn mở được khi mạng kém hoặc mất mạng.
// Trang chính luôn hỏi mạng trước nên bản mới hiện ra ngay. Trên mạng đúng là bản đang giữ thì các tệp đi kèm lấy luôn trong máy;
// khác bản thì lấy hết trên mạng, để không lẫn tệp của hai bản.
// tools/build-web.js điền mã bản, danh sách tệp và đặt tệp này ở gốc trang.
const BUILD = '/* BUILD */';
const FILES = [/* FILES */];
const KEPT = `myownengine-${BUILD}`;
const EXTRA = 'myownengine-extra'; // Stockfish, bộ quân ít dùng: chỉ giữ khi đã dùng tới, và giữ qua các bản
const PATIENCE_MS = 3500; // chờ mạng lâu hơn thì mở bản đang giữ
let online = ''; // mã bản thấy trên mạng ở lần mở trang gần nhất

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(KEPT).then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'no-cache' })))));
});
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const name of await caches.keys()) if (name !== KEPT && name !== EXTRA) await caches.delete(name);
  await self.clients.claim();
})()));

self.addEventListener('fetch', (e) => {
  const { request } = e, { origin, pathname } = new URL(request.url);
  if (request.method !== 'GET' || origin !== location.origin || pathname.startsWith('/api/')) return;
  if (request.mode !== 'navigate') e.respondWith(openFile(e));
  else if (pathname === '/') e.respondWith(openPage(request));
});

const find = (request, cacheName) => caches.match(request, { cacheName, ignoreSearch: true, ignoreVary: true }).catch(() => undefined);

// Tải trọn vẹn một tệp. Máy chủ báo lỗi hay mạng đứt giữa chừng đều coi là hỏng.
async function load(request, init) {
  const res = await fetch(request, init);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  await res.clone().arrayBuffer();
  return res;
}

async function openPage(request) {
  const kept = await find('/', KEPT);
  if (!kept) return fetch(request);
  // Quá hạn thì hủy hẳn, vì một yêu cầu bị treo sẽ chặn cả những lần mở sau.
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), PATIENCE_MS);
  try {
    const res = await load('/', { signal: stop.signal, cache: 'no-cache' });
    online = (await res.clone().text()).match(/data-hosted="(\w+)"/)?.[1];
    return res;
  } catch {
    online = BUILD; // cả trang cùng dùng bản đang giữ
    return kept;
  } finally {
    clearTimeout(timer);
  }
}

async function openFile(e) {
  const { request } = e, kept = await find(request, KEPT);
  if (kept && online === BUILD) return kept;
  const spare = kept ?? await find(request, EXTRA);
  if (spare) return load(request).catch(() => spare);
  const res = await fetch(request);
  if (res.status === 200) {
    const copy = res.clone();
    e.waitUntil(caches.open(EXTRA).then((cache) => cache.put(request, copy)).catch(() => { /* hết chỗ lưu thì thôi */ }));
  }
  return res;
}
