// Erst Netz, sonst gespeicherte Fassung: läuft offline und bleibt aktuell
const C='gleisplan',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request.mode==='navigate'?'./':e.request,k)))}return r}).catch(()=>caches.open(C).then(c=>c.match(e.request.mode==='navigate'?'./':e.request)).then(r=>r||Response.error())))});
