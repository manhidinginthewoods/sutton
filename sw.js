const prefix = 'unicorn-atlas:' + self.registration.scope + ':';
const cacheName = prefix + '94fb4fed738c3fcf';
const paths = ["./","./index.html","./manifest.webmanifest","./art/blueglass.webp","./art/cinnabar.webp","./art/cloth-gold.webp","./art/cloth-indigo.webp","./art/cloth-rose.webp","./art/cover.webp","./art/daybreak.webp","./art/fern.webp","./art/garden.webp","./art/gorge.webp","./art/harbor.webp","./art/honeycomb.webp","./art/jockey-harbor.webp","./art/jockey-midnight.webp","./art/jockey-plum.webp","./art/jockey-russet.webp","./art/jockey-scout.webp","./art/jockey.webp","./art/orrery.webp","./art/paper_marsh.webp","./art/pony-aurora.webp","./art/pony-bay.webp","./art/pony-blossom.webp","./art/pony-celestial.webp","./art/pony-chestnut.webp","./art/pony-classic_chrome.webp","./art/pony-crystal.webp","./art/pony-golden_dream.webp","./art/pony-mist.webp","./art/pony-palomino.webp","./art/stonework.webp","./art/verdigris.webp","./art/vessels.webp","./icons/apple-touch-icon.png","./icons/favicon-64.png","./icons/icon-192.png","./icons/icon-512.png","./assets/index-CmifBjNp.css","./assets/phaser-Dz3O88Pw.js","./assets/index-Bi0W1NIE.js"];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(paths)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.registration.scope)) return;
  event.respondWith(caches.open(cacheName).then(async cache => {
    const key = event.request.mode === 'navigate' ? './index.html' : event.request;
    return await cache.match(key) || fetch(event.request);
  }));
});
