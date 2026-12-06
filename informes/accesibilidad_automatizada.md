# Verificación automatizada de accesibilidad del sitio "Scrum Accesible"

**Las herramientas automatizadas no determinan conformidad; falta revisión manual.**

- Fecha: 2026-11-29
- Objetivo de diseño del sitio: WCAG 2.2 AA. Este informe no afirma que el sitio sea conforme.
- Build probado: `npm run build` y luego `npx vite preview --port 4173 --strictPort` (base `/`).
- Entorno: macOS 26.5.2, Node 26.13.1, npm 11.20.0.

## Versiones de las herramientas

| Herramienta | Versión | Navegador |
| --- | --- | --- |
| @axe-core/cli | 4.14.1 (motor axe-core 4.14.1) | Google Chrome 158.0.8127.37 headless + chromedriver 158.0.8127.37 (descargado con `npx @puppeteer/browsers install chromedriver@158.0.8127.37`) |
| pa11y | 10.0.0 (runners: HTML_CodeSniffer 2.6.0 y axe-core 4.13.0) | Chrome for Testing 158.0.8127.88 de puppeteer 25.19.0 |
| scripts/reflow.mjs (comprobación propia, complementaria) | puppeteer 25.19.0 | Chrome for Testing 158.0.8127.88 |

## Comandos exactos

```bash
# axe-core (una corrida por tema; 9 URL por corrida)
npx @axe-core/cli <URL1> <URL2> ... <URL9> \
  --chromedriver-path <ruta>/chromedriver --load-delay 1000 \
  --save axe-<tema>.json --dir informes/crudo/<antes|despues>

# pa11y (una corrida por URL y tema)
npx pa11y --standard WCAG2AA --runner axe --runner htmlcs --include-warnings --reporter json <URL>

# Todo junto (lo que se ejecutó):
CHROMEDRIVER=<ruta>/chromedriver scripts/a11y.sh informes/crudo/despues
node scripts/reflow.mjs        # 320 px: scroll horizontal y objetivos < 24 px
```

En la corrida "antes", pa11y se ejecutó sin `--include-warnings` (solo errores).

## URLs probadas

Cada ruta se probó con `?tema=claro` y `?tema=oscuro` (el parámetro fuerza el tema solo en esa carga):

`http://localhost:4173` + `/`, `/marco`, `/roles`, `/roles/product-owner`, `/roles/developers`, `/roles/scrum-master`, `/agentes`, `/instalacion`, `/no-existe` (página 404).

Limitación: axe y pa11y analizan el estado inicial de cada página. No abren el menú de tema, no despliegan los `<details>` de las prácticas ni cambian los filtros.

## Resultados antes de corregir

| Ruta | axe (claro / oscuro) | pa11y, errores (claro / oscuro) | Reflow 320 px y objetivos < 24 px |
| --- | --- | --- | --- |
| / | 0 / 0 | 0 / 0 | 4 enlaces de 23 px de alto (tarjetas de secciones) |
| /marco | 0 / 0 | 1 / 1 | Scroll horizontal de página: 516 px en 320 px |
| /roles | 0 / 0 | 0 / 0 | 3 enlaces de 23 px de alto (tarjetas de roles) |
| /roles/product-owner | 0 / 0 | 0 / 0 | Sin hallazgos |
| /roles/developers | 0 / 0 | 0 / 0 | Sin hallazgos |
| /roles/scrum-master | 0 / 0 | 0 / 0 | Sin hallazgos |
| /agentes | 0 / 0 | 0 / 0 | Scroll horizontal de página: 326 px en 320 px |
| /instalacion | 0 / 0 | 0 / 0 | Sin hallazgos |
| /no-existe | 0 / 0 | 0 / 0 | Sin hallazgos |

Hallazgo de pa11y en /marco (HTML_CodeSniffer, `WCAG2AA.Principle3.Guideline3_2.3_2_2.H32.2`): el formulario de filtros no tenía botón de envío.

## Correcciones

1. Filtros de /marco: el `<form>` pasó a `<div role="search">` (los filtros se aplican al cambiar, no hay envío).
2. Scroll horizontal en /marco: el texto oculto para lectores de pantalla (`sr-only`, posición absoluta) dentro de las tablas escapaba del contenedor desplazable. Se añadió `position: relative` al contenedor de tablas y a la insignia de tipo de respaldo.
3. Scroll horizontal en /agentes: una ruta larga sin espacios (marco/agentes/diseno_agentes_v0.1.md). Se añadió `overflow-wrap: break-word` al `body`.
4. Enlaces de las tarjetas: `inline-block` con relleno vertical; ahora miden al menos 24 px de alto.
5. Hallado al revisar capturas: el enlace "Saltar al contenido" perdía su relleno al recibir foco. Se corrigió.
6. Advertencia de HTML_CodeSniffer `H39.3.NoCaption`: se añadió `<caption>` a las tablas de componentes y de criterios.

## Resultados finales

| Ruta | axe: violaciones (claro / oscuro) | axe: incompletos | pa11y: errores (claro / oscuro) | pa11y: advertencias por tema | Reflow 320 px y objetivos ≥ 24 px |
| --- | --- | --- | --- | --- | --- |
| / | 0 / 0 | 0 | 0 / 0 | 1 | Sin hallazgos |
| /marco | 0 / 0 | 0 | 0 / 0 | 67 | Sin hallazgos |
| /roles | 0 / 0 | 0 | 0 / 0 | 1 | Sin hallazgos |
| /roles/product-owner | 0 / 0 | 0 | 0 / 0 | 1 | Sin hallazgos |
| /roles/developers | 0 / 0 | 0 | 0 / 0 | 1 | Sin hallazgos |
| /roles/scrum-master | 0 / 0 | 0 | 0 / 0 | 1 | Sin hallazgos |
| /agentes | 0 / 0 | 0 | 0 / 0 | 13 | Sin hallazgos |
| /instalacion | 0 / 0 | 0 | 0 / 0 | 5 | Sin hallazgos |
| /no-existe | 0 / 0 | 0 | 0 / 0 | 1 | Sin hallazgos |

**Qué no se analizó.** Las cifras de la tabla corresponden al estado inicial de cada página. No se analizaron el contenido plegado de los `<details>` de las 19 prácticas en /marco (criterio, evidencia, respaldo, alternativa y contraargumento), los estados de los filtros de /marco (otros valores de rol, evento o artefacto y tipo, ni la lista vacía), ni el menú de tema abierto. La columna de reflow y objetivos sale de `scripts/reflow.mjs`, una comprobación propia, no de axe ni de pa11y.

Advertencias de pa11y (todas de HTML_CodeSniffer; requieren juicio humano, no son errores). Totales de las 18 corridas:

| Código | Total | Qué es | Situación |
| --- | --- | --- | --- |
| `1_4_3.G18.Abs` | 148 | No puede calcular el contraste de elementos con posición absoluta | Son textos `sr-only` (invisibles) y el enlace de salto oculto. Revisar contraste del enlace de salto a mano (pendiente) |
| `1_4_10.C32,C31,C33,C38,SCR34,G206` | 22 | Recuerda que el texto preformateado puede exigir scroll en dos dimensiones | Los bloques `<pre>` usan `white-space: pre-wrap`; la comprobación a 320 px no encontró scroll de página. Confirmar a mano |
| `4_1_2.H91.Select.Value` | 6 | No encuentra un valor del `<select>` para la API de accesibilidad | Los tres filtros de /marco. Confirmar con lector de pantalla que se anuncia la opción elegida |
| `1_3_1.H85.2` | 6 | Sugiere agrupar opciones con `<optgroup>` | Las listas son cortas; decisión de diseño pendiente |

axe-core reporta, además, una frase fija: solo una parte de los problemas de accesibilidad se puede detectar automáticamente.

Comprobaciones propias de teclado hechas con puppeteer (no sustituyen la revisión manual): el orden de Tab empieza en "Saltar al contenido", que lleva el foco a `#contenido`; todos los elementos enfocados probados muestran contorno sólido de 3 px; el menú de tema se abre con Enter, se recorre con flechas y cambia el tema; al navegar entre páginas el foco pasa al contenido principal y cambia el título del documento.

Resultados crudos: `informes/crudo/antes/` e `informes/crudo/despues/`. Los JSON de axe (unos 4 MB cada uno) no se versionan; se regeneran con `scripts/a11y.sh`.

## Revisión manual pendiente

### Teclado
- [ ] Recorrer cada ruta solo con Tab y Shift+Tab: orden lógico, nada inalcanzable, ninguna trampa de foco.
- [ ] Foco visible en todos los controles, en tema claro y oscuro, incluido el enlace "Saltar al contenido".
- [ ] Menú de tema: abrir con Enter y Espacio, mover con flechas, cerrar con Esc y volver el foco al botón.
- [ ] Filtros de /marco: cambiar cada `<select>` con teclado; el conteo de resultados se actualiza.
- [ ] `<details>` de cada práctica: abrir y cerrar con Enter y Espacio.
- [ ] Enlaces de descarga en /instalacion: se activan con Enter.
- [ ] Ningún contenido aparece solo al pasar el ratón.

### Lector de pantalla (por ejemplo VoiceOver con Safari y NVDA con Firefox o Chrome)
- [ ] Idioma: lee en español; las citas en inglés de la Scrum Guide se leen en inglés.
- [ ] Landmarks: banner, navegación "Principal", main, contentinfo; navegación "En esta página" y "Roles".
- [ ] Jerarquía de encabezados con sentido en cada ruta.
- [ ] Insignias de tipo de respaldo: se anuncian como "Tipo de respaldo: (b) Hueco de evidencia", etc.
- [ ] Tablas: se anuncian título (caption) y encabezados de fila y columna.
- [ ] Cambio de filtros: se anuncia "N prácticas de 19" (región `aria-live`).
- [ ] Al cambiar de página se anuncia el nuevo contenido y el título.
- [ ] Menú de tema: se anuncia el estado de cada opción (marcada o no).

### Zoom y reflow
- [ ] Zoom del navegador al 200 %: sin pérdida de contenido ni de funciones, en ambos temas.
- [ ] Zoom al 400 % (equivale a unos 320 px de ancho CSS): sin scroll horizontal de página; las tablas pueden desplazarse dentro de su región.
- [ ] Espaciado de texto aumentado (interlineado, espaciado de letras y palabras): no se corta texto.
- [ ] Contraste de las insignias, del aviso de borrador y del texto atenuado, medido a mano en ambos temas.
- [ ] Con "reducir movimiento" activado en el sistema, el menú de tema no se anima.
- [ ] Abrir los `<details>` de las prácticas y cambiar los filtros de /marco, y repetir axe y pa11y en esos estados (no se analizaron).

## Vuelta 1 de revisión (2026-11-29)

Cambios: comandos de /instalacion alineados con la skill actualizada; P16, guía del Scrum Master y agente Developers sincronizados con las fuentes; Inicio dice "dos o más equipos piloto"; descargas copiadas de nuevo (idénticas a propuestas_skills/ salvo .gitkeep, comprobado con `diff -r`).

Se repitieron axe, pa11y y `scripts/reflow.mjs` con los mismos comandos en las rutas que cambiaron (/, /marco, /roles/scrum-master, /agentes, /instalacion), en ambos temas. axe: 0 violaciones y 0 incompletos. pa11y: 0 errores; advertencias por ruta iguales a la tabla final. Reflow a 320 px: sin hallazgos en las 18 combinaciones. Resultados crudos: `informes/crudo/vuelta1/`. Sigue valiendo la sección "Qué no se analizó".

## Página nueva /como-se-usa (2026-11-30)

Cambios: página "Cómo se usa" con diagrama SVG inline de los tres agentes (versión horizontal desde 1024 px y vertical por debajo; solo una visible a la vez), leyenda con texto, descripción larga en lista ordenada, pasos 0 a 11 del flujo y recuadro de reglas clave. Enlace nuevo en la navegación entre "Los 3 agentes" e "Instalación". `/como-se-usa` se añadió a `scripts/a11y.sh` y `scripts/reflow.mjs`.

Se repitieron axe, pa11y y `scripts/reflow.mjs` con los mismos comandos en las 10 rutas, en ambos temas. Resultados crudos: `informes/crudo/como-se-usa/`.

| Ruta | axe: violaciones (claro / oscuro) | axe: incompletos | pa11y: errores (claro / oscuro) | pa11y: advertencias por tema | Reflow 320 px y objetivos ≥ 24 px |
| --- | --- | --- | --- | --- | --- |
| /como-se-usa | 0 / 0 | 37 por tema (color-contrast) | 38 / 38 (los mismos incompletos de axe que pa11y reporta como error) | 1 (`G18.Abs`, enlace de salto) | Sin hallazgos |
| Las otras 9 rutas | 0 / 0 | 0 | 0 / 0 | sin cambios | Sin hallazgos |

**Contraste del texto del diagrama (no resuelto por las herramientas).** axe no puede calcular el fondo del texto que está dentro de un SVG ("overlapped by another element"), ni con `<text>` ni con HTML en `<foreignObject>`; se probó también quitar los `rect` y `role="img"`, sin cambio. Por eso quedan como "incompletos" (axe) o "errores" (pa11y, que marca `needsFurtherReview: true`). No son violaciones confirmadas. Corrección aplicada: el texto pasó a HTML dentro de `<foreignObject>` con fondo explícito, y el indicador de botón pulsado dejó de ser un carácter de texto. Comprobación propia con puppeteer (colores calculados del navegador, fórmula de WCAG 2.x), mínimo por tipo de caja:

| Fondo del texto | Claro | Oscuro |
| --- | --- | --- |
| Persona (`secondary`) | 16,44:1 | 14,50:1 |
| Agente (`primary`) | 17,18:1 | 14,23:1 |
| Skill y etiquetas de flechas (`background`) | 19,80:1 | 18,97:1 |
| Salida (`muted`) | 18,16:1 | 14,50:1 |
| Flechas y bordes (`foreground` sobre `background`) | 19,80:1 | 18,97:1 |

Pendiente de revisión manual: medir a mano el contraste del diagrama en ambos temas; comprobar con VoiceOver y NVDA que se anuncian el título y la descripción del SVG (`role="img"`, `<title>`, `<desc>`); comprobar el diagrama en Safari (usa `<foreignObject>`); zoom al 200 % y 400 %.

## Línea base Storybook 2026-12-05

**Una prueba automática no establece conformidad con WCAG; falta revisión manual.** Esta es la línea base del "antes" de la migración de shadcn/ui a Untitled UI (Fase 1 de MIGRACION.md). Las fallas NO se corrigen en esta fase.

- Rama y commit: `migracion-untitled`, 566b192. Fecha: 2026-12-05.
- Herramientas: Storybook 11.0.2, @storybook/addon-a11y 11.0.2 (axe-core 4.14.1), vitest 5.1.2 con @vitest/browser-playwright (playwright 1.65.2, Chromium), Node 26.13.1.
- Configuración: `.storybook/preview.tsx` con `a11y: { test: 'error' }` (cualquier violación de axe hace fallar la story).
- Comando: `npx vitest run --project=storybook --reporter=default --reporter=json --outputFile.json=informes/crudo/2026-12-05_storybook_base/resultado.json` (equivale a `npm run test-storybook` más reporte JSON).
- Resultado: 79 stories en 11 archivos; 63 pasan y 16 fallan. Todas las fallas son de axe, una regla por story.
- Crudo: `informes/crudo/2026-12-05_storybook_base/` (resultado.json, salida.txt, README.md).

| Componente | Stories | Pasan | Fallan | Reglas de axe que fallan |
| --- | --- | --- | --- | --- |
| ui/Alert | 8 | 6 | 2 | color-contrast (Destructiva, Con Icono) |
| ui/Button | 10 | 9 | 1 | color-contrast (Variantes) |
| ui/Card | 6 | 6 | 0 | ninguna |
| ui/DropdownMenu | 7 | 2 | 5 | aria-hidden-focus (Abierto, Con Casillas Y Opciones, Con Submenu, Texto Largo, Tema Oscuro) |
| ui/NativeSelect | 7 | 7 | 0 | ninguna |
| ui/Table | 7 | 5 | 2 | scrollable-region-focusable (Movil 320, Contenido Largo) |
| DiagramaUso | 4 | 4 | 0 | ninguna |
| Layout | 7 | 7 | 0 | ninguna |
| SelectorTema | 8 | 2 | 6 | aria-hidden-focus (Menu Abierto Con Teclado, Elegir Oscuro/Claro/Sistema Con Teclado, Tema Oscuro, Movil 320) |
| Texto | 8 | 8 | 0 | ninguna |
| TipoBadge | 7 | 7 | 0 | ninguna |
| **Total** | **79** | **63** | **16** | color-contrast 3, aria-hidden-focus 11, scrollable-region-focusable 2 |

Detalle de las fallas:
- color-contrast: el rojo destructive sobre su fondo claro mide 4:1 en Button (Variantes) y 4,49:1 en Alert (mínimo exigido 4,5:1 para texto normal).
- aria-hidden-focus (11): con un menú abierto, el arnés marca elementos ocultos con `aria-hidden` que aún contienen elementos enfocables. Puede ser el efecto de Radix al ocultar el resto de la página mientras el menú está abierto, o un falso positivo del arnés. No está resuelto: queda marcado para revisión manual con lector de pantalla.
- scrollable-region-focusable (2): el contenedor de la tabla con scroll horizontal (`data-slot="table-container"`) no es enfocable ni tiene contenido enfocable, así que un usuario de teclado podría no poder desplazarlo.

**Qué no se analizó.** Solo stories aisladas de componentes (estado fijo de cada una), no el sitio completo ni sus rutas; esas corridas están en las secciones anteriores. No se evalúa lector de pantalla, uso real del teclado, zoom, ni el contraste de estados no cubiertos por una story. Las stories que pasan no demuestran ausencia de problemas: axe detecta solo una parte.

### Lista de comprobación manual pendiente (ninguna marcada como hecha)

Teclado
- [ ] DropdownMenu y SelectorTema: abrir con Enter y Espacio, mover con flechas, cerrar con Esc y comprobar que el foco vuelve al botón.
- [ ] Submenú de DropdownMenu: abrir y cerrar con flecha derecha e izquierda.
- [ ] Table con scroll horizontal (320 px y contenido largo): comprobar si se puede desplazar con teclado (Tab hasta la región y flechas). Registrar si no se puede.
- [ ] Ningún componente atrapa el foco; el orden de Tab es lógico.

Foco visible
- [ ] Contorno de foco visible en Button, NativeSelect, elementos de menú, enlaces y región de la tabla, en tema claro y oscuro.

Lector de pantalla (VoiceOver con Safari y NVDA con Firefox o Chrome)
- [ ] Con un menú abierto (DropdownMenu y SelectorTema): ¿se anuncia el menú, sus opciones y el estado marcado? ¿Se puede llegar a algún elemento oculto con `aria-hidden`? Decidir si aria-hidden-focus es real o falso positivo del arnés.
- [ ] Alert: se anuncia el rol y el contenido (también el icono decorativo).
- [ ] Table: se anuncian título, encabezados y celdas.
- [ ] NativeSelect: se anuncia la opción elegida.

Zoom y contraste
- [ ] Zoom al 200 % y a 320 px de ancho: sin pérdida de contenido ni de funciones; sin scroll horizontal de página (las tablas pueden desplazarse dentro de su región).
- [ ] Medir a mano el contraste del rojo destructive en Alert y Button, en tema claro y oscuro.
- [ ] Espaciado de texto aumentado: no se corta texto.
