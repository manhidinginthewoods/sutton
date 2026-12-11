const prefix = 'unicorn-atlas:' + self.registration.scope + ':';
const cacheName = prefix + 'de53862a88a8ead8';
const paths = ["./","./index.html","./manifest.webmanifest","./art/blueglass.webp","./art/bower-bridge.webp","./art/bower-fawn.webp","./art/bower-flowers.webp","./art/bower-lantern.webp","./art/bower-moth.webp","./art/bower-tree.webp","./art/cinnabar.webp","./art/cloth-bee.webp","./art/cloth-ember.webp","./art/cloth-fernwood.webp","./art/cloth-gold.webp","./art/cloth-indigo.webp","./art/cloth-lapis.webp","./art/cloth-linen.webp","./art/cloth-merrow.webp","./art/cloth-mistlace.webp","./art/cloth-night.webp","./art/cloth-orrery.webp","./art/cloth-reed.webp","./art/cloth-rose.webp","./art/cloth-rosehip.webp","./art/cloth-tartan.webp","./art/clover-pot.webp","./art/cover.webp","./art/crown-pot.webp","./art/daybreak.webp","./art/fern.webp","./art/garden.webp","./art/gorge.webp","./art/harbor.webp","./art/honeycomb.webp","./art/jockey-amanita.webp","./art/jockey-astrologer.webp","./art/jockey-comet.webp","./art/jockey-courier.webp","./art/jockey-firecrest.webp","./art/jockey-harbor.webp","./art/jockey-ice.webp","./art/jockey-inkcap.webp","./art/jockey-lichen.webp","./art/jockey-midnight.webp","./art/jockey-morel.webp","./art/jockey-oriole.webp","./art/jockey-plum.webp","./art/jockey-russet.webp","./art/jockey-scout.webp","./art/jockey.webp","./art/marvel-0.webp","./art/marvel-1.webp","./art/marvel-2.webp","./art/marvel-3.webp","./art/marvel-4.webp","./art/marvel-5.webp","./art/marvel-6.webp","./art/marvel-7.webp","./art/marvel-8.webp","./art/marvel-9.webp","./art/orrery.webp","./art/paper_marsh.webp","./art/pony-aurora.webp","./art/pony-bay.webp","./art/pony-blossom.webp","./art/pony-celestial.webp","./art/pony-chestnut.webp","./art/pony-classic_chrome.webp","./art/pony-crystal.webp","./art/pony-eclipse.webp","./art/pony-golden_dream.webp","./art/pony-kelpie.webp","./art/pony-mist.webp","./art/pony-opal.webp","./art/pony-palomino.webp","./art/pony-phoenix.webp","./art/pony-rowan.webp","./art/pony-thistle.webp","./art/stonework.webp","./art/token-0.webp","./art/token-1.webp","./art/token-2.webp","./art/token-3.webp","./art/token-4.webp","./art/token-5.webp","./art/token-6.webp","./art/token-7.webp","./art/token-8.webp","./art/token-9.webp","./art/verdigris.webp","./icons/apple-touch-icon.png","./icons/favicon-64.png","./icons/icon-192.png","./icons/icon-512.png","./assets/index-B7wsRNhQ.css","./assets/phaser-Dz3O88Pw.js","./assets/index-DGOENKgC.js"];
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
