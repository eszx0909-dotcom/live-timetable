// 동호표 앱 설치용 서비스 워커: 항상 최신 화면을 인터넷에서 받아옵니다 (저장해 두지 않음)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, {cache: 'no-store'}).catch(() => caches.match(e.request)));
});
