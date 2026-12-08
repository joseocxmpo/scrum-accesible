# Migración a Untitled UI + Storybook

Rama de trabajo: `migracion-untitled`. Un PR por fase o por componente.
Antes de empezar: etiqueta `v0.1` en main (estado con shadcn, citado en la tesis). Hecho el 2026-12-05 sobre 54e1f23.

## Fase 1. Storybook sobre lo que ya existe (línea base)
- [x] `npm create storybook@latest --features docs test a11y`
- [x] `npx storybook add @storybook/addon-mcp`
- [x] `.storybook/preview.ts`: `parameters.a11y.test = 'error'` y decorador de tema claro/oscuro
- [x] `claude mcp add --transport http storybook http://localhost:6006/mcp --scope project`
- [x] Stories de los componentes actuales (6 de ui/ + 5 del sitio) con todos sus estados
- [x] Guardar resultados de accesibilidad de esta línea base en informes/crudo/AAAA-MM-DD_storybook_base/
- [ ] PUERTA 1: apruebo la línea base

## Fase 2. Base de Untitled UI
- [x] Instalación manual para Vite (guía de Untitled UI): paquetes, theme.css, globals.css, utilidades
- [x] Decidir tokens: marca #E85002 (brand-600; botón #C44300), Inter, radios de Untitled UI
- [x] Unificar tema: Untitled UI + selector actual con `?tema=claro|oscuro`
- [x] Conectar el MCP de Untitled UI según su guía
- [ ] PUERTA 1: apruebo tokens y tema en Storybook

## Fase 3. Componentes, uno por uno (curador-ds → qa-diseno → auditor-a11y → revisor)
- [ ] button  - [ ] alert  - [ ] card  - [ ] dropdown-menu  - [ ] native-select  - [ ] table
- [ ] PUERTA 1 por componente

## Fase 4. Componentes del sitio y páginas (disenador-ui)
- [ ] DiagramaUso, Layout, SelectorTema, Texto, TipoBadge
- [ ] Inicio, Marco, Roles, Agentes, ComoSeUsa, Instalacion, NoEncontrada
- [ ] Una story por página y estado (filtros vacíos, tema oscuro, 320 px)
- [ ] PUERTA 1 por página

## Fase 5. Verificación completa (auditor-a11y)
- [ ] Pruebas de Storybook en verde
- [ ] scripts/a11y.sh en ambos temas y scripts/reflow.mjs → informes/crudo/AAAA-MM-DD_migracion/
- [ ] Comparación antes/después en informes/accesibilidad_automatizada.md
- [ ] Checklist manual (teclado, foco, lector de pantalla, zoom 200%) hecha por una persona

## Fase 6. Cierre (dev-front)
- [ ] Quitar dependencias de shadcn que ya no se usen y components.json
- [ ] build y lint en verde; CI de PR (build, lint, pruebas de Storybook)
- [ ] PUERTA 2: apruebo el merge
- [ ] PUERTA 3: corro "Publicar en GitHub Pages"; etiqueta `v0.2`
- [ ] Anotar en pendientes_para_tesis.md: la migración como decisión y la evidencia nueva

## Fase 7. Back preparado (sin funciones todavía)
Se puede hacer en paralelo a las fases 3 y 4. No construye cuentas ni guarda datos.
- [ ] Crear proyecto en Supabase (la autora, desde su web) y anotar URL y llave pública en `.env.local`
- [ ] `npm install @supabase/supabase-js` y `npm install -D supabase`
- [ ] `npx supabase init` (crea supabase/ con config y migraciones)
- [ ] `npx supabase login` y `npx supabase link --project-ref <id>` (la autora)
- [ ] src/lib/supabase.ts con el cliente leyendo `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`
- [ ] Variables del build en GitHub (Settings > Secrets and variables > Actions) y en deploy-pages.yml
- [ ] Revisor confirma: sin llaves en el repo, `.env.local` ignorado, sin datos personales
- [ ] PUERTA 2: apruebo el merge

## Fase 8. Cuentas por rol (en espera de la tesis)
- [ ] Decisión de alcance aprobada en la tesis y con asesoras
- [ ] Consentimiento del piloto definido (qué datos, dónde, cuánto tiempo)
- [ ] Diseño de roles y permisos (dev-back con la skill cambio-datos)
- [ ] Pantallas de acceso y por rol (curador, diseñador UI, QA, auditor a11y)
- [ ] PUERTA 3: aplico las migraciones yo

## Pendientes del kit (.claude/, bloqueado para Claude por `Edit(/.claude/**)`)
Los aplica la autora a mano, o quita un momento esa regla y se los pide al jefe.
- [ ] `.claude/settings.json`, dentro de `deny`, agregar:
      `"Bash(*supabase*db push*)"`, `"Bash(*supabase*db reset*--linked*)"`,
      `"Bash(*supabase*migration up*)"`, `"Bash(*supabase*migration repair*)"`
      (las reglas actuales no cubren variantes como `npx supabase@latest db push`).
- [ ] `.claude/agents/sincronizador.md` y `.claude/skills/sincronizar-tesis/SKILL.md` (paso 2):
      leer la tesis con `git -C ../tesis-accesibilidad show <versión>:<ruta>`,
      nunca con `git checkout`, para no cambiar la carpeta de la tesis.
- [ ] `.claude/skills/story-estados/SKILL.md`, agregar: "Formato de las stories:
      CSF Next de Storybook 11. Importa `preview` desde `.storybook/preview`,
      define `const meta = preview.meta({ title, component, ... })` y cada story
      como `export const Estado = meta.story({ ... })`. No uses `Meta`, `StoryObj`,
      `satisfies` ni `export default`. Para reutilizar el render de otra story usa
      `Otra.input.render`."
- [ ] `.claude/settings.json`: `Edit(/informes/crudo/**)` también impide CREAR carpetas nuevas
      de evidencia (el auditor no pudo guardar la Fase 2). Decidir si se cambia para que
      proteja solo lo existente o si la autora copia cada corrida a mano.

## Exploración: canal del equipo (rama exploracion/canal-del-equipo)
Prototipo ahora en el design lab (lab/pantallas/canal/; rutas /canal y /canal-entrar con ?rol= y ?escenario=; ya no está en Storybook) para iterar la dirección creativa de la parte con cuenta.
Antes de integrarlo al sitio:
- [ ] Foco tras cerrar menú/modal con la API de React Aria (hoy: sondeo de [role=dialog], solo para exploración)
- [ ] Pruebas de teclado y foco que eran stories: lab/pantallas/canal/PRUEBAS.md (checklist manual para la réplica de dev)
- [ ] Un solo h1 por página (en el lab hay dos: el de la pantalla del lab y el del canal)
- [ ] Auditor: teclado y lector de pantalla a 320 px y zoom 400 %, con evidencia
- [ ] Librería (curador): banner informativo no asertivo, Select, ítem de navegación que no sea enlace, menú lateral desde la izquierda
- [ ] Validar en la tesis la agrupación de pasos por momento (ver pendientes_para_tesis.md, 2026-12-06)
- [ ] Cuentas reales: siguen en espera (Fase 8)

## Design lab (carpeta lab/)
Deuda de la librería: la barra superior con pestañas de Untitled (header-navigation, stories ConPestanas / EncabezadoConPestanas en a11y 'todo') usa role="tab" sin paneles; no usarla en el sitio hasta rehacerla con enlaces.
Pendiente de la librería: Select con `supportingText` en las opciones da `label-content-name-mismatch` en axe (src/components/ui/untitled/select-item.tsx); no usarlo hasta resolverlo.

App aparte (`npm run lab`, puerto 3002; `npm run build-lab` genera dist-lab/) para ver pantallas y flujos en alta fidelidad. Storybook queda solo para la librería. Su código puede ser de prueba: lo aprobado en el lab no se copia al sitio, dev lo replica en limpio en src/pages. Cómo agregar una pantalla: comentario al inicio de lab/rutas.ts.
