const C='funcap-1',F=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
// aynı adresteki diğer oyunların önbelleğine dokunma
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('funcap-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const put=(q,r)=>{if(r.ok||r.type==='opaque'){const x=r.clone();caches.open(C).then(c=>c.put(q,x))}return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(q.mode==='navigate')e.respondWith(fetch(q.url,{cache:'no-cache'}).then(r=>put('./',r)).catch(()=>caches.open(C).then(c=>c.match('./'))));
 else if(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.host))e.respondWith(caches.open(C).then(c=>c.match(q)).then(h=>h||fetch(q).then(r=>put(q,r))));
});
