const CACHE='mitsuki-v4';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./kana/','./kana/index.html','./kana/app.js','./kana/style.css','./kana/data/allHiragana.json','./kana/data/allKatakana.json','./kana/elephant-kana.html','./math/','./math/index.html','./math/number-quest.html','./math/elephant-fruit.html','./math/elephant-count.html'])));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
