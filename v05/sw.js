const CACHE='pg-v1.1-offline-2';
const FILES=['./','./index.html','./curriculum.js','./algebra.js','./pg-math.js','./pg-subjects.js','./pg-life.js','./pg-engine.js','./pg-expansion-math.js','./pg-expansion-subjects.js','./pg-expansion-life.js','./pg-expansion-engine.js','./pg-core-math.js','./pg-art.js','./main-page(1).png','./manifest.webmanifest','./pg-icon.svg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('pg-v')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 event.respondWith(fetch(request).then(response=>{if(response.ok){const clone=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(request,clone)).catch(()=>{}))}return response}).catch(async()=>{const found=await caches.match(request,{ignoreSearch:true});if(found)return found;if(request.mode==='navigate'){const home=await caches.match(new URL('./index.html',self.registration.scope).href);if(home)return home}return new Response('Recurso no disponible sin conexión.',{status:503})}));
});