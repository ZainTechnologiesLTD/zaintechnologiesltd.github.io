// Cache only this site's public pages and assets. Never cache query strings or form data.
const prefix='zain-technologies-';
const version=prefix+'20261229.2';
const pages=["/","/about.html","/services.html","/contact.html"];
const core=["/assets/fonts/geist.woff2","/assets/fonts/mono.woff2","/assets/css/styles.css","/assets/css/zainbot.css","/assets/js/main.js","/assets/js/enquiry.js","/assets/js/zainbot.js","/assets/img/mark.svg","/assets/img/founder-320.webp","/manifest.webmanifest"];
const allowed=new Set([...pages,...core]);

self.addEventListener('install', event=>{
  // Retire the previous offline copy even if some public assets are unavailable.
  event.waitUntil((async()=>{
    await self.skipWaiting();
    const cache=await caches.open(version);
    const fresh=[...allowed].map(path=>new Request(path,{cache:'reload'}));
    await Promise.allSettled(fresh.map(request=>cache.add(request)));
  })());
});

self.addEventListener('activate', event=>{
  event.waitUntil((async()=>{
    for (const name of await caches.keys()) {
      if(name.startsWith(prefix)&&name!==version)await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event=>{
  const request=event.request;
  const {origin,pathname,search}=new URL(request.url);
  if(request.method!=='GET'||origin!==self.location.origin||(search&&pathname!=='/contact.html')||request.headers.has('range'))return;
  const path=pathname.replace(/\/index\.html$/,'/');
  if(!allowed.has(path)&&!/^\/assets\/[a-z0-9._/-]+\.(webp|png|svg|woff2|js|css)$/.test(path))return;
  event.respondWith((async()=>{
    const cache=await caches.open(version);
    try {
      const response=await fetch(request);
      if(!search&&response.ok&&!response.redirected&&response.type==='basic'){
        const copy=response.clone();
        event.waitUntil(cache.put(path,copy).catch(()=>{}));
      }
      return response;
    }catch {
      const smaller=path.replace('founder-640','founder-320');
      return await cache.match(path)||await cache.match(smaller)||Response.error();
    }
  })());
});
