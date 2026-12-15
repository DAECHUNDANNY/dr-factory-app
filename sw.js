const C='dr-b03b2223';
const F=['./','index.html','manifest.webmanifest','icon192.png','icon512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('dr-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin) return;
  if(e.request.mode==='navigate') return e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{
    // 같은 주소의 다른 앱이 저장을 지워도, 인터넷으로 열 때마다 다시 담는다
    if(r.ok) caches.open(C).then(c=>c.addAll(F)).catch(()=>{});
    return r;
  }).catch(()=>caches.match('index.html')));
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
