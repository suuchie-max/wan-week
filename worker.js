const cacheName='wan-1797596254691'
const assets=['./','index.html','family.html','wan.png','blue-heart.png','style.css','boot.js']
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets.map(a=>new Request(new URL(a,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('wan-')&&k!==cacheName)await caches.delete(k)
 await clients.claim()
})())
self.onfetch=e=>{
 const u=new URL(e.request.url)
 u.hash=''
 if(e.request.method==='GET'&&assets.some(a=>new URL(a,self.registration.scope).href===u.href))
 e.respondWith(caches.open(cacheName).then(async c=>await c.match(e.request)||fetch(e.request)))
}
