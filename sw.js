const scopeURL=self.registration.scope
const cacheName='studio-review-'+new URL(scopeURL).pathname+'-6e41486ec9acbba9'
const root=new URL('./',scopeURL).href
const assets=[...["toaster.html","toaster.png","fan.html","fan.png","vacuum.html","vacuum.png","croissant.html","croissant.png","linden.html","linden.png","pip.html","pip.png","spruce.html","spruce.png","mole.html","mole.png","bison.html","bison.png","sol.html","sol.png","laguna.html","laguna.png","study.html","study.png","mint.html","mint.png","vela.html","vela.png","civic.html","civic.png"],'app.webmanifest','studio-180.png','studio-192.png','studio-512.png','studio-maskable.png'].map(path=>new URL(path,root).href)

self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await Promise.all([root,...assets].map(async url=>{
  const response=await fetch(url+'?build=6e41486ec9acbba9',{cache:'no-store'})
  if(!response.ok)throw Error('Missing asset')
  if((url===root||url.endsWith('.html'))&&!(await response.clone().text()).includes("const revision='6e41486ec9acbba9'"))throw Error('Stale viewer')
  await cache.put(url,response)
 }))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 const prefix='studio-review-'+new URL(scopeURL).pathname+'-'
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key)
})()))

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
