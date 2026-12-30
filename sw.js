// Lưu app để mở khi mất mạng. Tệp app: ưu tiên bản mới trên mạng. Nét chữ và phông: ưu tiên bản đã lưu.
const APP = 'nmc-app', NET = 'nmc-net-1';
const SHELL = ['./', 'index.html', 'data.js', 'uses.js', 'book1.js', 'book1x.js', 'more1.js', 'web.js', 'app.js', 'hanzi-writer.min.js', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(APP).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET') return;
  const font = /(^|\.)(googleapis|gstatic)\.com$/.test(u.hostname) && u.hostname.startsWith('fonts.');
  if (font || u.origin === location.origin && u.pathname.includes('/net/')) return e.respondWith((async () => { const c = await caches.open(NET), h = await c.match(e.request); if (h) return h; const r = await fetch(e.request); if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r; })());
  if (u.origin === location.origin) e.respondWith((async () => { const c = await caches.open(APP); try { const r = await fetch(e.request.url, { cache: 'no-cache' }); if (r.ok) c.put(e.request, r.clone()); return r; } catch (x) { return await c.match(e.request, { ignoreSearch: true }) || await c.match('index.html') || Promise.reject(x); } })());
});
