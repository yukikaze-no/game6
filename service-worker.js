// キャッシュを一切使わない安全版 Service Worker

self.addEventListener('install', event => {
  // すぐに新しい SW を有効化
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  // 既存のページにも即適用
  clients.claim();
});

// すべてのリクエストをそのままネットワークへ
self.addEventListener('fetch', event => {
  event.respondWith(fetch(event.request));
});