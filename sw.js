/**
 * ============================================================
 * Service Worker لتطبيق Task Mark
 * - استراتيجية تخزين مؤقت: Stale-While-Revalidate
 * - دعم الإشعارات المباشرة والدفع (Push)
 * - دعم التحديث الدوري في الخلفية (Periodic Background Sync)
 * ============================================================
 */

const CACHE_NAME = 'taskmark-v3';
const urlsToCache = [
  './',
  './index.html',
  './Task%20Mark.html',
  './manifest.json',
  './logo.png'
];

// ------------------------------------------------------------------
// تثبيت الـ SW وتخزين الملفات الأساسية في الكاش
// ------------------------------------------------------------------
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('[SW] Caching app shell');
      return cache.addAll(urlsToCache);
    })
  );
  self.skipWaiting();
});

// ------------------------------------------------------------------
// تفعيل الـ SW وتنظيف الكاش القديم
// ------------------------------------------------------------------
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            console.log('[SW] Removing old cache:', cache);
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// ------------------------------------------------------------------
// استراتيجية Stale-While-Revalidate
// ------------------------------------------------------------------
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.open(CACHE_NAME).then(cache => {
      return cache.match(event.request).then(cachedResponse => {
        const fetchPromise = fetch(event.request)
          .then(networkResponse => {
            if (networkResponse && networkResponse.status === 200) {
              cache.put(event.request, networkResponse.clone());
            }
            return networkResponse;
          })
          .catch(() => {});
        return cachedResponse || fetchPromise;
      });
    })
  );
});

// ------------------------------------------------------------------
// معالجة الرسائل القادمة من واجهة المستخدم
// ------------------------------------------------------------------
self.addEventListener('message', event => {
  if (!event.data) return;

  if (event.data.type === 'SHOW_NOTIFICATION') {
    showNotification(event.data.title, event.data.body, event.data.icon);
  }

  if (event.data.type === 'SET_REMINDER') {
    console.log('[SW] Reminder time set to:', event.data.time);
  }

  if (event.data.type === 'CLEAR_REMINDER') {
    console.log('[SW] Reminder cleared');
  }
});

// ------------------------------------------------------------------
// دالة مساعدة لعرض الإشعارات
// ------------------------------------------------------------------
function showNotification(title, body, icon) {
  self.registration.showNotification(title, {
    body: body,
    icon: icon || 'logo.png',
    vibrate: [200, 100, 200],
    requireInteraction: true,
    tag: 'task-reminder'
  });
}

// ------------------------------------------------------------------
// دعم إشعارات الدفع (Push)
// ------------------------------------------------------------------
self.addEventListener('push', event => {
  const data = event.data ? event.data.json() : {};
  const title = data.title || 'Task Mark';
  const body = data.body || 'لديك تذكير جديد';
  self.registration.showNotification(title, {
    body: body,
    icon: data.icon || 'logo.png',
    vibrate: [200, 100, 200],
    requireInteraction: true,
    tag: 'push-notification'
  });
});

// ------------------------------------------------------------------
// 🆕 التحديث الدوري في الخلفية (Periodic Background Sync)
// ------------------------------------------------------------------
self.addEventListener('periodicsync', event => {
  if (event.tag === 'check-tasks') {
    console.log('[PeriodicSync] بدء فحص المهام...');
    event.waitUntil(doBackgroundTaskCheck());
  }
});

// دالة فحص المهام من IndexedDB أو من الكاش وإظهار إشعار إن وجدت مهام
function doBackgroundTaskCheck() {
  // في بيئة SW لا نستطيع الوصول المباشر لـ localStorage، لذا نستخدم IndexedDB
  // سنقوم بإرسال رسالة إلى جميع العملاء (clients) ليطلب منهم أحدث بيانات المهام
  return self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clients => {
    if (clients.length === 0) {
      // لا توجد نوافذ مفتوحة - يمكن الاعتماد على IndexedDB مخزنة مسبقاً
      // سنستخدم دالة مساعدة لجلب المهام من IndexedDB (غير منفذة هنا، اختيارية)
      console.log('[PeriodicSync] لا توجد نوافذ مفتوحة، تخطي الفحص');
      return;
    }
    // إرسال طلب لجميع الصفحات المفتوحة
    return Promise.all(clients.map(client => {
      return new Promise(resolve => {
        const messageChannel = new MessageChannel();
        messageChannel.port1.onmessage = (event) => {
          if (event.data && event.data.type === 'TASKS_FOR_REMINDER') {
            const tasks = event.data.tasks || [];
            const incompleteCount = tasks.filter(t => !t.completed).length;
            if (incompleteCount > 0) {
              showNotification(
                '📋 تذكير المهام',
                `لديك ${incompleteCount} مهمة غير مكتملة اليوم. قم بإنجازها!`,
                'logo.png'
              );
            }
          }
          resolve();
        };
        client.postMessage({ type: 'GET_TASKS_FOR_REMINDER' }, [messageChannel.port2]);
      });
    }));
  });
}