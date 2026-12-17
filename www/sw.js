/* Service worker do Aventura na Bíblia.
   O jogo abre sem internet e, quando há internet, sempre pega a versão mais nova.
   Regra: rede primeiro; se a rede falhar ou demorar mais de 3 s, usa a cópia guardada.
   Não guarda nenhum dado da criança: só os arquivos do próprio app. */
var V = 'aventura-__BUILD__';
var ARQ = ['./', 'index.html', 'jogo.html', 'manifest.webmanifest', 'icons/icone-192.png', 'icons/icone-512.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(V).then(function (c) { return c.addAll(ARQ); }).catch(function () {})); self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
function guarda(req, res) { if (res && res.ok) { var c = res.clone(); caches.open(V).then(function (ca) { ca.put(req, c); }); } return res; }
self.addEventListener('fetch', function (e) {
  var r = e.request; if (r.method !== 'GET' || r.url.indexOf(self.location.origin) !== 0 || /\/sw\.js$/.test(r.url)) return;
  var cai = function () { return caches.match(r).then(function (m) { return m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error()); }); };
  var rede = fetch(r, { cache: 'no-cache' }).then(function (res) { return guarda(r, res); }); rede.catch(function () {});
  var lenta = new Promise(function (ok) { setTimeout(function () { caches.match(r).then(function (m) { if (m) ok(m); }); }, 3000); });
  e.respondWith(Promise.race([rede, lenta]).catch(cai));
});
