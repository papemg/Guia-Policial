// ── ISES OPERATIVAS ──────────────────────────────────────────────
var isesData = {
  intro: "<h3>ISES Operativas — Instrucciones de la Secretaría de Estado de Seguridad</h3>" +
    "<p>Relación de ISES con impacto directo en la actuación diaria de FFCCS. Se excluyen las de carácter organizativo, estructural o meramente documental.</p>" +
    TBL +
    tr("ISES 1/2025","<strong>Protocolo VioGén-2 — Violencia de género.</strong> Enero 2025. Refunde toda la normativa anterior en materia de VG. Sistema de valoración y gestión del riesgo, seguimiento de casos, casos de especial relevancia, menores a cargo. Deroga la ISES 4/2019.","padding:4px 6px;border-bottom:1px solid var(--border);color:var(--danger);white-space:nowrap;vertical-align:top;") +
    tr("ISES 10/2025","<strong>Procedimiento Integral de Detención Policial.</strong> Septiembre 2025. Oportunidad, fuerza, grilletes, ACUDE, derechos, reseña, detenciones especiales, traslados. Deroga la ISES 1/2024. <em>(Desarrollada en LECrim &amp; ISES)</em>","padding:4px 6px;border-bottom:1px solid var(--border);color:var(--danger);white-space:nowrap;vertical-align:top;") +
    tr("ISES 6/2023","<strong>Plan Director para la Convivencia y Seguridad en Centros Educativos.</strong> Junio 2023. Actuación policial operativa para el control de drogas en entorno escolar, grupos violentos juveniles, VG en centros. Sistema SENDA. Actualiza la ISES 8/2022.") +
    tr("ISES 5/2023","<strong>I Plan Estratégico para la Prevención de Violencias Sexuales 2023-2027.</strong> Junio 2023. Protocolo de actuación policial ante víctimas de violencias sexuales, detección, atención inicial, coordinación con recursos.") +
    tr("ISES 1/2023","<strong>Protocolo de actuación con personas con discapacidad intelectual.</strong> 2023. Comunicación aumentativa, facilitadores, adaptación de diligencias, información de derechos.") +
    tr("ISES 6/2016","<strong>Trata de seres humanos.</strong> Actuación policial en detección e identificación de víctimas. Figura del Interlocutor Social en trata. Coordinación con entidades sociales acreditadas. Protocolo Marco de Protección de Víctimas de TSH (2011).") +
    tr("ISES 1/2017","<strong>Protocolo de actuación policial con menores.</strong> Abril 2017. Menores infractores detenidos, menores desaparecidos (denuncia inmediata a Base PDYRH), menores en riesgo o desamparo, menores de 14 años inimputables, comunicación al MF.") +
    tr("ISES 4/2019","<strong>Protocolo VioGén (derogada por ISES 1/2025).</strong> Referencia histórica. Estableció el sistema de valoración policial del riesgo de VG y el sistema VioGén. Sustituida en enero 2025.","padding:4px 6px;border-bottom:1px solid var(--border);color:var(--muted);white-space:nowrap;vertical-align:top;") +
    tr("ISES 14/2018","<strong>Libros de registro oficiales.</strong> Regula los libros de registro de detenidos, identificados y otras diligencias de limitación de libertad. Aplicable en todos los supuestos del art. 16 LOSC y detenciones.") +
    tr("ISES 19/2005","<strong>Registro personal (cacheo).</strong> Práctica de diligencias de registro personal por FFCCS. Referencia clásica, complementada por arts. 18-20 LOSC y ISES 10/2025.","padding:4px 6px;border-bottom:1px solid var(--border);color:var(--muted);white-space:nowrap;vertical-align:top;") +
    TBE,

  viogen: "<h3>ISES 1/2025 — Protocolo VioGén-2 (Violencia de Género)</h3>" +
    "<p style=\"margin-bottom:.5rem\">Publicada en enero de 2025. Refunde toda la normativa anterior de VG. Deroga la ISES 4/2019. Aplica a CNP y GC.</p>" +
    TBL +
    tr("Objeto","Aprobar el Protocolo para la valoración y gestión policial del nivel de riesgo de VG y seguimiento de casos a través del Sistema VioGén-2. Marco de referencia único para toda la actuación policial frente a la VG.") +
    tr("Alta de caso","Obligatoria ante cualquier indicio de VG, aunque no haya denuncia. La víctima puede negarse a denunciar pero el caso se abre igualmente si hay indicios.") +
    tr("VPR — Valoraci&oacute;n Policial del Riesgo","<strong>Formulario inicial</strong> (versi&oacute;n VPR5.0-H). Se cumplimenta <strong>inmediatamente tras la denuncia o primera intervenci&oacute;n policial</strong> y tras cualquier denuncia o hecho delictivo asociado. Establece el nivel de riesgo de partida y las medidas de protecci&oacute;n iniciales. 5 niveles: No apreciado · Bajo · Medio · Alto · Extremo (Instrucci&oacute;n SES 4/2019). Complementado con Escala H1 para detecci&oacute;n de riesgo letal en casos Bajo y Medio.")
    + tr("VPER — Valoraci&oacute;n Policial de Evoluci&oacute;n del Riesgo","<strong>Formulario de seguimiento</strong> (versi&oacute;n VPER4.1). Reevalúa la evoluci&oacute;n del caso a medida que transcurre el tiempo, incorporando nueva informaci&oacute;n o cambios relevantes. Primera VPER: <strong>inmediata tras el Alta del caso</strong>. Para niveles Medio, Alto y Extremo: primera VPER en 72 horas. Revisiones peri&oacute;dicas obligatorias seg&uacute;n nivel de riesgo. El agente protector puede elevar el nivel si lo considera necesario.") +
    tr("Nivel Extremo","Medidas de protección inmediatas: asignación de dispositivo telemático, escolta policial si precede, comunicación urgente a autoridad judicial. El caso pasa a supervisión por la unidad especializada.") +
    tr("Casos de Especial Relevancia","El sistema identifica y alerta automáticamente sobre casos con riesgo de evolucionar hacia violencia grave o letal, riesgo para menores a cargo o situaciones especiales de peligrosidad del autor.") +
    tr("Menores a cargo","Evaluación específica del riesgo para los menores hijos de la víctima o del agresor. Comunicación al Ministerio Fiscal y servicios sociales si hay riesgo.") +
    tr("Medidas de protección","Orden de protección, dispositivo de teleasistencia, escolta, reubicación de la víctima, comunicación a la Red de Unidades de Coordinación contra la VG.") +
    tr("Seguimiento","Las unidades policiales con cometidos de VG realizan visitas de seguimiento periódicas según el nivel de riesgo. El sistema VioGén-2 registra todas las actuaciones.") +
    tr("Homicidios VG","Cumplimentación de fichas de víctima mortal por VG (LO 1/2004) y de menores hijos víctimas con resultado de muerte. Traslado a la Red Nacional de Unidades de Coordinación.") +
    tr("Referencia BOE","LO 1/2004 · Sistema VioGén-2 · Protocolo Cero VG (2021)") +
    TBE,

  menores: "<h3>ISES 1/2017 — Protocolo de Actuación Policial con Menores</h3>" +
    "<p style=\"margin-bottom:.5rem\">Actualización de abril de 2017. Complementada por la ISES 10/2025 en materia de detención.</p>" +
    TBL +
    tr("Menores infractores (&lt;14 años)","No son penalmente responsables (art. 19 CP). Actuación policial: identificar, comunicar de inmediato a los progenitores o tutores y al Ministerio Fiscal. No pueden ser detenidos con arreglo al CP, pero sí conducidos a dependencias para su entrega.") +
    tr("Menores infractores (14-17 años)","Se aplica la LO 5/2000 (LORPM). Detenidos con las garantías del art. 520 LECrim adaptadas a su edad. Comunicación inmediata a progenitores/tutores y al Ministerio Fiscal. Abogado de oficio desde el primer momento.") +
    tr("Menores desaparecidos","Denuncia admitida INMEDIATAMENTE sin periodo de espera. Comunicación sin dilación a la Unidad de Policía Judicial competente si hay indicios de criminalidad. Alta inmediata en la Base de Personas Desaparecidas y Restos Humanos sin Identificar (PDYRH) para cotejo automático con cadáveres encontrados.") +
    tr("Alerta Amber / 116000","Activación del protocolo de Alerta Amber cuando el desaparecido es menor de 16 años y hay riesgo para su vida o integridad. Línea 116000 (Menor desaparecido).") +
    tr("Menores en riesgo o desamparo","Traslado a dependencias policiales con finalidad de protección, no sancionadora. Entrega a progenitores, tutores o, en su defecto, a los servicios sociales. Registro en libro de registro.") +
    tr("Menores identificados (art. 16 LOSC)","Si un menor no puede identificarse in situ, conducción a dependencias. Comunicación inmediata al Ministerio Fiscal (no al familiar, salvo que esto beneficie al menor).") +
    tr("Discapacidad intelectual","Aplicación de medidas de comunicación adaptada (facilitadores, pictogramas, lectura fácil). Convenio con Fundación A La Par para apoyo.") +
    tr("Referencia","LO 5/2000 LORPM · Art. 520 LECrim · ISES 10/2025 (detención de menores, Sec. 10.2)") +
    TBE,

  trata: "<h3>ISES 6/2016 — Actuación Policial frente a la Trata de Seres Humanos</h3>" +
    "<p style=\"margin-bottom:.5rem\">Protocolo de actuación para la detección, identificación y protección de víctimas de TSH, y coordinación con entidades sociales.</p>" +
    TBL +
    tr("Marco legal","Art. 177 bis CP (TSH) · Protocolo Marco de Protección de Víctimas de TSH (28/10/2011) · Directiva 2011/36/UE · Plan Nacional contra la TSH.") +
    tr("Indicadores de detección","Indicios físicos (lesiones, estado de salud), situación de control por terceros, ausencia de documentación, no comprensión del idioma, miedo a hablar, desconocimiento de su ubicación. Los agentes deben conocer estos indicadores para la detección proactiva.") +
    tr("Identificación formal","Corresponde a las FFCCS, en coordinación con el Ministerio Fiscal. La víctima no tiene que denunciar para ser identificada como tal. La identificación abre el período de restablecimiento y reflexión (90 días mínimo).") +
    tr("Interlocutor Social TSH","Figura creada por esta ISES. Un agente especializado en cada unidad que coordina la actuación policial con las entidades sociales acreditadas en asistencia a víctimas de TSH (ONG, entidades del tercer sector).") +
    tr("Período de reflexión","La víctima identificada tiene derecho a un período de reflexión de al menos 90 días antes de decidir si colabora con la investigación. Durante ese período se suspende la tramitación de su expediente de extranjería.") +
    tr("Víctimas extranjeras","No se puede iniciar el expediente de expulsión mientras esté en curso el proceso de identificación como víctima de TSH. Si hay irregularidad documental, se suspende el procedimiento sancionador.") +
    tr("Explotación sexual vs. trata","Distinción operativa: la trata implica captación, traslado y control mediante engaño, fuerza o abuso. No toda prostitución es trata, pero toda trata de explotación sexual incluye siempre una víctima.") +
    tr("Referencia","Art. 177 bis CP · Protocolo Marco TSH 2011 · CITCO (Centro de Inteligencia contra el Terrorismo y el Crimen Organizado)") +
    TBE,

  vivsexual: "<h3>ISES 5/2023 — Violencias Sexuales (I Plan Estratégico 2023-2027)</h3>" +
    "<p style=\"margin-bottom:.5rem\">Aprueba el protocolo de actuación policial ante víctimas de violencias sexuales. Complementa la Ley del Solo Sí es Sí (LO 10/2022).</p>" +
    TBL +
    tr("Ámbito","Agresión sexual, acoso sexual, violencia sexual digital (sexting no consentido, grooming), matrimonio forzado, mutilación genital femenina, trata con fines de explotación sexual.") +
    tr("Primer contacto","El agente de primera intervención debe: garantizar la seguridad de la víctima, no cuestionar su relato, no preguntar sobre su vida íntima previa, informar de sus derechos, no solicitar que repita el relato más veces de las estrictamente necesarias.") +
    tr("Preservación de pruebas","Evitar que la víctima se asee o cambie de ropa antes del reconocimiento médico-forense. Recogida de muestras biológicas. Cadena de custodia. En agresiones recientes: traslado urgente a centro sanitario con protocolo de violencia sexual.") +
    tr("No revictimización","El número de declaraciones de la víctima debe ser el mínimo imprescindible. Uso de la prueba preconstituida cuando sea posible (declaración grabada con garantías para ser usada en juicio sin repetición).") +
    tr("Menores víctimas","Protocolo específico de exploración forense con profesionales especializados. La exploración clínica se realiza una sola vez. Coordinación con el equipo de menores del juzgado.") +
    tr("Referencia","Arts. 178-194 bis CP · LO 10/2022 (Ley del Solo Sí es Sí) · LO 8/2021 (protección integral de la infancia)") +
    TBE,

  centroseduc: "<h3>ISES 6/2023 — Plan Director para la Convivencia y Seguridad en Centros Educativos</h3>" +
    "<p style=\"margin-bottom:.5rem\">Actualiza el Plan Director 2019-2023. Actuación policial operativa en entorno escolar.</p>" +
    TBL +
    tr("Control de drogas en centros","Las FCSE graban en el Sistema SENDA la información sobre actuación policial operativa para el control de la oferta minorista de drogas en entorno escolar. Plazo máximo: 20 días desde cada actuación.") +
    tr("Grupos violentos juveniles","Actualiza el plan de actuación y coordinación policial frente a grupos violentos de carácter juvenil (bandas). Actividades de sensibilización en centros educativos.") +
    tr("VG en centros educativos","Protocolos de actuación ante indicios de abuso, maltrato, acoso escolar, ciberacoso, acoso sexual, VG, violencia doméstica, suicidio, autolesión.") +
    tr("Coordinador de bienestar","Figura creada por la LO 3/2020. Los agentes escolares del Plan Director coordinan su actuación con el Coordinador o Coordinadora de bienestar y protección de cada centro.") +
    tr("Formación policial","Las DG de la Policía y la GC desarrollan programas de formación continua para funcionarios del Plan Director. Repositorio común accesible vía portal web.") +
    tr("Referencia","LO 8/2021 (protección integral de la infancia) · Sistema SENDA · ISES 8/2022 (grupos violentos juveniles, derogada parcialmente)") +
    TBE,

  det_comparativa: "<h3>Detención: Menores vs Mayores</h3>" +
    "<p style='margin-bottom:.8rem;font-size:12px'>Fuentes: LORPM LO 5/2000 (arts. 17, 22 y 23) &middot; LECrim arts. 489-501 y 520 &middot; ISES 10/2025 (Sec. 10.2) &middot; ISES 1/2017</p>" +
    "<table style='width:100%;border-collapse:collapse;font-size:12px'>" +
    "<thead><tr>" +
    "<th style='padding:6px 8px;border:1px solid var(--border);background:var(--surface2);text-align:left;color:var(--muted);font-size:10px;letter-spacing:.06em;text-transform:uppercase'>Aspecto</th>" +
    "<th style='padding:6px 8px;border:1px solid var(--border);background:#e8eef8;text-align:left;color:var(--accent);font-size:10px;letter-spacing:.06em;text-transform:uppercase'>Mayores de 18 años</th>" +
    "<th style='padding:6px 8px;border:1px solid var(--border);background:#fdf3d8;text-align:left;color:#8a6000;font-size:10px;letter-spacing:.06em;text-transform:uppercase'>Menores de 14 años</th>" +
    "<th style='padding:6px 8px;border:1px solid var(--border);background:#e0f4ea;text-align:left;color:var(--ok);font-size:10px;letter-spacing:.06em;text-transform:uppercase'>14-17 años</th>" +
    "</tr></thead><tbody>" +
    "<tr><td style='padding:6px 8px;border:1px solid var(--border);font-weight:600;background:var(--surface2)'>Marco legal</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>LECrim arts. 489-501 &middot; ISES 10/2025</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Art. 19 CP (inimputables) &middot; ISES 1/2017</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>LORPM LO 5/2000 &middot; ISES 1/2017 &middot; ISES 10/2025 Sec.10.2</td></tr>" +
    "<tr><td style='padding:6px 8px;border:1px solid var(--border);font-weight:600;background:var(--surface2)'>Responsabilidad penal</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Plena. CP y LECrim</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'><strong style='color:var(--danger)'>NINGUNA.</strong> No son imputables. No pueden ser detenidos en sentido estricto</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Responsabilidad penal especial. Solo LORPM</td></tr>" +
    "<tr><td style='padding:6px 8px;border:1px solid var(--border);font-weight:600;background:var(--surface2)'>Plazo máximo detención</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'><strong>72 horas</strong> desde la detención</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>No detención. Conducción inmediata. Entrega a padres/tutores o SS.SS.</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'><strong style='color:var(--danger)'>24 horas</strong> máximo (art. 17.4 LORPM). Puesto a disposición del Ministerio Fiscal</td></tr>" +
    "<tr><td style='padding:6px 8px;border:1px solid var(--border);font-weight:600;background:var(--surface2)'>Prórroga terrorismo</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>+48 h con autorizaci&oacute;n judicial (art. 520 bis LECrim)</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>No aplicable</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>72 h + prórroga 48 h con autorización judicial (art. 520 bis LECrim por remisión LORPM)</td></tr>" +
    "<tr><td style='padding:6px 8px;border:1px solid var(--border);font-weight:600;background:var(--surface2)'>Comunicación obligatoria</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Familiar o persona designada (art. 520.2.f LECrim) &middot; Cónsul si es extranjero</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'><strong>Inmediata</strong> a padres/tutores y al Ministerio Fiscal</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'><strong>Inmediata</strong> a padres/tutores y al <strong>Ministerio Fiscal</strong> (no al Juzgado de Instrucción)</td></tr>" +
    "<tr><td style='padding:6px 8px;border:1px solid var(--border);font-weight:600;background:var(--surface2)'>Asistencia letrada</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Abogado elegido o de oficio. Máx. 3 h desde notificación (art. 520.5 LECrim)</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>No detención, pero tiene derecho a ser asistido</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'><strong>Siempre de oficio</strong> (art. 22.1 LORPM). Abogado presente desde el primer momento. Entrevista reservada previa a declaración</td></tr>" +
    "<tr><td style='padding:6px 8px;border:1px solid var(--border);font-weight:600;background:var(--surface2)'>Declaración</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Voluntaria. Puede declarar o no. Con abogado presente</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>No se toma declaración sin presencia de padres/tutores</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Voluntaria. <strong>Siempre con abogado Y con padres/tutores o representante legal</strong> (art. 17.2 LORPM)</td></tr>" +
    "<tr><td style='padding:6px 8px;border:1px solid var(--border);font-weight:600;background:var(--surface2)'>Custodia durante la detención</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>ACUDE (Área de Custodia de Detenidos). Separación por sexo y peligrosidad</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>No ACUDE. Espera en zona adecuada hasta entrega</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'><strong>Dependencias separadas de adultos</strong> (art. 17.3 LORPM). Atención social, psicológica y médica según edad y características</td></tr>" +
    "<tr><td style='padding:6px 8px;border:1px solid var(--border);font-weight:600;background:var(--surface2)'>Incomunicación</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Autorización judicial. Máx. 5 días (10 en terrorismo)</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'><strong style='color:var(--danger)'>PROHIBIDA</strong></td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'><strong style='color:var(--danger)'>PROHIBIDA</strong> para menores de 16 años. Mayores de 16: solo terrorismo con autorizaci&oacute;n judicial</td></tr>" +
    "<tr><td style='padding:6px 8px;border:1px solid var(--border);font-weight:600;background:var(--surface2)'>Reseña e identificación</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Reseña dactilar obligatoria. Fotograf&iacute;a. ACUDE</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Solo identificación. Sin reseña dactilar ni fichero policial permanente</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Reseña dactilar posible. Datos de carácter <strong>estrictamente confidencial</strong> (art. 4 Rgto LORPM). No acceso por terceros</td></tr>" +
    "<tr><td style='padding:6px 8px;border:1px solid var(--border);font-weight:600;background:var(--surface2)'>Puesta a disposición</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Juzgado de Instrucción / Juzgado de Guardia</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Entrega a padres/tutores o Servicios Sociales. Comunicación al Ministerio Fiscal</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'><strong>Ministerio Fiscal</strong> (no al Juzgado de Instrucción). El MF dirige la investigación y decide sobre medidas cautelares</td></tr>" +
    "<tr><td style='padding:6px 8px;border:1px solid var(--border);font-weight:600;background:var(--surface2)'>Actuación policial posterior</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Atestado al Juzgado de Guardia. Instructor: Juzgado</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Informe a Servicios Sociales y al MF. Sin atestado penal</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Atestado al Ministerio Fiscal (no al Juzgado). Solo MF puede ordenar diligencias adicionales a la polic&iacute;a</td></tr>" +
    "</tbody></table>" +
    "<div style='margin-top:.8rem;padding:.6rem .8rem;background:var(--surface2);border:1px solid var(--border);border-radius:4px;font-size:11px'>" +
    "<strong style='color:var(--danger)'>&#9888; Clave operativa:</strong> En menores de 14 años NO HAY detención policial. La conducción a dependencias es solo para entrega, no instructora. Cualquier declaración sin padres/tutores es nula. El abogado en 14-17 años es SIEMPRE de oficio y previo a cualquier diligencia." +
    "</div>",

  det_extranjeros: "<h3>Detención: Extranjeros vs Nacionales</h3>" +
    "<p style='margin-bottom:.8rem;font-size:12px'>Fuentes: Art. 520 LECrim · Art. 36 Convenio de Viena Relaciones Consulares (1963) · LO 4/2000 Extranjería · ISES 10/2025 Sec. 10.4 · RD 1155/2024</p>" +
    "<table style='width:100%;border-collapse:collapse;font-size:12px'>" +
    "<thead><tr>" +
    "<th style='padding:6px 8px;border:1px solid var(--border);background:var(--surface2);text-align:left;color:var(--muted);font-size:10px;text-transform:uppercase'>Aspecto</th>" +
    "<th style='padding:6px 8px;border:1px solid var(--border);background:#e8eef8;text-align:left;color:var(--accent);font-size:10px;text-transform:uppercase'>Nacional español</th>" +
    "<th style='padding:6px 8px;border:1px solid var(--border);background:#e0f4ea;text-align:left;color:var(--ok);font-size:10px;text-transform:uppercase'>Extranjero (no comunitario)</th>" +
    "<th style='padding:6px 8px;border:1px solid var(--border);background:#fdf3d8;text-align:left;color:#8a6000;font-size:10px;text-transform:uppercase'>Ciudadano UE</th>" +
    "</tr></thead><tbody>" +
    "<tr><td style='padding:6px 8px;border:1px solid var(--border);font-weight:600;background:var(--surface2)'>Marco legal</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>LECrim · ISES 10/2025</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>LECrim · LO 4/2000 · Convenio de Viena 1963 · ISES 10/2025</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>LECrim · Directiva 2004/38/CE · RD 240/2007</td></tr>" +
    "<tr><td style='padding:6px 8px;border:1px solid var(--border);font-weight:600;background:var(--surface2)'>Comunicación obligatoria</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Familiar o persona designada (art. 520.2.f LECrim)</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'><strong>Consul de su país INMEDIATAMENTE</strong> (art. 520.3 LECrim + art. 36 CV 1963). El detenido puede renunciar a la comunicación consular, pero debe ser informado del derecho sí o sí</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Mismas garantias que nacional + notificación consular si lo solicita</td></tr>" +
    "<tr><td style='padding:6px 8px;border:1px solid var(--border);font-weight:600;background:var(--surface2)'>Derecho a intérprete</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Solo si no comprende el castellano</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'><strong>Siempre garantizado</strong> si no habla castellano: gratuito e inmediato desde la detención (art. 520.2.e LECrim). Lectura de derechos, declaración y todas las diligencias</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Mismas garantias que extranjero no comunitario</td></tr>" +
    "<tr><td style='padding:6px 8px;border:1px solid var(--border);font-weight:600;background:var(--surface2)'>Documentación</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>DNI. Obligatorio portarlo (art. 9 LOSC)</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Pasaporte + documento de situación regular. <strong>No puede privarsele de su documentación</strong> salvo investigación penal judicial (art. 13 LOSC)</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Pasaporte o DNI de su país. Certificado de registro de ciudadano UE si reside más de 3 meses</td></tr>" +
    "<tr><td style='padding:6px 8px;border:1px solid var(--border);font-weight:600;background:var(--surface2)'>Situación irregular</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>No aplica</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Irregularidad documental = infraccion administrativa (NO penal). No justifica detencion penal por si sola. Puede dar lugar a expediente de expulsión con detencion administrativa max. <strong>72h antes de CIE</strong></td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>No puede haber situacion irregular por libre circulación. Solo expulsión por orden publica o seguridad</td></tr>" +
    "<tr><td style='padding:6px 8px;border:1px solid var(--border);font-weight:600;background:var(--surface2)'>Plazo máximo detencion</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>72 horas (art. 500 LECrim)</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>72 horas penal (igual). Detencion administrativa por expulsión: max. 72h, luego CIE con autorización judicial (max. 60 dias, art. 62 LO 4/2000)</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>72 horas (igual que nacional)</td></tr>" +
    "<tr><td style='padding:6px 8px;border:1px solid var(--border);font-weight:600;background:var(--surface2)'>Expulsión judicial</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>No aplica</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Posible sustitución de pena por expulsión (art. 89 CP) si pena > 1 año. Proh. reentrada 5-10 años. Si regresa: cumple condena pendiente</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Solo por razones graves de orden público o seguridad. Proporcionalidad exigida. Protección reforzada si lleva > 10 años en España</td></tr>" +
    "<tr><td style='padding:6px 8px;border:1px solid var(--border);font-weight:600;background:var(--surface2)'>Victima de TSH o VG</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Protección ISES 1/2025 y ISES 6/2016</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'><strong>Suspension inmediata del expediente de expulsión.</strong> Periodo de reflexión 90 dias (TSH) · Autorización de residencia temporal por colaboración. ISES 6/2016</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Mismas protecciones + libre circulación garantizada durante el procedimiento</td></tr>" +
    "<tr><td style='padding:6px 8px;border:1px solid var(--border);font-weight:600;background:var(--surface2)'>MENA (menor no acompanado)</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>No aplica</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'><strong>NO puede ser expulsado.</strong> Traslado inmediato a proteccion de menores. Comunicacion al MF. Registro en sistema MENA. Art. 35 LO 4/2000</td>" +
    "<td style='padding:6px 8px;border:1px solid var(--border)'>Misma protección que MENA extranjero</td></tr>" +
    "</tbody></table>" +
    "<div style='margin-top:.8rem;padding:.6rem .8rem;background:var(--surface2);border:1px solid var(--border);border-radius:4px;font-size:11px'>" +
    "<strong style='color:var(--danger)'>&#9888; Clave operativa:</strong> La comunicación consular es INMEDIATA e IRRENUNCIABLE por parte del agente, aunque el detenido puede declinar recibirla. La omision de este derecho puede invalidar actuaciones. Verificar siempre si hay inmunidad diplomatica antes de actuar (lista MAEC)." +
    "</div>",
  registros: "<h3>ISES 14/2018 — Libros de Registro Oficiales</h3>" +
    "<p style=\"margin-bottom:.5rem\">Regula los libros de registro oficiales de la Secretaría de Estado de Seguridad relacionados con limitaciones al derecho deambulatorio. Complementado por el Apéndice I de la ISES 10/2025.</p>" +
    TBL +
    tr("Libro de registro de detenidos","Obligatorio en toda dependencia policial. Registra: identidad del detenido, hora y lugar de detención, motivo, agentes actuantes, abogado, médico, hora de salida. Los asientos se cancelan a los 3 años.") +
    tr("Libro de identificados (art. 16 LOSC)","Para las conducciones a dependencias para identificación (no detención). Datos: identidad, motivo, hora de entrada y salida, agentes. Extracto mensual al Ministerio Fiscal.") +
    tr("Sistema ACUDE","Aplicación informática oficial que sustituye a los libros en papel en las dependencias equipadas. Mismo valor legal. Permite el seguimiento en tiempo real por la autoridad judicial y el Ministerio Fiscal.") +
    tr("Volante acreditativo","Obligatorio entregar al identificado o detenido al salir: tiempo de permanencia, causa y identidad de los agentes actuantes.") +
    tr("Referencia","Art. 16 LOSC · ISES 10/2025 Apéndice I · Art. 520 LECrim") +
    TBE
};
