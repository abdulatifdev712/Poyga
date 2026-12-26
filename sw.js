const C='poyga-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// internet bo'lsa yangisini oladi, bo'lmasa saqlanganini beradi
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!(e.request.url.startsWith(self.location.origin)||e.request.url.startsWith('https://cdn.jsdelivr.net/')))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
