const CACHE='buy-it-cal-1',FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','display-700.woff2','text-400.woff2','text-600.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('buy-it-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  // Pages: newest version when online, saved copy when offline. Everything else: saved copy first.
  e.respondWith(e.request.mode==='navigate'?fetch(e.request).then(r=>r.ok?r:Promise.reject()).catch(()=>caches.match('./')):caches.match(e.request).then(r=>r||fetch(e.request)));
});
