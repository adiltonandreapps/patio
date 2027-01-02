/* Pátio - desenvolvido por Adilton Andre. Guarda só as telas do app para abrir rápido.
   Os dados da oficina nunca ficam aqui: vêm sempre do servidor. */
var VERSAO = 'patio-20270102023452';
var TELAS = ['./', 'estilo.css', 'inter.woff2', 'config.js', 'qrcode.js', 'core.js', 'app.js', 'nota.js', 'pagar.js', 'receber.js', 'mensagens.js', 'sincronia.js', 'voz.js', 'instalar.js', 'entrada.js', 'demo.js', 'inicio.js', 'manifest.json', 'icones/icone-192.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(VERSAO).then(function (c) { return c.addAll(TELAS); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf('patio-') === 0 && k !== VERSAO; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  /* Primeiro a internet, para nunca ficar em versão velha; a cópia só entra sem conexão. */
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(function (r) {
    if (r.ok && !u.search) { var c = r.clone(); caches.open(VERSAO).then(function (x) { x.put(e.request, c); }); }
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match('./'); }); }));
});
