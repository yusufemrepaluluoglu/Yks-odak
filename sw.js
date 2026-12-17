self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
  <link rel="manifest" href="manifest.json" />
  <link rel="icon" href="icon.jpg" />
  <link rel="apple-touch-icon" href="icon.jpg" />
  <script>
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  </script>
