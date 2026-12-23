const C='sisu-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icon-180.png','icon-192.png','manifest.json'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='sisu-nudge').map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=='GET')return;const nav=e.request.mode==='navigate',k=nav?'./':e.request;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(k,c)))}return r}).catch(()=>caches.match(k)))});
self.addEventListener('push',e=>e.waitUntil((async()=>{let t=['Sisu',"Today's list is ready."];try{const n=await(await(await caches.open('sisu-nudge')).match('nudges')).json(),d=new Date,p=x=>String(x).padStart(2,'0'),day=n[d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())]||{},hm=p(d.getHours())+':'+p(d.getMinutes()),k=Object.keys(day).filter(x=>x<=hm).sort().pop();if(k)t=day[k]}catch(x){}
 await self.registration.showNotification(t[0],{body:t[1],icon:'icon-192.png',tag:'sisu'})})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(c=>c[0]?c[0].focus():clients.openWindow('./')))});
