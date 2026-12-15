// Lógica de la página: tabla del Código Penal, búsqueda, filtros, navegación y paneles.
// Se carga DESPUÉS de js/ayudas.js y de los archivos de datos/.

var detLabel = {si:"Si",circ:"Circunstancial",no:"No",disp:"-"};
var detBadge = {si:"badge-red",circ:"badge-gold",no:"badge-muted",disp:"badge-disp"};
var procLabel = {ord:"Ordinario",abr:"Abreviado",rap:"Rápido",lev:"Leve",disp:"Disposición"};
var procBadge = {ord:"badge-blue",abr:"badge-green",rap:"badge-warn",lev:"badge-muted",disp:"badge-disp"};
var activeFilter = "all";
var NIVEL = {titulo: 1, capitulo: 2, seccion: 3};

function renderTable(query) {
  var q = (query||"").toLowerCase().trim();
  var tbody = document.getElementById("cp-body");
  var total = 0, dets = 0, visible = 0;

  // Paso 1: marcar artículos visibles
  var show = [];
  var currentTitulo = "";
  CP.forEach(function(row) {
    if (row.tipo === "titulo") { currentTitulo = row.texto; show.push(null); return; }
    if (row.tipo) { show.push(null); return; }
    total++;
    if (row.det === "grave" || row.det === "menos_grave") dets++;
    var isDisp = (row.det === "disp" || row.proc === "disp");
    var mf = (activeFilter === "all"
      || (activeFilter === "det-grave" && row.det === "grave")
      || (activeFilter === "det-mg" && row.det === "menos_grave")
      || (activeFilter === "det-no" && row.det === "leve")
      || (activeFilter === "solo-disp" && isDisp)
      || (activeFilter === "proc-ord" && row.proc === "ord")
      || (activeFilter === "proc-abr" && row.proc === "abr")
      || (activeFilter === "proc-rap" && row.proc === "rap")
      || (activeFilter === "proc-lev" && row.proc === "lev"));
    var ms = !q
      || (row.art||"").toLowerCase().indexOf(q) >= 0
      || (row.delito||"").toLowerCase().indexOf(q) >= 0
      || textoUmbrales(row.umbrales).toLowerCase().indexOf(q) >= 0
      || textoTablas(row.tablas).toLowerCase().indexOf(q) >= 0
      || (row.pena||"").toLowerCase().indexOf(q) >= 0;
    var mt = !activeTitulo || currentTitulo.indexOf(activeTitulo) === 0;
    show.push(mf && ms && mt ? true : false);
  });

  // Paso 2: para cada fila de estructura, ver si tiene algún artículo visible en su bloque
  // Construir un índice: para cada índice de estructura, ¿hay algún true después hasta la siguiente estructura del mismo nivel?
  var shouldShow = show.slice(); // copia
  for (var i = 0; i < CP.length; i++) {
    if (!CP[i].tipo) continue; // artículo, ya marcado
    // Es estructura: buscar si hay algún artículo visible a continuación antes de otra fila del mismo tipo
    var hasVisible = false;
    for (var j = i + 1; j < CP.length; j++) {
      // El bloque acaba en la siguiente fila de estructura del mismo nivel o de uno superior
      // (una sección acaba también donde empieza otro capítulo o título)
      if (CP[j].tipo && NIVEL[CP[j].tipo] <= NIVEL[CP[i].tipo]) break;
      if (!CP[j].tipo && show[j]) { hasVisible = true; break; }
    }
    shouldShow[i] = hasVisible;
  }

  // Paso 3: construir HTML
  var html = "";
  var dL = {
    grave:"<i class=\"dot dot-grave\"></i>Sí · grave",
    menos_grave:"<i class=\"dot dot-mg\"></i>Sí · menos grave",
    leve:"<i class=\"dot dot-leve\"></i>No · leve",
    disp:"<i class=\"dot dot-disp\"></i>—"
  };
  var dB = {grave:"badge-red",menos_grave:"badge-gold",leve:"badge-green",disp:"badge-disp"};
  var pL = {ord:"Ordinario",abr:"Abreviado",rap:"Rápido",lev:"Juicio leve",disp:"Disposición"};
  var pB = {ord:"badge-blue",abr:"badge-blue",rap:"badge-warn",lev:"badge-muted",disp:"badge-disp"};

  for (var i = 0; i < CP.length; i++) {
    var row = CP[i];
    if (!shouldShow[i] && show[i] === null) continue; // estructura sin visibles, saltar
    if (row.tipo === "titulo") {
      if (shouldShow[i]) html += "<tr class=\"row-titulo\"><td colspan=\"5\">&#9656; " + row.texto + "</td></tr>";
    } else if (row.tipo === "capitulo") {
      if (shouldShow[i]) html += "<tr class=\"row-cap\"><td colspan=\"5\">&nbsp;&nbsp;&#9702; " + row.texto + "</td></tr>";
    } else if (row.tipo === "seccion") {
      if (shouldShow[i]) html += "<tr class=\"row-sec\"><td colspan=\"5\">&nbsp;&nbsp;&nbsp;&nbsp;&#183; " + row.texto + "</td></tr>";
    } else {
      if (!show[i]) continue;
      visible++;
      var isDisp = (row.det === "disp" || row.proc === "disp");
      var dk = isDisp ? "disp" : (row.det||"leve");
      var pk = isDisp ? "disp" : (row.proc||"ord");
      var uid = "r" + visible;
      var uid = "r" + visible;
      var uid = "r" + visible;
      var uid = "r" + visible;
      html += "<tr class=\"row-art\" data-uid=\""
        + uid
        + "\">"
        + "<td class=\"art-num\">"
        + (row.art||"")
        + "</td>"
        + "<td class=\"td-delito\">"
        + (row.delito||"")
        + (row.umbrales ? " " + tablaUmbrales(row.umbrales) : "")
        + (row.tablas ? tablasDesplegables(row.tablas) : "")
        + "<div class=\"meta-movil\"><span class=\"badge "
        + dB[dk]
        + "\">"
        + dL[dk]
        + "</span><span class=\"chevron\" aria-hidden=\"true\"></span></div>"
        + "</td>"
        + "<td class=\"td-pena c-texto2\">"
        + (row.pena||"")
        + "</td>"
        + "<td class=\"td-det\"><span class=\"badge "
        + dB[dk]
        + "\">"
        + dL[dk]
        + "</span></td>"
        + "<td class=\"td-proc\"><span class=\"badge "
        + pB[pk]
        + "\">"
        + pL[pk]
        + "</span></td>"
        + "</tr>"
        + "<tr class=\"row-detail\" id=\"d"
        + uid
        + "\">"
        + "<td colspan=\"5\"><span class=\"detalle-rotulo\">Pena</span>"
        + (row.pena||"")
        + "<span class=\"detalle-rotulo\">Procedimiento</span><span class=\"badge "
        + pB[pk]
        + "\">"
        + pL[pk]
        + "</span></td>"
        + "</tr>";
    }
  }

  if (!html) html = "<tr><td class=\"ta-centro p-2 c-gris\" colspan=\"5\">Sin resultados para &ldquo;" + q + "&rdquo;</td></tr>";
  tbody.innerHTML = html;
  document.getElementById("stat-total").textContent = total;
  document.getElementById("stat-det").textContent = dets;
  document.getElementById("stat-visible").textContent = visible;
}
renderTable("");
document.getElementById("cp-search").addEventListener("input", function(e){ renderTable(e.target.value); });
// Solo los botones con data-filter (los de Libro I / Libro II también usan la clase filter-btn)
document.querySelectorAll(".filter-btn[data-filter]").forEach(function(btn){
  btn.addEventListener("click", function(){
    if (btn.classList.contains("active") && btn.dataset.filter !== "all") {
      // Desactivar — volver a Todos
      document.querySelectorAll(".filter-btn[data-filter]").forEach(function(b){ b.classList.remove("active"); });
      document.querySelector(".filter-btn[data-filter='all']").classList.add("active");
      activeFilter = "all";
    } else {
      document.querySelectorAll(".filter-btn[data-filter]").forEach(function(b){ b.classList.remove("active"); });
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
    }
    renderTable(document.getElementById("cp-search").value);
  });
});
function navTo(sectionId) {
  document.querySelectorAll("#main-nav button").forEach(function(b){ b.classList.remove("active"); });
  document.querySelectorAll(".section").forEach(function(s){ s.classList.remove("visible"); });
  var btn = document.querySelector("#main-nav button[data-section='" + sectionId + "']");
  if (btn) {
    btn.classList.add("active");
    // En el móvil las pestañas se desplazan en horizontal: que la activa quede a la vista
    btn.scrollIntoView({block: "nearest", inline: "nearest", behavior: "smooth"});
  }
  var sec = document.getElementById(sectionId);
  if (sec) sec.classList.add("visible");
}
document.querySelectorAll("#main-nav button").forEach(function(btn){
  btn.addEventListener("click", function(){ navTo(btn.dataset.section); });
});

document.querySelectorAll(".lecrim-sidebar-item").forEach(function(item){
  item.addEventListener("click", function(){
    document.querySelectorAll(".lecrim-sidebar-item").forEach(function(i){ i.classList.remove("active"); });
    item.classList.add("active");
    document.getElementById("lecrim-content").innerHTML = lecrimData[item.dataset.panel] || "<p>Contenido próximamente.</p>";
  });
});

document.querySelectorAll(".losc-sidebar-item").forEach(function(item){
  item.addEventListener("click", function(){
    document.querySelectorAll(".losc-sidebar-item").forEach(function(i){ i.classList.remove("active"); });
    item.classList.add("active");
    document.getElementById("losc-content").innerHTML = loscData[item.dataset.losc] || "<p>Contenido próximamente.</p>";
  });
});

// ── LIBRO I: navegación ─────────────────────────────────────────
function showL(n) {
  document.getElementById("libro1-wrap").style.display = (n===1) ? "block" : "none";
  document.getElementById("libro2-wrap").style.display = (n===2) ? "block" : "none";
  document.getElementById("btn-l1").classList.toggle("active", n===1);
  document.getElementById("btn-l2").classList.toggle("active", n===2);
  if (n===1 && document.getElementById("l1-content").innerHTML.indexOf("Selecciona") >= 0) {
    document.getElementById("l1-content").innerHTML = libro1Data["tpreliminar"];
    document.querySelector("[data-l1='tpreliminar']").classList.add("active");
  }
}

document.getElementById("l1-sidebar").addEventListener("click", function(e){
  var item = e.target.closest("[data-l1]");
  if (!item) return;
  document.querySelectorAll("[data-l1]").forEach(function(i){ i.classList.remove("active"); });
  item.classList.add("active");
  document.getElementById("l1-content").innerHTML = libro1Data[item.dataset.l1] || "<p>Contenido próximamente.</p>";
});

document.querySelectorAll(".ises-item").forEach(function(item){
  item.addEventListener("click", function(){
    var key = item.dataset.ises;
    if (key === "goto-detencion") {
      navTo("lecrim");
      setTimeout(function(){
        var panel = document.querySelector("[data-panel='detencion']");
        if (panel) {
          document.querySelectorAll(".lecrim-sidebar-item").forEach(function(i){ i.classList.remove("active"); });
          panel.classList.add("active");
          document.getElementById("lecrim-content").innerHTML = lecrimData["detencion"];
        }
      }, 80);
      return;
    }
    document.querySelectorAll(".ises-item").forEach(function(i){ i.classList.remove("active"); });
    item.classList.add("active");
    document.getElementById("ises-content").innerHTML = isesData[key] || "<p>Contenido próximamente.</p>";
  });
});
// ── SELECTOR TÍTULO LIBRO II ────────────────────────────────────
var activeTitulo = "";
document.getElementById("cp-titulo-select").addEventListener("change", function(){
  activeTitulo = this.value;
  renderTable(document.getElementById("cp-search").value);
});

// ── SELECTOR APARTADO LIBRO I ───────────────────────────────────
document.getElementById("l1-select").addEventListener("change", function(){
  var key = this.value;
  if (!key) return;
  document.querySelectorAll("[data-l1]").forEach(function(i){ i.classList.remove("active"); });
  var item = document.querySelector("[data-l1='" + key + "']");
  if (item) item.classList.add("active");
  document.getElementById("l1-content").innerHTML = libro1Data[key] || "<p>Contenido próximamente.</p>";
});

document.querySelectorAll("[data-ley]").forEach(function(item){
  item.addEventListener("click", function(){
    document.querySelectorAll("[data-ley]").forEach(function(i){ i.classList.remove("active"); });
    item.classList.add("active");
    document.getElementById("leyes-content").innerHTML = leyesData[item.dataset.ley] || "<p>Pr&#243;ximamente.</p>";
  });
});

document.querySelectorAll("[data-prac]").forEach(function(item){
  item.addEventListener("click", function(){
    document.querySelectorAll("[data-prac]").forEach(function(i){ i.classList.remove("active"); });
    item.classList.add("active");
    document.getElementById("practico-content").innerHTML = practicoData[item.dataset.prac] || "<p>Pr&#243;ximamente.</p>";
  });
});
// ── TOGGLE DESPLEGABLE CP TABLE (móvil) ──────────────────────────
document.addEventListener("click", function(e){
  var row = e.target.closest(".row-art");
  if (!row) return;
  var uid = row.dataset.uid;
  if (!uid) return;
  var detail = document.getElementById("d" + uid);
  if (!detail) return;
  row.classList.toggle("abierta", detail.classList.toggle("open"));
});

// ── PESTAÑAS: degradado en el borde cuando hay más pestañas fuera de la vista ──
(function () {
  var nav = document.getElementById("main-nav");
  function marcar() {
    var resto = nav.scrollWidth - nav.clientWidth - nav.scrollLeft;
    nav.classList.toggle("mas-dcha", resto > 4);
    nav.classList.toggle("mas-izda", nav.scrollLeft > 4);
  }
  nav.addEventListener("scroll", marcar, {passive: true});
  window.addEventListener("resize", marcar);
  marcar();
})();

// ── MÓVIL: al elegir un apartado de una lista lateral, ir a su contenido ──
// (en el móvil la lista va encima del contenido y se muestra entera)
document.addEventListener("click", function (e) {
  if (!window.matchMedia("(max-width:700px)").matches) return;
  var item = e.target.closest(".lecrim-sidebar-item,.losc-sidebar-item,.ises-item");
  if (!item || item.dataset.ises === "goto-detencion") return;
  var layout = item.closest(".lecrim-layout,.losc-layout");
  var contenido = layout && layout.querySelector(".lecrim-content,.losc-content");
  if (contenido) setTimeout(function () { contenido.scrollIntoView({behavior: "smooth", block: "start"}); }, 0);
});

// ── APP INSTALABLE: ventana de instrucciones, botón de Android y modo sin conexión ──
(function () {
  var dlg = document.getElementById("dlg-instalar");
  var estado = document.getElementById("estado-app");
  var botonInstalar = document.getElementById("boton-instalar");
  var aviso = null;   // evento de Chrome (Android) para instalar desde la página

  document.getElementById("abrir-instalar").addEventListener("click", function () {
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  });
  dlg.addEventListener("click", function (e) {
    // cerrar con la ×, o tocando fuera de la ventana
    if (e.target.closest("[data-cerrar]") || e.target === dlg) dlg.close();
  });

  var instalada = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  if (instalada) estado.textContent = "App instalada · disponible sin conexión";

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    aviso = e;
    botonInstalar.hidden = false;
  });
  botonInstalar.addEventListener("click", function () {
    if (!aviso) return;
    aviso.prompt();
    aviso.userChoice.then(function () { aviso = null; botonInstalar.hidden = true; });
  });
  window.addEventListener("appinstalled", function () {
    estado.textContent = "App instalada · disponible sin conexión";
  });

  // Sin conexión (sw.js). Solo en https o localhost: abriendo index.html con doble clic no hace nada.
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    navigator.serviceWorker.register("sw.js");
  }
})();
