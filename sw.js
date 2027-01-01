// 保存ずみのアプリを出す。中身の暗号をとくのは index.html
const SHELL='tabi-shell-c367de6d',FILES=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png'],FONT='tabi-font';
self.addEventListener('install',e=>e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('tabi-shell-')&&n!=SHELL).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(caches.open(FONT).then(async c=>await c.match(r)||fetch(r).then(x=>{if(x.ok||x.type=='opaque')c.put(r,x.clone());return x})));
  if(u.origin!=location.origin||!u.href.startsWith(registration.scope)||/(version\.json|data\.bin)$/.test(u.pathname))return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||(u.pathname.endsWith('/app.html')?Response.redirect('index.html'):fetch(r))))});
