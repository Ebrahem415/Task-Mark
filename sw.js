/**
 * ============================================================
 * Task Mark — Service Worker
 * - App shell cache (offline first load)
 * - Only same-origin GET requests are touched (never the CDN,
 *   never cross-origin APIs)
 * - Notification display + push + periodic background sync
 * ============================================================
 */

const CACHE_NAME = 'taskmark-v4';
const APP_SHELL = [
  './',
  './index.html',
  './app.html',
  './manifest.json',
  './logo.png',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      // each file on its own: one missing file must not break the whole install
      Promise.all(APP_SHELL.map(url =>
        cache.add(new Request(url, { cache: 'reload' })).catch(err => {
          console.warn('[SW] could not cache', url, err && err.message);
        })
      ))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(names.filter(n => n !== CACHE_NAME).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

// ------------------------------------------------------------
// Fetch: same-origin GET only, stale-while-revalidate,
// with an offline navigation fallback to the app shell.
// ------------------------------------------------------------
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // let the network handle CDNs and APIs

  event.respondWith(
    caches.open(CACHE_NAME).then(cache =>
      cache.match(req).then(cached => {
        const network = fetch(req)
          .then(res => {
            if (res && res.status === 200 && res.type === 'basic') cache.put(req, res.clone());
            return res;
          })
          .catch(() => cached);
        if (cached) return cached;
        return network.then(res => {
          if (res) return res;
          if (req.mode === 'navigate') return cache.match('./index.html');
          return Response.error();
        });
      })
    )
  );
});

// ------------------------------------------------------------
// Messages from the page
// ------------------------------------------------------------
self.addEventListener('message', event => {
  const data = event.data || {};
  if (data.type === 'SHOW_NOTIFICATION') {
    showNotification(data.title, data.body, data.icon);
  }
});

function showNotification(title, body, icon) {
  return self.registration.showNotification(title || 'Task Mark', {
    body: body || '',
    icon: icon || './icon-192.png',
    badge: './icon-192.png',
    vibrate: [200, 100, 200],
    tag: 'task-reminder',
    renotify: true
  });
}

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const client of list) {
        if ('focus' in client) return client.focus();
      }
      return self.clients.openWindow('./app.html');
    })
  );
});

// ------------------------------------------------------------
// Push support
// ------------------------------------------------------------
self.addEventListener('push', event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) { data = {}; }
  event.waitUntil(showNotification(data.title || 'Task Mark', data.body || 'لديك تذكير جديد', data.icon));
});

// ------------------------------------------------------------
// Periodic background sync (best effort, Chrome only)
// ------------------------------------------------------------
self.addEventListener('periodicsync', event => {
  if (event.tag !== 'check-tasks') return;
  event.waitUntil(doBackgroundTaskCheck());
});

function doBackgroundTaskCheck() {
  return self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clients => {
    if (!clients.length) return;
    return Promise.all(clients.map(client => new Promise(resolve => {
      const channel = new MessageChannel();
      channel.port1.onmessage = event => {
        const tasks = (event.data && event.data.tasks) || [];
        const pending = tasks.filter(t => !t.completed).length;
        if (pending > 0) {
          showNotification('تذكير المهام', `لديك ${pending} مهمة غير مكتملة اليوم.`, './icon-192.png');
        }
        resolve();
      };
      client.postMessage({ type: 'GET_TASKS_FOR_REMINDER' }, [channel.port2]);
      setTimeout(resolve, 2000);
    })));
  });
}
