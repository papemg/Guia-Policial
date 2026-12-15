// Funciones compartidas para construir las tablas de los datos.
// Debe cargarse ANTES que los archivos de datos/.
// Las clases (celda-fila, num-articulo, c-rojo...) están definidas en css/contenido.css.

function ref(id) {
  return document.getElementById(id).innerHTML;
}

// Clases de la primera columna de tr(): número de artículo en azul (por defecto), verde o rojo.
var TD  = "celda-fila va-arriba";
var TDA = "celda-fila num-articulo c-marino";
var TDG = "celda-fila num-articulo c-verde";
var TDR = "celda-fila num-articulo c-rojo";
var TBL = "<table class=\"tabla fs-13\">";
var TBE = "</table>";

// Fila de dos columnas: a = artículo, b = texto. "clase" cambia el estilo de la primera columna.
function tr(a, b, clase) {
  return "<tr><td class=\"" + (clase || TDA) + "\">" + a + "</td><td class=\"" + TD + "\">" + b + "</td></tr>";
}

// ── DELITOS FRECUENTES ───────────────────────────────────────────
// Fila de la tabla de delitos frecuentes. color: "rojo" | "amarillo" | "verde".
function prac(color, art, nombre, det, proc, actuacion) {
  var punto = "<i class='dot " + (color === "rojo" ? "dot-grave" : color === "amarillo" ? "dot-mg" : "dot-leve") + "'></i>";
  return "<tr>"
    + "<td class='celda mono fs-11 c-marino sin-salto va-arriba'>" + art + "</td>"
    + "<td class='celda va-arriba'><strong>" + nombre + "</strong></td>"
    + "<td class='celda va-arriba ta-centro sin-salto'>" + punto + det + "</td>"
    + "<td class='celda va-arriba fs-11 c-gris'>" + proc + "</td>"
    + "<td class='celda va-arriba fs-11'>" + actuacion + "</td>"
    + "</tr>";
}

// Cabecera de la tabla de delitos frecuentes (abre <table> y <tbody>).
function pracHead() {
  return "<table class='tabla fs-12 mb-08 tabla-fija tabla-prac'>"
    + "<thead><tr>"
    + "<th class='celda encabezado w-58px'>Art.</th>"
    + "<th class='celda encabezado w-18'>Delito</th>"
    + "<th class='celda encabezado w-68px'>Det.</th>"
    + "<th class='celda encabezado w-68px'>Proc.</th>"
    + "<th class='celda encabezado'>Actuaci&#243;n policial inmediata</th>"
    + "</tr></thead><tbody>";
}

// ── CÓDIGO PENAL: tablas de umbrales (arts. 368-370) ─────────────
// u = {fondo: clase de color de la cabecera, columna: título de la 2ª columna,
//      filas: [[sustancia, cantidad], ...], nota: texto opcional bajo la tabla}
function tablaUmbrales(u) {
  var th = "<th class='celda-umbral " + u.fondo + " ta-izq'>";
  var html = "<table class='tabla mt-5px fs-11'><thead><tr>"
    + th + "Sustancia</th>" + th + u.columna + "</th></tr></thead><tbody>";
  u.filas.forEach(function (f) {
    html += "<tr><td class='celda-umbral'>" + f[0] + "</td><td class='celda-umbral'>" + f[1] + "</td></tr>";
  });
  html += "</tbody></table>";
  if (u.nota) html += "<p class='fs-10 mt-2px c-gris-azulado'>" + u.nota + "</p>";
  return html;
}

// Texto de la tabla de umbrales para el buscador (sustancias, cantidades y nota).
function textoUmbrales(u) {
  if (!u) return "";
  return [u.columna, u.nota || ""].concat(u.filas.map(function (f) { return f.join(" "); })).join(" ");
}

// ── CÓDIGO PENAL: tablas desplegables (art. 371, listas de precursores) ──
// t = [{titulo: texto del desplegable, fondo: clase de color de la cabecera,
//       columnas: [títulos], nota: texto opcional bajo la tabla,
//       filas: [ ["celda", ...]                         fila normal
//              | {seccion: "texto"}                     fila de sección (ocupa todo el ancho)
//              | {f: ["celda", ...], nuevo: true, soloUE: true} ]}]   fila marcada
// nuevo: fondo ámbar y etiqueta «NUEVO 2026»; soloUE: etiqueta «solo UE».
function tablasDesplegables(t) {
  return t.map(function (d) {
    var n = d.columnas.length;
    var html = "<details class='mt-6px'><summary class='puntero fs-11 fw-600 c-azul-resumen'"
      + " onclick='event.stopPropagation()'>" + d.titulo + "</summary>"
      + "<table class='tabla mt-5px fs-11'><thead><tr>";
    d.columnas.forEach(function (c) {
      html += "<th class='celda-umbral " + d.fondo + " ta-izq'>" + c + "</th>";
    });
    html += "</tr></thead><tbody>";
    d.filas.forEach(function (f) {
      if (f.seccion) {
        html += "<tr><td colspan='" + n + "' class='celda-umbral bg-seccion fw-600'>" + f.seccion + "</td></tr>";
        return;
      }
      var celdas = Array.isArray(f) ? f : f.f;
      var marcas = (f.nuevo ? "<span class='fs-9 fw-700 c-ambar-nuevo'>&nbsp;NUEVO 2026</span>" : "")
        + (f.soloUE ? "<span class='fs-9 fw-700 c-gris-azulado'>&nbsp;solo UE</span>" : "");
      html += f.nuevo ? "<tr class='bg-ambar'>" : "<tr>";
      celdas.forEach(function (c, i) {
        html += "<td class='celda-umbral'>" + c + (i === 0 ? marcas : "") + "</td>";
      });
      html += "</tr>";
    });
    html += "</tbody></table>";
    if (d.nota) html += "<p class='fs-10 mt-2px c-gris-azulado'>" + d.nota + "</p>";
    return html + "</details>";
  }).join("");
}

// Texto de las tablas desplegables para el buscador (sin código HTML).
function textoTablas(t) {
  if (!t) return "";
  return t.map(function (d) {
    var filas = d.filas.map(function (f) {
      return f.seccion || (Array.isArray(f) ? f : f.f).join(" ") + (f.soloUE ? " solo UE" : "");
    });
    return [d.titulo, d.columnas.join(" "), d.nota || ""].concat(filas).join(" ");
  }).join(" ").replace(/<[^>]*>/g, "");
}

// ── TABLAS GENÉRICAS (LECrim, Libro I, LOSC, ISES, Leyes) ─────────
// t = {
//   clase:    clases de <table>,
//   th:       clase de las cabeceras (si una cabecera es {t, clase}, usa la suya),
//   cabecera: ["Título", {t: "Título", clase: "..."}, ...]   (opcional),
//   columnas: [clase de <td> de cada columna],
//   filas:    [fila, ...]
// }
// fila  = [celda, ...] o {clase: clase de <tr>, celdas: [celda, ...]}
// celda = "texto" | ["línea", "línea", ...] (se unen con <br>) | {t: texto o líneas, clase: clase propia}
function tabla(t) {
  var html = "<table class='" + t.clase + "'>";
  if (t.cabecera) {
    html += "<thead><tr>";
    t.cabecera.forEach(function (c) {
      var o = typeof c === "string" ? {t: c} : c;
      html += "<th class='" + (o.clase || t.th) + "'>" + o.t + "</th>";
    });
    html += "</tr></thead>";
  }
  html += "<tbody>";
  t.filas.forEach(function (f) {
    var celdas = Array.isArray(f) ? f : f.celdas;
    html += f.clase ? "<tr class='" + f.clase + "'>" : "<tr>";
    celdas.forEach(function (c, i) {
      var o = (typeof c === "string" || Array.isArray(c)) ? {t: c} : c;
      var cls = o.clase !== undefined ? o.clase : t.columnas[i];
      html += "<td class='" + cls + "'>" + (Array.isArray(o.t) ? o.t.join("<br>") : o.t) + "</td>";
    });
    html += "</tr>";
  });
  return html + "</tbody></table>";
}

// Esquema de tribunales (Leyes FFCCS → LOPJ): un nivel por fila, de arriba abajo.
// n = [{fondo, nombre, desc, color: color de la descripción, cNombre: clases del nombre (opcional), clase: extra}]
function esquemaTribunales(n) {
  return "<table class='tabla fs-12 r-8 recortar'>" + n.map(function (x) {
    return "<tr><td class='piramide " + x.fondo + (x.clase ? " " + x.clase : "") + "'>"
      + "<span class='" + (x.cNombre || "c-blanco fw-700 fs-11") + "'>" + x.nombre + "</span>"
      + "<br><span class='" + x.color + " fs-10'>" + x.desc + "</span></td></tr>";
  }).join("") + "</table>";
}
