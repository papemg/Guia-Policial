# Cómo contribuir

¡Gracias por querer mejorar el compendio! Es una herramienta que se usa en la calle, así que lo más importante es que **lo que pone sea correcto y esté vigente**. Estas normas sirven para que cada cambio sea fácil de revisar y no se cuelen errores.

## 1. Exactitud jurídica (lo más importante)

- **Comprueba cada artículo, pena y plazo en el texto consolidado del BOE** antes de escribirlo. Por ejemplo, el Código Penal: https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444
- **Cita la fuente** en la descripción del *pull request*: norma, artículo y enlace al BOE, DOUE, sentencia o instrucción.
- Ten en cuenta las **reformas recientes**. Un manual o un apunte de hace unos años puede estar desfasado: por ejemplo, la reforma de los desórdenes públicos de 2022 (LO 14/2022) o la de los procedimientos de 2025 (LO 1/2025).
- Si algo es dudoso o depende de la interpretación (jurisprudencia, criterio de la Fiscalía…), dilo en el propio texto en lugar de presentarlo como regla general.
- No copies textos con derechos de autor (manuales, academias, bases de datos de pago). Redacta con tus palabras y cita la norma.

## 2. Cómo proponer un cambio

1. Antes de empezar, mira los [issues](../../issues) por si ya está apuntado o alguien lo está haciendo. Si es algo grande, abre un issue antes de ponerte a escribir.
2. Crea una **rama** con un nombre descriptivo (`art-371-precursores`, `fix-movil-ui`…).
3. **Un tema por pull request.** No mezcles, por ejemplo, contenido nuevo con un arreglo visual: se revisan y se aceptan por separado.
4. Escribe en el *pull request* **qué cambias, por qué y de dónde sale** (fuentes).
5. Quien mantiene el repositorio ([papemg](https://github.com/papemg)) revisa el *pull request* y decide qué se incorpora a `master`.

## 3. Antes de enviar, comprueba

- [ ] Abres `index.html` con doble clic y la página carga sin errores (en el navegador: F12 → Consola).
- [ ] La sección que has tocado se ve bien **en el móvil** (o con la ventana estrecha, unos 390 px), sin que la página se desplace hacia los lados.
- [ ] El buscador del Código Penal encuentra lo que has añadido.
- [ ] Si has tocado `css/`, `js/`, `datos/`, `iconos/` o `manifest.webmanifest`, has ejecutado `node herramientas/versiones.js` (para que los navegadores y la app instalada descarguen la versión nueva y no usen la que tenían guardada).
- [ ] Todo el texto está en **español**, con tildes y eñes correctas.

## 4. Normas de estilo del código

- **Nada de estilos en línea** (`style="…"`). Usa las clases de `css/contenido.css` y, si ninguna sirve, añade una allí con un nombre claro.
- **Sin herramientas de compilación ni dependencias.** La web tiene que poder abrirse con doble clic y publicarse tal cual en GitHub Pages.
- Los **datos** van en `datos/` y la **lógica** en `js/`. No mezcles contenido jurídico con código.
- En `datos/codigo-penal.js`: **un artículo por línea**, con los campos `art`, `delito`, `pena`, `det` y `proc` (valores en el [README](README.md#cómo-están-hechos-los-datos)).
- Los textos van entre comillas dobles `"…"`. Si dentro necesitas comillas, usa las simples `'…'` o las españolas «…».
- Respeta el **orden de carga** de los scripts en `index.html`: `ayudas.js` → `datos/*.js` → `app.js`.

## 5. Mensajes de commit

En español, en presente y explicando qué cambia. Por ejemplo:

```
Art. 382 bis: añade abandono del lugar del accidente
```

Si usas un asistente o agente de IA, **no añadas líneas de atribución automática** (`Co-Authored-By`, «Generated with…») en los commits ni en los *pull requests*.
