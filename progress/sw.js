const cacheName='city-'+self.registration.scope+'-3';
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','index.html','manifest.webmanifest','192.png','512.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(cacheName).then(c=>c.put(e.request,copy)).catch(()=>{})}return r}).catch(()=>caches.open(cacheName).then(c=>c.match(e.request))))});


