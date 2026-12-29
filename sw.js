/* Чтобы страничка открывалась и без интернета, а новая версия приходила сразу */
const C='svadba-2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icon.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.searchParams.has('v'))return;
  const page=r.mode==='navigate';
  e.respondWith(fetch(page?new Request(r.url,{cache:'no-cache',credentials:'same-origin'}):r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(page?'./':r,y))}return x})
    .catch(()=>caches.match(page?'./':r,{ignoreSearch:page}).then(x=>x||Response.error())))});
