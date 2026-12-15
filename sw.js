// Service worker: la guía funciona sin conexión.
// - La página (index.html): primero la red, para tener siempre la última versión;
//   sin conexión, la copia guardada.
// - CSS, JS, datos e iconos: llevan ?v=<huella> en la dirección, así que una copia
//   guardada nunca está desfasada: primero la copia guardada, si no, la red.
// - Fuentes de Google: la copia guardada, y se renueva en segundo plano.
// La lista y la VERSION las escribe herramientas/versiones.js: no las edites a mano.

// <precarga>
var VERSION = "c9c1542d69";
var PRECARGA = [
  "css/estilos.css?v=619be3ac",
  "css/contenido.css?v=adaa6f73",
  "js/ayudas.js?v=91a98b6d",
  "datos/codigo-penal.js?v=d14d5733",
  "datos/lecrim.js?v=968b2ddc",
  "datos/losc.js?v=1bd326a9",
  "datos/libro1.js?v=9c818628",
  "datos/ises.js?v=0a45cc5e",
  "datos/leyes.js?v=de4a3e15",
  "datos/practico.js?v=9a140f98",
  "js/app.js?v=d52f8552",
  "manifest.webmanifest",
  "iconos/apple-touch-icon.png",
  "iconos/favicon-32.png",
  "iconos/icono-192.png",
  "iconos/icono-512.png"
];
// </precarga>

var CACHE = "guia-" + VERSION;
var FUENTES = "guia-fuentes";

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(["./"].concat(PRECARGA)); }));
  self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (claves) {
    return Promise.all(claves.filter(function (k) { return k !== CACHE && k !== FUENTES; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);

  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(function (r) {
      var copia = r.clone();
      caches.open(CACHE).then(function (c) { c.put("./", copia); });
      return r;
    }).catch(function () { return caches.match("./"); }));
    return;
  }

  if (url.origin === location.origin) {
    e.respondWith(caches.match(req).then(function (guardada) {
      return guardada || fetch(req).then(function (r) {
        if (r.ok) { var copia = r.clone(); caches.open(CACHE).then(function (c) { c.put(req, copia); }); }
        return r;
      });
    }));
    return;
  }

  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(FUENTES).then(function (c) {
      return c.match(req).then(function (guardada) {
        var red = fetch(req).then(function (r) { c.put(req, r.clone()); return r; }).catch(function () { return guardada; });
        return guardada || red;
      });
    }));
  }
});
