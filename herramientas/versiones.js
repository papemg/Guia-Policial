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

// sw.js (sin conexión): lista de archivos que se guardan en el móvil y VERSION. La VERSION es la huella
// de index.html (que ya lleva la de cada CSS y JS), del manifest y de los iconos: si cambia cualquier
// cosa, cambia sw.js, y el móvil descarga la versión nueva y borra la antigua.
var precarga = [];
nuevo.replace(/(?:href|src)="((?:css|js|datos)\/[^"]+)"/g, function (m, url) { precarga.push(url); });
precarga.push("manifest.webmanifest");
var iconos = fs.readdirSync(path.join(raiz, "iconos")).filter(function (f) { return /\.png$/.test(f); }).sort();
iconos.forEach(function (f) { precarga.push("iconos/" + f); });
var h = crypto.createHash("sha1").update(nuevo).update(fs.readFileSync(path.join(raiz, "manifest.webmanifest")));
iconos.forEach(function (f) { h.update(fs.readFileSync(path.join(raiz, "iconos", f))); });
var version = h.digest("hex").slice(0, 10);
var sw = fs.readFileSync(path.join(raiz, "sw.js"), "utf8");
var bloque = "// <precarga>\nvar VERSION = \"" + version + "\";\nvar PRECARGA = [\n  " +
  precarga.map(function (u) { return JSON.stringify(u); }).join(",\n  ") + "\n];\n// </precarga>";
var swNuevo = sw.replace(/\/\/ <precarga>[\s\S]*?\/\/ <\/precarga>/, bloque);
if (swNuevo !== sw) {
  fs.writeFileSync(path.join(raiz, "sw.js"), swNuevo);
  console.log("sw.js: versión " + version + " (" + precarga.length + " archivos para usar sin conexión)");
} else {
  console.log("sw.js ya estaba al día");
}
