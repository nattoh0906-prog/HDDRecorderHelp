// いつも新しい内容を優先し、電波がないときは前回の内容を出す
const CACHE = 'guide-v37';
const FILES = ['./', 'index.html', 'style.css', 'remote.js', 'content.js', 'app.js', 'manifest.webmanifest', 'icon.svg', 'icon.png', 'remote.webp',
  ...['input', 'home', 'home2', 'set1', 'set2', 'set3', 'eject', 'ejectno', 'ready', 'usb1', 'usb1no', 'usb2no', 'usb3no', 'movies', 'ch', 'chday', 'chcell', 'pmenu', 'toscene', 'scenes'].map(n => `screens/${n}.webp`)];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.match(e.request)));
});
