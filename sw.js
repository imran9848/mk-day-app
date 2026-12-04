const C='mkc-v116',A=['./','index.html','manifest.json','icon-192.png','icon-512.png','banner-welcome-v5.svg?v=112','banner-welcome-v5.svg','banner-warning.svg'];
self.addEventListener('install',e=>{e.waitUntil(Promise.all([self.skipWaiting(),caches.open(C).then(c=>Promise.all(A.map(u=>c.add(u).catch(()=>{}))))]))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.location.origin))return;
const isHtml=r.mode==='navigate'||new URL(r.url).pathname.endsWith('/index.html');
e.respondWith(fetch(r,{cache:isHtml?'reload':'no-cache'}).then(x=>{if(x.ok){const c=x.clone();caches.open(C).then(h=>h.put(r,c))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):undefined))))});