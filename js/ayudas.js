// Funciones y estilos compartidos para construir las tablas de los datos.
// Debe cargarse ANTES que los archivos de datos/.

function ref(id){ return document.getElementById(id).innerHTML; }
var TD  = "padding:6px 8px;border-bottom:1px solid var(--border);vertical-align:top;";
var TDA = "padding:6px 8px;border-bottom:1px solid var(--border);color:var(--accent);white-space:nowrap;vertical-align:top;font-weight:600;font-size:12px;font-family:var(--mono);";
var TDG = "padding:6px 8px;border-bottom:1px solid var(--border);color:var(--ok);white-space:nowrap;vertical-align:top;font-weight:600;font-size:12px;font-family:var(--mono);";
var TDR = "padding:6px 8px;border-bottom:1px solid var(--border);color:var(--danger);white-space:nowrap;vertical-align:top;font-weight:600;font-size:12px;font-family:var(--mono);";
var TBL = "<table style=\"width:100%;border-collapse:collapse;font-size:13px\">";
var TBE = "</table>";
function tr(a,b,s){ return "<tr><td style=\"" + (s||TDA) + "\">" + a + "</td><td style=\"" + TD + "\">" + b + "</td></tr>"; }

// ── DELITOS FRECUENTES ───────────────────────────────────────────
function prac(color, art, nombre, det, proc, actuacion){
  var bgC = color==='rojo' ? '#fde8e8' : color==='amarillo' ? '#fdf3d8' : '#e0f4ea';
  var txC = color==='rojo' ? 'var(--danger)' : color==='amarillo' ? 'var(--warn)' : 'var(--ok)';
  var emoji = color==='rojo' ? '&#128308;' : color==='amarillo' ? '&#128993;' : '&#128994;';
  return "<tr>"
    + "<td style='padding:6px 8px;border:1px solid var(--border);font-family:var(--mono);font-size:11px;color:var(--accent);white-space:nowrap;vertical-align:top'>" + art + "</td>"
    + "<td style='padding:6px 8px;border:1px solid var(--border);vertical-align:top'><strong>" + nombre + "</strong></td>"
    + "<td style='padding:6px 8px;border:1px solid var(--border);vertical-align:top;text-align:center'>" + emoji + " " + det + "</td>"
    + "<td style='padding:6px 8px;border:1px solid var(--border);vertical-align:top;font-size:11px;color:var(--muted)'>" + proc + "</td>"
    + "<td style='padding:6px 8px;border:1px solid var(--border);vertical-align:top;font-size:11px'>" + actuacion + "</td>"
    + "</tr>";
}

function pracHead(){
  return "<table style='width:100%;border-collapse:collapse;font-size:12px;margin-bottom:.8rem;table-layout:fixed'>"
    + "<thead><tr>"
    + "<th style='padding:6px 8px;border:1px solid var(--border);background:var(--surface2);font-size:10px;color:var(--muted);text-transform:uppercase;width:58px'>Art.</th>"
    + "<th style='padding:6px 8px;border:1px solid var(--border);background:var(--surface2);font-size:10px;color:var(--muted);text-transform:uppercase;width:18%'>Delito</th>"
    + "<th style='padding:6px 8px;border:1px solid var(--border);background:var(--surface2);font-size:10px;color:var(--muted);text-transform:uppercase;width:68px'>Det.</th>"
    + "<th style='padding:6px 8px;border:1px solid var(--border);background:var(--surface2);font-size:10px;color:var(--muted);text-transform:uppercase;width:68px'>Proc.</th>"
    + "<th style='padding:6px 8px;border:1px solid var(--border);background:var(--surface2);font-size:10px;color:var(--muted);text-transform:uppercase'>Actuaci&#243;n policial inmediata</th>"
    + "</tr></thead><tbody>";
}
