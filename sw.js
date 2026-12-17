// 離線快取：第一次連網開啟後，之後沒網路也能用
// 一般檔案「先連網、失敗才用快取」（所以你更新檔案後重新整理就會看到新的）
// 音檔「先用快取」（很大，下載過一次就不重抓）
const CACHE = 'vocab-v1';
const CORE = ['./', 'index.html', 'words.txt', 'lesson.txt', 'root.txt', 'prefix.txt', 'spell.txt', 'syn.txt',
  'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'audio/index.json'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()).catch(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const isPack = /\/audio\/pack\d+\.mp3$/.test(req.url);
  if (isPack) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    })));
    return;
  }
  e.respondWith(fetch(req).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req).then((hit) => hit || caches.match('index.html'))));
});
