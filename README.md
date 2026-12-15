# Compendio Jurídico Policial (CJP)

Compendio de la normativa fundamental aplicable al día a día policial: Código Penal con pena, detención y procedimiento de cada delito, delitos frecuentes con la actuación policial inmediata, LECrim e Instrucciones de la Secretaría de Estado de Seguridad (ISES), LOSC 4/2015 y otras leyes de interés para las Fuerzas y Cuerpos de Seguridad.

**Web publicada:** https://papemg.github.io/Guia-Policial/ (la versión original, sin las mejoras de este repositorio, sigue en https://pauan9616.github.io/Guia-Policial/)

> ⚠️ Herramienta de apoyo formativo e interno. Comprueba siempre la vigencia de cada norma en el [BOE](https://www.boe.es) antes de aplicarla.

## Autoría

Este compendio, su contenido jurídico y el código original son obra de **[pauan9616](https://github.com/pauan9616)**, autor del repositorio original [pauan9616/Guia-Policial](https://github.com/pauan9616/Guia-Policial). Todo el mérito del trabajo de recopilación y redacción es suyo.

El autor original ha dejado el proyecto, así que el desarrollo continúa en este repositorio ([papemg/Guia-Policial](https://github.com/papemg/Guia-Policial)), que nació como bifurcación (*fork*) del original y ahora es el repositorio principal. Las aportaciones posteriores (reestructura en archivos, listas de precursores del art. 371, arreglos para móvil, vigilancia del BOE…) se indican en el historial de commits.

## Instalar en el móvil

La guía se puede instalar como una app (icono **Guía Policial** en la pantalla de inicio, a pantalla completa) y **funciona sin conexión**: basta con abrirla una vez con cobertura. En la web, al pie de la página, el enlace «Instalar en el móvil y usar sin conexión» explica cómo hacerlo en iPhone y Android.

## Qué contiene

| Pestaña | Contenido |
|---|---|
| **Código Penal** | Libro I (parte general) y Libro II (delitos): pena, si procede la detención y tipo de procedimiento de cada artículo, con buscador y filtros |
| **Delitos frecuentes** | Fichas prácticas por tipo de delito con la actuación policial inmediata |
| **LECrim & ISES** | Policía Judicial, detención, derechos del detenido, entrada y registro, procedimientos… |
| **ISES Operativas** | Instrucciones de la Secretaría de Estado de Seguridad con impacto en la actuación diaria |
| **Leyes FFCCS** | LOPJ, Hábeas corpus, LOFCS, LO 1/2004, Extranjería… |
| **LOSC 4/2015** | Ley de Seguridad Ciudadana: actuaciones, infracciones y sanciones |
| **Referencias** | Enlaces a las fuentes oficiales |

## Cómo verla en tu ordenador

No hace falta instalar nada: descarga o clona el repositorio y **abre `index.html` con doble clic** en cualquier navegador. Funciona sin servidor y sin paso de compilación.

## Cómo se publica

La web es estática y se publica con **GitHub Pages** desde la rama `master`: cualquier cambio que se fusione en `master` aparece en la web publicada en uno o dos minutos. Si tras una actualización ves la versión antigua, recarga la página sin caché (Ctrl+Mayús+R, o Cmd+Mayús+R en Mac).

## Estructura de archivos

```
index.html              Estructura de la página: cabecera, pestañas, menús y contenedores vacíos
css/
  estilos.css           Estilos generales (cabecera, pestañas, tabla del Código Penal, móvil…)
  contenido.css         Clases para el contenido de tablas y paneles (celda, encabezado, c-rojo…)
js/
  ayudas.js             Funciones que construyen tablas: tr(), prac(), pracHead(), tablaUmbrales()
  app.js                Lógica: tabla del Código Penal, buscador, filtros, pestañas y menús laterales
datos/
  codigo-penal.js       Código Penal, Libro II: un artículo por línea
  libro1.js             Código Penal, Libro I (parte general)
  practico.js           Delitos frecuentes
  lecrim.js             LECrim e ISES 10/2025
  ises.js               ISES operativas
  leyes.js              Leyes FFCCS
  losc.js               LOSC 4/2015
```

**Orden de carga** (lo fija `index.html` y es importante): `js/ayudas.js` → `datos/*.js` → `js/app.js`. Los datos usan las funciones de `ayudas.js`, y `app.js` usa los datos.

### Cómo están hechos los datos

**Código Penal** (`datos/codigo-penal.js`): una lista `CP` con un objeto por artículo:

```js
{art:"138.1", delito:"Homicidio doloso", pena:"Prisión 10–15 años", det:"grave", proc:"ord"},
```

- `det` (detención): `grave` · `menos_grave` · `leve` · `disp` (disposición sin pena propia)
- `proc` (procedimiento): `ord` (ordinario) · `abr` (abreviado) · `rap` (rápido) · `lev` (delito leve) · `disp`
- Encabezados: `{tipo:"titulo", texto:"…"}`, `{tipo:"capitulo", texto:"…"}`, `{tipo:"seccion", texto:"…"}`
- Tablas de cantidades (arts. 368–370): campo `umbrales`:

  ```js
  umbrales:{fondo:"bg-ambar", columna:"Notoria importancia (…)",
    filas:[
      ["Cocaína", "&ge; 750 g"],
      ["Heroína", "&ge; 300 g"]
    ],
    nota:"Acuerdo Pleno Sala 2ª TS 19/11/2001 …"}
  ```

**Resto de pestañas**: objetos (`lecrimData`, `practicoData`, `leyesData`…) en los que cada clave es una entrada del menú lateral y su valor es el HTML que se muestra. La clave coincide con el atributo del menú en `index.html` (por ejemplo, `data-prac="lesiones"` → `practicoData.lesiones`). Para las tablas se usan las funciones de `js/ayudas.js`:

```js
TBL + tr("Art. 16", "Identificación: procede cuando…")      // fila artículo + texto
prac("rojo", "147.1", "Lesiones", "Sí", "Abrev.", "Detención…") // fila de delito frecuente
```

### Estilos

- No se usan estilos en línea (`style="…"`). Se usan las clases de `css/contenido.css`: **componentes** (`celda`, `encabezado`, `caja-nota`, `aviso`…) y **utilidades** de una propiedad (`c-rojo`, `bg-ambar`, `fs-11`, `mb-06`…).
- `css/estilos.css` está dentro de `@layer base`, de modo que las clases de `contenido.css` siempre tienen prioridad sobre él.

## Vigilancia automática del BOE

Las leyes cambian y la guía tiene que seguirlas. Para no depender de enterarse por casualidad, el repositorio tiene una **vigilancia automática del BOE**: un pequeño servicio que funciona fuera de GitHub, en un equipo de quien mantiene el repositorio, y que no modifica nunca el contenido de la guía.

**Qué leyes vigila** (texto consolidado del BOE, mediante su [API de datos abiertos](https://www.boe.es/datosabiertos/)):

Código Penal, LECrim, LO 4/2015 (LOSC), LOPJ, LO 2/1986 (LOFCS), LO 1/2004 (violencia de género), LO 4/2000 (extranjería), LO 5/2000 (menores), Ley 4/2009 y RD 129/2017 (precursores de drogas).

**Fuera del BOE**, por el art. 371 CP (precursores):

- **UE**, cada día: los actos que modifican los Reglamentos (CE) 273/2004 y 111/2005 (lista de sustancias catalogadas), según la base de datos de la Oficina de Publicaciones de la UE (la de EUR-Lex).
- **ONU**, solo de marzo a mayo (la Comisión de Estupefacientes se reúne en marzo): la Lista Roja de la JIFE y los documentos de decisiones de la CND. El art. 371 remite a los Cuadros I y II de la Convención de 1988, así que un cambio en la ONU cambia el delito sin que cambie el texto del BOE.

**Cómo funciona:**

1. Cada día a las 07:30 compara la fecha de actualización de cada artículo con la que vio la última vez.
2. Si un artículo cambia, descarga la versión nueva y la anterior y comprueba que el **texto legal** ha cambiado de verdad (ignora las notas editoriales del BOE y los retoques de metadatos).
3. Abre **un issue por cada norma modificadora** en [papemg/Guia-Policial](https://github.com/papemg/Guia-Policial/issues?q=label%3A%22seguimiento+normativo%22), con la etiqueta `seguimiento normativo` y el título `BOE: <ley> modificado por <norma> (…)`. El issue incluye:
   - el enlace a la norma que modifica y la fecha de entrada en vigor;
   - la lista de artículos afectados, con **en negrita los que aparecen en la guía** (los detecta leyendo los datos de la guía en la rama principal (`master`) de este repositorio);
   - para cada artículo, el texto anterior y el nuevo en formato *diff* (líneas con `-` eliminadas, con `+` añadidas) y el enlace al BOE.
4. Si la misma norma modifica más artículos en días posteriores, los añade como comentario al mismo issue.

**Qué hacer con un issue de la vigilancia:**

- Revisa el cambio en el BOE (el *diff* es una ayuda, no sustituye a la lectura del texto consolidado).
- Si afecta a la guía, actualiza las entradas (pena, detención, procedimiento, notas) en un *pull request* que incluya `Closes #<número>` en la descripción, para que el issue se cierre al fusionarlo.
- Si no afecta a la guía (por ejemplo, un artículo que la guía no recoge), ciérralo como *not planned* indicando el motivo.

La vigilancia tiene una página de estado privada (cuándo se ejecutó, leyes revisadas, issues abiertos y en qué *pull request* y repositorio se han fusionado) y avisa al mantenedor cuando abre un issue. Si quieres que vigile otra ley, abre un issue pidiéndolo.

## Contribuir

Lee [CONTRIBUTING.md](CONTRIBUTING.md). Si trabajas con un agente de IA, este debe leer [AGENTS.md](AGENTS.md).

## Licencia

El repositorio original no indica ninguna licencia, así que el contenido y el código originales siguen siendo de su autor, [pauan9616](https://github.com/pauan9616). Para reutilizarlos fuera de GitHub, consulta antes con él.
