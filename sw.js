/* 讓公開網址沒有網路也能開。有網路就拿最新版；4 秒內拿不到，就用上次存的 */
const C='gept-1',F=['./',encodeURIComponent('英檢中級學習系統')+'.html','app.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope)||r.cache==='no-store')return;
 /* 按「更新」：一定要拿網路上的，順便換掉存著的舊版 */
 if(r.cache==='reload')return e.respondWith(fetch(r).then(async x=>{if(x.ok)await(await caches.open(C)).put(r.url,x.clone());return x}));
 const net=fetch(r).then(async x=>{if(x.ok){const c=await caches.open(C);await c.put(r,x.clone())}return x});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith((async()=>{const old=await caches.match(r,{ignoreSearch:true});if(!old)return net;
  return Promise.race([net.catch(()=>old),new Promise(k=>setTimeout(()=>k(old),4000))])})())});
