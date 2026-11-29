// Contenido tomado de marco/agentes/diseno_agentes_v0.1.md y propuestas_skills/ (repo de la tesis).

export interface Agente {
  id: string
  nombre: string
  archivo: string
  rol: string
  proposito: string
  momentos: string
  practicas: string
  funcion: string
  entradas: string[]
  salidas: { titulo: string; ejemplo?: string }[]
  skills: string
  limites: string[]
  datos: string
}

export const REGLAS_COMUNES = [
  "Ningún agente declara conformidad WCAG. La determinan herramientas automatizadas y auditoría manual humana (marco, regla 1).",
  "El agente propone, el rol decide (C6). Toda salida es un borrador con la marca “Borrador de agente: pendiente de aprobación de <rol>”.",
  "Sin sincronización con Jira. Cada salida es texto en Markdown listo para pegar. El agente no lee ni escribe en Jira; la persona le pega lo que necesita como entrada.",
  "No crea roles ni eventos de Scrum (marco, regla 2).",
  "Las marcas de respaldo (b) y (c) viajan en las salidas: cada bloque pegable lleva una línea breve “Respaldo: ...”.",
  "Registro para la evaluación del piloto: cada agente añade líneas a registro_piloto.csv con la skill registro-piloto. Los códigos sustituyen nombres de equipo, producto, URL y personas.",
]

export const AGENTES: Agente[] = [
  {
    id: "po",
    nombre: "Agente PO",
    archivo: "agente-po.md",
    rol: "Product Owner",
    proposito:
      "Que cada ítem con interfaz llegue a la Planning con necesidad de accesibilidad y criterios de aceptación verificables, y que los hallazgos pendientes se conviertan en ítems del Backlog.",
    momentos:
      "Refinamiento del Product Backlog (principal); Sprint Planning (checklist); durante el Sprint, cuando aparece un hallazgo que no se resuelve.",
    practicas: "P01 (b), P02 (b), P03 (mixta), P04 (c).",
    funcion:
      "Generar la historia con criterios de aceptación de accesibilidad lista para pegar en Jira. [DEP b] (P01, P02); [DEP c] en la checklist de Planning (P04).",
    entradas: [
      "Texto de la historia (rol, acción, beneficio).",
      "Descripción breve de la pantalla o flujo.",
      "Lista de criterios WCAG del piloto (D7).",
      "Para hallazgos: salida de la herramienta o nota de la revisión manual.",
    ],
    salidas: [
      {
        titulo: "Historia en plantilla C2",
        ejemplo: `Como <rol>, quiero <acción>, para <beneficio>.
Necesidad de accesibilidad: <texto>
Criterios de aceptación de accesibilidad (WCAG 2.2 AA):
- Perceptible: <criterio> [WCAG 1.1.1]
- Operable: Por verificar contra WCAG 2.2
- Comprensible: Por verificar contra WCAG 2.2
- Robusto: <criterio> [WCAG 4.1.2 (nivel pendiente de verificar contra WCAG 2.2)]
Etiqueta de Jira: accesibilidad
Respaldo: P01 y P02 son (b) HUECO DE EVIDENCIA en el marco v0.1.
Borrador de agente: pendiente de aprobación del PO`,
      },
      {
        titulo: "Checklist de Planning (C3) para pegar en el ticket del Sprint",
        ejemplo: `Checklist de Planning (accesibilidad)
- [ ] Cada ítem seleccionado con interfaz trae criterios de aceptación de accesibilidad (P02)
- [ ] Hay tareas de verificación en el Sprint Backlog (P05)
- [ ] El diseño trae anotaciones (P06)
Respaldo: P04 es (c) PROPUESTA DE DISEÑO sin respaldo en fuentes. Responsable: PO.`,
      },
      {
        titulo:
          "Ítem de hallazgo: título, criterio WCAG fallado o “por verificar”, etiqueta accesibilidad y la línea “Respaldo: P03 mixta (que el PO ordene es diseño)”.",
      },
    ],
    skills: "historia-accesible y registro-piloto.",
    limites: [
      "No declara que un ítem cumpla WCAG.",
      "No ordena el Backlog ni decide qué hallazgo sube (lo hace el PO).",
      "No inventa criterios WCAG: usa solo los de la lista del piloto y marca “pendiente de verificar contra WCAG 2.2” los demás.",
      "No describe personas reales con discapacidad ni propone reclutarlas (fuera de alcance); describe barreras posibles de forma genérica.",
    ],
    datos:
      "Por historia: código del ítem, fecha, minutos que la persona estima haber dedicado, criterios propuestos, aceptados, modificados y rechazados. Por Planning: ítems con interfaz seleccionados y cuántos traían criterios.",
  },
  {
    id: "developers",
    nombre: "Agente Developers",
    archivo: "agente-developers.md",
    rol: "Developers (incluye a quien diseña, según D6 abierta)",
    proposito:
      "Acompañar la construcción y la verificación para que cada ítem llegue a Done con evidencia: subtareas, herramienta automática, guía de revisión manual y registro.",
    momentos:
      "Sprint Planning (subtareas, P05); construcción (P06, P07); verificación (P08, P11); Daily (bloqueos, P10); antes del Review (P12, P14).",
    practicas:
      "P05 (mixta), P06 (mixta), P07 (mixta), P08 (mixta), P09 (b), P10 (c), P11 (mixta), P12 (mixta), P14 (a).",
    funcion:
      "Preparar el paquete de verificación del ítem: subtareas, comando sugerido de la herramienta automatizada (axe-core mediante `npx @axe-core/cli <url> --chromedriver-path <ruta>`, pa11y mediante `npx pa11y <url>`, u otra elegida por el equipo; verificados el 2026-11-29 en macOS, pueden variar según la versión de Chrome), guía de revisión manual con teclado y lector de pantalla, y registro C4 listo para pegar. [DEP b] si se incluye P09; [DEP c] si se incluye el resumen para el Daily (P10).",
    entradas: [
      "Historia con criterios (salida del agente PO).",
      "Rutas de archivos o URL local de las páginas del ítem.",
      "Informe de la herramienta (JSON o texto) que la persona ejecutó.",
    ],
    salidas: [
      { titulo: "Subtareas para Jira, una línea cada una, con el criterio WCAG enlazado." },
      {
        titulo:
          "Comandos sugeridos para la herramienta (la persona los ejecuta o autoriza su ejecución en Claude Code; el agente solo reporta lo que la herramienta devuelve).",
      },
      {
        titulo:
          "Guía de revisión manual: pasos con teclado (Tab, Shift+Tab, Enter, Esc) y lector de pantalla, ligados a cada criterio de aceptación; aviso de que la revisa otra persona.",
      },
      {
        titulo: "Registro C4 en tabla Markdown",
        ejemplo: `| Ítem | Herramienta, versión y fecha | Criterios revisados | Resultado de la herramienta | Enlace al informe | Revisor humano | Resultado manual | Enlace al registro manual | Propuesta de IA (aceptada/modificada/rechazada) | Enlace a la revisión de la salida de IA |
Respaldo: P14 (a) apoyada en Scrum Guide p. 12; el plan de Ortiz no está aplicado.`,
      },
      {
        titulo: "Texto de una línea para el Daily",
        ejemplo: `Bloqueos de accesibilidad abiertos: <ítem, criterio>   (o "Ninguno")
Respaldo: P10 es (c) PROPUESTA DE DISEÑO sin respaldo.`,
      },
      {
        titulo:
          "Sugerencias de corrección (código o texto alternativo) marcadas “propuesta de IA: requiere revisión humana”.",
      },
    ],
    skills:
      "verificacion-accesibilidad y registro-piloto. Herramientas del agente: Read, Write y Skill; sin Bash mientras la decisión 2 siga abierta.",
    limites: [
      "No declara conformidad WCAG ni escribe “cumple” o “pasa WCAG”: solo informa lo que reporta la herramienta y que la conformidad la deciden herramientas y auditoría humana.",
      "No marca ítems como Done.",
      "No sustituye la revisión manual: la guía la ejecuta otra persona.",
      "No supone que un informe sin errores signifique cumplimiento (las herramientas cubren subconjuntos distintos; Fuglerud et al., 2024, p. 455).",
      "No toca móvil.",
    ],
    datos:
      "Por ítem: errores reportados por la herramienta antes y después de corregir, con herramienta, versión y muestra; hallazgos manuales; propuestas de IA aceptadas, modificadas, rechazadas; minutos estimados por la persona.",
  },
  {
    id: "sm",
    nombre: "Agente SM",
    archivo: "agente-sm.md",
    rol: "Scrum Master",
    proposito:
      "Mantener la DoD accesible, controlar que solo se presente lo que tiene evidencia y alimentar la Retrospectiva con datos y una acción de mejora.",
    momentos:
      "Antes del primer Sprint (DoD y checklists); Planning (brechas y capacitación); durante el Sprint (impedimentos); antes del Review; Retrospectiva.",
    practicas: "P13 (a), P15 (c), P16 (a), P17 (mixta), P18 (b), P19 (mixta).",
    funcion:
      "Generar el texto de la DoD accesible y el paquete de Retrospectiva (indicadores del Sprint, estado de la acción anterior y propuesta de una acción con dueño y criterio de éxito). [DEP b] en la acción de mejora (P18); [DEP c] en las checklists por evento (P15).",
    entradas: [
      "DoD actual del equipo.",
      "Lista de ítems del Sprint con su estado y enlaces a evidencia (la persona los pega).",
      "Recuento de hallazgos por criterio, puntos de historia asignados a hallazgos y prototipos con anotaciones (los saca la persona del tablero filtrado por la etiqueta).",
      "Minuta de la Retrospectiva anterior.",
    ],
    salidas: [
      { titulo: "DoD con los ítems de accesibilidad añadidos, en lista Markdown para pegar en la página del equipo." },
      { titulo: "Checklist por evento (Planning, Daily, Review, Retrospectiva)." },
      { titulo: "Lista de impedimentos y capacitaciones sugeridas (texto)." },
      {
        titulo: "Checklist de Review con ítems con o sin evidencia",
        ejemplo: `| Ítem | Enlace al informe | Enlace al registro manual | Enlace a la revisión de la salida de IA | Estado |
Estado: con evidencia / sin evidencia (propuesta: volver al Product Backlog)
Respaldo: P16 (a) por la Scrum Guide p. 12; que la compruebe el SM es diseño (D5).`,
      },
      {
        titulo: "Minuta de Retrospectiva",
        ejemplo: `Indicadores del Sprint
| Indicador | Valor |
| Hallazgos resueltos en el Sprint | |
| Puntos de historia asignados a hallazgos de accesibilidad | |
| Hallazgos por criterio WCAG | |
| Porcentaje de prototipos con anotaciones | |
Acción anterior: <texto> | Estado: cumplida / no cumplida | Por qué: <texto>
Acción propuesta (máximo una): <texto> | Dueño: <por decidir> | Criterio de éxito: <observable>
Respaldo: P17 mixta; P18 es (b) HUECO DE EVIDENCIA. Número de indicadores y de acciones: diseño sin respaldo (D10).`,
      },
    ],
    skills: "dod-retro-accesible y registro-piloto.",
    limites: [
      "No decide si un ítem cumple la DoD ni lo presenta o lo retira: propone y el SM y los Developers deciden.",
      "No fija la acción de mejora: propone una y el equipo elige.",
      "No calcula indicadores sin datos de entrada.",
      "No concluye eficacia con pocos Sprints (P17, contraargumento).",
      "No declara conformidad WCAG.",
    ],
    datos:
      "Por Sprint: los cuatro indicadores de P17; ítems devueltos al Backlog; acción de mejora y su estado; capacitaciones y su duración; minutos dedicados a las checklists y a la DoD (estimados por la persona); costo de arranque (configuración, capacitación, DoD inicial).",
  },
]

export const FLUJO = [
  { paso: 0, momento: "Antes del primer Sprint", agente: "SM", recibe: "DoD actual", entrega: "DoD accesible y checklists por evento", decide: "Scrum Team, facilita el SM" },
  { paso: 1, momento: "Refinamiento", agente: "PO", recibe: "Historia en bruto", entrega: "Historia con necesidad y criterios (C2)", decide: "PO" },
  { paso: 2, momento: "Refinamiento o durante el Sprint", agente: "PO", recibe: "Hallazgos pendientes", entrega: "Ítems de hallazgo con etiqueta", decide: "PO ordena" },
  { paso: 3, momento: "Sprint Planning", agente: "PO, SM", recibe: "Ítems candidatos", entrega: "Checklist de Planning; brechas y capacitación", decide: "PO; equipo" },
  { paso: 4, momento: "Sprint Planning", agente: "Developers", recibe: "Historia del PO", entrega: "Subtareas de verificación", decide: "Developers" },
  { paso: 5, momento: "Construcción", agente: "Developers", recibe: "Código o diseño", entrega: "Comandos de herramienta, sugerencias de IA", decide: "Developers" },
  { paso: 6, momento: "Verificación", agente: "Developers", recibe: "Informe de la herramienta", entrega: "Guía manual; registro C4", decide: "Otra persona del equipo" },
  { paso: 7, momento: "Daily", agente: "Developers", recibe: "Estado del tablero", entrega: "Línea con bloqueos", decide: "Developers" },
  { paso: 8, momento: "Antes del Review", agente: "Developers, SM", recibe: "Registros C4", entrega: "Muestra del Incremento verificada; checklist de Review", decide: "Developers; SM" },
  { paso: 9, momento: "Sprint Review", agente: "SM", recibe: "Checklist", entrega: "Ítems presentados con evidencia", decide: "Equipo" },
  { paso: 10, momento: "Retrospectiva", agente: "SM", recibe: "Indicadores, minuta previa", entrega: "Paquete de Retrospectiva y una acción propuesta", decide: "Scrum Team" },
  { paso: 11, momento: "Siguiente Sprint", agente: "Todos", recibe: "Acción de mejora", entrega: "Cambios en DoD, checklists o plantilla", decide: "Scrum Team" },
]

export const DEPENDENCIAS = [
  { funcion: "Historia con necesidad y criterios", practicas: "P01, P02", tipo: "b" as const },
  { funcion: "Checklist de Planning", practicas: "P04", tipo: "c" as const },
  { funcion: "Verificación continua", practicas: "P09", tipo: "b" as const },
  { funcion: "Resumen para el Daily", practicas: "P10", tipo: "c" as const },
  { funcion: "Checklists por evento", practicas: "P15", tipo: "c" as const },
  { funcion: "Acción de mejora", practicas: "P18", tipo: "b" as const },
]

export const DESCARGAS = [
  { grupo: "Skills", nombre: "historia-accesible", ruta: "descargas/historia-accesible/SKILL.md", destino: ".claude/skills/historia-accesible/SKILL.md", usa: "Agente PO" },
  { grupo: "Skills", nombre: "verificacion-accesibilidad", ruta: "descargas/verificacion-accesibilidad/SKILL.md", destino: ".claude/skills/verificacion-accesibilidad/SKILL.md", usa: "Agente Developers" },
  { grupo: "Skills", nombre: "dod-retro-accesible", ruta: "descargas/dod-retro-accesible/SKILL.md", destino: ".claude/skills/dod-retro-accesible/SKILL.md", usa: "Agente SM" },
  { grupo: "Skills", nombre: "registro-piloto", ruta: "descargas/registro-piloto/SKILL.md", destino: ".claude/skills/registro-piloto/SKILL.md", usa: "Los tres agentes" },
  { grupo: "Agentes", nombre: "agente-po", ruta: "descargas/agentes_piloto/agente-po.md", destino: ".claude/agents/agente-po.md", usa: "Product Owner" },
  { grupo: "Agentes", nombre: "agente-developers", ruta: "descargas/agentes_piloto/agente-developers.md", destino: ".claude/agents/agente-developers.md", usa: "Developers" },
  { grupo: "Agentes", nombre: "agente-sm", ruta: "descargas/agentes_piloto/agente-sm.md", destino: ".claude/agents/agente-sm.md", usa: "Scrum Master" },
]
