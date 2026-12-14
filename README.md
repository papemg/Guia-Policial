# Compendio Jurídico Policial (CJP)

Compendio de la normativa fundamental aplicable al día a día policial: Código Penal con pena, detención y procedimiento de cada delito, delitos frecuentes con la actuación policial inmediata, LECrim e Instrucciones de la Secretaría de Estado de Seguridad (ISES), LOSC 4/2015 y otras leyes de interés para las Fuerzas y Cuerpos de Seguridad.

**Web publicada:** https://pauan9616.github.io/Guia-Policial/

> ⚠️ Herramienta de apoyo formativo e interno. Comprueba siempre la vigencia de cada norma en el [BOE](https://www.boe.es) antes de aplicarla.

## Autoría

Este compendio, su contenido jurídico y el código original son obra de **[pauan9616](https://github.com/pauan9616)**, autor del repositorio original [pauan9616/Guia-Policial](https://github.com/pauan9616/Guia-Policial). Todo el mérito del trabajo de recopilación y redacción es suyo.

Este repositorio ([papemg/Guia-Policial](https://github.com/papemg/Guia-Policial)) es una bifurcación (*fork*) para proponer mejoras al original mediante *pull requests*. Las aportaciones de la bifurcación se indican en el historial de commits.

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

La web es estática y se publica con **GitHub Pages** desde la rama `main`: cualquier cambio que se fusione en `main` aparece en la web publicada en uno o dos minutos. Si tras una actualización ves la versión antigua, recarga la página sin caché (Ctrl+Mayús+R, o Cmd+Mayús+R en Mac).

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

## Contribuir

Lee [CONTRIBUTING.md](CONTRIBUTING.md). Si trabajas con un agente de IA, este debe leer [AGENTS.md](AGENTS.md).

## Licencia

El repositorio original no indica ninguna licencia, así que el contenido y el código siguen siendo de su autor. Para reutilizarlos fuera de GitHub, consulta antes con [pauan9616](https://github.com/pauan9616).
