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
  var emoji = color === "rojo" ? "&#128308;" : color === "amarillo" ? "&#128993;" : "&#128994;";
  return "<tr>"
    + "<td class='celda mono fs-11 c-marino sin-salto va-arriba'>" + art + "</td>"
    + "<td class='celda va-arriba'><strong>" + nombre + "</strong></td>"
    + "<td class='celda va-arriba ta-centro'>" + emoji + " " + det + "</td>"
    + "<td class='celda va-arriba fs-11 c-gris'>" + proc + "</td>"
    + "<td class='celda va-arriba fs-11'>" + actuacion + "</td>"
    + "</tr>";
}

// Cabecera de la tabla de delitos frecuentes (abre <table> y <tbody>).
function pracHead() {
  return "<table class='tabla fs-12 mb-08 tabla-fija'>"
    + "<thead><tr>"
    + "<th class='celda encabezado w-58px'>Art.</th>"
    + "<th class='celda encabezado w-18'>Delito</th>"
    + "<th class='celda encabezado w-68px'>Det.</th>"
    + "<th class='celda encabezado w-68px'>Proc.</th>"
    + "<th class='celda encabezado'>Actuaci&#243;n policial inmediata</th>"
    + "</tr></thead><tbody>";
}
