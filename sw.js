const C='mounsi-v10',F=['./','index.html','style.css','app.js','data.js','manifest.json','icon-192.png','icon-512.png','logo-horizontal.svg','logo-icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F).then(()=>Promise.all(['adhan.mp3','fajr.mp3'].map(f=>c.add(f).catch(()=>{}))))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).catch(()=>e.request.mode=='navigate'?caches.match('index.html'):Response.error())))});
