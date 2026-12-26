const C='entreno-v5',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','barlow-400.woff2','barlow-500.woff2','barlow-600.woff2','barlow-condensed-600.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('entreno-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* abre siempre desde el iPhone y, si hay red, deja la versión nueva para la próxima vez */
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const k=e.request.mode==='navigate'?'./':e.request;
  const net=fetch(e.request.mode==='navigate'?new Request('./',{cache:'no-cache'}):e.request).then(async r=>{if(r.ok)await(await caches.open(C)).put(k,r.clone());return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match(k).then(r=>r||net));
});
