// بيّاع انتقل لـ /bayya3/ — هاد بيشيل النسخة القديمة من الجهاز وبيحوّل للرابط الجديد
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  await self.registration.unregister();
  const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  for (const c of cs) { try { await c.navigate('/bayya3/'); } catch (err) {} }
})()));
self.addEventListener('fetch', e => { if (e.request.mode === 'navigate') e.respondWith(Response.redirect('/bayya3/', 302)); });
