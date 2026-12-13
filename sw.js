var C='sadat-v7';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','index.html','assets/style.css','assets/app.js','assets/i18n.js','assets/qr.js','favicon.svg','icons/logo-96.png','icons/logo-hero.png','icons/icon-192.png'])}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!=C}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||/admin\.html|\/files\//.test(u.pathname))return;
/* اول انترنت، اگر نبود از حافظه */
e.respondWith(fetch(e.request).then(function(r){var cp=r.clone();if(r.ok)caches.open(C).then(function(c){c.put(e.request,cp)});return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true})}))});
