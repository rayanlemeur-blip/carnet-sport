// Garde l'appli sur le téléphone pour qu'elle s'ouvre sans internet.
const C='carnet-2',F=['./','manifest.webmanifest','outfit.woff2','produits.json','zxing.min.js','icones/icone-180.png','icones/icone-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('carnet-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// La page : version en ligne d'abord, copie du téléphone si le réseau manque ou tarde. Le reste : copie d'abord.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(self.registration.scope))return;
 if(r.mode=='navigate'){const net=fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put('./',y))}return x}),old=()=>caches.match('./');e.respondWith(Promise.race([net,new Promise((_,n)=>setTimeout(n,3000))]).catch(()=>old().then(x=>x||net)));return}
 e.respondWith(caches.match(r).then(x=>x||fetch(r).then(y=>{if(y.ok){const z=y.clone();caches.open(C).then(c=>c.put(r,z))}return y})))});
