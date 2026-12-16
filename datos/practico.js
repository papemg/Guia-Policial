// ── DELITOS FRECUENTES ──
var practicoData = {

  lesiones: "<h3>Lesiones y Maltrato</h3>"
    + pracHead()
    + prac('rojo','147.1','Lesiones (tratamiento m&#233;dico/quir&#250;rgico)','S&#237;','Abrev.','Detenci&#243;n. Si el agresor no est&#225; al llegar: investigar, identificar y detener posteriormente. Parte lesiones al m&#233;dico forense. Fotografiar lesiones. Si pareja/expareja: protocolo VG + VPER VioG&#233;n.')
    + prac('verde','147.2','Lesiones leve (golpe/maltrato sin tratamiento)','No','Leve','<strong>Regla general: NO se detiene</strong> (art. 495 LECrim: en delitos leves solo cabe detenci&#243;n si el sujeto no tiene domicilio conocido o no presta fianza). Citar a juicio. <strong>Excepci&#243;n:</strong> si hay relaci&#243;n afectiva se convierte en 153.1 CP (VG, pena hasta 1 a&#241;o) &#8594; s&#237; detenci&#243;n y JVM.')
    + prac('rojo','148','Lesiones agravadas (arma, ensañamiento, menor, VG)','S&#237;','Abrev.','Detenci&#243;n. Recabar informe forense urgente. Fotografiar escena y lesiones. En VG: activar protocolo VioG&#233;n y orden protecci&#243;n si procede.')
    + prac('rojo','149&#8211;150','Lesiones muy graves (mutilaci&#243;n, p&#233;rdida de &#243;rgano)','S&#237;','Ord.','Detenci&#243;n. Escena como homicidio en grado de tentativa. Coordinar con unidades especializadas.')
    + prac('rojo','153.1','Maltrato VG (golpe/amenaza a pareja o expareja mujer)','S&#237;','R&#225;pido','Detenci&#243;n obligatoria. Atestado al JVM. VPER VioG&#233;n inmediata. Solicitar orden de protecci&#243;n en el atestado si la v&#237;ctima lo pide o hay riesgo.')
    + prac('rojo','153.2','Maltrato dom&#233;stico (restantes miembros del n&#250;cleo familiar)','S&#237;','R&#225;pido','Detenci&#243;n. Atestado al Juzgado de Guardia (no al JVM). Misma actuaci&#243;n que VG salvo sistema VioG&#233;n.')
    + prac('rojo','173.2','Maltrato habitual (f&#237;sico/ps&#237;quico en el &#225;mbito familiar)','S&#237;','Abrev.','Detenci&#243;n. Documentar historial de episodios. Testigos. Partes m&#233;dicos anteriores. Atestado al Juzgado competente (JVM si pareja/expareja).')
    + "</tbody></table>",

  amenazas: "<h3>Amenazas y Coacciones</h3>"
    + pracHead()
    + prac('amarillo','169.2','Amenaza de un mal que es delito (matar, lesionar, quemar el coche…), sin condición','Sí','Abrev.','Detención si es flagrante o hay riesgo para la víctima. Documentar el medio (verbal, escrito, WhatsApp, redes). Preservar capturas. Testigos.')
    + prac('amarillo','169.1','Amenaza condicional de un mal que es delito: exige dinero o cualquier otra condición','Sí','Abrev.','Detención. Prisión 1–5 años si consigue lo exigido; 6 meses – 3 años si no. Mitad superior si es por escrito, teléfono u otro medio. Documentar la condición exigida.')
    + prac('amarillo','171.1','Amenaza condicional de un mal que no es delito','Sí','Abrev.','<strong>Circ.: detener si hay riesgo inmediato para la víctima o el autor puede fugarse.</strong> Si no hay riesgo y se conoce su identidad: citar. Documentar y recabar pruebas digitales.')
    + prac('amarillo','171.2','Chantaje: exige dinero a cambio de no revelar hechos de la vida privada o familiar','Sí','Abrev.','Detención si se le sorprende en la entrega o hay riesgo. Preservar los mensajes y, si se pacta una entrega, coordinar con la unidad de investigación.')
    + prac('amarillo','171.4','Amenaza leve VG (a esposa o expareja mujer) o a persona vulnerable conviviente','Sí','Rápido','Detención. Atestado al JVM. VPER VioGén. Orden de protección si procede.')
    + prac('amarillo','171.5','Amenaza leve con armas o instrumentos peligrosos a familiares o convivientes (art. 173.2)','Sí','Rápido','Detención. Intervenir el arma o instrumento. Atestado al Juzgado de Guardia (al JVM si la víctima es pareja o expareja mujer).')
    + prac('verde','171.7','Amenaza leve (fuera de los casos anteriores)','No','Leve','<strong>Solo con denuncia del agraviado</strong>, salvo familiares o convivientes del art. 173.2. No se detiene (art. 495 LECrim). Identificar y citar a juicio por delito leve.')
    + prac('amarillo','172.1','Coacción: impedir con violencia hacer lo que la ley no prohíbe, u obligar a hacer lo que no se quiere','Sí','Abrev.','<strong>Circ.: detener si la coacción está en curso o hay riesgo de que continúe.</strong> Si ya cesó y el autor está identificado: citar. Mitad superior si impide un derecho fundamental o el disfrute de la vivienda (por ejemplo, cambiar la cerradura al inquilino).')
    + prac('amarillo','172.2','Coacción leve VG (a esposa o expareja mujer) o a persona vulnerable conviviente','Sí','Rápido','Detención. Atestado al JVM. Igual que 171.4.')
    + prac('verde','172.3','Coacción leve (fuera de los casos anteriores)','No','Leve','Solo con denuncia del agraviado, salvo familiares o convivientes del art. 173.2. Identificar y citar.')
    + prac('amarillo','172 ter','Acecho/stalking (vigilancia, persecución reiterada)','Sí','Abrev.','<strong>Circ.: raramente flagrante. Se detiene si se sorprende al autor en el momento del acecho o hay riesgo grave.</strong> Lo habitual es documentar el patrón y citar. Prueba digital fundamental.')
    + "</tbody></table>",

  agresion_sexual: "<h3>Agresi&#243;n Sexual (LO 10/2022 + LO 4/2023)</h3>"
    + "<div class='aviso bg-rojo bl-rojo p-05-08 mb-06 fs-11'>"
    + "<strong>Reforma clave:</strong> La LO 10/2022 unific&#243; agresi&#243;n y abuso sexual bajo un &#250;nico tipo. Ya no existe el 'abuso sexual'. "
    + "El eje es el <strong>consentimiento</strong>: si no hay consentimiento libre y expl&#237;cito, es agresi&#243;n sexual independientemente de que haya violencia o no. "
    + "La LO 4/2023 elev&#243; la pena m&#237;nima de la violaci&#243;n con violencia/intimidaci&#243;n a 6 a&#241;os."
    + "</div>"
    + "<div class='aviso bg-ambar bl-ambar p-05-08 mb-06 fs-11'>"
    + "<strong>Protocolo:</strong> Evitar que la v&#237;ctima se asee antes del reconocimiento forense. No repetir el relato innecesariamente. "
    + "Traslado urgente a centro sanitario con protocolo SAVA (ISES 5/2023). Prueba preconstituida siempre que sea posible. Un solo relato forense al menor."
    + "</div>"
    + pracHead()
    + prac('rojo','178.1','Agresi&#243;n sexual b&#225;sica (cualquier acto de significaci&#243;n sexual sin consentimiento, sin acceso carnal)','S&#237;','Abrev.','Detenci&#243;n. Protocolo SAVA. No lavar escena. Preservar prendas en bolsa de papel. Parte forense urgente. Cadena de custodia.')
    + prac('rojo','178.3','Agresi&#243;n sexual atenuada (menor entidad del hecho, sin agravantes del art. 180)','S&#237;','Abrev.','Detenci&#243;n igual. El tipo atenuado lo aplica el juez en sentencia, no condiciona la actuaci&#243;n policial.')
    + prac('rojo','179','Violaci&#243;n (acceso carnal vaginal, anal u oral / introducci&#243;n de miembros u objetos sin consentimiento)','S&#237;','Ord.','Detenci&#243;n. Preservar la escena. Protocolo SAVA urgente. No permitir aseo de la v&#237;ctima antes del reconocimiento forense. Pena: 4-12 a&#241;os (6-12 si hay violencia o intimidaci&#243;n — LO 4/2023).')
    + prac('rojo','180','Agresi&#243;n sexual agravada (m&#250;ltiples autores, arma, v&#237;ctima especialmente vulnerable, relaci&#243;n de superioridad, menores de 16)','S&#237;','Ord.','Detenci&#243;n. Coordinar con UFAM (Unidad de Atenci&#243;n a la Familia y a la Mujer). M&#233;dico forense urgente. Documentar todas las circunstancias agravantes.')
    + prac('rojo','181','Agresi&#243;n sexual a menor de 16 a&#241;os (LO 10/2022: sustituye al antiguo abuso sexual a menores)','S&#237;','Ord.','Detenci&#243;n. Exploración forense &#218;NICA y especializada. <strong>No tomar declaraci&#243;n al menor m&#225;s de lo imprescindible</strong>. Comunicar al MF y servicios de protecci&#243;n de menores. Prueba preconstituida.')
    + prac('rojo','183 bis','Grooming (contacto con menor de 16 a&#241;os a trav&#233;s de TICs para cometer agresi&#243;n sexual)','S&#237;','Abrev.','Detenci&#243;n si hay elemento suficiente. Preservar dispositivos. Coordinar con unidad de delitos inform&#225;ticos. Solicitar medidas de investigaci&#243;n tecnol&#243;gica al juez.')
    + prac('rojo','184','Acoso sexual (en &#225;mbito laboral o an&#225;logo con prevalimiento)','S&#237;','Abrev.','<strong>Raramente flagrante.</strong> Lo habitual: denuncia, atestado y citar al investigado. Testigos y prueba digital. Detener si hay reiteraci&#243;n y riesgo claro.')
    + "</tbody></table>",

  robos: "<h3>Robo y Hurto <span class=\"ises-badge\">LO 1/2026</span></h3>"
    + "<div class='aviso bg-rojo bl-rojo p-06-1 mb-06 fs-11'>"
    + "<strong>LO 1/2026 (en vigor 10/4/2026) — Multirreincidencia y hurto de m&oacute;viles:</strong>"
    + "<ul class='m-lista lh-18'>"
    + "<li><strong>Art. 234.2 (hurto leve &lt;400&euro;):</strong> si el autor acumula <strong>&ge;3 condenas previas por hurto de la misma naturaleza siendo al menos 1 leve</strong> &rarr; pena del tipo b&aacute;sico (pris&oacute;n 6-18 meses) en lugar de multa. "
    + "No computan antecedentes cancelados.</li>"
    + "<li><strong>Art. 235.1.7&ordf; (multirreincidencia agravada):</strong> solo cuentan condenas MG o graves (no leves). Requiere &ge;3 condenas menos graves o graves del T&iacute;tulo XIII.</li>"
    + "<li><strong>Art. 235.1.10&ordf; NUEVO:</strong> hurto agravado cuando el objeto sea <strong>tel&eacute;fono m&oacute;vil o dispositivo con datos personales</strong> (excluidos los que est&aacute;n en venta en comercios). "
    + "Pena: pris&oacute;n 1-3 a&ntilde;os.</li>"
    + "<li><strong>STS 351 y 352/2026 (20/5/2026):</strong> para aplicar 234.2 multirreincidencia, al menos 1 de las 3 condenas previas debe ser leve; para 235.1.7&ordf;, las 3 deben ser MG o graves. "
    + "Las condenas anteriores al 10/4/2026 s&iacute; computan.</li>"
    + "</ul></div>"
    + pracHead()
    + prac('verde','234.1','Hurto leve (&lt;400&euro; · sin multirreincidencia)','No','Leve','Citar. Identificar. Verificar <strong>antecedentes en SIRAJ (Reg. Central de Penados — Ministerio de Justicia)</strong>: si tiene &ge;3 condenas previas por hurto (al menos 1 leve) &rarr; aplicar 234.2 multirreincidencia &rarr; <strong>pena de pris&oacute;n &rarr; detenci&oacute;n</strong> (LO 1/2026).')
    + prac('rojo','234.2','Hurto leve con multirreincidencia (&ge;3 condenas previas, al menos 1 leve) — LO 1/2026','S&#237;','Abrev.','Detenci&#243;n. Comprobar antecedentes en SIRAJ (Reg. Central de Penados — Ministerio de Justicia). La pena sube de multa a pris&oacute;n 6-18 meses. <strong>Clave operativa:</strong> el carterista o hurtador habitual con 3 condenas previas ya no es delito leve.')
    + prac('rojo','234.3','Hurto menos grave (&gt;400&euro; o reincidente)','S&#237;','Abrev.','Detenci&#243;n si flagrante. Recuperar efectos. Testigos y c&#225;maras. Comprobar antecedentes.')
    + prac('rojo','235.1','Hurto agravado (casa habitada / organizaci&#243;n / reincidencia agravada / m&oacute;vil o dispositivo con datos — 235.1.10&ordf; LO 1/2026)','S&#237;','Abrev.','Detenci&#243;n. <strong>235.1.10&ordf; NUEVO:</strong> hurto de m&oacute;vil o dispositivo con datos personales es agravado aunque el valor sea &lt;400&euro;. Preservar escena para lofoscopia.')
    + prac('rojo','235.2','Hurto de especial gravedad (&ge;50.000&euro;)','S&#237;','Ord.','Detenci&#243;n. Coordinar con unidad econ&#243;mica si hay organizaci&#243;n.')
    + prac('rojo','237&#8211;240','Robo con fuerza en las cosas','S&#237;','Abrev.','Detenci&#243;n. Preservar escena para lofoscopia. Testigos. C&#225;maras. Recuperar efectos.')
    + prac('rojo','242','Robo con violencia o intimidaci&#243;n','S&#237;','Ord.','Detenci&#243;n. V&#237;ctima: declaraci&#243;n y parte lesiones. C&#225;maras. Descripci&#243;n del autor.')
    + prac('rojo','242 + armas','Robo con armas o en grupo','S&#237;','Ord.','Detenci&#243;n. Coordinar apoyo. Escena como delito muy grave.')
    + prac('rojo','244','Robo/hurto de uso de veh&#237;culo','S&#237;','Abrev.','<strong>Raramente flagrante.</strong> Detener si el autor conduce el veh&#237;culo en el momento. Si ya lo abandon&#243;: verificar denuncia previa y citar. Restituir veh&#237;culo.')
    + prac('rojo','253','Apropiaci&#243;n indebida','S&#237;','Abrev.','<strong>Casi nunca flagrante</strong> (el incumplimiento es posterior a la entrega l&#237;cita). Lo habitual: denuncia y atestado. Detener si el autor est&#225; presente y hay riesgo de fuga.')
    + "</tbody></table>"
    + "<div class='caja-nota-compacta mt-05'>"
    + "<strong class='c-marino'>Fuente:</strong> STS 351 y 352/2026, de 20 de mayo (recursos de casaci&oacute;n 3642/2023 y 4559/2023) &middot; LO 1/2026, de 8 de abril (BOE-A-2026-7966)"
    + "</div>",


  "daños": "<h3>Daños</h3>"
    + "<div class='aviso bg-azul bl-marino p-05-08 mb-06 fs-11'>"
    + "<strong>Clave: la cuantía.</strong> El coste de reparar o reponer lo dañado decide si es delito leve (hasta 400 €) o menos grave. "
    + "Unir al atestado factura, presupuesto o tasación pericial, y fotografías anteriores a la reparación. "
    + "Los daños dolosos se persiguen de oficio; los imprudentes (art. 267), solo con denuncia del perjudicado."
    + "</div>"
    + pracHead()
    + prac('verde','263.1','Daños leves (hasta 400 €)','No','Leve','<strong>Regla general: no se detiene</strong> (art. 495 LECrim: solo si no tiene domicilio conocido o no presta fianza). Identificar, fotografiar el daño, pedir presupuesto de reparación y remitir el atestado al Juzgado.')
    + prac('amarillo','263.1','Daños (más de 400 €)','Sí','Rápido','<strong>Circ.: la pena es solo de multa.</strong> Detener si es flagrante y no se le puede identificar o hay riesgo de que siga dañando. Si está identificado: investigado no detenido y citación al Juzgado de guardia (juicio rápido, art. 795.1.2.ª f LECrim). Testigos, cámaras y tasación.')
    + prac('amarillo','263.2','Daños agravados: para impedir la actuación de la autoridad o en represalia, con sustancias venenosas o corrosivas, en bienes de uso público (mobiliario urbano, señales, contenedores), con ruina de la víctima o de especial gravedad','Sí','Rápido','Detención si es flagrante. Hacer constar en el atestado la circunstancia que agrava, por ejemplo que rompió el vehículo policial para impedir el traslado. Bienes públicos: informe de valoración del ayuntamiento u organismo titular.')
    + prac('amarillo','265','Daños en vehículos, instalaciones o material de las FFCCS o de las Fuerzas Armadas (más de 1.000 €)','Sí','Abrev.','Detención. <strong>Es el tipo del vehículo policial dañado</strong>: si el daño supera 1.000 €, art. 265 (prisión 2–4 años); si no, 263.2.1.º. Peritación del taller o parque móvil. Reportaje fotográfico antes de reparar.')
    + prac('amarillo','266','Daños mediante incendio, explosión u otro medio de similar potencia destructiva, o poniendo en peligro la vida o integridad de las personas','Sí','Abrev.','Detención. Asegurar la zona y avisar a bomberos. Recoger restos y acelerantes para Policía Científica. Si el incendio pone en peligro la vida o integridad de las personas, se aplica el art. 351 (incendio). Daños a medios de las FFCCS, patrimonio histórico o infraestructuras por estos medios: 4–8 años (266.3).')
    + prac('amarillo','264','Daños informáticos: borrar, dañar o hacer inaccesibles datos, programas o documentos electrónicos ajenos, con resultado grave','Sí','Abrev.','Raramente flagrante. Recoger la denuncia y preservar las evidencias: no apagar ni manipular los equipos. Coordinar con la unidad de delitos tecnológicos.')
    + prac('verde','267','Daños por imprudencia grave (más de 80.000 €)','No','Abrev.','Solo con denuncia del perjudicado; su perdón extingue la acción. Por debajo de 80.000 €, o sin imprudencia grave, no hay delito: vía civil. Frecuente en accidentes de tráfico: atestado e informe técnico.')
    + prac('verde','LOSC 37.13','Daños o deslucimiento (pintadas, carteles) de bienes de uso público, o de bienes privados en la vía pública, sin delito','No','LOSC','Infracción leve, multa 100–600 €: acta-denuncia. Si limpiar o reparar tiene un coste, valorar el delito del art. 263.')
    + "</tbody></table>"
    + "<div class='caja-nota mt-05'>"
    + "<strong class='c-rojo'>Entre parientes (art. 268):</strong> cónyuges no separados, ascendientes, descendientes y hermanos, y afines en primer grado si conviven, "
    + "están exentos de responsabilidad penal por los daños que se causen entre sí (responden solo civilmente), "
    + "salvo que haya violencia, intimidación o abuso de la vulnerabilidad de la víctima por edad o discapacidad. No se aplica a los extraños que participen."
    + "</div>",

  resistencia: "<h3>Resistencia y atentado</h3>"
    + "<div class='aviso bg-azul bl-marino p-05-08 mb-06 fs-11'>"
    + "<strong>De más a menos grave</strong> (los policías son agentes de la autoridad, art. 7.1 LO 2/1986):"
    + "<ol class='m-lista lh-18'>"
    + "<li><strong>Atentado (art. 550):</strong> agredir o acometer al agente, u oponerle resistencia grave con violencia o intimidación grave. Contra agentes: prisión 6 meses – 3 años.</li>"
    + "<li><strong>Resistencia o desobediencia grave (art. 556.1):</strong> sin esa violencia o intimidación. Prisión 3 meses – 1 año o multa.</li>"
    + "<li><strong>Desobediencia o resistencia no grave, negarse a identificarse o dar datos falsos (LOSC 36.6):</strong> infracción grave, 601–30.000 €.</li>"
    + "<li><strong>Faltas de respeto a un agente (LOSC 37.4):</strong> infracción leve, 100–600 €. Solo es delito (leve, art. 556.2) la falta de respeto a la autoridad, no a sus agentes.</li>"
    + "</ol></div>"
    + pracHead()
    + prac('amarillo','550','Atentado contra agentes: agredir, acometer (basta el ataque, aunque no cause lesión) u oponer resistencia grave con violencia o intimidación grave, de servicio o con ocasión de él','Sí','Rápido','Detención. En el atestado: qué hizo exactamente y contra qué agente; que los agentes iban identificados (uniforme, placa o aviso verbal) y actuaban en sus funciones. Parte de lesiones de cada agente. Testigos y grabaciones. Las lesiones se castigan además del atentado.')
    + prac('amarillo','551','Atentado agravado: con armas u objetos peligrosos, lanzando objetos contundentes o líquidos inflamables, con vehículo de motor, o en motín en prisión','Sí','Abrev.','Detención. Intervenir y precintar el arma u objeto. Vehículo: inmovilizarlo y hacer reportaje fotográfico. Contra agentes: prisión 3 años y 1 día – 4 años y 6 meses.')
    + prac('amarillo','554.2–3','Atentado contra quien auxilia a los agentes, contra bomberos, sanitarios o equipos de socorro en una emergencia, o contra vigilantes de seguridad privada que cooperan con las FFCCS','Sí','Rápido','Detención. Mismas penas que el atentado. Recoger la declaración y el parte de lesiones de cada víctima, e identificar a los vigilantes (TIP).')
    + prac('amarillo','556.1','Resistencia o desobediencia grave a la autoridad o sus agentes, sin violencia ni intimidación graves','Sí','Rápido','<strong>Circ.: detener si la resistencia impide la actuación o persiste.</strong> Desobediencia: debe constar una orden previa, clara y concreta, de un agente identificado, y la negativa abierta a cumplirla. Recoger en el atestado las palabras exactas de la orden y de la respuesta. Si no es grave: LOSC 36.6.')
    + prac('verde','LOSC 36.6','Desobediencia o resistencia no grave; negarse a identificarse o dar datos falsos','No','LOSC','Infracción grave, multa 601–30.000 €: acta-denuncia. Si no se puede identificar o se niega: traslado a dependencias solo para identificarle, máximo 6 horas (art. 16.2 LOSC). No es una detención.')
    + prac('verde','LOSC 37.4','Faltas de respeto y consideración a un agente en sus funciones','No','LOSC','Infracción leve, multa 100–600 €. Anotar las expresiones exactas. Si son amenazas, valorar los arts. 169–171 CP.')
    + prac('verde','556.2','Falta de respeto a la autoridad (no a sus agentes) en el ejercicio de sus funciones','No','Leve','Delito leve, multa 1–3 meses. Solo protege a la autoridad (alcaldes, jueces, fiscales…). A un policía se le aplica la LOSC 37.4.')
    + "</tbody></table>"
    + "<div class='caja-nota mt-05'>"
    + "<strong class='c-rojo'>Fuera de servicio:</strong> si se agrede a un agente <strong>con ocasión</strong> de sus funciones (por ejemplo, en represalia por una actuación anterior), también es atentado. "
    + "Si la agresión no tiene nada que ver con su cargo, son lesiones o el delito que corresponda."
    + "</div>",

  orden_publico: "<h3>Desórdenes públicos <span class=\"ises-badge\">LO 14/2022</span></h3>"
    + "<div class='aviso bg-ambar bl-ambar p-05-08 mb-06 fs-11'>"
    + "<strong>LO 14/2022 (en vigor 12/1/2023):</strong> suprime la sedición y reescribe el art. 557. "
    + "El tipo agravado es ahora el 557.2 (multitud). Ya no existen el 557 ter ni el 559 (difusión de mensajes que inciten a los desórdenes)."
    + "</div>"
    + pracHead()
    + prac('amarillo','557.1','Desórdenes públicos: en grupo y para atentar contra la paz pública, con violencia o intimidación sobre personas o cosas, cortando vías públicas con peligro para la vida o la salud, o invadiendo instalaciones y alterando gravemente servicios esenciales','Sí','Rápido','Detención de los autores identificados en el acto. <strong>Individualizar a cada detenido:</strong> qué hizo, cuándo y quién lo vio; no basta con que formara parte del grupo. Grabaciones propias y de cámaras. Lesiones, amenazas y daños se castigan aparte (557.6).')
    + prac('amarillo','557.2','Desórdenes cometidos por una multitud cuyo número, organización y propósito sean idóneos para afectar gravemente el orden público','Sí','Abrev.','Detención. Prisión 3–5 años e inhabilitación. Documentar el número de personas, la organización (convocatoria, coordinación, material) y el propósito.')
    + prac('amarillo','557.3','Desórdenes llevando instrumentos peligrosos o con pillaje','Sí','Abrev.','Pena en su mitad superior; con armas de fuego, pena superior en grado. Intervenir los instrumentos. Pillaje: inventariar los efectos recuperados y localizar a sus dueños.')
    + prac('amarillo','557.5','Provocar una avalancha o estampida en un lugar concurrido, con peligro para la vida o la salud','Sí','Abrev.','Prisión 6 meses – 2 años. Identificar al autor y el medio (grito de alarma, bengala, gas). Testigos y grabaciones del recinto.')
    + prac('amarillo','557 bis','Invadir u ocupar en grupo oficinas, establecimientos o locales (aunque estén abiertos al público), con perturbación relevante','Sí','Abrev.','<strong>Circ.: pena de prisión 3–6 meses o multa.</strong> Requerir antes a los ocupantes que salgan y dejar constancia. Detener si persisten o hay incidentes; si no, identificar y denunciar. Una vivienda no es este delito: usurpación (art. 245) o allanamiento (art. 202).')
    + prac('amarillo','558','Perturbación grave del orden en juzgados, actos públicos, colegios electorales, oficinas públicas, centros docentes o espectáculos deportivos o culturales','Sí','Abrev.','<strong>Circ.: pena de prisión 3–6 meses o multa.</strong> Detener si la perturbación persiste tras el requerimiento. Se le puede prohibir acudir a esos lugares o eventos. Si no es grave: LOSC 36.1.')
    + prac('amarillo','561','Falsa alarma: afirmar o simular un peligro o siniestro que moviliza a policía, sanitarios o salvamento','Sí','Abrev.','Identificar el origen: pedir a la sala (112, 091, 062) la grabación y el número de la llamada, y la relación de medios movilizados con su coste.')
    + prac('verde','LOSC 36.3','Desórdenes en vías o espacios públicos, o cortar la vía con mobiliario urbano, vehículos, contenedores o neumáticos, con alteración grave, sin delito','No','LOSC','Infracción grave, multa 601–30.000 €: acta-denuncia con la identificación de los responsables.')
    + prac('verde','LOSC 36.7','Negarse a disolver una reunión o manifestación cuando la autoridad lo ordena (art. 5 LO 9/1983)','No','LOSC','Infracción grave. Antes de disolver, avisar de forma audible y dejar constancia de la hora, el medio y quién dio la orden.')
    + "</tbody></table>"
    + "<div class='caja-nota mt-05'>"
    + "<strong class='c-rojo'>Cortes de calle:</strong> solo son delito (557.1.b) si se hacen en grupo, con violencia o intimidación y con peligro para la vida o la salud. "
    + "Sin eso, LOSC 36.3 si la alteración es grave, o 37.1 / 37.3 en una reunión o manifestación."
    + "</div>",

  falsedades: "<h3>Falsedades documentales</h3>"
    + "<div class='aviso bg-azul bl-marino p-05-08 mb-06 fs-11'>"
    + "<strong>Situaci&#243;n habitual en patrulla:</strong> persona que exhibe DNI, TIE, permiso de conducci&#243;n o tarjeta de residencia que no es suyo o que est&#225; falsificado. "
    + "En todos los casos: <strong>aprehender el documento</strong>, consignar en el atestado y remitir al Juzgado."
    + "</div>"
    + pracHead()
    + prac('rojo','390','Falsificaci&#243;n de documento p&#250;blico por particular (alterar, simular, falsificar DNI, TIE, pasaporte...)','S&#237;','Ord.','Detenci&#243;n si flagrante. Aprehender el documento. Cotejo con SAID (Sistema Autom&#225;tico de Identificaci&#243;n Dactilar — huellas dactilares e impresiones de la escena del delito) y SIS II (Sistema de Informaci&#243;n Schengen — alertas europeas sobre personas y objetos buscados). Informe pericial de documentoscopia. Atestado al JCI si hay organizaci&#243;n.')
    + prac('rojo','392','Uso de documento oficial falso (quien lo usa aunque no lo fabricara)','S&#237;','Abrev.','Detenci&#243;n. Aprehender el documento. Verificar en bases de datos. Si es TIE o documento de extranjero: coordinar con unidad de extranjeria.')
    + prac('rojo','393','Exhibici&#243;n de DNI/TIE ajeno o falsificado a agente o en tr&#225;mite','S&#237;','Abrev.','<strong>Situaci&#243;n m&#225;s frecuente.</strong> Detenci&#243;n. Identificar al verdadero titular del documento. Aprehender el documento. Si el titular es extranjero en situaci&#243;n irregular: puede concurrir con art. 53.1.a LO 4/2000. Dos hechos distintos.')
    + prac('rojo','401','Usurpaci&#243;n del estado civil (hacerse pasar por persona concreta)','S&#237;','Abrev.','Detenci&#243;n si flagrante. M&#225;s grave que el 393: el autor asume la identidad completa de otra persona (no solo usa su documento). Documentar c&#243;mo se descubri&#243; la usurpaci&#243;n.')
    + prac('rojo','395','Falsificaci&#243;n de documento privado (contrato, albar&#225;n, factura...)','S&#237;','Abrev.','Detenci&#243;n si flagrante. Aprehender el documento. Pericial documentoscopia.')
    + prac('rojo','396','Uso de documento privado falso','S&#237;','Abrev.','<strong>Circ.: detener si el uso del documento falso es flagrante y el hecho es grave.</strong> Si el autor est&#225; identificado y no hay riesgo de fuga: citar. Aprehender el documento siempre.')
    + prac('rojo','400','Tenencia de &#250;tiles para falsificar (m&#225;quinas, tintas, plantillas...)','S&#237;','Abrev.','Detenci&#243;n. Aprehender todos los &#250;tiles. Diligencia de entrada y registro si hay base suficiente. Posible concurso con 390.')
    + prac('verde','403','Intrusismo profesional (ejercer profesi&#243;n sin t&#237;tulo: m&#233;dico, abogado, agente de polic&#237;a...)','No','Abrev.','Detenci&#243;n si hay ejercicio activo y flagrante. Documentar la actividad ejercida y la falta de titulaci&#243;n.')
    + "</tbody></table>"
    + "<div class='caja-nota mt-05'>"
    + "<strong class='c-rojo'>Clave:</strong> Quien <strong>fabrica</strong> el documento responde por el art. 390 (m&#225;s grave). "
    + "Quien solo lo <strong>usa</strong> sin haberlo fabricado responde por el 392/393 (pena inferior en grado). "
    + "Pueden concurrir ambos si la misma persona fabrica y usa. El DNI ajeno sin falsificar es el <strong>393</strong>, no el 390."
    + "</div>",
};
