const scopeURL=self.registration.scope
const cacheName='studio-review-'+new URL(scopeURL).pathname+'-v1'
const root=new URL('./',scopeURL).href
const assets=['app.webmanifest','studio-180.png','studio-192.png','studio-512.png','studio-maskable.png'].map(path=>new URL(path,root).href)

self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll([root,...assets].map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))

// The scene, renderer and textures are embedded. Never cache notes or other projects.
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url)
 if(req.method!=='GET')return
 url.search='';url.hash=''
 const page=req.mode==='navigate'&&(url.href===root||url.href===root+'index.html')
 if(!page&&!assets.includes(url.href))return
 const key=page?root:url.href
 event.respondWith((async()=>{
  try{
   const saved=await (await caches.open(cacheName)).match(key)
   if(saved)return saved
  }catch{}
  return fetch(req)
 })())
})
