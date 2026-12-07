// عامل خدمة بسيط: يجعل التطبيق قابلًا للتثبيت، ويحفظ نسخة من ملفاته للعمل دون اتصال
const C = 'osr-v1';
const FILES = ['./', 'index.html', 'data.json', 'bios.json', 'manifest.json', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).catch(() => {})); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // الشبكة أولًا (لتصل التحديثات)، والنسخة المحفوظة عند انقطاع الاتصال
  e.respondWith(fetch(e.request).then(r => { if (r.ok && new URL(e.request.url).origin === location.origin) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; })
    .catch(() => caches.match(e.request)));
});
