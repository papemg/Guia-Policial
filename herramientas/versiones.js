// Pone en index.html un ?v=<huella> en cada CSS y JS propio, calculado a partir de su contenido.
// Así, cuando un archivo cambia, cambia su dirección y el navegador (sobre todo Safari en el
// iPhone) descarga la versión nueva en vez de usar la que tenía guardada.
//
//   node herramientas/versiones.js
//
// Ejecútalo antes de hacer commit si has tocado algo de css/, js/ o datos/.
var fs = require("fs"), path = require("path"), crypto = require("crypto");
var raiz = path.join(__dirname, "..");
var html = fs.readFileSync(path.join(raiz, "index.html"), "utf8");
var cambios = 0;
var nuevo = html.replace(/((?:href|src)=")((?:css|js|datos)\/[^"?]+\.(?:css|js))(?:\?v=[0-9a-f]+)?(")/g, function (m, a, archivo, c) {
  var huella = crypto.createHash("sha1").update(fs.readFileSync(path.join(raiz, archivo))).digest("hex").slice(0, 8);
  var r = a + archivo + "?v=" + huella + c;
  if (r !== m) cambios++;
  return r;
});
fs.writeFileSync(path.join(raiz, "index.html"), nuevo);
console.log(cambios ? cambios + " archivo(s) con versión nueva en index.html" : "index.html ya estaba al día");
