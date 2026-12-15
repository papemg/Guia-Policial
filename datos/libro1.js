// ── LIBRO I CP — añadido al sidebar de CP via panel lateral ──────
// Se activa con el boton "Libro I" que añadimos al nav del CP
var libro1Data = {
  tpreliminar: "<h3>Título Preliminar — Garantías penales y aplicación de la Ley penal (Arts. 1-9)</h3>" +
    TBL +
    tr("Art. 1","<strong>Principio de legalidad:</strong> no hay delito ni pena sin ley previa, escrita y estricta. Irretroactividad de la ley penal desfavorable.") +
    tr("Art. 2","Retroactividad de la ley penal más favorable, incluso si hay sentencia firme.") +
    tr("Art. 3","Nadie puede ser sometido a penas o medidas de seguridad que no estén previstas en la Ley.") +
    tr("Art. 4","Los Jueces y Tribunales no pueden aplicar penas por analogia. Si entienden que la ley es incompleta lo comunicarán al Gobierno.") +
    tr("Art. 5","No hay pena sin dolo o imprudencia.") +
    tr("Art. 6","Las medidas de seguridad no pueden ser más gravosas ni de mayor duración que la pena abstractamente aplicable al hecho cometido.") +
    tr("Art. 7","Los delitos se consideran cometidos en el momento en que el sujeto ejecuta la acción u omite el deber.") +
    tr("Art. 8","Concurso de leyes: norma especial > norma general / norma subsidiaria / norma más amplia / norma más grave.") +
    tr("Art. 9","Las disposiciones del Libro I se aplican a los delitos de leyes especiales, salvo que estas dispongan otra cosa.") +
    TBE,

  t1c1: "<h3>Título I, Cap. I — De los delitos (Arts. 10-18)</h3>" +
    TBL +
    tr("Art. 10","Son delitos las acciones y omisiones dolosas o imprudentes penadas por la ley.") +
    tr("Art. 11","Comisión por omisión: equiparada a la acción cuando exista posición de garante (por ley, contrato o creación del riesgo).") +
    tr("Art. 12","Las acciones u omisiones imprudentes solo se castigan cuando la ley lo prevea expresamente.") +
    tr("Art. 13","Clasificación: delitos graves (pena grave), delitos menos graves (pena menos grave), delitos leves (pena leve). Cuando la pena puede ser grave o menos grave, el delito se considera, en todo caso, grave.") +
    tr("Art. 14","Error de tipo (sobre elementos del tipo): excluye el dolo, pero puede subsistir la imprudencia. Error de prohibición (sobre la antijuridicidad): si invencible, excluye la responsabilidad; si vencible, se aplica pena inferior en uno o dos grados.") +
    tr("Art. 15","Son punibles el delito consumado y la tentativa. Las faltas [hoy delitos leves] solo cuando la ley lo prevea.") +
    tr("Art. 16","Tentativa: el sujeto da principio a la ejecución del delito pero no lo consuma por causas ajenas a su voluntad. El desistimiento voluntario exime de responsabilidad.") +
    tr("Art. 17","Conspiración: cuando dos o más personas se conciertan para ejecutar un delito y resuelven ejecutarlo. Solo punible en los casos especialmente previstos.") +
    tr("Art. 18","Provocación: incitar a otros a cometer un delito por cualquier medio de difusion. Apología: exposición ante una concurrencia pública o difusión por cualquier medio de ideas o doctrinas que ensalcen el crimen. Solo punibles cuando la ley lo prevea expresamente.") +
    TBE,

  t1c2: "<h3>Título I, Cap. II — Causas que eximen de responsabilidad (Art. 19-20)</h3>" +
    TBL +
    tr("Art. 19","<strong>Minoría de edad penal:</strong> los menores de 18 años no son responsables criminalmente con arreglo al CP. Se les aplica la LO 5/2000 de responsabilidad penal del menor.") +
    tr("Art. 20.1","<strong>Anomalía o alteración psíquica</strong> que impida comprender la ilicitud o actuar conforme a esa comprension. Puede aplicarse medida de seguridad.") +
    tr("Art. 20.2","<strong>Intoxicación plena</strong> por alcohol, drogas u otras sustancias que impidan comprender o actuar conforme a esa comprension. No aplica si fue provocada para delinquir.") +
    tr("Art. 20.3","<strong>Alteraciones en la percepción</strong> desde el nacimiento o la infancia que alteren gravemente la conciencia de la realidad.") +
    tr("Art. 20.4","<strong>Legítima defensa:</strong> reacción ante agresión ilegitima actual, no provocada suficientemente, con medios racionalmente necesarios. En la defensa de domicilio o lugar de trabajo se presume la necesidad racional del medio.") +
    tr("Art. 20.5","<strong>Estado de necesidad:</strong> sacrificar un bien jurídico ajeno para salvar otro propio o ajeno de un mal mayor, sin que exista obligación de sacrificarse.") +
    tr("Art. 20.6","<strong>Miedo insuperable.</strong>") +
    tr("Art. 20.7","<strong>Cumplimiento de un deber</strong> o ejercicio legítimo de un derecho, oficio o cargo (ej.: uso de la fuerza por FFCCS).") +
    TBE,

  t1c3: "<h3>Título I, Cap. III — Circunstancias atenuantes (Art. 21)</h3>" +
    TBL +
    tr("Art. 21.1","Análogas a la anomalía psíquica / intoxicación / alteración de la percepción del art. 20 (eximentes incompletas).") +
    tr("Art. 21.2","Grave adicción a drogas o alcohol que afecte a la capacidad de culpabilidad.") +
    tr("Art. 21.3","Actuar por causas o estímulos tan poderosos que produzcan arrebato, obcecación u otro estado pasional de entidad semejante.") +
    tr("Art. 21.4","Confesión de la infracción a las autoridades antes de conocer la apertura del procedimiento contra el autor.") +
    tr("Art. 21.5","Reparación del daño o disminución de sus efectos antes del juicio oral.") +
    tr("Art. 21.6","Dilaciones indebidas y extraordinarias en la tramitación del procedimiento no imputables al reo.") +
    tr("Art. 21.7","Cualquier otra circunstancia de análoga significación que las anteriores.") +
    TBE,

  t1c4: "<h3>Título I, Cap. IV — Circunstancias agravantes (Art. 22)</h3>" +
    TBL +
    tr("Art. 22.1","Alevosía: obrar con aseguramiento del resultado sin riesgo para el autor, procedente de la defensa del ofendido.") +
    tr("Art. 22.2","Disfraz, abuso de superioridad, aprovecharse de las circunstancias de lugar, tiempo o auxilio de otras personas que debiliten la defensa del ofendido.") +
    tr("Art. 22.3","Precio, recompensa o promesa.") +
    tr("Art. 22.4","Motivos discriminatorios por razón de raza, etnia, orientación sexual, enfermedad, discapacidad, etc.") +
    tr("Art. 22.5","Ensañamiento: aumento deliberado e inhumano del sufrimiento de la victima.") +
    tr("Art. 22.6","Abuso de confianza.") +
    tr("Art. 22.7","Prevalerse del carácter público del autor.") +
    tr("Art. 22.8","<strong>Reincidencia:</strong> condena firme anterior por delito del mismo título del CP y de la misma naturaleza. Si la reincidencia es cualificada (dos condenas previas), puede ser multirreincidencia y dar lugar a la pena en su mitad superior.") +
    TBE,

  t1c5c6: "<h3>Título I, Cap. V-VI — Parentesco y disposiciones generales (Arts. 23-26)</h3>" +
    TBL +
    tr("Art. 23","<strong>Circunstancia mixta de parentesco:</strong> el ser cónyuge, ascendiente, descendiente, hermano o afín en linea directa puede atenuar o agravar la responsabilidad según la naturaleza del delito.") +
    tr("Art. 24","<strong>Autoridad:</strong> quien ejerce funciones públicas por elección, nombramiento u otra forma de habilitación legal. <strong>Agente de la autoridad:</strong> quien auxilia a la autoridad en el ejercicio de sus funciones.") +
    tr("Art. 25","<strong>Funcionario público:</strong> el que participa en el ejercicio de funciones públicas por disposición inmediata de la Ley, elección o nombramiento de autoridad competente.") +
    tr("Art. 26","<strong>Documento</strong> a efectos penales: todo soporte material que exprese o incorpore datos, hechos o narraciones con eficacia probatoria o cualquier otro tipo de relevancia jurídica.") +
    TBE,

  t2: "<h3>Título II — Personas criminalmente responsables (Arts. 27-31 bis)</h3>" +
    TBL +
    tr("Art. 27","Son criminalmente responsables de los delitos los autores y los complices.") +
    tr("Art. 28","<strong>Autores:</strong> quienes realizan el hecho por si solos (autor directo), conjuntamente (coautoría), o a través de otro del que se sirven como instrumento (autoría mediata). Se equiparan al autor: a) el inductor (quien determina a otro a cometer el delito); b) el cooperador necesario (quien coopera con un acto sin el cual el delito no se habría cometido).") +
    tr("Art. 29","Son cómplices los que no siendo autores cooperan con actos anteriores o simultaneos.") +
    tr("Art. 30","En los delitos cometidos a través de medios de comunicación social, cada sujeto responde de su propio acto (sistema de responsabilidad en cascada).") +
    tr("Art. 31","El que actúe como administrador de hecho o de derecho de una persona jurídica o en nombre de otro responde personalmente aunque no concurran en el las condiciones del tipo.") +
    tr("Art. 31 bis","<strong>Responsabilidad penal de personas jurídicas:</strong> en los supuestos previstos en el CP, las personas jurídicas son penalmente responsables de delitos cometidos en su nombre o por su cuenta por sus representantes o empleados. Quedan excluidas las Administraciones Públicas. La responsabilidad penal de la persona jurídica es independiente de la del empleado o directivo.") +
    tr("Art. 31 ter","La responsabilidad penal de la PJ es compatible con la del autor individual del delito.") +
    tr("Art. 31 quater","Atenuantes específicas para personas jurídicas: confesión, colaboración, reparación y medidas de compliance.") +
    tr("Art. 31 quinquies","Exclusión: Administración Pública, partidos políticos y sindicatos quedan excluidos del régimen del art. 31 bis.") +
    TBE,

  t3c1: "<h3>Título III, Cap. I — Clasificación de penas (Arts. 32-49)</h3>"

    + "<div class='aviso bg-azul bl-marino p-06-1 mb-08 fs-12'>"
    + "<strong>Art. 32 CP:</strong> Las penas pueden ser <strong>privativas de libertad</strong>, <strong>privativas de otros derechos</strong> y <strong>multa</strong>."
    + "</div>"

    + "<h3 class='m-subtitulo'>1. Por su naturaleza</h3>"
    + tabla({clase: "tabla fs-12 mb-08",
      th: "celda encabezado",
      cabecera: ["Tipo", "Penas incluidas", "Art."],
      columnas: ["celda fw-600 c-rojo", "celda", "celda mono fs-11"],
      filas: [
        [
          "Privativas de libertad",
          "Prisión · Localización permanente · Responsabilidad personal subsidiaria por impago de multa",
          "35-37"
        ],
        [
          {t: "Privativas de otros derechos", clase: "celda fw-600 c-marino"},
          "Inhabilitación absoluta · Inhabilitación especial · Suspensión de empleo · Privación del permiso de conducción o armas · "
            + "Prohibiciones (residencia, aproximación, comunicación) · Privación de patria potestad · Trabajos en beneficio de la comunidad",
          "39-49"
        ],
        [
          {t: "Multa", clase: "celda fw-600 c-ambar"},
          "Sistema de días-multa · Cuota: 2-400 €/día · Duración: mín. 10 días, máx. 2 años (graves) / 6 meses (menos graves)",
          "50-53"
        ]
      ]})

    + "<h3 class='m-subtitulo'>2. Por su gravedad (Art. 33)</h3>"
    + tabla({clase: "tabla fs-12 mb-08",
      th: "celda bg-rojo c-rojo fs-10 w-22",
      cabecera: ["<i class='dot dot-grave'></i>Graves", {
        t: "<i class='dot dot-mg'></i>Menos graves",
        clase: "celda bg-ambar c-ambar fs-10 w-22"
      }, {t: "<i class='dot dot-leve'></i>Leves", clase: "celda bg-verde c-verde fs-10 w-22"}, {t: "Consecuencia práctica", clase: "celda encabezado"}],
      columnas: ["celda va-arriba", "celda va-arriba", "celda va-arriba", "celda va-arriba fs-11"],
      filas: [
        [
          [
            "· Prisión permanente revisable",
            "· Prisión &gt;5 años",
            "· Inh. absoluta &gt;5 años",
            "· Inh. especial &gt;5 años",
            "· Suspensión empleo &gt;5 años",
            "· Privación permiso &gt;8 años"
          ],
          [
            "· Prisión 3 meses–5 años",
            "· Inhabilitación 1–5 años",
            "· Suspensión empleo 1–5 años",
            "· Privación permiso 1–8 años",
            "· Multa &gt;2 meses",
            "· TBC &gt;30 días",
            "· Loc. permanente 1–3 meses"
          ],
          ["· Privación permiso 3m–1 año", "· Multa 1–2 meses", "· TBC 1–30 días", "· Loc. permanente 1–3 meses"],
          "<strong>Graves:</strong> Procedimiento ordinario · Competencia AP o AN<br><br><strong>Menos graves:</strong> Proc. abreviado · Competencia JPI/JI<br>"
            + "<br><strong>Leves:</strong> Juicio por delito leve · NO detención salvo sin domicilio o sin fianza (art. 495 LECrim)"
        ]
      ]})

    + "<h3 class='m-subtitulo'>3. Penas privativas de libertad — Duración</h3>"
    + tabla({clase: "tabla fs-12 mb-08",
      th: "celda encabezado",
      cabecera: ["Pena", "Duración", "Notas"],
      columnas: ["celda fw-600", "celda", "celda fs-11"],
      filas: [
        [
          {t: "Prisión permanente revisable", clase: "celda fw-600 c-rojo"},
          "Indefinida",
          "Revisión a los 25 años (30 en terrorismo/org. criminal). Reservada para los delitos más graves (asesinato hiperagravado, genocidio...)"
        ],
        [
          "Prisión",
          "Mín. 3 meses — Máx. 20 años<br><small class='c-gris'>(excepcionalmente 25, 30 o 40 años)</small>",
          "Pena &gt;5 años: mitad en régimen cerrado antes del 3er grado. Concurso real: suma con límites de 20-40 años"
        ],
        [
          "Localización permanente",
          "1 día — 3 meses",
          "Obliga a permanecer en domicilio o lugar fijado por el Juez. Propia de delitos leves."
        ],
        [
          "R.P.S. (impago multa)",
          "1 día por cada 2 cuotas impagadas",
          "Responsabilidad personal subsidiaria. Máx.: la mitad de la pena de prisión que hubiera correspondido."
        ]
      ]})

    + "<h3 class='m-subtitulo'>4. Penas privativas de derechos — Resumen</h3>"
    + tabla({clase: "tabla fs-12 mb-08",
      th: "celda encabezado",
      cabecera: ["Pena", "Duración", "Contenido"],
      columnas: ["celda fw-600", "celda", "celda fs-11"],
      filas: [
        [
          "Inhabilitación absoluta",
          "6–20 años",
          "Pérdida de empleos y cargos públicos, derechos políticos, honores. Inhabilita para obtenerlos durante la condena."
        ],
        [
          "Inhabilitación especial",
          "1–20 años",
          "Solo el empleo o cargo concreto y otros análogos. Más frecuente en delitos de funcionarios."
        ],
        ["Suspensión de empleo", "1–6 años", "Priva del ejercicio sin perder el cargo. Menos grave que la inhabilitación."],
        [
          "Privación permiso conducción",
          "3 meses–10 años",
          "Habitual en delitos de tráfico. La policía ejecuta la retirada del carnet."
        ],
        [
          "Privación tenencia/porte armas",
          "3 meses–10 años",
          "La policía retira y custodia el arma. Incluye armas de servicio si el condenado es FCSE."
        ],
        [
          "Prohibición aproximación/comunicación",
          "Variable",
          "Esencial en VG y delitos contra personas. Su incumplimiento es delito de quebrantamiento (art. 468 CP)."
        ],
        [
          "Trabajos en beneficio comunidad (TBC)",
          "1 día–1 año",
          "Requiere consentimiento del penado. No se puede imponer sin él. Frecuente como sustitutivo."
        ]
      ]})

    + "<h3 class='m-subtitulo'>5. Penas accesorias automáticas (Arts. 55-56)</h3>"
    + tabla({clase: "tabla fs-12 mb-05",
      th: "celda encabezado",
      cabecera: ["Pena principal", "Accesoria automática"],
      columnas: ["celda", "celda"],
      filas: [
        [
          "Prisión &gt;10 años",
          "<strong>Inhabilitación absoluta</strong> durante el tiempo de condena (automática, no hace falta que el juez la imponga expresamente)"
        ],
        [
          "Prisión 1–10 años",
          "Inhabilitación especial para empleo o cargo público si el delito se relaciona con el ejercicio de funciones públicas"
        ]
      ]})

    + "<div class='caja-nota mt-08'>"
    + "<strong class='c-marino'>Referencia:</strong> <a class='c-dorado' href='https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a32' target='_blank'>BOE — CP Arts. 32-49</a>"
    + "</div>",

  t3c2: "<h3>Título III, Cap. II — Aplicación de las penas (Arts. 50-79)</h3>" +
    TBL +
    tr("Arts. 50-53","<strong>Multa:</strong> sistema de dias-multa. Cuota diaria: 2-400 euros. Duración: mínimo 10 días, máximo 2 años para delitos graves, 6 meses para menos graves. El impago se sustituye por responsabilidad personal subsidiaria: 1 día de privación de libertad por cada 2 cuotas impagadas.") +
    tr("Art. 54","La responsabilidad personal subsidiaria tiene la misma naturaleza que la pena que sustituye.") +
    tr("Arts. 55-60","<strong>Penas accesorias:</strong> la pena de prisión superior a 10 años lleva aparejada la inhabilitación absoluta. La prisión de 1-10 años puede llevar inhabilitación especial. La pena menos grave puede llevar la suspensión de derechos.") +
    tr("Arts. 61-79","<strong>Reglas de aplicación:</strong> el Juez recorre la escala desde el grado máximo al mínimo según las circunstancias. Si hay atenuantes sin agravantes: pena inferior en grado. Si hay agravantes sin atenuantes: pena en su mitad superior. Si hay atenuantes y agravantes: se compensan. Regla de la tentativa: pena inferior en uno o dos grados. Complicidad: pena inferior en un grado. Concurso ideal (un hecho viola varios preceptos): pena del más grave en su mitad superior. Concurso real (varios delitos): se suman las penas, con límites máximos de 20-40 años según casos.") +
    TBE,

  t3c3: "<h3>Título III, Cap. III — Formas sustitutivas y libertad condicional (Arts. 80-94 bis)</h3>" +
    TBL +
    tr("Arts. 80-87","<strong>Suspensión de la ejecución de la pena privativa de libertad:</strong> requisitos: pena no superior a 2 años (o 5 en ciertos supuestos), reo no condenado por delito doloso anterior, no sea un reincidente habitual. Plazo de suspensión: 2-5 años (delitos leves: 3 meses-1 año). Si durante la suspensión no delinque y cumple las condiciones, se remite la pena. Si delinque, se revoca y cumple la pena.") +
    tr("Art. 84","La suspensión puede condicionarse a: reparar el daño, cumplir trabajos en comunidad, someterse a desintoxicación, pagar multa.") +
    tr("Art. 85","La suspensión se revoca si el penado delinque dolosamente durante el plazo o incumple las condiciones.") +
    tr("Arts. 88","<strong>Sustitución:</strong> derogada en 2015. Las penas de prisión de hasta 1 año pueden ser sustituidas por multa o trabajos en comunidad según régimen actual de suspension.") +
    tr("Arts. 89","<strong>Expulsión judicial de extranjeros:</strong> cuando el extranjero sea condenado a pena de prisión de más de 1 año, el Juez <strong>podrá</strong> acordar la expulsión del territorio nacional en sustitución de la pena. Si la pena es superior a 5 años, la expulsión se acuerda cumplida la parte de la pena que el Juez determine, que no puede ser superior a los dos tercios. La expulsión conlleva prohibición de entrada de 5-10 años. El extranjero que regresa antes de cumplir la prohibición vuelve a cumplir la pena pendiente.") +
    tr("Arts. 90-91","<strong>Libertad condicional</strong> (ahora suspensión de la ejecución del resto de la pena): requisitos: cumplidas 3/4 partes de la condena, buena conducta, pronostico favorable de reinsercion. En prisión permanente revisable: revisión a los 25 años (30 en terrorismo/organización criminal). La libertad condicional se puede adelantar a los 2/3 si hay actividad laboral, cultural o ocupacional acreditada.") +
    tr("Arts. 92-94","Libertad condicional en enfermedades muy graves e incurables / mayores de 70 años / prisión permanente revisable.") +
    tr("Art. 94 bis","Suspensión de condena en personas con dependencia de alcohol o drogas.") +
    TBE,

  t3c4: "<h3>Título III, Cap. IV — Medidas de seguridad (Arts. 95-108)</h3>" +
    TBL +
    tr("Arts. 95-96","<strong>Presupuestos:</strong> el sujeto debe haber cometido un hecho previsto como delito y resultar peligroso. Solo se pueden imponer las medidas previstas en el CP. No pueden ser más graves ni de mayor duración que la pena abstractamente aplicable al delito cometido.") +
    tr("Art. 96","<strong>Clases:</strong> PRIVATIVAS DE LIBERTAD: internamiento en centro psiquiátrico / en centro de deshabituación / en centro educativo especial. NO PRIVATIVAS: inhabilitaciones / prohibiciones / libertad vigilada / custodia familiar / privación de permiso de conducción / expulsión del territorio nacional.") +
    tr("Arts. 97-99","El Juez puede sustituir, modificar o revocar las medidas durante la ejecución según la evolución del sujeto. La medida de internamiento psiquiátrico se ejecuta en centros específicos.") +
    tr("Arts. 100-103","Medidas aplicables a inimputables (art. 20.1, 20.2, 20.3): solo pueden imponerse las medidas privativas de libertad cuando el delito hubiera podido llevar aparejada dicha pena.") +
    tr("Arts. 104-105","Medidas para semiimputables y medidas no privativas de libertad: prohibiciones de residencia, de aproximación, de comunicación, privación del permiso de conducción.") +
    tr("Arts. 106-108","<strong>Libertad vigilada:</strong> medida no privativa de libertad que obliga al penado a someterse a control judicial durante el periodo posterior al cumplimiento de la pena. Obligatoria en delitos contra la libertad sexual y terrorismo. Puede incluir: presentaciones periódicas, prohibición de aproximación, localización electrónica.") +
    TBE,

  t4: "<h3>Título IV — Medidas de seguridad en personas jurídicas (Arts. 33.7 y 129)</h3>" +
    TBL +
    tr("Art. 129","<strong>Consecuencias accesorias para personas jurídicas, empresas y organizaciones</strong> cuando no procede aplicar el art. 31 bis (p. ej. por no tener personalidad jurídica o en delitos donde no se contempla la responsabilidad penal de PJ): clausura temporal o definitiva, disolución, suspensión, prohibición de actividades, intervención judicial.") +
    TBE,

  t5: "<h3>Título V — Responsabilidad civil (Arts. 109-122)</h3>" +
    TBL +
    tr("Art. 109","La ejecución de un delito obliga a reparar los daños y perjuicios causados.") +
    tr("Art. 110","La responsabilidad civil comprende: 1) restitucion; 2) reparación del daño; 3) indemnización de perjuicios materiales y morales.") +
    tr("Art. 111","Restitución: devolución de la misma cosa. Si no es posible, valor de la misma. El tercero de buena fe que la posea no esta obligado.") +
    tr("Art. 112","Reparación: puede realizarla el propio penado o un tercero a su costa.") +
    tr("Art. 113","Indemnización: comprende los perjuicios materiales y morales causados al perjudicado y a sus familiares.") +
    tr("Art. 114","Moderación de la cuantía si la víctima ha contribuido al daño con su conducta.") +
    tr("Art. 115","Los Jueces fijarán la cuota en la sentencia o la reservarán para el procedimiento civil.") +
    tr("Art. 116","Los responsables criminales son también responsables civilmente. Si son varios, se fija la cuota de cada uno, con responsabilidad solidaria en ciertos casos.") +
    tr("Art. 117","Los aseguradores que cubran riesgos derivados del delito responden directamente hasta el límite del seguro.") +
    tr("Art. 118","Responsabilidad civil en supuestos de exención de la responsabilidad criminal: el inimputable responde civilmente (sus tutores o guardadores pueden ser responsables solidarios).") +
    tr("Arts. 119-122","Responsabilidad civil de los participes no punibles / responsabilidad civil subsidiaria del Estado y otras personas jurídicas públicas / responsabilidad civil subsidiaria de personas jurídicas privadas / responsabilidad civil subsidiaria del titular del medio de comunicación.") +
    TBE,

  t6: "<h3>Título VI — Costas procesales (Arts. 123-124)</h3>" +
    TBL +
    tr("Art. 123","Las costas procesales se imponen a los responsables criminales de todo delito. Incluyen los honorarios del abogado y procurador de la acusación particular.") +
    tr("Art. 124","Se incluyen siempre en las costas los honorarios del abogado y procurador de la acusación cuando la víctima sea representada por acusación particular.") +
    TBE,

  t7c1: "<h3>Título VII, Cap. I — Extinción de la responsabilidad criminal (Arts. 130-135)</h3>" +
    TBL +
    tr("Art. 130","<strong>Causas de extinción:</strong> 1) muerte del reo; 2) cumplimiento de la pena; 3) remisión definitiva (liberación condicional); 4) indulto; 5) perdón del ofendido (solo en delitos perseguibles a instancia de parte); 6) prescripción del delito; 7) prescripción de la pena; 8) cancelación de antecedentes.") +
    tr("Art. 131","<strong>Prescripción del delito (plazos):</strong><br>Prisión permanente revisable o pena grave &gt;15 años: 25 años.<br>Pena grave de 10-15 años: 20 años.<br>Pena grave de 5-10 años: 15 años.<br>Pena grave &lt;5 años o pena menos grave: 10 años.<br>Delito leve: 1 año.<br>Terrorismo con resultado de muerte o lesiones graves: no prescribe.") +
    tr("Art. 132","<strong>Cómputo de la prescripción:</strong> desde el día en que se cometió el delito. Se interrumpe cuando el procedimiento se dirige contra el culpable. Si el procedimiento se paraliza durante 6 meses o más sin actuaciones, el plazo continua.") +
    tr("Art. 133","<strong>Prescripción de la pena (plazos):</strong><br>Prisión permanente revisable: 30 años.<br>Penas graves de 10+ años: 20 años.<br>Penas graves de hasta 10 años: 15 años.<br>Penas menos graves: 5 años.<br>Penas leves: 1 año.") +
    tr("Art. 134","Cómputo de la prescripción de la pena: desde la fecha de sentencia firme o desde el quebrantamiento de condena.") +
    tr("Art. 135","Las medidas de seguridad prescriben a los mismos plazos que las penas que hubieran podido imponerse.") +
    TBE,

  t7c2: "<h3>Título VII, Cap. II — Cancelación de antecedentes (Arts. 136-137)</h3>" +
    TBL +
    tr("Art. 136","<strong>Cancelación de antecedentes delictivos:</strong> el condenado que haya extinguido su responsabilidad penal tiene derecho a obtener la cancelación del asiento en el Registro Central de Penados.<br><br>Plazos para obtener la cancelación:<br>Delitos leves y penas leves: 6 meses.<br>Penas menos graves &lt;12 meses: 2 años.<br>Penas menos graves &gt;12 meses: 3 años.<br>Penas graves: 5 años.<br>Prisión permanente revisable: 10 años desde suspensión definitiva.<br><br>Requisitos: no delinquir durante el plazo / tener satisfechas las responsabilidades civiles.") +
    tr("Art. 137","La cancelación de antecedentes no impide a Jueces y Tribunales apreciar la reincidencia cuando las condenas canceladas o susceptibles de cancelación reflejen habitualidad delictiva.") +
    TBE
};
