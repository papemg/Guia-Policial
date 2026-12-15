// ── LOSC ─────────────────────────────────────────────────────────
var loscData = {
  intro: "<h3>LOSC 4/2015</h3>"
    + "<p>LO 4/2015, de 30 de marzo, de protección de la seguridad ciudadana. En vigor desde el 1 de julio de 2015. Deroga la LO 1/1992.</p>"
    + "<p class=\"mt-06\"><span class=\"c-dorado\">Cap. I</span> Disposiciónes generales (Arts. 1-7)<br>"
    + "<span class=\"c-dorado\">Cap. II</span> Documentación e identificación (Arts. 8-13)<br>"
    + "<span class=\"c-dorado\">Cap. III</span> Actuaciónes policíales (Arts. 14-24)<br>"
    + "<span class=\"c-dorado\">Cap. IV</span> Potestades especiales (Arts. 25-29)<br>"
    + "<span class=\"c-dorado\">Cap. V</span> Régimen sancionador (Arts. 30-54)</p>"
    + "<p class=\"mt-06\">54 artículos · 7 disposiciones adicionales · 1 transitoria · 1 derogatoria · 5 finales</p>"
    + "<div class=\"mt-06 p-05-08 bg-ambar borde-ambar r-4 fs-11\"><strong class=\"c-ambar\">Reforma en tramitación:</strong> Existe una Proposición de Ley Orgánica de reforma de la LOSC en el Congreso (XIV y XV Legislatura) sin fecha de aprobación. "
    + "El texto vigente es el original de 2015. Verificar el BOE antes de aplicar. <strong>ISES 7/2025:</strong> no sancionar consumo/tenencia de droga en interior de vehículo estacionado (art. 36.16 LOSC).</div>"
    + ref("ref-losc"),
  cap1: "<h3>Cap. I — Disposiciónes generales (Arts. 1-7)</h3>"
    + TBL
    + tr("Art. 1","Objeto: tutela de la seguridad ciudadana, protección de personas y bienes, mantenimiento de la tranquilidad.")
    + tr("Art. 2","Ámbito: todo el territorio nacional. Excluye defensa nacional y estados de alarma/excepcion/sitio.")
    + tr("Art. 3","Fines: protección de derechos y libertades, funcionamiento de instituciones, convivencia, respeto a las leyes, protección de personas (especialmente menores y discapacitados), uso pacifico de vias y espacios públicos, normalidad en servicios básicos, transparencia.")
    + tr("Art. 4","Principios rectores: legalidad, igualdad de trato, no discriminacion, proporcionalidad, eficacia, eficiencia y responsabilidad. Actuación de FFCCS sujeta al art. 5 LO 2/1986. Intervención solo ante amenaza concreta o comportamiento objetivamente peligroso.")
    + tr("Art. 5","Autoridades: Min. Interior, Secretario de Estado de Seguridad, Delegados y Subdelegados del Gobierno, CCAA con policía propia, autoridades locales.")
    + tr("Art. 6","Cooperación interadministrativa: cooperación y lealtad institucional entre administraciónes.")
    + tr("Art. 7","Deber de colaboración: funcionarios deben colaborar y comunicar hechos graves. FFCCS pueden recabar ayuda de particulares en catástrofes. Seguridad privada tiene deber especial de auxiliar a FFCCS.")
    + TBE
    + ref("ref-losc"),
  cap2: "<h3>Cap. II — Documentación e identificación (Arts. 8-13)</h3>"
    + TBL
    + tr("Art. 8","DNI: documento público y oficial, unico suficiente para acreditar identidad. No puede incluir datos sobre raza, religion, ideologia u orientacion sexual.")
    + tr("Art. 9","Obligatorio desde los 14 años. Personal e intransferible. Debe exhibirse ante agentes cuando sean requeridos. Extravio o sustraccion: comunicar a FFCCS.")
    + tr("Art. 10","Competencias DNI: Ministerio del Interior / DGP. Sujeto a tasa.")
    + tr("Art. 11","Pasaporte: documento público, personal e intransferible. Puede denegarse por condena privativa de libertad, retirada judicial, libertad vigilada con prohibicion de salida o resolución judicial sobre menor. Obligatorio exhibirlo ante agentes.")
    + tr("Art. 12","Competencias pasaporte: DGP en España; Representaciones Diplomaticas en el extranjero. Sujeto a tasa.")
    + tr("Art. 13","Extranjeros: obligación de portar documentación de identidad y de situación regular. No pueden ser privados de ella salvo investigación penal judicial. Obligados a exhibirla ante agentes.")
    + TBE
    + ref("ref-losc"),
  cap3: "<h3>Cap. III — Actuaciónes policíales (Arts. 14-24)</h3>"
    + TBL
    + tr("Art. 14","Ordenes y prohibiciones: las autoridades pueden dictar las estrictamente necesarias mediante resolución motivada.")
    + tr("Art. 15","Entrada en domicilio: solo en los casos de la CE (consentimiento / mandamiento judicial / flagrante delito). Causa adicional: evitar daños inminentes graves. Toda entrada se documenta y remite sin dilacion a la autoridad judicial.")
    + tr("<strong class=\"c-rojo\">Art. 16 CLAVE</strong>","<strong>Identificación:</strong> procede cuando hay indicios de infracción o es necesario para prevenir un delito. Si no es posible in situ: conducción a dependencias policíales, <strong class=\"c-rojo\">máximo 6 horas</strong>. Libro-registro obligatorio. Volante acreditativo al salir. Datos solo para autoridad judicial y Ministerio Fiscal.")
    + tr("Art. 17","Restriccion del transito: pueden limitar circulacion en vias públicas ante alteracion de la seguridad. Controles con identificación, registro de vehiculos o control de efectos personales para prevenir delitos graves.")
    + tr("Art. 18","Comprobaciones en lugares públicos: para impedir porte ilegal de armas, explosivos u objetos peligrosos. Pueden ocupar temporalmente armas con licencia si es necesario para prevenir un delito.")
    + tr("Art. 19","Disposiciónes comunes: estas diligencias no son detención. La aprehension de drogas, armas u otros efectos se hace constar en acta con presuncion de veracidad salvo prueba en contrario.")
    + tr("Art. 20","Cacheo: ante indicios racionales. Agente del mismo sexo. Si afecta a zonas cubiertas, en lugar reservado. Constancia escrita. Puede realizarse contra la voluntad con compulsion proporcional.")
    + tr("Art. 21","Medidas extraordinarias: cierre/desalojo de locales, prohibicion de paso, evacuacion de inmuebles, deposito de explosivos. Solo en emergencia y tiempo imprescindible. Los agentes pueden adoptarlas directamente con ordenes verbales si la urgencia lo exige.")
    + tr("Art. 22","Videocamaras: la autoridad gubernativa y FFCCS pueden grabar mediante camaras legalmente autorizadas.")
    + tr("Art. 23","Reuniones y manifestaciones: protección y, si procede, disolucion conforme a la LO 9/1983. Medidas graduales. Disolucion = ultimo recurso. Previo aviso obligatorio salvo armas o explosivos.")
    + tr("Art. 24","Colaboración entre FFCCS en los supuestos del art. 23.")
    + TBE
    + ref("ref-losc"),
  cap4: "<h3>Cap. IV — Potestades especiales (Arts. 25-29)</h3>"
    + TBL
    + tr("Art. 25","Registro documental obligatorio para: hospedaje, transporte, servicios telefonicos/telemáticos públicos, comercio de objetos usados, alquiler/desguace de vehiculos, compraventa de joyas y metales, cerrajeria, chatarra, productos quimicos peligrosos, embarcaciones de alta velocidad y aeronaves ligeras.")
    + tr("Art. 26","Medidas de seguridad en establecimientos industriales, comerciales, de servicios e infraestructuras críticas (por via reglamentaria).")
    + tr("Art. 27","Espectaculos y actividades recreativas: las autoridades pueden prohibir o suspender cuando haya peligro para personas y bienes. Deportivos: tambien sujetos a la Ley contra la violencia en el deporte.")
    + tr("Art. 28","Control administrativo de armas, explosivos, cartucheria y pirotecnia: corresponde al Gobierno la regulación de fabricacion, comercio, tenencia y uso. FFCCS ejercen la inspeccion y control.")
    + tr("Art. 29","Licencias y permisos de armas y explosivos: los expide la autoridad competente. Pueden suspenderse o revocarse por razones de seguridad. Los tenedores deben facilitar el acceso para comprobacion.")
    + TBE
    + ref("ref-losc"),
  inf_my_graves: "<h3>Art. 35 — Infracciónes muy graves</h3>"
    + "<p class=\"mb-06\">Multa <span class=\"c-rojo\">30.001-600.000</span> euros · Prescripción infracción <span class=\"c-rojo\">2 años</span> · Prescripción sancion <span class=\"c-rojo\">3 años</span>"
    + "</p>"
    + TBL
    + tr("35.1","Reuniones/manifestaciones no comunicadas o prohibidas en infraestructuras de servicios básicos, o intrusion/sobrevuelo en sus recintos, con riesgo para la vida o integridad fisica.",TDR)
    + tr("35.2","Actividades con armas, explosivos, cartucheria o pirotecnia incumpliendo normativa o sin documentación, con perjuicios muy graves.",TDR)
    + tr("35.3","Celebracion de espectaculos/actividades recreativas quebrantando prohibicion o suspension ordenada por la autoridad por razones de seguridad.",TDR)
    + tr("35.4","Proyeccion de haces de luz sobre pilotos o conductores que pueda deslumbrarles o provocar accidentes.",TDR)
    + tr("35.5","Negativa a disolver o retirarse de reuniones/manifestaciones en disolucion con violencia o instrumentos peligrosos.",TDR)
    + TBE
    + ref("ref-art35"),
  inf_graves: "<h3>Art. 36 — Infracciónes graves</h3>"
    + "<p class=\"mb-06\">Multa <span class=\"c-marino\">601-30.000</span> euros · Prescripción infracción <span class=\"c-marino\">1 año</span> · Prescripción sancion <span class=\"c-marino\">2 años</span>"
    + "</p>"
    + TBL
    + tr("36.1","Reuniones/manifestaciones no comunicadas o prohibidas en transito público (sin riesgo para personas).")
    + tr("36.2","Perturbacion grave de la seguridad ciudadana en reuniones o manifestaciones en transito público.")
    + tr("36.3","Impedir u obstaculizar el derecho de reunion o manifestacion.")
    + tr("36.4","Perturbacion grave del orden en actos públicos, espectaculos o eventos.")
    + tr("36.5","Atentados al orden público o provocacion a su alteracion, sin constituir delito.")
    + tr("36.6","Desobediencia o resistencia a la autoridad o sus agentes, sin constituir delito.")
    + tr("36.7","Exhibicion de armas u objetos peligrosos con actitud amenazante fuera de locales autorizados.")
    + tr("36.8","Perturbacion u obstaculizacion de actos de servicio de seguridad ciudadana.")
    + tr("36.9","Uso no autorizado de imagenes o datos de FFCCS que ponga en peligro su seguridad o el exito de una operacion.")
    + tr("36.10","Negativa a identificarse o a colaborar en comprobaciones e identificaciónes.")
    + tr("36.11","Negativa a seguir instrucciónes u ordenes de FFCCS para el restablecimiento del orden público.")
    + tr("36.12","Actividades con armas, explosivos, cartucheria o pirotecnia incumpliendo normativa, sin causar perjuicios muy graves (si los causa: 35.2).")
    + tr("36.13","Deposito de armas o municion fuera del lugar autorizado o en cantidad superior a la permitida.")
    + tr("36.14","Introduccion o tenencia de armas en establecimientos sin autorización.")
    + tr("36.15","Tenencia de armas con licencia o permiso caducado.")
    + tr("36.16","Consumo o tenencia il&iacute;cita de drogas en lugares, v&iacute;as, establecimientos o transportes p&uacute;blicos, o abandono de instrumentos empleados para ello en los mismos. <span class='c-ambar fw-600'>ISES 7/2025:</span> <strong>No sancionar el consumo/tenencia en interior de veh&iacute;culo estacionado</strong> que no sea espacio accesible al p&uacute;blico. Solo aplicar si hay consumo o tenencia en v&iacute;a p&uacute;blica propiamente dicha.")
    + tr("36.17","Plantacion o cultivo de drogas visible al público, sin constituir delito.")
    + tr("36.18","Facilitar o tolerar el consumo ilegal de drogas en locales o establecimientos públicos.")
    + tr("36.19","Tolerancia del trafico de drogas en establecimientos públicos o falta de diligencia en impedirlo.")
    + tr("36.20","Carencia de registros documentales obligatorios u omision de comunicaciónes preceptivas.")
    + tr("36.21","Datos falsos para obtener licencias o autorizaciónes, o alteracion/falsificacion de estas, sin constituir delito.")
    + tr("36.22","Incumplimiento de restricciones a la navegación de embarcaciones de alta velocidad y aeronaves ligeras.")
    + tr("36.23","Comunicación consciente de hechos falsos que motiven movilizacion de emergencias o seguridad (falsa alarma), sin constituir delito.")
    + tr("36.24","Pintadas o ensuciamiento de bienes públicos con daños superiores a 400 euros.")
    + tr("36.25","Escalada no autorizada de edificios o monumentos con riesgo para el escalador o terceros.")
    + tr("36.26","Dejar sueltos o en condiciones de causar daños animales feroces o dañinos.")
    + TBE
    + ref("ref-art36"),
  inf_leves: "<h3>Art. 37 — Infracciónes leves</h3>"
    + "<p class=\"mb-06\">Multa <span class=\"c-verde\">100-600</span> euros · Prescripción infracción <span class=\"c-verde\">6 meses</span> · Prescripción sancion <span class=\"c-verde\">1 año</span>"
    + "</p>"
    + TBL
    + tr("37.1","Reuniones en transito público o manifestaciones incumpliendo la LO 9/1983. Responsable: organizadores o promotores.",TDG)
    + tr("37.2","Exhibicion de objetos peligrosos con animo intimidatorio, sin constituir delito ni infracción grave.",TDG)
    + tr("37.3","Incumplimiento de restricciones de circulacion peatonal en actos públicos con alteraciones menores.",TDG)
    + tr("37.4","<strong>Faltas de respeto y consideracion a miembros de FFCCS</strong> en el ejercicio de sus funciones, sin constituir infracción penal.",TDG)
    + tr("37.5","Negativa a disolver o retirarse de reuniones/manifestaciones en disolucion, sin violencia (con violencia: 35.5 muy grave).",TDG)
    + tr("37.6","Perturbacion leve del orden en actos públicos o espectaculos, sin constituir infracción grave.",TDG)
    + tr("37.7","Conductas contrarias a la seguridad vial sin tipificacion penal.",TDG)
    + tr("37.8","Incumplimiento de medidas de seguridad establecidas para actividades con riesgo para personas.",TDG)
    + tr("37.9","Pintadas o ensuciamiento de bienes públicos con daños iguales o inferiores a 400 euros (superiores: grave, art. 36.24).",TDG)
    + tr("37.10","Impedir u obstaculizar el funcionamiento de servicios de emergencia, sin constituir delito ni infracción grave.",TDG)
    + tr("37.11","Incumplimiento de instrucciónes u ordenes de FFCCS en materia de seguridad ciudadana, sin constituir infracción grave.",TDG)
    + tr("37.12","Tenencia en la via pública de instrumentos idoneos para agredir o defenderse, sin constituir infracción grave.",TDG)
    + tr("37.13","Consumo de bebidas alcoholicas en lugares públicos con perturbacion grave de la tranquilidad.",TDG)
    + tr("37.14","Escalada no autorizada de edificios o monumentos sin riesgo (con riesgo: grave, art. 36.25).",TDG)
    + tr("37.15","Abandono de animales domesticos en condiciones de peligro para su vida, o no adoptar medidas para evitar su escapada.",TDG)
    + TBE
    + ref("ref-art37"),
  sanciones: "<h3>Arts. 38-43 — Sanciones y prescripción</h3>" + tabla({clase: "tabla fs-11 mb-08",
    th: "celda-compacta ta-izq c-gris",
    cabecera: ["Tipo", "Cuantia", "Prescr. infracción", "Prescr. sancion"],
    columnas: ["celda-compacta", "celda-compacta c-verde", "celda-compacta c-verde", "celda-compacta c-verde"],
    filas: [
      ["Leve", "100-600 euro", "6 meses", "1 año"],
      [
        "Grave",
        {t: "601-30.000 euro", clase: "celda-compacta c-marino"},
        {t: "1 año", clase: "celda-compacta c-marino"},
        {t: "2 años", clase: "celda-compacta c-marino"}
      ],
      [
        {t: "Muy grave", clase: "p-4-6"},
        {t: "30.001-600.000 euro", clase: "p-4-6 c-rojo"},
        {t: "2 años", clase: "p-4-6 c-rojo"},
        {t: "3 años", clase: "p-4-6 c-rojo"}
      ]
    ]})
      + TBL
      + tr("Art. 39","Grados mínimo, medio y máximo para graves y muy graves. Ademas de multa: suspension de licencia, clausura del local, comiso. <strong>Pronto pago: reducción del 50%</strong> si se abona voluntariamente antes de la resolución definitiva.")
      + tr("Art. 41","Habilitacion reglamentaria para desarrollo de conductas y sanciones.")
      + tr("Art. 42","Reparacion del daño: el infractor puede ser obligado a reponer los bienes o indemnizar.")
      + tr("Art. 43","Registro Central de Infracciónes contra la Seguridad Ciudadana: para apreciar reincidencia. Datos reservados.")
      + TBE
      + ref("ref-sanc"),
  proc: "<h3>Arts. 44-54 — Procedimiento sancionador</h3>"
    + TBL
    + tr("Art. 44","Régimen jurídico: Ley 39/2015 y Ley 40/2015, con las especialidades de esta Ley.")
    + tr("Art. 45","Subsidiariedad penal: si los hechos son delito, se pasa el tanto de culpa al orgaño judicial y se paraliza el procedimiento administrativo. Non bis in idem.")
    + tr("Art. 46","Acceso a datos de otras administraciónes para instrucción de expedientes sancionadores.")
    + tr("Art. 47","Medidas provisionales antes del procedimiento en situaciónes de urgencia.")
    + tr("Art. 48","Actuaciónes previas: diligencias para determinar si hay indicios de infracción.")
    + tr("Art. 49","Medidas provisionales durante la tramitacion del procedimiento.")
    + tr("Art. 50","Caducidad del procedimiento si se paraliza por causa imputable a la Administración.")
    + tr("Art. 51","Efectos de la resolución: ejecutiva cuando es firme. Pronto pago con reducción del 50%.")
    + tr("<strong class=\"c-rojo\">Art. 52 CLAVE</strong>","<strong>Valor probatorio del atestado:</strong> las declaraciónes de los agentes sobre hechos denunciados formalizadas en el atestado tienen valor probatorio, sin perjuicio de las pruebas que aporte el administrado.")
    + tr("Art. 53","Procedimiento abreviado para infracciónes leves y graves sin complejidad instructora.")
    + tr("Art. 54","Recursos: alzada ante la autoridad superior. Agotada la via administrativa: recurso contencioso-administrativo.")
    + TBE
    + ref("ref-proc")
};
