# Instrucciones para agentes de IA

Este archivo es para asistentes y agentes de código (Claude Code, Codex, Copilot…) que trabajen en este repositorio. Las personas, mejor que lean [README.md](README.md) y [CONTRIBUTING.md](CONTRIBUTING.md).

## Qué es

Web estática en español: un compendio jurídico para policías (Código Penal, LECrim, LOSC, ISES…), publicado con GitHub Pages. La usan agentes en servicio para decidir si detienen, qué procedimiento sigue un delito y qué deben hacer en el momento. **Un error de contenido puede tener consecuencias reales.**

## Reglas de contenido (no negociables)

1. **No inventes ni completes de memoria** artículos, penas, plazos, cuantías ni números de norma. Comprueba cada dato en el texto consolidado del BOE (https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444 para el Código Penal) o en la fuente oficial (DOUE, EUR-Lex, sentencias del TS, ISES).
2. Si no puedes comprobar algo, **no lo escribas**: dilo en tu respuesta o márcalo como pendiente en un issue.
3. Ten en cuenta las reformas: el texto vigente manda sobre lo que «se sabe».
4. Todo el contenido visible va **en español**.
5. No cambies contenido jurídico como efecto secundario de un cambio técnico.

## Arquitectura

- Sin compilación, sin `npm`, sin módulos ES y sin `fetch`. Los datos son archivos `.js` que definen variables globales, para que `index.html` funcione también abierto con doble clic (`file://`). **No los conviertas a JSON** ni añadas dependencias.
- Orden de carga, fijado en `index.html`: `js/ayudas.js` → `datos/*.js` → `js/app.js`.
  - `js/ayudas.js`: `ref()`, `tr()`, `prac()`, `pracHead()`, `tablaUmbrales()`, `textoUmbrales()` y las constantes `TD`, `TDA`, `TDG`, `TDR`, `TBL`, `TBE`.
  - `datos/*.js`: `CP`, `libro1Data`, `practicoData`, `lecrimData`, `isesData`, `leyesData`, `loscData`.
  - `js/app.js`: `renderTable()`, filtros, buscador, `navTo()` y los menús laterales.
- Las claves de los objetos de datos coinciden con los atributos del menú en `index.html`: `data-prac`, `data-panel` (LECrim), `data-ises`, `data-ley`, `data-losc` y `data-l1`. Si una clave no existe, la página muestra «Próximamente».
- Formato de `CP`: `{art, delito, pena, det, proc}` con `det` ∈ `grave|menos_grave|leve|disp` y `proc` ∈ `ord|abr|rap|lev|disp`. Los encabezados son `{tipo:"titulo"|"capitulo"|"seccion", texto}`. Las tablas de cantidades van en `umbrales:{fondo, columna, filas:[[a,b]…], nota}`.

## Estilos

- **Prohibidos los estilos en línea.** Usa las clases de `css/contenido.css` (componentes como `celda` o `encabezado` y utilidades como `c-rojo`, `fs-11` o `mb-06`). Si hace falta una clase nueva, añádela allí, en el grupo que le corresponda.
- `css/estilos.css` está dentro de `@layer base`. Las clases de `contenido.css` están fuera de capa y, por eso, siempre ganan. No saques `estilos.css` de la capa: cambiaría el aspecto de muchas tablas.
- Las reglas para móvil de `estilos.css` (`@media (max-width:700px)` y `480px`) afectan a la tabla del Código Penal. Usa selectores que no alcancen a las tablas anidadas (`.cp-table>thead>tr>th`, no `.cp-table th`).

## Cómo comprobar un cambio

- Sintaxis: `node --check js/*.js datos/*.js`.
- Si has tocado `css/`, `js/`, `datos/`, `iconos/` o `manifest.webmanifest`, ejecuta `node herramientas/versiones.js` antes del commit: actualiza el `?v=` de cada archivo en `index.html` y la lista y la `VERSION` de `sw.js`. Sin eso, los móviles con la app instalada no reciben la versión nueva.
- La app funciona sin conexión gracias a `sw.js` (service worker). No edites a mano el bloque `<precarga>` de `sw.js`. Un archivo nuevo que cargue `index.html` entra solo en la lista; uno que se cargue de otra forma hay que añadirlo a mano en `herramientas/versiones.js`.
- El logo está en `herramientas/logo.html`; los PNG de `iconos/` se generan con `herramientas/iconos.sh`.
- Ábrelo en un navegador, incluido con 390 px de ancho, y revisa la consola: ningún error y nada que desborde hacia los lados.
- Si el cambio es solo de estructura (refactorización), la página debe quedar **idéntica**: mismo texto y, en cada estado (pestañas, menús, filtros, búsquedas), el mismo estilo calculado y la misma posición de cada elemento. Compáralo antes y después.

## Git y pull requests

- Una rama y un *pull request* por tema. Mensajes de commit en español.
- **Sin atribución automática**: nada de `Co-Authored-By`, «Generated with…» ni similares en commits y *pull requests*.
- Este es el repositorio principal del proyecto. Nació como bifurcación de [pauan9616/Guia-Policial](https://github.com/pauan9616/Guia-Policial), cuyo autor (dueño del contenido original) lo ha abandonado. **No abras *pull requests* al repositorio original.** La autoría original debe seguir reconocida en el README. Pide confirmación antes de publicar nada.
- Las tareas pendientes están en los issues de este repositorio, con las etiquetas `contenido pendiente`, `mejora técnica` y `seguimiento normativo`.
- Los issues titulados `BOE: <ley> modificado por <norma> (…)` los abre la vigilancia automática del BOE (ver README). Traen el *diff* del texto legal; contrástalo siempre con el texto consolidado del BOE antes de cambiar la guía, y cierra el issue desde el *pull request* con `Closes #<número>`.
