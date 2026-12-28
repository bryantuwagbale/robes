// Keeps Robes working offline. V changes with every release.
const V='robes-7d4e0d1c40',FILES=["./", "manifest.webmanifest", "icons/apple-touch-icon-v9.png", "icons/favicon-64-v9.png", "icons/icon-192-v9.png", "icons/icon-512-v9.png", "icons/launch-word-1320x2868.png", "icons/maskable-512-v9.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>fetch(new Request(f+'?v='+V.slice(6),{cache:'reload'})).then(r=>{if(!r.ok)throw new Error(f);return c.put(f,r)})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^robes-[0-9a-f]{10}$/.test(x)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
if(u.origin===location.origin&&u.href.startsWith(self.registration.scope))e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true})).then(h=>h||fetch(r)));
else if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open('robes-fonts').then(c=>c.match(r).then(h=>h||fetch(r).then(x=>{c.put(r,x.clone());return x}))))});
