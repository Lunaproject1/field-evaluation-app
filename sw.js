const CACHE='field-eval-v38-70';
const BASE=new URL('./',self.location.href);
const SHELL=new URL('index.html',BASE).href;
const OPTIONAL=['manifest.webmanifest','icon.svg'].map(path=>new URL(path,BASE).href);
async function requestOnline(request,timeout=3000){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),timeout);
 try{return await fetch(request,{signal:controller.signal,cache:'no-store'})}finally{clearTimeout(timer)}
}
async function isCurrentShell(response){
 return response.ok&&/text\/html/i.test(response.headers.get('content-type')||'')&&(await response.clone().text()).includes('<title>Field Evaluation App v38.70</title>');
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const response=await requestOnline(SHELL+'?offline-version=v38.70',8000);
 if(!await isCurrentShell(response))throw Error('Offline shell unavailable');
 const cache=await caches.open(CACHE);
 await cache.put(SHELL,response.clone());await cache.put(BASE.href,response);
 // Optional assets cannot prevent installation of the complete inline application.
 await Promise.allSettled(OPTIONAL.map(async url=>{const asset=await requestOnline(url);if(asset.ok)await cache.put(url,asset)}));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 if(!await cache.match(SHELL))return;
 const keys=await caches.keys();await Promise.all(keys.filter(key=>key.startsWith('field-eval-')&&key!==CACHE).map(key=>caches.delete(key)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.origin!==BASE.origin||!url.pathname.startsWith(BASE.pathname))return;
 if(event.request.mode==='navigate'){
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   try{
    const response=await requestOnline(event.request);
    if(await isCurrentShell(response)){
     event.waitUntil(Promise.all([cache.put(SHELL,response.clone()),cache.put(BASE.href,response.clone())]));return response;
    }
    return (await cache.match(SHELL))||response;
   }catch{return (await cache.match(SHELL))||Response.error()}
  })());return;
 }
 const canonical=OPTIONAL.find(path=>new URL(path).pathname===url.pathname);
 if(canonical)event.respondWith((async()=>{
  const cache=await caches.open(CACHE),saved=await cache.match(canonical);if(saved)return saved;
  try{const response=await requestOnline(event.request);if(response.ok)event.waitUntil(cache.put(canonical,response.clone()));return response}catch{return Response.error()}
 })());
});
self.addEventListener('message',event=>{
 if(event.data?.type==='FIELD_OFFLINE_STATUS')event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);event.ports[0]?.postMessage({ready:!!await cache.match(SHELL),version:CACHE});
 })());
});
