// Bilge Çocuk: internetsiz çalışma. Sürüm f155442a91
const C='bilge-f155442a91',F=["./", "index.html", "sesler.mp3", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "fonts/Andika-400-latin-ext.woff2", "fonts/Andika-400-latin.woff2", "fonts/Andika-700-latin-ext.woff2", "fonts/Andika-700-latin.woff2", "fonts/Baloo2-600-latin-ext.woff2", "fonts/Baloo2-600-latin.woff2", "fonts/Baloo2-800-latin-ext.woff2", "fonts/Baloo2-800-latin.woff2", "fonts/fonts.css"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match('index.html'))))});
