self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 if(r.mode==='navigate')e.respondWith(fetch(r,{cache:'no-store'}).catch(()=>new Response('<meta name="viewport" content="width=device-width"><h1>Weekend Wars</h1>Geen verbinding. <a href="">Opnieuw proberen</a>',{headers:{'Content-Type':'text/html;charset=UTF-8'}})));
 else if(['script','style','manifest'].includes(r.destination))e.respondWith(fetch(r,{cache:'no-cache'}))
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(xs=>xs.find(x=>x.url.includes('/07_dashboard_veilig.html'))?.focus()||clients.openWindow('./07_dashboard_veilig.html')))})