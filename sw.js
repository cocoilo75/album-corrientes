/* guarda toda la app en el celular para que abra sin internet */
const VERSION='album-2',ARCHIVOS=["./", "manifest.webmanifest", "icono-192.png", "icono-512.png", "icono-recorte-512.png"];
const limpia=async r=>r.redirected?new Response(await r.blob(),{status:200,headers:r.headers}):r;
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(VERSION);for(const a of ARCHIVOS){const r=await fetch(a,{cache:'reload'});if(!r.ok)throw new Error(a+' '+r.status);if(a==='./'&&!(await r.clone().text()).includes("'"+VERSION+"'"))throw new Error('la página todavía es la anterior');await c.put(a,await limpia(r))}await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('album-')&&k!==VERSION)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;e.respondWith((async()=>{const c=await caches.open(VERSION);return(q.mode==='navigate'?await c.match('./'):await c.match(q,{ignoreSearch:true}))||fetch(q)})())});
