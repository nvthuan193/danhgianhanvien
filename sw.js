// Chỉ lưu sẵn "vỏ" app (trang, biểu tượng) để mở nhanh. Dữ liệu đánh giá luôn lấy trực tiếp từ Google, không lưu.
var BAN = 'danhgia-v1', VO = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'favicon-32.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(BAN).then(function (c) { return c.addAll(VO); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== BAN; }).map(function (k) { return caches.delete(k); })); }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  if (new URL(e.request.url).origin !== location.origin) return;           // Google: không can thiệp
  e.respondWith(fetch(e.request).then(function (r) {
    var b = r.clone(); caches.open(BAN).then(function (c) { c.put(e.request, b); }); return r;
  }).catch(function () { return caches.match(e.request).then(function (r) { return r || caches.match('index.html'); }); }));
});
