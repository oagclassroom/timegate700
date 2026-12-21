const prefix='tg700-'+self.registration.scope,cacheName=prefix+'-06'
const files=['./reader.js','./reader.css','./audio.js','./bridge.js','./bridge.css','./jump0.webm','./jump1.webm','./jump2.webm','./jump3.webm','./festival.css','./gems.js','./festival.js','./upgrade.css','./title.js','./profile.js','./walk.js','./fonts/5.ttf','./fonts/6.ttf','./','./index.html','./base.css','./theme.css','./game.js','./scenery.js','./story.js','./icon.svg','./app.webmanifest','./fonts/1.ttf','./fonts/3.ttf','./fonts/4.ttf']
const paths=new Set(files.map(f=>new URL(f,self.registration.scope).href))
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix+'-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
const comicPages=new Set(Array.from({length:22},(_,i)=>new URL('./comic/'+(i+1)+'.webp',self.registration.scope).href))
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET'&&comicPages.has(e.request.url)){
  e.respondWith((async()=>{
   const cache=await caches.open(cacheName)
   const old=await cache.match(e.request)
   if(old)return old
   const res=await fetch(e.request)
   if(res.ok&&res.headers.get('content-type')?.startsWith('image/'))await cache.put(e.request,res.clone()).catch(()=>{})
   return res
  })())
  return
 }
 if(e.request.method==='GET'&&paths.has(e.request.url))e.respondWith(caches.open(cacheName).then(async cache=>{
 const hit=await cache.match(e.request)
 if(!hit)return fetch(e.request)
 const range=e.request.headers.get('range')?.match(/^bytes=(\d+)-(\d*)$/)
 if(!range)return hit
 const data=await hit.arrayBuffer(),start=+range[1],end=range[2]?Math.min(+range[2],data.byteLength-1):data.byteLength-1
 if(start>end)return new Response(null,{status:416})
 return new Response(data.slice(start,end+1),{status:206,headers:{'Content-Range':'bytes '+start+'-'+end+'/'+data.byteLength,'Content-Length':end-start+1,'Content-Type':'video/webm','Accept-Ranges':'bytes'}})
}))
})
