const CACHE_NAME = 'to-dearest-mommy-cache-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/icons/icon-64.png',
  '/icons/icon-96.png',
  '/icons/icon-128.png',
  '/icons/icon-192.png',
  '/icons/icon-256.png',
  '/icons/icon-384.png',
  '/icons/icon-512.png',
];

/**
 * 处理 Service Worker 安装阶段，预缓存关键资源。
 * @param {ExtendableEvent} event 安装事件对象。
 */
function handleInstall(event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
}

/**
 * 在 Service Worker 激活时清理旧缓存，保证缓存命名一致性。
 * @param {ExtendableEvent} event 激活事件对象。
 */
function handleActivate(event) {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames
          .filter((cacheName) => cacheName !== CACHE_NAME)
          .map((cacheName) => caches.delete(cacheName))
      )
    )
  );
}

/**
 * 提供简单的缓存优先策略，优先返回缓存资源。
 * @param {FetchEvent} event 获取事件对象。
 */
function handleFetch(event) {
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(event.request).then((networkResponse) => {
        return networkResponse;
      });
    })
  );
}

self.addEventListener('install', handleInstall);
self.addEventListener('activate', handleActivate);
self.addEventListener('fetch', handleFetch);
