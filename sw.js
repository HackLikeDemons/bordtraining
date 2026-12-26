// Offline zuerst: Antwort aus dem Speicher, im Hintergrund aktualisieren
const C='bordtraining',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
  const k=e.request.mode=='navigate'?'./':e.request;
  const net=fetch(e.request).then(async r=>{if(r.ok)await(await caches.open(C)).put(k,r.clone());return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.open(C).then(c=>c.match(k)).then(r=>r||net));
});
