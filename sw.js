self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){d={title:'Worduel',body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.title||'Worduel',{body:d.body||'',tag:d.tag,icon:d.icon||'icon-192.png',badge:'badge.png',
    renotify:true,vibrate:[120,60,120,60,240],timestamp:Date.now(),actions:[{action:'play',title:'Play now'}],data:{url:'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c)return c.focus()}return self.clients.openWindow('./')}))});
