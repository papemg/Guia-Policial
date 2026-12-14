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
    + prac('rojo','169','Amenazas condicionales de delito grave','S&#237;','Ord.','Detenci&#243;n. Documentar medio (verbal, escrito, WhatsApp, redes). Preservar capturas. Testigos.')
    + prac('rojo','170','Amenaza condicional de mal que no sea delito','S&#237;','Abrev.','<strong>Circ.: detener si riesgo inmediato para la v&#237;ctima o el autor puede fugarse.</strong> Si no hay riesgo y se conoce identidad: citar. Documentar y recabar pruebas digitales.')
    + prac('rojo','171.1','Amenaza no condicional','S&#237;','Abrev.','<strong>Circ.: detener si la amenaza es grave, reciente y hay riesgo de reiteraci&#243;n.</strong> Si el autor est&#225; identificado y no hay riesgo inmediato: citar. Si relaci&#243;n afectiva: art. 171.4 VG &#8594; detenci&#243;n y JVM.')
    + prac('rojo','171.4','Amenaza leve VG (a pareja o expareja mujer)','S&#237;','R&#225;pido','Detenci&#243;n. Atestado al JVM. VPER VioG&#233;n. Orden de protecci&#243;n si procede.')
    + prac('rojo','172.1','Coacci&#243;n (impedir hacer lo que la ley no proh&#237;be)','S&#237;','Abrev.','<strong>Circ.: detener si la coacci&#243;n est&#225; en curso o hay riesgo de que contin&#250;e.</strong> Si ya ces&#243; y el autor est&#225; identificado: citar. Documentar el acto de coacci&#243;n.')
    + prac('rojo','172.2','Coacci&#243;n leve VG (a pareja o expareja mujer)','S&#237;','R&#225;pido','Detenci&#243;n. Atestado al JVM. Igual que 171.4.')
    + prac('rojo','172 ter','Acecho/stalking (vigilancia, persecuci&#243;n reiterada)','S&#237;','Abrev.','<strong>Circ.: raramente flagrante. Se detiene si se sorprende al autor en el momento del acecho o hay riesgo grave.</strong> Lo habitual es documentar el patr&#243;n y citar. Prueba digital fundamental.')
    + "</tbody></table>",

  agresion_sexual: "<h3>Agresi&#243;n Sexual (LO 10/2022 + LO 4/2023)</h3>"
    + "<div style='background:#fde8e8;border-left:3px solid var(--danger);padding:.5rem .8rem;margin-bottom:.6rem;font-size:11px;border-radius:0 4px 4px 0'>"
    + "<strong>Reforma clave:</strong> La LO 10/2022 unific&#243; agresi&#243;n y abuso sexual bajo un &#250;nico tipo. Ya no existe el 'abuso sexual'. El eje es el <strong>consentimiento</strong>: si no hay consentimiento libre y expl&#237;cito, es agresi&#243;n sexual independientemente de que haya violencia o no. La LO 4/2023 elev&#243; la pena m&#237;nima de la violaci&#243;n con violencia/intimidaci&#243;n a 6 a&#241;os."
    + "</div>"
    + "<div style='background:#fdf3d8;border-left:3px solid var(--warn);padding:.5rem .8rem;margin-bottom:.6rem;font-size:11px;border-radius:0 4px 4px 0'>"
    + "<strong>Protocolo:</strong> Evitar que la v&#237;ctima se asee antes del reconocimiento forense. No repetir el relato innecesariamente. Traslado urgente a centro sanitario con protocolo SAVA (ISES 5/2023). Prueba preconstituida siempre que sea posible. Un solo relato forense al menor."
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
    + "<div style='background:#fde8e8;border-left:3px solid var(--danger);padding:.6rem 1rem;margin-bottom:.6rem;font-size:11px;border-radius:0 4px 4px 0'>"
    + "<strong>LO 1/2026 (en vigor 10/4/2026) — Multirreincidencia y hurto de m&oacute;viles:</strong>"
    + "<ul style='margin:.4rem 0 0 1rem;line-height:1.8'>"
    + "<li><strong>Art. 234.2 (hurto leve &lt;400&euro;):</strong> si el autor acumula <strong>&ge;3 condenas previas por hurto de la misma naturaleza siendo al menos 1 leve</strong> &rarr; pena del tipo b&aacute;sico (pris&oacute;n 6-18 meses) en lugar de multa. No computan antecedentes cancelados.</li>"
    + "<li><strong>Art. 235.1.7&ordf; (multirreincidencia agravada):</strong> solo cuentan condenas MG o graves (no leves). Requiere &ge;3 condenas menos graves o graves del T&iacute;tulo XIII.</li>"
    + "<li><strong>Art. 235.1.10&ordf; NUEVO:</strong> hurto agravado cuando el objeto sea <strong>tel&eacute;fono m&oacute;vil o dispositivo con datos personales</strong> (excluidos los que est&aacute;n en venta en comercios). Pena: pris&oacute;n 1-3 a&ntilde;os.</li>"
    + "<li><strong>STS 351 y 352/2026 (20/5/2026):</strong> para aplicar 234.2 multirreincidencia, al menos 1 de las 3 condenas previas debe ser leve; para 235.1.7&ordf;, las 3 deben ser MG o graves. Las condenas anteriores al 10/4/2026 s&iacute; computan.</li>"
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
    + "<div style='margin-top:.5rem;padding:.5rem .8rem;background:var(--surface2);border:1px solid var(--border);border-radius:4px;font-size:11px'>"
    + "<strong style='color:var(--accent)'>&#128204; Fuente:</strong> STS 351 y 352/2026, de 20 de mayo (recursos de casaci&oacute;n 3642/2023 y 4559/2023) &middot; LO 1/2026, de 8 de abril (BOE-A-2026-7966)"
    + "</div>",


  falsedades: "<h3>Falsedades documentales</h3>"
    + "<div style='background:#e8eef8;border-left:3px solid var(--accent);padding:.5rem .8rem;margin-bottom:.6rem;font-size:11px;border-radius:0 4px 4px 0'>"
    + "<strong>Situaci&#243;n habitual en patrulla:</strong> persona que exhibe DNI, TIE, permiso de conducci&#243;n o tarjeta de residencia que no es suyo o que est&#225; falsificado. En todos los casos: <strong>aprehender el documento</strong>, consignar en el atestado y remitir al Juzgado."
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
    + "<div style='margin-top:.5rem;padding:.6rem .8rem;background:var(--surface2);border:1px solid var(--border);border-radius:4px;font-size:11px'>"
    + "<strong style='color:var(--danger)'>&#9888; Clave:</strong> Quien <strong>fabrica</strong> el documento responde por el art. 390 (m&#225;s grave). Quien solo lo <strong>usa</strong> sin haberlo fabricado responde por el 392/393 (pena inferior en grado). Pueden concurrir ambos si la misma persona fabrica y usa. El DNI ajeno sin falsificar es el <strong>393</strong>, no el 390."
    + "</div>",
};
