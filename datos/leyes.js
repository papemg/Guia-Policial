// ── LEYES FFCCS ──────────────────────────────────────────────────
var leyesData = {

  lopj: "<h3>LO 6/1985 &#8212; LOPJ: Competencias judiciales</h3>"
    + "<p style='margin-bottom:.8rem;font-size:12px'>Ley Org&#225;nica 6/1985, de 1 de julio. Regula la organizaci&#243;n y competencias de los &#243;rganos jurisdiccionales espa&#241;oles.</p>"
    + "<div style='margin:.8rem 0'>"+ "<table style='width:100%;border-collapse:collapse;font-size:12px;border-radius:8px;overflow:hidden'>"+ "<tr><td style='padding:10px 14px;background:#1a3a6b;text-align:center'>"+ "<span style='color:#c8a830;font-weight:700;font-size:11px;letter-spacing:.08em'>TRIBUNAL CONSTITUCIONAL</span>"+ "<br><span style='color:rgba(255,255,255,.55);font-size:10px'>Control constitucional · Amparo · No es poder judicial</span>"+ "</td></tr>"+ "<tr><td style='padding:10px 14px;background:#1e4080;text-align:center'>"+ "<span style='color:white;font-weight:700;font-size:11px'>TRIBUNAL SUPREMO — Sala 2&#170; Penal</span>"+ "<br><span style='color:#c8a830;font-size:10px'>Casaci&#243;n · Aforados nacionales (Ministros, Diputados, Senadores, Magistrados TS/AN)</span>"+ "</td></tr>"+ "<tr><td style='padding:10px 14px;background:#234a94;text-align:center'>"+ "<span style='color:white;font-weight:700;font-size:11px'>AUDIENCIA NACIONAL — JCI + Sala Penal</span>"+ "<br><span style='color:#ffd060;font-size:10px'>Terrorismo · Crimen organizado transnacional · Narcotr&#225;fico internacional · Falsificaci&#243;n de moneda · Delitos contra la Corona</span>"+ "</td></tr>"+ "<tr><td style='padding:10px 14px;background:#2a5aaa;text-align:center'>"+ "<span style='color:white;font-weight:700;font-size:11px'>TRIBUNALES SUPERIORES DE JUSTICIA — Sala Penal</span>"+ "<br><span style='color:#c8d8ff;font-size:10px'>Aforados auton&#243;micos · 2&#170; instancia penal · Recursos apelaci&#243;n contra AP</span>"+ "</td></tr>"+ "<tr><td style='padding:10px 14px;background:#306abf;text-align:center'>"+ "<span style='color:white;font-weight:700;font-size:11px'>AUDIENCIAS PROVINCIALES</span>"+ "<br><span style='color:#c8d8ff;font-size:10px'>Delitos pena &gt;5 a&#241;os · Tribunal del Jurado · Recursos contra JI y JPI</span>"+ "</td></tr>"+ "<tr><td style='padding:10px 14px;background:#3878cc;text-align:center;border-top:2px solid #c8a830'>"+ "<span style='color:white;font-weight:700;font-size:11px'>JUZGADOS DE INSTRUCCI&#211;N · GUARDIA · JVM · MENORES · PENAL · LEVE</span>"+ "<br><span style='color:#c8a830;font-size:10px'>&#9733; Principal punto de contacto policial diario · Disponible 24h</span>"+ "</td></tr>"+ "</table></div>"
    + "<h3 style='margin-top:1rem'>Competencias por tipo de delito</h3>"
    + TBL
    + tr("Juzgado de Guardia<br><small style='color:var(--muted)'>(JI/JPI)</small>", "Delitos comunes: homicidio, lesiones, robos, hurtos, tr&#225;fico drogas ordinario, VG, delitos leves, juicio r&#225;pido. <strong>Principal destino del detenido.</strong> Disponible 24h.")
    + tr("Juzgado de Violencia<br>sobre la Mujer (JVM)", "Delitos y faltas con v&#237;ctima c&#243;nyuge/pareja del agresor. Si existe JVM en el partido judicial, el JI debe inhibirse. En guardia: JI act&#250;a hasta que el JVM se haga cargo.")
    + tr("Juzgado de Menores", "Menores de 14-17 a&#241;os como infractores. El detenido se pone a disposici&#243;n del <strong>Ministerio Fiscal</strong> (no del Juzgado de Instrucci&#243;n).")
    + tr("Juzgado Central de<br>Instrucci&#243;n (AN)", "<strong>Competencia AN:</strong> terrorismo (arts. 571-580 bis CP), crimen organizado transnacional, narcotr&#225;fico de especial gravedad, falsificaci&#243;n de moneda, delitos contra la Corona, genocidio/cr&#237;menes lesa humanidad. Atestado y detenido: directamente a la AN.")
    + tr("Terrorismo &#8212; JCI AN", "<strong>JCI 1 al 6 AN.</strong> Competencia exclusiva. Plazo detencion: 72h + 48h pr&#243;rroga judicial. Incomunicaci&#243;n hasta 10 d&#237;as con autorizaci&#243;n del JCI. Atestado a Fiscal&#237;a Antiterrorista + JCI.")
    + tr("Audiencia Provincial (AP)", "Juicio oral pena &gt;5 a&#241;os. Recursos de apelaci&#243;n contra JI y JPI. Tribunal del Jurado (homicidio, allanamiento, cohecho, malversaci&#243;n...).")
    + tr("TSJ &#8212; Sala Penal", "Aforados auton&#243;micos (Presidente y Consejo de Gobierno CCAA, Parlamentarios auton&#243;micos). Recursos apelaci&#243;n contra sentencias AP. 2&#170; instancia penal.")
    + tr("Tribunal Supremo<br>Sala 2&#170; Penal", "Casaci&#243;n penal. Aforados nacionales: Ministros, Diputados, Senadores, Magistrados TS y AN, Fiscal General, Defensor del Pueblo. Extradiciones pasivas.")
    + tr("Tribunal Constitucional", "NO es poder judicial. Ampara derechos fundamentales. Recurso de amparo al agotar v&#237;as ordinarias. Relevante policial: detenciones contrarias al art. 17 CE.")
    + TBE
    + "<div style='margin-top:.8rem;padding:.6rem .8rem;background:var(--surface2);border:1px solid var(--border);border-radius:4px;font-size:11px'>"
    + "<strong style='color:var(--accent)'>&#128204; Referencia:</strong> <a href='https://www.boe.es/buscar/act.php?id=BOE-A-1985-12666' target='_blank' style='color:var(--accent2)'>BOE &#8212; LOPJ LO 6/1985 (texto consolidado)</a>"
    + "</div>",

  habeas: "<h3>LO 6/1984 &#8212; Procedimiento de H&#225;beas Corpus</h3>"
    + "<p style='margin-bottom:.6rem;font-size:12px'>Ley Org&#225;nica 6/1984, de 24 de mayo. Desarrollo del art. 17.4 CE. Control judicial inmediato de cualquier privaci&#243;n de libertad.</p>"
    + "<div style='background:#fde8e8;border:1px solid #f5b8b8;border-radius:4px;padding:.7rem 1rem;margin-bottom:.8rem;font-size:12px'>"
    + "<strong style='color:var(--danger)'>Obligaci&#243;n policial:</strong> Informar al detenido de su derecho al h&#225;beas corpus desde el momento de la detenci&#243;n (art. 520.2.h LECrim). Proporcionar el impreso de solicitud si lo pide. Tramitar con prioridad absoluta."
    + "</div>"
    + TBL
    + tr("<strong>&#191;Qui&#233;n puede solicitarlo?</strong><br><small>(Art. 3 LO 6/1984)</small>", "1) El propio detenido.<br>2) C&#243;nyuge o persona unida por an&#225;loga relaci&#243;n de afectividad.<br>3) Ascendientes, descendientes y hermanos.<br>4) Representantes legales del menor o incapaz.<br>5) El Ministerio Fiscal.<br>6) El Defensor del Pueblo.<br>7) El abogado del detenido.<br>8) El Juez o Tribunal, de oficio.")
    + tr("<strong>&#191;Ante qui&#233;n se presenta?</strong><br><small>(Art. 2 LO 6/1984)</small>", "Al responsable del lugar de custodia, que lo tramita <strong>inmediatamente</strong> al Juez competente. Tambi&#233;n puede presentarse directamente ante el Juez.")
    + tr("<strong>Juez competente</strong><br><small>(Art. 2 LO 6/1984)</small>", "<strong>Regla general:</strong> Juez de Instrucci&#243;n del lugar donde se encuentre el detenido.<br><strong>Terrorismo:</strong> Juzgado Central de Instrucci&#243;n (AN).<br><strong>Militares:</strong> Juzgado Togado Militar.<br><strong>Si hay proceso abierto:</strong> el Juez o Tribunal que conoce la causa.")
    + tr("<strong>Plazo: 24 horas</strong><br><small>(Art. 6 LO 6/1984)</small>", "<strong>Responsable policial:</strong> notifica SIN DEMORA al Juez.<br><strong>Auto del Juez:</strong> en todo caso dentro de las <strong style='color:var(--danger)'>24 horas</strong> desde la recepci&#243;n.<br><strong>Presentaci&#243;n del detenido:</strong> inmediata si el Juez lo ordena.")
    + tr("<strong>Supuestos habilitantes</strong><br><small>(Art. 1 LO 6/1984)</small>", "a) Detenci&#243;n no autorizada legalmente.<br>b) Vulneraci&#243;n de garant&#237;as (sin derechos, sin letrado, incomunicaci&#243;n ilegal).<br>c) Prolongaci&#243;n ilegal m&#225;s all&#225; del plazo m&#225;ximo.<br>d) Custodia en lugar distinto al autorizado o no comunicado.<br>e) Internados en centros penitenciarios o psiqui&#225;tricos con vulneraci&#243;n de derechos.")
    + tr("<strong>Efectos</strong><br><small>(Art. 8 LO 6/1984)</small>", "Si <strong>estima</strong>: libertad inmediata, o puesta a disposici&#243;n del Juez competente, o modificaci&#243;n de las condiciones.<br>Si <strong>desestima</strong>: la detenci&#243;n contin&#250;a. No cabe recurso suspensivo. S&#237; cabe amparo ante el TC.")
    + tr("<strong>Responsabilidad policial</strong>", "La negativa o dilaci&#243;n en tramitarlo puede constituir detenci&#243;n ilegal (art. 167 CP) y falta disciplinaria grave. Obligatorio tramitarlo aunque el agente est&#233; convencido de la legalidad de la detenci&#243;n.")
    + TBE
    + "<div style='margin-top:.8rem;padding:.6rem .8rem;background:var(--surface2);border:1px solid var(--border);border-radius:4px;font-size:11px'>"
    + "<strong style='color:var(--accent)'>&#128204; Referencias:</strong> <a href='https://www.boe.es/buscar/act.php?id=BOE-A-1984-13158' target='_blank' style='color:var(--accent2)'>BOE &#8212; LO 6/1984 H&#225;beas Corpus</a> &nbsp;|&nbsp; <a href='https://www.boe.es/buscar/act.php?id=BOE-A-1982-11821#a17' target='_blank' style='color:var(--accent2)'>CE Art. 17.4</a>"
    + "</div>",

  ffccs: "<h3>LO 2/1986 &#8212; Ley Org&#225;nica de FFCCS</h3>"
    + "<p style='margin-bottom:.6rem;font-size:12px'>Ley Org&#225;nica 2/1986, de 13 de marzo. Arts. 5 y 8: principios b&#225;sicos de actuaci&#243;n de obligado cumplimiento para CNP y GC.</p>"
    + "<div style='background:#e8eef8;border-left:3px solid var(--accent);padding:.7rem 1rem;margin-bottom:.8rem;font-size:12px;border-radius:0 4px 4px 0'>"
    + "<strong style='color:var(--accent)'>Art. 5 &#8212; Principios b&#225;sicos de actuaci&#243;n</strong> (vinculantes, su vulneraci&#243;n genera responsabilidad disciplinaria y penal)"
    + "</div>"
    + TBL
    + tr("1. Adecuaci&#243;n al ordenamiento jur&#237;dico", "Ejercer la funci&#243;n conforme a la CE y al resto del ordenamiento. Actuar dentro de los l&#237;mites de la competencia atribuida. Respetar el principio de legalidad.")
    + tr("2. Relaciones con la comunidad", "Impedir pr&#225;cticas discriminatorias. Observar en todo momento un trato correcto y esmerado en las relaciones con los ciudadanos. Actuar con decisi&#243;n cuando la situaci&#243;n lo requiera.")
    + tr("3. Tratamiento de detenidos", "Identificarse debidamente. Informar al detenido de sus derechos. Velar por la vida e integridad f&#237;sica del detenido. No infligir, tolerar ni amparar torturas ni tratos inhumanos o degradantes.")
    + tr("4. Dedicaci&#243;n profesional", "Intervenir siempre en defensa de la ley y la seguridad ciudadana, incluso fuera del servicio. Llevar a cabo las funciones con total dedicaci&#243;n.")
    + tr("5. Secreto profesional", "Guardar riguroso secreto sobre las informaciones que conozcan por raz&#243;n o con ocasi&#243;n del ejercicio de sus funciones.")
    + tr("6. Responsabilidad", "Son personalmente responsables de los actos que en su actuaci&#243;n profesional lleven a cabo, infringiendo o vulnerando las normas legales, as&#237; como las reglamentarias que rijan la profesi&#243;n.")
    + tr("7. Uso de armas", "S&#243;lo utilizar&#225;n las armas en las situaciones en que exista un riesgo racionalmente grave para su vida, la de sus compa&#241;eros o la de terceras personas, o en aquellas circunstancias que puedan suponer grave riesgo para el orden p&#250;blico, con arreglo a los principios de congruencia, oportunidad y proporcionalidad.")
    + TBE
    + "<div style='margin-top:.6rem;padding:.6rem .8rem;background:var(--surface2);border:1px solid var(--border);border-radius:4px;font-size:11px'>"
    + "<strong style='color:var(--accent)'>Art. 8 &#8212; Principios b&#225;sicos de actuaci&#243;n espec&#237;ficos CNP:</strong> congruencia, oportunidad y proporcionalidad en el uso de la fuerza. &nbsp;|&nbsp; <a href='https://www.boe.es/buscar/act.php?id=BOE-A-1986-6859' target='_blank' style='color:var(--accent2)'>BOE &#8212; LO 2/1986</a>"
    + "</div>",
  vg: "<h3>LO 1/2004 &#8212; Ley de Violencia de G&#233;nero (arts. operativos)</h3>"
    + "<p style='margin-bottom:.6rem;font-size:12px'>LO 1/2004, de 28 de diciembre. Solo arts. con incidencia directa en la actuaci&#243;n policial. &#193;mbito: violencia f&#237;sica, ps&#237;quica, sexual, amenazas y coacciones del hombre sobre su pareja o expareja mujer.</p>"
    + "<div style='background:#fde8e8;border-left:3px solid var(--danger);padding:.6rem 1rem;margin-bottom:.8rem;font-size:12px;border-radius:0 4px 4px 0'>"
    + "<strong style='color:var(--danger)'>&#193;mbito:</strong> Solo aplica cuando el autor es hombre y la v&#237;ctima es o ha sido su pareja o expareja. Con o sin convivencia. No incluye violencia de hijos a padres ni entre hermanos (eso es violencia dom&#233;stica, art. 173.2 CP)."
    + "</div>"
    + TBL
    + tr("Art. 31 &#8212; FFCCS", "Las FCSE adoptar&#225;n las medidas necesarias para la averiguaci&#243;n de los hechos y protecci&#243;n de la v&#237;ctima. <strong>Obligaci&#243;n de actuar aunque no haya denuncia</strong> si hay indicios de VG (ISES 1/2025). Elaborar&#225;n atestado y realizar&#225;n la valoraci&#243;n del riesgo (VPER) en el Sistema VioG&#233;n.")
    + tr("Art. 32 &#8212; Planes de colaboraci&#243;n", "Las FCSE colaborar&#225;n con los servicios sociales, sanitarios y judiciales mediante protocolos de actuaci&#243;n coordinada. Protocolo Marco de Actuaci&#243;n en VG.")
    + tr("Art. 43 &#8212; JVM: organizaci&#243;n territorial", "Los Juzgados de Violencia sobre la Mujer (JVM) tienen su sede en la capital del partido judicial. Pueden tener competencias exclusivas o compartidas con los JPI. En localidades sin JVM, el Juzgado de Guardia act&#250;a hasta que el JVM asume.")
    + tr("Art. 44 &#8212; Competencia penal del JVM", "El JVM conoce de: instrucci&#243;n de delitos de VG (arts. 153, 171.4, 172.2, 173.2, 148.4, 179 y concordantes CP) cuando v&#237;ctima sea o haya sido pareja/expareja del autor. Tambi&#233;n: faltas/delitos leves, quebrantamiento de condena (art. 468 CP), adopci&#243;n de &#243;rdenes de protecci&#243;n. Si hay JVM, el JI de guardia <strong>debe inhibirse</strong>.")
    + tr("Art. 58 &#8212; Competencia penal: regla general", "El JVM del lugar donde se hayan producido los hechos es competente para la instrucci&#243;n.")
    + tr("Art. 59 &#8212; Competencia territorial", "Si los hechos se producen en distintos lugares, es competente el del lugar de residencia habitual de la v&#237;ctima. En caso de duda, el JVM del lugar donde se hayan producido los &#250;ltimos hechos.")
    + tr("Art. 61 &#8212; Medidas de protecci&#243;n: generalidades", "El Juez puede acordar medidas cautelares de protecci&#243;n de la v&#237;ctima desde el inicio del procedimiento o incluso antes de que comience. Las medidas son compatibles entre s&#237; y con las penales. Pueden adoptarse de oficio o a instancia de la v&#237;ctima, del MF o de la Polic&#237;a Judicial.")
    + tr("Art. 62 &#8212; Orden de protecci&#243;n", "<strong>Principal herramienta policial:</strong> puede solicitarla la v&#237;ctima, sus representantes legales o el MF directamente ante el Juzgado de Guardia. La Polic&#237;a Judicial puede instarla (no solicitarla) en el atestado. El Juez de Guardia resuelve en un plazo m&#225;ximo de <strong style='color:var(--danger)'>72 horas</strong>. Confiere a la v&#237;ctima el estatuto de v&#237;ctima de VG a todos los efectos.")
    + tr("Art. 64 &#8212; Salida del domicilio y alejamiento", "El Juez puede acordar la salida obligatoria del agresor del domicilio, la prohibici&#243;n de aproximaci&#243;n (distancia m&#237;nima) y la prohibici&#243;n de comunicaci&#243;n. El incumplimiento es delito de quebrantamiento (art. 468 CP, hasta 2 a&#241;os pris&#243;n, agravado en VG).")
    + tr("Art. 67 &#8212; Armas: retirada cautelar", "El Juez ordenar&#225; la retirada del arma al agresor. La Polic&#237;a Judicial ejecuta la retirada y custodia el arma. Incluye armas de servicio si el agresor es miembro de FCSE.")
    + tr("Art. 68 &#8212; Garant&#237;as de las medidas", "Las medidas de protecci&#243;n se comunican al Registro Central para la Protecci&#243;n de las V&#237;ctimas de la Violencia Dom&#233;stica y de G&#233;nero. Accesible por FCSE y &#243;rganos judiciales en tiempo real.")
    + tr("Art. 69 &#8212; Mantenimiento de medidas", "Las medidas cautelares se mantienen durante la tramitaci&#243;n del proceso penal e incluso durante la ejecutoria. El juez puede modificarlas o alzarlas seg&#250;n la evoluci&#243;n del caso.")
    + TBE
    + "<div style='margin-top:.8rem;padding:.6rem .8rem;background:var(--surface2);border:1px solid var(--border);border-radius:4px;font-size:11px'>"
    + "<strong style='color:var(--accent)'>&#128204; Referencias:</strong> <a href='https://www.boe.es/buscar/act.php?id=BOE-A-2004-21760' target='_blank' style='color:var(--accent2)'>BOE &#8212; LO 1/2004 VG</a> &nbsp;|&nbsp; <a href='https://violenciagenero.igualdad.gob.es' target='_blank' style='color:var(--accent2)'>Portal VioGén</a> &nbsp;|&nbsp; Ver tambi&#233;n: ISES Operativas &#8594; ISES 1/2025 VioG&#233;n-2"
    + "</div>",
  extranjeria: "<h3>LO 4/2000 &#8212; Extranjer&#237;a: Infracciones y Detenci&#243;n</h3>"
    + "<p style='margin-bottom:.6rem;font-size:12px'>LO 4/2000, de 11 de enero (texto consolidado). Solo arts. de aplicaci&#243;n policial directa. Se excluyen infracciones cuyo procedimiento corresponde a Inspecci&#243;n de Trabajo (arts. 52.c,d,e / 53.1.b / 53.2.a / 54.1.d,f).</p>"

    + "<h3 style='margin-top:.6rem'>Arts. 52&#8211;54 &#8212; Infracciones administrativas</h3>"

    + "<table style='width:100%;border-collapse:collapse;font-size:12px;margin-bottom:.5rem'>"
    + "<thead><tr>"
    + "<th style='padding:6px 8px;border:1px solid var(--border);background:#fde8e8;color:var(--danger);text-align:left;font-size:10px'>&#128308; MUY GRAVES (art. 54) &mdash; Multa 10.001&#8211;100.000 &euro; &middot; Prescr. 3 a&#241;os</th>"
    + "</tr></thead><tbody>"
    + "<tr><td style='padding:6px 8px;border:1px solid var(--border)'>"
    + "54.1.a) Participar en actividades contrarias a la seguridad nacional o que perjudiquen relaciones con otros pa&#237;ses.<br>"
    + "54.1.b) Introducci&#243;n ilegal en territorio espa&#241;ol de personas extranjeras eludiendo controles fronterizos (favorecimiento de inmigraci&#243;n ilegal). Comiso de veh&#237;culos/embarcaciones.<br>"
    + "54.1.c) Promoci&#243;n o favorecimiento de inmigaci&#243;n clandestina con &#225;nimo de lucro.<br>"
    + "54.1.e) Realizar conductas de discriminaci&#243;n por origen racial, &#233;tnico, nacional, religi&#243;n... con repercusi&#243;n econ&#243;mica o laboral grave.<br>"
    + "54.2.a) Reincidencia en infracciones graves cuando en un a&#241;o anterior se haya sancionado por dos graves de la misma naturaleza.<br>"
    + "54.2.b) El transporte de extranjeros sin comprobar validez de documentos y visados (responsable del transporte)."
    + "</td></tr></tbody></table>"

    + "<table style='width:100%;border-collapse:collapse;font-size:12px;margin-bottom:.5rem'>"
    + "<thead><tr>"
    + "<th style='padding:6px 8px;border:1px solid var(--border);background:#fdf3d8;color:var(--warn);text-align:left;font-size:10px'>&#128993; GRAVES (art. 53) &mdash; Multa 501&#8211;10.000 &euro; o expulsi&#243;n &middot; Prescr. 2 a&#241;os</th>"
    + "</tr></thead><tbody>"
    + "<tr><td style='padding:6px 8px;border:1px solid var(--border)'>"
    + "53.1.a) Encontrarse irregularmente en territorio espa&#241;ol por carecer de autorizaci&#243;n de estancia o residencia en vigor.<br>"
    + "53.1.c) Incurrir en ocultaci&#243;n dolosa o falsedad grave en cambios de nacionalidad, estado civil o domicilio.<br>"
    + "53.1.d) Incumplimiento de las medidas impuestas por seguridad p&#250;blica (presentaci&#243;n peri&#243;dica, alejamiento de fronteras...).<br>"
    + "53.1.e) Comisi&#243;n de tercera infracci&#243;n leve en un a&#241;o.<br>"
    + "53.1.f) Dar trabajo a extranjeros sin autorizaci&#243;n por cuenta ajena (un expediente por cada trabajador).<br>"
    + "53.1.g) Incumplimiento de obligaciones en materia de empadronamiento en t&#233;rminos que impidan o dificulten la determinaci&#243;n de su identidad o domicilio.<br>"
    + "53.1.h) Encontrarse trabajando sin autorizaci&#243;n de trabajo en ocupaci&#243;n/sector/&#225;mbito distinto al autorizado.<br>"
    + "53.1.i) Incumplimiento de las obligaciones de los menores extranjeros no acompa&#241;ados o de sus representantes."
    + "</td></tr></tbody></table>"

    + "<table style='width:100%;border-collapse:collapse;font-size:12px;margin-bottom:.8rem'>"
    + "<thead><tr>"
    + "<th style='padding:6px 8px;border:1px solid var(--border);background:#e0f4ea;color:var(--ok);text-align:left;font-size:10px'>&#128994; LEVES (art. 52) &mdash; Multa hasta 500 &euro; &middot; Prescr. 6 meses</th>"
    + "</tr></thead><tbody>"
    + "<tr><td style='padding:6px 8px;border:1px solid var(--border)'>"
    + "52.a) No dar de alta en el padr&#243;n municipal o no comunicar cambio de domicilio en plazo.<br>"
    + "52.b) Retraso hasta 3 meses en solicitud de renovaci&#243;n de autorizaciones caducadas.<br>"
    + "52.f) Encontrarse trabajando por cuenta propia sin autorizaci&#243;n, teniendo autorizaci&#243;n de residencia temporal."
    + "</td></tr></tbody></table>"

    + "<h3>Art. 57 &#8212; Expulsi&#243;n: cu&#225;ndo procede</h3>"
    + TBL
    + tr("Infracciones muy graves", "Cuando el infractor sea extranjero y cometa alguna de las tipificadas como MUY GRAVE (art. 54), podr&#225; sustituirse la multa por la <strong>expulsi&#243;n</strong>.")
    + tr("Infracciones graves cualificadas", "Tambi&#233;n procede expulsi&#243;n (en lugar de multa) por infracciones graves de los apartados <strong>a), b), c), d) y f)</strong> del art. 53.1 (estancia irregular, falsedad, incumplimiento medidas, reincidencia, empleo irregular).")
    + tr("Condena penal &gt;1 a&#241;o (art. 89 CP)", "Sustituci&#243;n de pena privativa de libertad por expulsi&#243;n. Si la pena es &gt;5 a&#241;os: expulsi&#243;n tras cumplir los 2/3. Prohibici&#243;n de retorno: 5&#8211;10 a&#241;os.")
    + tr("Prohibici&#243;n de reentrada", "La expulsi&#243;n conlleva prohibici&#243;n de entrada de <strong>5 a&#241;os como m&#237;nimo</strong> (hasta 10). El regreso antes de plazo: delito art. 318 bis CP + cumplimiento del tiempo pendiente.")
    + TBE

    + "<h3 style='margin-top:.8rem'>Art. 61 &#8212; Medidas cautelares (no son detenci&#243;n penal)</h3>"
    + TBL
    + tr("a) Presentaci&#243;n peri&#243;dica", "Obligaci&#243;n de comparecer ante la autoridad competente en los plazos fijados.")
    + tr("b) Residencia obligatoria", "Fijaci&#243;n del lugar donde debe residir mientras se tramita el expediente.")
    + tr("c) Retirada del pasaporte", "Se entrega al interesado un resguardo acreditativo. <strong>La polic&#237;a custodia el documento</strong>.")
    + tr("<strong style='color:var(--danger)'>d) Detenci&#243;n cautelar</strong>", "<strong>M&#225;ximo 72 horas</strong> previas a la solicitud de internamiento en CIE. No es detenci&#243;n penal. Requiere incoaci&#243;n de expediente sancionador con propuesta de expulsi&#243;n.")
    + TBE

    + "<h3 style='margin-top:.8rem'>Art. 62 &#8212; Internamiento en CIE</h3>"
    + TBL
    + tr("Autorizaci&#243;n judicial", "El internamiento requiere <strong>autorizaci&#243;n del Juez de Instrucci&#243;n</strong> competente. Se solicita en las primeras 72h de detenci&#243;n cautelar.")
    + tr("Plazo m&#225;ximo", "<strong>60 d&#237;as</strong>. Transcurrido ese plazo sin ejecutarse la expulsi&#243;n: libertad inmediata.")
    + tr("Supuestos habilitantes", "Extranjero con expediente de expulsi&#243;n en tramitaci&#243;n + riesgo de fuga o que su libertad comprometa la expulsi&#243;n.")
    + tr("Derechos en CIE (art. 62 bis)", "Asistencia letrada gratuita, int&#233;rprete, comunicaci&#243;n con familiares y consulado, asistencia m&#233;dica, no uso de uniforme penitenciario. El CIE no es un centro penitenciario.")
    + TBE

    + "<div style='margin-top:.8rem;padding:.6rem .8rem;background:var(--surface2);border:1px solid var(--border);border-radius:4px;font-size:11px'>"
    + "<strong style='color:var(--danger)'>&#9888; Clave:</strong> La irregularidad documental (art. 53.1.a) es infracci&#243;n <strong>administrativa</strong>, no penal. No habilita por s&#237; sola a la detenci&#243;n penal. La detenci&#243;n cautelar del art. 61.d requiere expediente de expulsi&#243;n incoado. &nbsp;|&nbsp; <a href='https://www.boe.es/buscar/act.php?id=BOE-A-2000-544' target='_blank' style='color:var(--accent2)'>BOE &#8212; LO 4/2000 (texto consolidado)</a>"
    + "</div>",
  deporte: "<h3>Ley 10/1990 &#8212; Ley del Deporte</h3><p style='color:var(--muted)'>Contenido en desarrollo. Pr&#243;ximamente.</p>",
  penitenciaria: "<h3>LO 1/1979 &#8212; Ley Penitenciaria</h3><p style='color:var(--muted)'>Contenido en desarrollo. Pr&#243;ximamente.</p>",
  segpriv: "<h3>Ley 23/1992 &#8212; Seguridad Privada</h3><p style='color:var(--muted)'>Contenido en desarrollo. Pr&#243;ximamente.</p>"
};
