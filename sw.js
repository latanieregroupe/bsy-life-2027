const V='bsy-public-v1201',CORE=['./','./index.html','./manifest.webmanifest','./icon.png','./icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('bsy-public-')&&k!==V)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;e.respondWith((async()=>{try{const n=await fetch(r,{cache:'no-cache'});if(n.ok){const c=await caches.open(V);e.waitUntil(c.put(r,n.clone()))}return n}catch(_){return(await caches.match(r))||(r.mode==='navigate'?await caches.match('./index.html'):Response.error())}})())});

self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const l=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const c of l){if('focus' in c)return c.focus()}return self.clients.openWindow('./')})())});
