const CACHE = 'ima-v99w';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './engine.js',
  './share.js',
  './stories-meta.js',
  './covers.js',
  './app.js',
  './editor.js',
  './icons.js',
  './story-pharaoh.js',
  './story-fog.js',
  './story-guard.js',
  './story-train.js',
  './story-sand.js',
  './story-andalus.js',
  './story-museum.js',
  './story-case23.js',
  './story-signal.js',
  './story-library.js',
  './story-salt.js',
  './story-lighthouse.js',
  './story-cholera.js',
  './story-cup.js',
  './story-wasseyah.js',
  './story-microbus.js',
  './story-fishmarket.js',
  './story-wishshop.js',
  './story-khazna.js',
  './story-emtehan.js',
  './story-farah.js',
  './story-warqa.js',
  './story-court.js',
  './story-ward7.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png'
];
self.addEventListener('install', e => {
  // بنتفعّل فورًا: النسخة الجديدة تحل مكان القديمة من غير ما نسأل المستخدم
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('message', e => {
  if (e.data === 'skip-waiting') self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => {
      if (hit) return hit;
      return fetch(e.request).then(res => {
        const url = new URL(e.request.url);
        if (res.ok && (url.origin === location.origin || url.hostname === 'fonts.gstatic.com' || url.hostname === 'fonts.googleapis.com')) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
