/* LC PWA: cachea únicamente los iconos públicos de la aplicación.
   No almacena HTML autenticado, respuestas de API, sesiones ni datos privados. */
const CACHE_NAME = 'lc-pwa-static-v1';
const STATIC_ASSETS = [ './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png' ];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(STATIC_ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // Solo iconos locales: el portal, autenticación y datos siempre consultan al servidor.
  if (!url.pathname.includes('/icons/')) return;
  event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
});
