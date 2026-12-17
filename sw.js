/* KIKA AR — service worker: página em rede primeiro, bibliotecas em cache; Firestore nunca passa por aqui */
var V='kika-ar-v11';
var SHELL=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(SHELL);}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(/firestore\.googleapis\.com|googleapis\.com\/(google\.firestore|identitytoolkit)/.test(u.href))return;
  if(u.origin===location.origin){
    e.respondWith(fetch(e.request).then(function(r){var c=r.clone();caches.open(V).then(function(ca){ca.put(e.request,c);});return r;}).catch(function(){return caches.match(e.request).then(function(r){return r||caches.match('index.html');});}));
    return;
  }
  if(/gstatic\.com\/firebasejs|cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(u.href)){
    e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request).then(function(n){var c=n.clone();caches.open(V).then(function(ca){ca.put(e.request,c);});return n;});}));
  }
});
