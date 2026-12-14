// ── LECRIM ────────────────────────────────────────────────────────
var lecrimData = {
  intro: "<h3>LECrim & ISES 10/2025 — Estructura</h3>"
    + "<p>La Ley de Enjuiciamiento Criminal (Real Decreto de 14 de septiembre de 1882, actualizada) es la norma procesal penal que regula la actuación de FFCCS desde la noticia del delito hasta la entrega a la autoridad judicial.</p>"
    + "<p style=\"margin-top:.6rem\">La ISES 10/2025 (Instrucción de la Secretaria de Estado de Seguridad, 15 de septiembre de 2025) actualiza el Procedimiento Integral de la Detención Policíal, integrando jurisprudencia del TC y TS y recomendaciones del Defensor del Pueblo y la FGE. Deroga la ISES 1/2024.</p>"
    + "<p style=\"margin-top:.6rem;color:var(--accent2)\">Materias de interes policíal:</p>"
    + "<p>Policía Judicial (282-298) · Detención (489-501) · Derechos del detenido (520) · Entrada y registro (545-578) · Intervención de comunicaciónes (579-588) · Juicio rápido (795-803) · Proc. abreviado (757-794) · Delito leve (962-977)</p>"
    + ref("ref-lecrim"),

  procedimientos: "<h3>Tipos de procedimiento penal (LECrim)</h3>"
    + "<p style='margin-bottom:.6rem;font-size:12px'>El tipo de procedimiento lo determina el Juez seg&uacute;n la pena del delito. La PJ no lo elige, pero debe conocerlo para actuar correctamente (detener/citar, juzgado de destino, urgencia del atestado). Fuentes: arts. 14, 757, 795, 962 LECrim &middot; LO 1/2015 &middot; LO 1/2025.</p>"
    + "<table style='width:100%;border-collapse:collapse;font-size:12px;margin-bottom:.8rem'>"
    + "<thead><tr>"
    + "<th style='padding:7px 8px;border:1px solid var(--border);background:var(--surface2);font-size:10px;color:var(--muted);text-transform:uppercase'>Procedimiento</th>"
    + "<th style='padding:7px 8px;border:1px solid var(--border);background:var(--surface2);font-size:10px;color:var(--muted);text-transform:uppercase'>Base legal</th>"
    + "<th style='padding:7px 8px;border:1px solid var(--border);background:var(--surface2);font-size:10px;color:var(--muted);text-transform:uppercase'>&Aacute;mbito — pena</th>"
    + "<th style='padding:7px 8px;border:1px solid var(--border);background:var(--surface2);font-size:10px;color:var(--muted);text-transform:uppercase'>&Oacute;rgano competente</th>"
    + "<th style='padding:7px 8px;border:1px solid var(--border);background:var(--surface2);font-size:10px;color:var(--muted);text-transform:uppercase'>Actuaci&oacute;n PJ clave</th>"
    + "</tr></thead><tbody>"
    + "<tr style='background:#fde8e8'><td style='padding:7px 8px;border:1px solid var(--border);font-weight:700;color:var(--danger)'>&#128308; ORDINARIO</td>"
    + "<td style='padding:7px 8px;border:1px solid var(--border);font-size:11px'>Arts. 259&ndash;649 LECrim</td>"
    + "<td style='padding:7px 8px;border:1px solid var(--border);font-size:11px'>Delitos <strong>graves</strong>: pena privativa de libertad <strong>&gt;5 a&ntilde;os</strong></td>"
    + "<td style='padding:7px 8px;border:1px solid var(--border);font-size:11px'>Instrucci&oacute;n: JI &middot; Juicio oral: <strong>Audiencia Provincial</strong> o <strong>Audiencia Nacional</strong> (terrorismo, crimen organizado)</td>"
    + "<td style='padding:7px 8px;border:1px solid var(--border);font-size:11px'>Atestado al JI. Detenido en 72h. Toda prueba requiere autorizaci&oacute;n judicial. Instrucci&oacute;n larga.</td></tr>"
    + "<tr style='background:#fdf3d8'><td style='padding:7px 8px;border:1px solid var(--border);font-weight:700;color:var(--warn)'>&#128993; ABREVIADO</td>"
    + "<td style='padding:7px 8px;border:1px solid var(--border);font-size:11px'>Arts. 757&ndash;803 LECrim</td>"
    + "<td style='padding:7px 8px;border:1px solid var(--border);font-size:11px'>Pena privativa de libertad <strong>3 meses&ndash;5 a&ntilde;os</strong>, o cualquier otra pena de distinta naturaleza superior a 6 meses (art. 757 LECrim)</td>"
    + "<td style='padding:7px 8px;border:1px solid var(--border);font-size:11px'>Instrucci&oacute;n: JI &middot; Juicio oral: <strong>Juzgado de lo Penal</strong> (pena &le;5 a&ntilde;os) o <strong>AP</strong> (pena &gt;5 a&ntilde;os por acumulaci&oacute;n)</td>"
    + "<td style='padding:7px 8px;border:1px solid var(--border);font-size:11px'>Atestado al JI de guardia. Diligencias urgentes PJ (art. 770). Plazo: 72h. Instrucci&oacute;n m&aacute;s &aacute;gil.</td></tr>"
    + "<tr style='background:#e8eef8'><td style='padding:7px 8px;border:1px solid var(--border);font-weight:700;color:var(--accent)'>&#9889; JUICIO R&Aacute;PIDO</td>"
    + "<td style='padding:7px 8px;border:1px solid var(--border);font-size:11px'>Arts. 795&ndash;803 LECrim (Ley 38/2002 + LO 1/2025)</td>"
    + "<td style='padding:7px 8px;border:1px solid var(--border);font-size:11px'>Delitos menos graves <strong>&le;5 a&ntilde;os</strong> + flagrancia o autor conocido + instrucci&oacute;n sencilla. LO 1/2025: a&ntilde;ade allanamiento (202 CP) y usurpaci&oacute;n (245 CP)</td>"
    + "<td style='padding:7px 8px;border:1px solid var(--border);font-size:11px'><strong>Juzgado de Guardia</strong> (fase inicial). Juicio oral: <strong>Juzgado de lo Penal</strong>. Conformidad posible en el propio Juzgado de Guardia (art. 801)</td>"
    + "<td style='padding:7px 8px;border:1px solid var(--border);font-size:11px'>Atestado e imputado al Juzgado de Guardia de forma inmediata. PJ practica diligencias in situ. Si conformidad: sentencia en horas.</td></tr>"
    + "<tr style='background:#e0f4ea'><td style='padding:7px 8px;border:1px solid var(--border);font-weight:700;color:var(--ok)'>&#128994; DELITO LEVE</td>"
    + "<td style='padding:7px 8px;border:1px solid var(--border);font-size:11px'>Arts. 962&ndash;977 LECrim (LO 1/2015)</td>"
    + "<td style='padding:7px 8px;border:1px solid var(--border);font-size:11px'>Delitos leves: pena de multa o privativa de libertad <strong>&le;3 meses</strong>. Sustituye a las antiguas faltas (derogadas LO 1/2015)</td>"
    + "<td style='padding:7px 8px;border:1px solid var(--border);font-size:11px'><strong>Juzgado de Instrucci&oacute;n</strong>. Si es flagrante (lesi&oacute;n leve, hurto flagrante, amenaza leve, coacci&oacute;n leve, injuria): juicio inmediato ante <strong>Juzgado de Guardia</strong> (art. 962 LECrim)</td>"
    + "<td style='padding:7px 8px;border:1px solid var(--border);font-size:11px'><strong>NO detenci&oacute;n</strong> salvo sin domicilio o no presta fianza (art. 495 LECrim). Citar. Atestado al JI.</td></tr>"
    + "<tr style='background:var(--surface2)'><td style='padding:7px 8px;border:1px solid var(--border);font-weight:700;color:var(--muted)'>&#9878; JURADO</td>"
    + "<td style='padding:7px 8px;border:1px solid var(--border);font-size:11px'>LO 5/1995 LOTJ &middot; art. 1 LOTJ</td>"
    + "<td style='padding:7px 8px;border:1px solid var(--border);font-size:11px'>Cat&aacute;logo tasado: homicidio (138-140), allanamiento (202), cohecho, tr&aacute;fico influencias, malversaci&oacute;n, fraudes, delitos contra el honor</td>"
    + "<td style='padding:7px 8px;border:1px solid var(--border);font-size:11px'>Instrucci&oacute;n: Magistrado-Presidente (JPI designado) &middot; Juicio: <strong>Audiencia Provincial</strong> con 9 jurados populares</td>"
    + "<td style='padding:7px 8px;border:1px solid var(--border);font-size:11px'>Igual que ordinario. Atestado al JI designado. <strong>Atenci&oacute;n:</strong> allanamiento (202 CP) puede ser juicio r&aacute;pido O jurado seg&uacute;n requisitos LO 1/2025 &mdash; conflicto pendiente.</td></tr>"
    + "</tbody></table>"
    + "<div style='margin-top:.5rem;padding:.6rem .8rem;background:var(--surface2);border:1px solid var(--border);border-radius:4px;font-size:11px'>"
    + "<strong style='color:var(--accent)'>Regla pr&aacute;ctica:</strong> La PJ no elige el procedimiento &mdash; lo determina el Juez. La PJ identifica el tipo de delito, act&uacute;a en consecuencia (detener/citar) y remite el atestado al juzgado competente. En duda entre abreviado y r&aacute;pido: al Juzgado de Guardia."
    + "</div>",

  policía: "<h3>Policía Judicial (Arts. 282-298 LECrim)</h3>" + TBL
    + tr("Art. 282","Funcion esencial de la PJ: averiguar delitos públicos, practicar diligencias para comprobarlos, descubrir delincuentes y recoger efectos e instrumentos del delito con peligro de desaparicion, poniendolos a disposición de la Autoridad Judicial.")
    + tr("Art. 283","Composicion de la Policía Judicial: todos los miembros de FFCCS tienen obligación de auxiliar a la justicia. Unidades específicas de PJ para delitos de especial gravedad.")
    + tr("Art. 284","Cuando tengan noticia de un delito, se presentaran inmediatamente en el lugar, practicando las primeras diligencias de prevención y custodia y consignando en el atestado las manifestaciones de testigos y sospechosos.")
    + tr("Art. 285","La PJ pondra en conocimiento de la Autoridad Judicial o del Ministerio Fiscal todas las actuaciónes que practique.")
    + tr("Art. 286","Cuando el Juez o el Fiscal se hagan cargo de la investigación, la PJ cesa en sus diligencias y les entrega el resultado.")
    + tr("Art. 287","El Fiscal puede ordenar a la PJ la practica de diligencias durante la instrucción.")
    + tr("Art. 292","El atestado se redactara dando fe de las diligencias practicadas, reproduciendo exactamente las declaraciónes e informes recibidos y consignando todas las circunstancias del delito.")
    + tr("Art. 293","El Jefe de la dependencia remitira el atestado al Juez de Instrucción competente, poniendo a su disposición al detenido y efectos del delito.")
    + tr("Art. 294","El Ministerio Fiscal puede pedir al Juez ampliación de las diligencias o que se encargue directamente de la instrucción.")
    + tr("Art. 295","La PJ queda a las ordenes del Juez durante la instrucción, sin perjuicio de sus funciones preventivas propias.")
    + tr("Art. 296","El Juez podra recabar de las autoridades administrativas los datos que consten en sus registros y bases de datos.")
    + tr("Art. 297","Las declaraciónes de la PJ consignadas en el atestado tendran el valor de denuncia. Las diligencias periciales de la PJ podran ser valoradas como prueba documental. El atestado no tiene por si solo valor de prueba plena.")
    + tr("Art. 298","El atestado se remitira directamente al Juez competente si hay detenido. En caso contrario podra remitirse al dia siguiente.")
    + TBE + ref("ref-lecrim"),

  detención: "<h3>Detención (Arts. 489-501 LECrim) <span class=\"ises-badge\">ISES 10/2025</span></h3>"
    + "<p style=\"margin-bottom:.6rem;color:var(--accent2)\">Marco legal: Art. 17 CE · Arts. 489-501 y 520 LECrim · ISES 10/2025</p>"
    + TBL
    + tr("Art. 489","Toda persona constituida en autoridad o agente de la misma que tenga conocimiento de que se va a cometer o se esta cometiendo un delito tiene OBLIGACION de detener al delincuente.")
    + tr("Art. 490","Cualquier persona puede detener al delincuente en los siguientes casos: 1) delincuente in fraganti; 2) fugado de establecimiento penal; 3) fugado al ser conducido; 4) con auto de prision dictado; 5) procesado en rebeldía.")
    + tr("Art. 491","El particular que detuviere a un presunto delincuente debe ponerlo a disposición de la autoridad o sus agentes inmediatamente.")
    + tr("Art. 492","La Autoridad o agente de policía judicial TENDRA LA OBLIGACION de detener: 1) al que intente cometer delito en el momento de ir a cometerlo; 2) al delincuente in fraganti; 3) al fugado; 4) al procesado o condenado en rebeldía; 5) al que no tenga domicilio conocido o no preste fianza bastante.")
    + tr("Art. 493","La Autoridad o agente PODRA detener al procesado por delito que tenga senalada pena superior a la de prision correccional.")
    + tr("Art. 494","La persona detenida sera puesta a disposición del Juez o Tribunal competente dentro de las 24 horas siguientes a la detención, ampliable a 72 horas en total.")
    + tr("Art. 495","No podra detenerse sin mandato judicial por simples faltas, salvo que el presunto reo no tuviese domicilio conocido o no diese fianza bastante.")
    + tr("Art. 496","El agente que detenga a una persona debera entregarla con las diligencias practicadas al Juez mas próximo al lugar donde se efectuo la detención.")
    + tr("Art. 497","El Juez o Tribunal ante quien se presentara al detenido incoara diligencias, tomara declaración y dictara auto de prision o libertad en las 72 horas.")
    + tr("Art. 498","Si el Juez instructor no fuese el competente, dara cuenta inmediata al que lo sea, quien acordara lo procedente.")
    + tr("Art. 499","La persona detenida sera puesta en libertad si no se confirma el delito o no es el culpable.")
    + tr("Art. 500","La detención no durara mas tiempo que el estrictamente necesario para los fines investigadores y nunca mas de 72 horas.")
    + tr("Art. 501","Se exceptuan de los plazos generales los detenidos por terrorismo, cuya detención puede prorrogarse 48 horas adicionales con autorización judicial motivada.")
    + TBE
    + "<h3 style=\"margin-top:1rem\">ISES 10/2025 — Procedimiento Integral de Detención</h3>"
    + "<p style=\"margin-bottom:.5rem\">Públicada el 15/09/2025 por la Secretaria de Estado de Seguridad (Ana Maria Calvo Sastre). Deroga la ISES 1/2024. Aplicable a CNP y GC.</p>"
    + TBL
    + tr("Sec. 1 — Finalidad","Regula las actuaciónes de las FCSE desde el inicio de la privación de libertad hasta el cese definitivo de la custodia. La detención debe practicarse en la forma que menos perjudique a la persona en su persona, reputacion y patrimonio (LECrim).")
    + tr("Sec. 2 — Oportunidad","Valorar momento, lugar e interes de la investigación, peligrosidad y urgencia. Evitar vulnerar honor, intimidad, imagen y protección de datos. Evitar detener en lugares públicos concurridos o en el trabajo, salvo riesgo de fuga o urgencia. Personal no uniformado debe identificarse claramente. Personas con intoxicacion o trastorno mental: garantizar asistencia sanitaria urgente.")
    + tr("Sec. 3 — Empleo de la fuerza","Principios: OPORTUNIDAD (necesidad de recurrir a la fuerza), CONGRUENCIA (medio mas idoneo) y PROPORCIONALIDAD (intensidad minima necesaria). Orden de medios de menos a mas lesivo: tecnicas manuales, defensa, spray, DIE, arma de fuego (ultimo recurso). El arma de fuego solo si riesgo grave e inminente para la vida. Disparar a zonas no vitales si posible.")
    + tr("Sec. 4 — Inmovilizacion y grilletes","Registro personal inmediato tras la detención. Grilletes con maños en la espalda como regla general. Valorar no ponerlos en menores, mujeres gestantes, personas con limitaciones fisicas o cuando preserve la discrecion. Nunca causar sufrimientos innecesarios.")
    + tr("<strong style=\"color:var(--danger)\">Sec. 5 — Duracion CLAVE</strong>","<strong>Máximo 72 horas</strong> desde el momento de la detención (no desde la entrada en dependencias). Puesta en libertad o a disposición judicial dentro de ese plazo. <strong>Terrorismo: +48 horas adicionales</strong> con autorización judicial expresa solicitada en las primeras 48h y resuelta en las 24h siguientes.")
    + tr("Sec. 6 — Derechos (Art. 520 LECrim)","Informar INMEDIATAMENTE de derechos, hechos atribuidos y razones de la privación. En lenguaje comprensible (lectura facil, pictogramas, braille, lengua de signos, intérprete). Derechos: silencio, no declarar contra si mismo, acceso a abogado, médico, comunicar la detención, habeas corpus, acceso a elementos esenciales del atestado.")
    + tr("Sec. 7 — Identificación y reseña","Reseña decadactilar obligatoria. Reseña genetica: solo si hay autorización legal (delitos graves). Fotografia y filiacion. Datos registrados en el sistema informatico ACUDE.")
    + tr("Sec. 8 — Estancia en dependencias","Area de Custodia de Detenidos (ACUDE). Separacion de detenidos por sexo, edad y peligrosidad. Informar al ingreso de normas de la celda. Garantizar alimentacion, descanso, asistencia médica y comunicación con familiar o abogado. Formulario de ingreso (Apendice II). Medidas singulares para personas vulnerables o con riesgo de autolesion.")
    + tr("Sec. 9 — Registros personales","Registro con desnudo integral: solo cuando sea necesario, con presencia de agente del mismo sexo, en lugar reservado, dejando constancia escrita.")
    + tr("Sec. 10 — Detenciónes especiales","Extranjeros: comunicar al consulado. Menores: comunicar a progenitores o tutores y al Ministerio Fiscal inmediatamente. FCSE y penitenciarios: comunicar al mando correspondiente. Militares: coordinacion con autoridad militar. Diplomaticos: inmunidad diplomatica (verificar listas). Incomunicados: autorización judicial, medidas adicionales.")
    + tr("Sec. 11 — Traslados","Vehiculo adecuado, sin exposicion pública innecesaria. Traslados de menores con precauciones especiales. Siempre dos agentes como mínimo.")
    + tr("Sec. 12 — Seguimiento y control","Libro de registro y custodia de detenidos (electrónico, sistema ACUDE). Extracto mensual al Ministerio Fiscal. Constancia de todas las incidencias.")
    + tr("Sec. 13 — Otras medidas deambulatorias","Conducción a dependencias para identificación (art. 16 LOSC): máximo 6 horas, libro-registro, volante acreditativo. No es detención. Menores en situación de riesgo.")
    + tr("Sec. 14-15","Formacion periódica obligatoria para personal FCSE. Protección de datos segun LO 7/2021.")
    + TBE + ref("ref-lecrim"),

  derechos: "<h3>Derechos del detenido (Art. 520 LECrim)</h3>"
    + "<p style=\"margin-bottom:.6rem\">El art. 520 es el eje central de los derechos de la persona detenida. Toda la actuación policíal posterior a la detención gira en torno a su cumplimiento.</p>"
    + TBL
    + tr("520.1","La detención y la prision provisional debera practicarse en la forma que menos perjudique al detenido en su persona, reputacion y patrimonio.")
    + tr("<strong style=\"color:var(--danger)\">520.2 CLAVE</strong>","<strong>Derechos que se informan INMEDIATAMENTE:</strong><br>a) Derecho a guardar silencio y a no declarar contra si mismo<br>b) Derecho a no confesarse culpable<br>c) Derecho a designar abogado y a solicitar su presencia en las diligencias<br>d) Derecho a acceder a los elementos esenciales de las actuaciónes para impugnar la legalidad de la detención<br>e) Derecho a ser asistido gratuitamente por intérprete<br>f) Derecho a que se ponga en conocimiento del familiar o persona que desee la detención, su lugar de custodia y cualquier cambio<br>g) Derecho a ser asistido por médico<br>h) Derecho a habeas corpus")
    + tr("520.3","Si el detenido es menor de edad o persona con discapacidad necesitada de especial protección, la informacion de derechos se comunicara inmediatamente a sus representantes legales.")
    + tr("520.4","La asistencia del abogado consistira en: 1) solicitar informacion sobre las circunstancias de la detención; 2) intervenir en las diligencias de declaración del detenido; 3) entrevistarse reservadamente con el detenido.")
    + tr("520.5","Si el detenido no designa abogado, se le nombrara de oficio. El abogado de oficio debe comparecer en el plazo máximo de 3 horas desde la notificación.")
    + tr("520.6","Derecho a comunicación: el detenido podra comunicarse con sus familiares o la persona que desee. Si hay riesgo para la investigación, se puede aplazar hasta 8 horas.")
    + tr("520.7","Incomunicación: solo por autorización judicial motivada. Plazo máximo: 5 dias (10 dias en terrorismo). Durante la incomunicación, el abogado es de oficio.")
    + tr("520.8","Declaración: el detenido puede declarar o no. Si declara, el abogado estara presente. Las declaraciónes se documentan en el atestado.")
    + TBE + ref("ref-lecrim"),

  habeas: "<h3>Habeas Corpus (LO 6/1984 y Art. 17.4 CE)</h3>"
    + "<p style=\"margin-bottom:.6rem\">Procedimiento judicial urgente para controlar la legalidad de cualquier detención. Regulado en la LO 6/1984, de 24 de mayo.</p>"
    + TBL
    + tr("Legitimados","El detenido, su conyuge o pareja, ascendientes, descendientes, hermaños; representantes legales de menores e incapaces; el Ministerio Fiscal; el Defensor del Pueblo; el abogado del detenido; el propio Juez de oficio.")
    + tr("Competencia","Juez de Instrucción del lugar donde se encuentre el detenido. En delitos de terrorismo: Juzgado Central de Instrucción.")
    + tr("Procedimiento","El responsable policíal, al recibir la solicitud, la notifica SIN DEMORA al Juez competente. El Juez puede recabar informacion y personarse. Resuelve en 24 horas.")
    + tr("Efectos","Si el Juez estima la ilegalidad de la detención: ordena la puesta en libertad inmediata o la puesta a disposición del Juez competente.")
    + tr("Obligación policíal","Informar al detenido de su derecho al habeas corpus y proporcionarle el impreso de solicitud. Tramitarlo con prioridad absoluta.")
    + TBE + ref("ref-lecrim"),

  entrada: "<h3>Entrada y registro en domicilio (Arts. 545-578 LECrim)</h3>" + TBL
    + tr("Art. 545","El Juez o Tribunal que conociere de la causa podra ordenar la entrada y registro en cualquier edificio o lugar cerrado, nave o embarcacion. Los agentes de PJ podran proceder de propia autoridad en los casos establecidos en la Ley.")
    + tr("Art. 546","Para entrar en el domicilio de un particular o edificio que no sea de uso público se necesita el consentimiento del titular o autorización judicial.")
    + tr("Art. 547","La entrada sin mandamiento judicial es licita en caso de FLAGRANTE DELITO.")
    + tr("Art. 550","El Juez o Tribunal decretara la entrada y registro siempre que haya indicios de encontrar en el domicilio efectos o instrumentos del delito o al delincuente.")
    + tr("Art. 551","La autorización judicial de entrada debe estar motivada e indicar el domicilio, el motivo y si se autoriza la apertura forzosa.")
    + tr("Art. 552","El registro se practicara siempre en presencia del interesado o familiar. Si no se encuentra, se suspende o se realiza con presencia de testigos.")
    + tr("Art. 553","Los agentes de PJ podran proceder de propia autoridad a la entrada y registro en caso de flagrancia, para evitar la desaparicion de pruebas o cuando el delincuente haya penetrado en el domicilio huyendo.")
    + tr("Art. 558","La diligencia de entrada y registro se llevara a cabo de dia (entre 6 y 21 horas) salvo urgencia.")
    + tr("Art. 559","Todas las diligencias de registro se documentaran en acta, que firmara el interesado. Si se niega, constancia expresa.")
    + tr("Art. 566","Registro de libros y papeles del reo: el Juez podra examinar los papeles y efectos del procesado cuando haya indicios de que pueden aclarar el delito.")
    + tr("Art. 570","Registro en lugares públicos: posadas, casas de viajeros, tabernas. Se practicara por la Autoridad gubernativa o sus agentes cuando haya motivo fundado.")
    + tr("Arts. 571-578","Registro de buques y aeronaves mercantes. Requiere mandamiento judicial salvo flagrante delito o autorización del capitan.")
    + TBE + ref("ref-lecrim"),

  comunicaciónes: "<h3>Intervención de comunicaciónes (Arts. 579-588 LECrim)</h3>"
    + "<p style=\"margin-bottom:.5rem;color:var(--danger)\">Requiere siempre autorización judicial previa. Nula sin auto motivado.</p>"
    + TBL
    + tr("Art. 579","El Juez puede acordar la observacion de comunicaciónes postales, telegraficas o telefonicas del procesado si hay indicios de que obtendra el descubrimiento o comprobacion de algun hecho relevante para la causa.")
    + tr("Art. 579 bis","Hallazgo casual: si durante la intervención se descubren hechos delictivos distintos al investigado, se dara conocimiento inmediato al Juez para que decida sobre la procedencia de la investigación.")
    + tr("Art. 588 bis a","Principios que rigen toda medida de investigación tecnologica: especialidad, idoneidad, excepcionalidad, necesidad y proporcionalidad.")
    + tr("Art. 588 bis b","El auto judicial de autorización debe incluir: el hecho investigado, los indicios, la identidad del afectado, la extension de la medida, la duracion y la forma de ejecución.")
    + tr("Art. 588 bis c","Duracion maxima: 3 meses, prorrogables hasta un máximo de 18 meses. Cada prorroga debe ser autorizada judicialmente.")
    + tr("Art. 588 bis d","Control judicial: el Juez puede en cualquier momento requerir informacion sobre la ejecución y acordar el cese.")
    + tr("Art. 588 ter","Intervención de comunicaciónes telefonicas y telemáticas: específicaciones sobre número, terminal, IMEI, IP. Obligación de los operadores de colaborar.")
    + tr("Art. 588 quater","Captacion y grabacion de comunicaciónes orales mediante dispositivos electrónicos (escuchas en lugares privados): autorización judicial, duracion maxima 3 meses.")
    + tr("Art. 588 quinquies","Utilizacion de dispositivos tecnicos de seguimiento y localizacion (GPS): autorización judicial, duracion maxima 3 meses.")
    + tr("Art. 588 sexies","Registro remoto de equipos informaticos (hackeo legal): solo para delitos graves catalogados, duracion maxima 1 mes prorrogable.")
    + TBE + ref("ref-lecrim"),

  atestado: "<h3>El atestado policíal (Arts. 292-298 LECrim)</h3>"
    + "<p style=\"margin-bottom:.5rem\">El atestado es el documento en el que la PJ hace constar todas las diligencias practicadas.</p>"
    + TBL
    + tr("Art. 292","Forma: se redactara dando fe de las diligencias practicadas, reproduciendo exactamente las declaraciónes e informes recibidos, describiendo minuciosamente las circunstancias del delito.")
    + tr("Art. 293","Remision: el Jefe de la dependencia lo remite al Juez competente, poniendo a disposición al detenido y los efectos del delito.")
    + tr("Art. 297","Valor probatorio: las declaraciónes de la PJ tendran el VALOR DE DENUNCIA. Las diligencias periciales podran ser valoradas como prueba documental. El atestado por si solo NO tiene valor de prueba plena (requiere ratificacion en juicio).") 
    + tr("Art. 298","Remision directa al Juez si hay detenido. Si no hay detenido: remision al dia siguiente habil.")
    + tr("Contenido mínimo","1) Identificación de los agentes actuantes. 2) Lugar, fecha y hora de los hechos. 3) Descripcion del hecho delictivo. 4) Datos del detenido/investigado. 5) Testigos. 6) Diligencias practicadas. 7) Efectos e instrumentos aprehendidos. 8) Incidencias durante la detención. 9) Diligencia de derechos. 10) Resultado del cacheo y registro.")
    + tr("LOSC Art. 52","Las declaraciónes de los agentes sobre hechos denunciados, formalizadas en el atestado, tienen VALOR PROBATORIO en el procedimiento administrativo sancionador, sin perjuicio de las pruebas que aporte el administrado.")
    + TBE + ref("ref-lecrim"),

  diligencias: "<h3>Diligencias urgentes de la PJ (Arts. 770-797 LECrim) <span class=\"ises-badge\">LO 1/2025</span></h3>"
    + "<p style=\"margin-bottom:.5rem\">Marco de actuaci&oacute;n policial en los primeros momentos tras conocer un delito. LO 1/2025 (3/4/2025) refuerza protecci&oacute;n a v&iacute;ctimas y limita denuncia telem&aacute;tica.</p>"
    + TBL
    + tr("Art. 266 <span class=\"badge badge-warn\">LO 1/2025</span>", "<strong>Denuncia telem&aacute;tica LIMITADA.</strong> No se puede denunciar por v&iacute;a telem&aacute;tica cuando: hay violencia o intimidaci&oacute;n · el autor es conocido · existen testigos · el denunciante es menor de edad · el delito es flagrante · los hechos son de naturaleza violenta o sexual. En estos casos: <strong>denuncia presencial obligatoria.</strong>")
    + tr("Art. 770", "En los delitos flagrantes y en las 72 horas siguientes, la PJ deber&aacute; practicar: 1) acta del estado de personas, cosas y lugar; 2) manifestaciones del denunciante y testigos; 3) protecci&oacute;n de vestigios y pruebas; 4) identificaci&oacute;n de testigos; 5) informar al detenido de sus derechos (art. 520 LECrim).")
    + tr("Art. 771 <span class=\"badge badge-warn\">LO 1/2025</span>", "La PJ informar&aacute; a las v&iacute;ctimas de sus derechos y facilitarles el ejercicio de acciones legales. <strong>LO 1/2025:</strong> refuerza esta obligaci&oacute;n y establece tramitaci&oacute;n preferente de procedimientos con v&iacute;ctimas menores de edad.")
    + tr("Art. 776 <span class=\"badge badge-warn\">LO 1/2025</span>", "Ofrecimiento de acciones a la v&iacute;ctima. <strong>LO 1/2025:</strong> se evita la reiteraci&oacute;n de tr&aacute;mites y citaciones in&uacute;tiles. El ofrecimiento puede realizarse por el medio m&aacute;s r&aacute;pido posible, incluidos medios electr&oacute;nicos, sin necesidad de comparecencia presencial.")
    + tr("Arts. 785-787", "Audiencia preliminar al juicio oral (procedimiento abreviado). <strong>LO 1/2025:</strong> nuevo art. 787 ter: audiencia previa a v&iacute;ctimas y perjudicados no personados antes de la conformidad, especialmente cuando la v&iacute;ctima est&aacute; en situaci&oacute;n de especial vulnerabilidad.")
    + tr("Art. 988 bis <span class=\"badge badge-warn\">Nuevo LO 1/2025</span>", "Nuevo art. que ordena la fase de ejecuci&oacute;n penal: traslado a las partes condenadas para pronunciarse sobre modalidad de cumplimiento, suspensi&oacute;n, sustituci&oacute;n o aplazamiento.")
    + TBE,

  rápido: "<h3>Juicio r&aacute;pido (Arts. 795-803 LECrim) <span class=\"ises-badge\">LO 1/2025</span></h3>"
    + "<p style=\"margin-bottom:.5rem\">Para delitos con pena no superior a 5 a&ntilde;os de prisi&oacute;n o cualquier otra pena de distinta naturaleza, cuando el delincuente sea detenido o citado. <strong>LO 1/2025 (en vigor 3/4/2025):</strong> a&ntilde;ade allanamiento (art. 202 CP) y usurpaci&oacute;n (art. 245 CP).</p>"
    + TBL
    + tr("Art. 795 (redacci&oacute;n LO 1/2025)", "&#193;mbito: delitos cuya instrucci&oacute;n sea sencilla, cometidos en flagrancia o con autor conocido, con pena no superior a 5 a&ntilde;os. <strong>Novedad LO 1/2025:</strong> se incorporan expresamente delitos de allanamiento de morada (art. 202 CP) y usurpaci&oacute;n de bienes inmuebles (art. 245 CP). Requisitos: detenido o citado + instrucci&oacute;n sencilla. Si no concurren requisitos: remisi&oacute;n al procedimiento ordinario (Circular FGE 1/2025).")
    + tr("Art. 797", "El Juez de Guardia puede dictar sentencia de conformidad en el acto si el investigado acepta la pena solicitada por la acusaci&oacute;n. LO 1/2025 ampl&iacute;a los supuestos de conformidad (art. 655 LECrim): sin restricci&oacute;n de pena m&aacute;xima. El MF debe consultar a la v&iacute;ctima antes de la conformidad en delitos graves.")
    + tr("Art. 800", "Si no hay conformidad: juicio oral ante el Juzgado de lo Penal en el plazo m&aacute;s breve posible. Las diligencias urgentes practicadas por la PJ tienen valor de prueba preconstituida.")
    + tr("Art. 802", "Recursos: apelaci&oacute;n ante la Audiencia Provincial. LO 1/2025: el acusado puede pedir declarar en &uacute;ltimo lugar (art. 701 LECrim).")
    + TBE
    + "<div style=\"margin-top:.6rem;padding:.6rem .8rem;background:#fdf3d8;border:1px solid var(--border);border-radius:4px;font-size:11px\">"
    + "<strong style=\"color:var(--warn)\">&#9888; Atenci&oacute;n allanamiento/usurpaci&oacute;n:</strong> La LO 1/2025 a&ntilde;ade estos delitos al art. 795 LECrim, pero el art. 202 CP sigue siendo competencia del Tribunal del Jurado (LOTJ art. 1). La dualidad no resuelta puede generar conflictos competenciales hasta que se reforme la LOTJ."
    + "</div>",

  abreviado: "<h3>Procedimiento abreviado (Arts. 757-794 LECrim)</h3>"
    + "<p style=\"margin-bottom:.5rem\">Para delitos con pena de prision de hasta 9 años o de cualquier otra pena de distinta naturaleza.</p>"
    + TBL
    + tr("Art. 757","Ámbito: delitos sancionados con pena de prision de hasta 9 años, o con penas de distinta naturaleza sin limite.")
    + tr("Art. 760","La instrucción se denomina 'diligencias previas'. El Juez la inicia de oficio, a instancia del Fiscal o mediante denuncia o atestado policíal.")
    + tr("Art. 762","En las diligencias previas, la PJ podra adoptar las medidas cautelares que sean imprescindibles: detención, entrada y registro con autorización judicial, identificación, etc.")
    + tr("Art. 767","Desde la detención, el investigado tiene derecho a asistencia letrada. El abogado debe comparecer en el plazo máximo de 3 horas.")
    + tr("Art. 768","El detenido en el proc. abreviado tiene los mismos derechos del art. 520 LECrim.")
    + tr("Art. 769","La PJ, en las primeras 72 horas, practica las diligencias de prevención y remite el atestado al Juzgado de guardia.")
    + tr("Art. 770","Diligencias urgentes de la PJ: acta del escenario, declaración del detenido con abogado, identificación de testigos, recogida de pruebas, informe médico forense.")
    + tr("Art. 771","Informacion al investigado de su derecho a designar abogado y de los hechos que se le imputan.")
    + tr("Art. 779","El Juez concluidas las diligencias previas puede: 1) remitir al Juicio oral si hay acusación; 2) sobreseer; 3) transformar en procedimiento ordinario si la pena supera los 9 años.")
    + tr("Arts. 780-793","Fase de preparacion del juicio oral: escrito de acusación del Fiscal, escrito de defensa, senalamiento y celebracion del juicio.")
    + tr("Art. 794","Sentencia: se dicta en el plazo de 5 dias. Recurso de apelacion ante la Audiencia Provincial.")
    + TBE + ref("ref-lecrim"),

  leve: "<h3>Delito leve (Arts. 962-977 LECrim)</h3>"
    + "<p style=\"margin-bottom:.5rem\">Desde la reforma de 2015, las antiguas faltas se reconvierten en delitos leves (pena maxima: multa o arresto de fin de semana). No hay detención salvo casos excepcionales.</p>"
    + TBL
    + tr("Art. 962","Ámbito: delitos leves (pena de multa de hasta 3 meses). El Juez de Instrucción es competente.")
    + tr("Art. 963","La policía cita al denunciado ante el Juzgado de guardia. No hay detención salvo que el denunciado no tenga domicilio conocido o exista peligro de fuga.")
    + tr("Art. 964","Si el denunciado esta presente, el juicio puede celebrarse de inmediato si todas las partes estan disponibles.")
    + tr("Art. 965","Si el denunciado no esta presente, se le cita por escrito para el juicio.")
    + tr("Art. 966","El Fiscal puede no asistir al juicio por delito leve si no afecta al interes público.")
    + tr("Art. 967","El juicio oral para delito leve es oral, público y contradictorio. Las partes se defienden a si mismas, aunque pueden designar abogado.")
    + tr("Art. 971","Sentencia de conformidad posible si el acusado acepta los hechos y la pena.")
    + tr("Arts. 972-977","Ejecución de la sentencia, recursos (apelacion ante Audiencia Provincial) y archivo.")
    + tr("Nota policíal","La actuación policíal en delito leve se limita generalmente a: tomar declaración como denuncia, identificar al denunciado, citar a partes ante el Juzgado y remitir atestado. No hay detención salvo que el denunciado carezca de domicilio conocido.")
    + TBE + ref("ref-lecrim"),

  extranjeros: "<h3>Detención de extranjeros (Art. 520.3 LECrim + LO 4/2000)</h3>" +
    "<p style='margin-bottom:.6rem;font-size:12px'>Marco legal: Art. 520.3 LECrim &middot; Art. 36 Convenio de Viena sobre Relaciones Consulares (1963) &middot; LO 4/2000 (arts. 60-64) &middot; ISES 10/2025 Sec. 10.4 &middot; RD 1155/2024 (Reglamento Extranjeria)</p>" +
    TBL +
    tr("Art. 520.3 LECrim", "Si el detenido es extranjero, se comunica INMEDIATAMENTE al consul de su pais el hecho de la detencion y el lugar de custodia. Se le permite la comunicacion con la autoridad consular. Si tiene dos o mas nacionalidades, el detenido ELIGE con que consulado comunicarse.") +
    tr("Convenio de Viena 1963 Art. 36", "El extranjero debe ser informado SIN DILACION de su derecho a comunicarse con el consulado. Este derecho es automatico e irrenunciable por parte del Estado. El consulado puede enviar a un representante, comunicarse con el detenido y prestarle asistencia. La omision de esta comunicacion puede generar nulidad de actuaciones.") +
    tr("Derecho a interprete", "Si el detenido no habla castellano: interprete gratuito desde el primer momento (art. 520.2.e LECrim). Aplica igualmente a la lectura de derechos, declaracion y todas las diligencias.") +
    tr("Documentacion", "El extranjero en situacion irregular NO puede ser privado de su documentacion salvo investigacion penal judicial (art. 13 LOSC). La irregularidad documental NO justifica por si sola la detencion penal.") +
    tr("Extranjero en situacion irregular (LO 4/2000)", "La detencion administrativa (expediente de expulsion) es distinta de la detencion penal. Maximo 72 horas antes de solicitar internamiento en CIE. El internamiento en CIE requiere autorizacion judicial (art. 62 LO 4/2000). No puede durar mas de 60 dias.") +
    tr("Suspension expediente expulsion", "Si el extranjero es victima de trata de seres humanos (TSH) o violencia de genero: suspension del expediente de expulsion durante el proceso de identificacion y durante el periodo de reflexion (90 dias minimo). ISES 6/2016.") +
    tr("Menores extranjeros no acompanados (MENA)", "No pueden ser expulsados. Traslado inmediato a servicios de proteccion de menores. Comunicacion al MF. Deber de identificacion y registro en el sistema de menores. No se tramita expediente de expulsion mientras sean menores.") +
    tr("Comunitarios (UE)", "Los ciudadanos de la UE tienen libre circulacion (Directiva 2004/38/CE). Solo pueden ser expulsados por razones de orden publico, seguridad publica o salud publica. Las mismas garantias del art. 520 LECrim. No necesitan permiso de residencia para estancias de hasta 90 dias.") +
    TBE + ref("ref-lecrim"),

  diplomaticos: "<h3>Inmunidad diplomatica y consular (Convenio de Viena 1961)</h3>" +
    "<p style='margin-bottom:.6rem;font-size:12px'>Marco: Convenio de Viena sobre Relaciones Diplomaticas (18/04/1961) &middot; Convenio de Viena sobre Relaciones Consulares (24/04/1963) &middot; Ley 24/1992 (Privilegios e Inmunidades) &middot; Real Decreto 175/2020</p>" +
    TBL +
    tr("Agentes diplomaticos (plena inmunidad)", "Embajadores, ministros plenipotenciarios, encargados de negocios y su familia: INMUNIDAD TOTAL de arresto, detencion e inviolabilidad personal (art. 29 CV 1961). No pueden ser detenidos bajo ningun concepto. Solo cabe invitarles a abandonar el pais (persona non grata).") +
    tr("Personal administrativo y tecnico", "Inmunidad de jurisdiccion penal plena, pero no de ejecucion civil y administrativa por actos fuera de sus funciones. No pueden ser detenidos.") +
    tr("Agentes consulares", "Inmunidad mas limitada: solo por actos en el ejercicio de sus funciones. PUEDEN ser detenidos en caso de delito grave y por decision de autoridad competente (art. 41 CV 1963). Se les debe comunicar inmediatamente al jefe de la oficina consular.") +
    tr("Actuacion policial ante diplomatico", "1) Verificar acreditacion en la lista del MAEC (Ministerio de Asuntos Exteriores, Uni&oacute;n Europea y Cooperaci&oacute;n). 2) Si hay inmunidad: no detener. Solo identificar e informar al superior. 3) Comunicaci&oacute;n inmediata al MAEC (Ministerio de Asuntos Exteriores, UE y Cooperaci&oacute;n) v&iacute;a cadena de mando. 4) Si hay delito flagrante grave: retener solo el tiempo imprescindible para identificar e informar. 5) Documentar todo en atestado.") +
    tr("Organizaciones internacionales", "Personal de ONU, OTAN, UE y otras organizaciones con sede en Espana: inmunidad segun el acuerdo de sede especifico. Verificar caso a caso. Contactar con el MAEC (Ministerio de Asuntos Exteriores, UE y Cooperaci&oacute;n) ante dudas.") +
    tr("Inviolabilidad de locales", "No puede entrarse en la sede de la mision diplomatica ni en la residencia del diplomatico SIN consentimiento, ni siquiera en caso de delito o incendio (salvo permiso expreso del jefe de mision).") +
    tr("Renuncia a la inmunidad", "Solo puede renunciar el Estado acreditante, no el propio diplomatico. La renuncia debe ser expresa. La renuncia a la inmunidad de jurisdiccion no implica renuncia a la inmunidad de ejecucion.") +
    TBE + ref("ref-lecrim"),
};
