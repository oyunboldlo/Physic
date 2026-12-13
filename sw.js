const cache='physics0625-v3'
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./','index.html','course.js','app.js','sets.js','theory.js','compact.css','atom.svg','manifest.webmanifest'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.open(cache).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))})
