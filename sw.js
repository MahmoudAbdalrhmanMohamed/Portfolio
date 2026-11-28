const CACHE='mahmoud-portfolio-v8';const ASSETS=['./','./index.html','./favicon.svg','./site.webmanifest','./cv.pdf'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  if(!e.request.url.startsWith('http://')&&!e.request.url.startsWith('https://'))return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r&&r.status===200){
      const copy=r.clone();
      caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{});
    }
    return r;
  }).catch(()=>caches.match(e.request)));
});
