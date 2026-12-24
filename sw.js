const C="se-v30",F=["./","index.html","imblick.js","manifest.json","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=="se-share").map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method==="POST"&&u.pathname.endsWith("share-target")){e.respondWith((async()=>{try{const f=(await e.request.formData()).get("datei");if(f){const c=await caches.open("se-share");await c.put("/shared",new Response(f))}}catch(x){}return Response.redirect(new URL("./?shared=1",self.registration.scope).href,303)})());return}
if(e.request.method!=="GET"||u.origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match("index.html"))))});
