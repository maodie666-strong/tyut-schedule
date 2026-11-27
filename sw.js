const CACHE_NAME = 'tyut-schedule-v12';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './styles/theme.css?v=9',
  './styles/layout.css?v=9',
  './js/schedule-data.js',
  './js/cat-themes.js',
  './js/custom-gallery.js',
  './js/changelog.js',
  './js/app.js?v=9',
  './assets/cats/cat-01.jpg',
  './assets/cats/cat-02.jpg',
  './assets/cats/cat-03.jpg',
  './assets/cats/cat-04.jpg',
  './assets/cats/cat-05.jpg',
  './assets/cats/cat-07.jpg',
  './assets/cats/cat-08.jpg',
  './assets/cats/cat-09.jpg',
  './assets/cats/cat-10.jpg',
  './assets/cats/cat-11.jpg',
  './assets/cats/cat-12.jpg',
  './assets/cats/cat-13.jpg',
  './assets/cats/cat-14.jpg',
  './assets/cats/cat-15.jpg',
  './assets/cats/cat-16.jpg',
  './assets/cats/cat-17.jpg',
  './assets/cats/cat-18.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Network-first（对代码/页面使用 no-cache 绕过 GitHub Pages 10分钟 HTTP 缓存，离线时回退到缓存）
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const isMedia = /\.(jpg|jpeg|png|webp|svg|gif)$/i.test(url.pathname);
  const fetchReq = isMedia
    ? event.request
    : new Request(event.request, { cache: 'no-cache' });

  event.respondWith(
    fetch(fetchReq)
      .then((response) => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
