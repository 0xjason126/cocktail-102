const version = "nocturne-v1";
const shell = ["./","index.html","mark.svg","grain.svg","app.webmanifest","style.css","night.css","cabinet.css","party.css","mix.css","data.js","images.js","art.js","app.js","core.js","cabinet.js","party.js","mix.js","night.js","studio/icon-192.png","studio/icon-512.png"];
self.addEventListener("install",event=>event.waitUntil(caches.open(version).then(cache=>cache.addAll(shell))));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
  for(const key of await caches.keys()) if(key.startsWith("nocturne-") && key !== version) await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
  const request = event.request;
  if(request.method !== "GET" || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async()=>{
    const cache = await caches.open(version);
    const cached = await cache.match(request,{ignoreSearch:true});
    if(cached && request.destination === "image") return cached;
    try {
      const response = await fetch(request);
      if(response.ok && (request.destination === "image" || cached)) await cache.put(request,response.clone());
      return response;
    } catch {
      return cached || Response.error();
    }
  })());
});
