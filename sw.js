self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await caches.delete('turni-v24_4_1-cache');
    await self.clients.claim();
    await self.registration.unregister();
  })());
});
