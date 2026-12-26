/* Máquina de escribir The 80s · service worker mínimo (v38)
   Red primero: en línea siempre sirve la versión nueva de la
   página; sin conexión, la última copia guardada. Las llamadas
   al motor (LM Studio) no se tocan: solo se atiende a los GET. */
var CACHE = "maquina-the80s-v1";
self.addEventListener("install", function(e){ self.skipWaiting(); });
self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.map(function(k){ if (k !== CACHE) return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener("fetch", function(e){
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(function(r){
      var copia = r.clone();
      caches.open(CACHE).then(function(c){ c.put(e.request, copia); });
      return r;
    }).catch(function(){
      return caches.match(e.request, { ignoreSearch: true });
    })
  );
});
