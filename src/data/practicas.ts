// Contenido tomado de marco/marco_v0.1.md (repo de la tesis). No editar sin cambiar la fuente.

export type Rol = "PO" | "Developers" | "SM"
export type Tipo = "a" | "mixta" | "b" | "c"
export type Elemento =
  | "Product Backlog"
  | "Sprint Planning"
  | "Sprint Backlog"
  | "Daily Scrum"
  | "Incremento"
  | "Definition of Done"
  | "Sprint Review"
  | "Retrospectiva"
  | "Todos los eventos (apoyo)"

export const ROLES: { id: Rol; nombre: string }[] = [
  { id: "PO", nombre: "Product Owner" },
  { id: "Developers", nombre: "Developers" },
  { id: "SM", nombre: "Scrum Master" },
]

export const ELEMENTOS: { id: Elemento; clase: "Evento" | "Artefacto" | "Apoyo" }[] = [
  { id: "Sprint Planning", clase: "Evento" },
  { id: "Daily Scrum", clase: "Evento" },
  { id: "Sprint Review", clase: "Evento" },
  { id: "Retrospectiva", clase: "Evento" },
  { id: "Product Backlog", clase: "Artefacto" },
  { id: "Sprint Backlog", clase: "Artefacto" },
  { id: "Incremento", clase: "Artefacto" },
  { id: "Definition of Done", clase: "Artefacto" },
  { id: "Todos los eventos (apoyo)", clase: "Apoyo" },
]

export const TIPOS: { id: Tipo; etiqueta: string; descripcion: string }[] = [
  {
    id: "a",
    etiqueta: "(a) Ficha",
    descripcion:
      "Ficha con cita literal y página que respalda el contenido de accesibilidad y el lugar o responsable en Scrum.",
  },
  {
    id: "mixta",
    etiqueta: "Mixta",
    descripcion:
      "El contenido de accesibilidad tiene ficha, pero el lugar o el responsable en Scrum son diseño (o el contenido sale de combinar dos fichas, y entonces se dice).",
  },
  {
    id: "b",
    etiqueta: "(b) Hueco de evidencia",
    descripcion:
      "Hueco de evidencia: se indica qué fuente haría falta y, si existe, la candidata como “pendiente de aprobación”. Una candidata no es respaldo.",
  },
  {
    id: "c",
    etiqueta: "(c) Propuesta de diseño",
    descripcion: "Propuesta de diseño (sin respaldo en fuentes).",
  },
]

export interface Practica {
  id: string
  titulo: string
  rol: Rol
  elemento: Elemento
  puntoInsercion: string
  tipo: Tipo
  queSeHace: string
  criterio: string
  evidencia: string
  respaldo: string
  anclaSG: string
  fuerza: string
  alerta: string
  alternativa: string
  contraargumento: string
}

export const PRACTICAS: Practica[] = [
  {
    id: "P01",
    titulo: "Necesidad de accesibilidad en la historia",
    rol: "PO",
    elemento: "Product Backlog",
    puntoInsercion: "Product Backlog (refinamiento)",
    tipo: "b",
    queSeHace:
      "Al refinar un ítem que cambia la interfaz, el PO completa la línea “Necesidad de accesibilidad” de la plantilla C2. Describe las barreras posibles para los usuarios finales con discapacidad a quienes está dirigido el ítem. Son destinatarios descritos en la historia (descripción o persona ficticia), no participantes de la evaluación. No se recluta a nadie.",
    criterio:
      "Evidencia observable: el campo está completo antes de la Planning. No aplica un criterio WCAG; es insumo de P02.",
    evidencia: "Campo “Necesidad de accesibilidad” en el ítem de Jira.",
    respaldo:
      "(b) HUECO DE EVIDENCIA: falta una fuente arbitrada sobre considerar necesidades de usuarios con discapacidad al redactar historias. Contexto (D03): Roll (2025), p. 63. Candidata pendiente de aprobación: Vinadé, Goelzer y Marczak (2026).",
    anclaSG: "Parcial",
    fuerza: "Sin ficha",
    alerta: "Roll = contexto (D03); candidata pendiente: Vinadé 2026",
    alternativa:
      "No tener campo propio y derivar la necesidad solo de los criterios WCAG de P02.",
    contraargumento:
      "Sin participantes con discapacidad (fuera de alcance), la descripción refleja supuestos del equipo y puede volverse un trámite.",
  },
  {
    id: "P02",
    titulo: "Criterios de aceptación de accesibilidad por ítem",
    rol: "PO",
    elemento: "Product Backlog",
    puntoInsercion: "Product Backlog (refinamiento)",
    tipo: "b",
    queSeHace:
      "Cada ítem con interfaz lleva criterios de aceptación de accesibilidad, redactados de forma verificable y agrupados por Perceptible, Operable, Comprensible y Robusto (plantilla C2). Cada criterio cita un criterio WCAG de la Parte 4 con Estado “ficha”, hasta que se apruebe WCAG 2.2.",
    criterio:
      "Evidencia observable: al menos un criterio de aceptación de accesibilidad por ítem, con el número del criterio WCAG.",
    evidencia: "Plantilla C2 completa en el ítem de Jira.",
    respaldo:
      "(b) HUECO DE EVIDENCIA: falta una fuente que respalde criterios de aceptación de accesibilidad por ítem, agrupados por POUR y ligados a WCAG 2.2. Lo que hay es contexto: Ortiz et al. (2024), p. 356, documenta como brecha “the absence of defined accessibility acceptance criteria”; el plan no está aplicado. Candidatas pendientes de aprobación: W3C, Understanding WCAG 2.2; Vinadé, Goelzer y Marczak (2026).",
    anclaSG: "No",
    fuerza: "Sin ficha",
    alerta: "Plan no aplicado; POUR y WCAG 2.2 son hueco",
    alternativa:
      "Poner criterios genéricos solo en la DoD (P13), sin criterios por ítem.",
    contraargumento:
      "Aumenta la carga del refinamiento y los criterios pueden copiarse sin pensar. Ninguna ficha cuantifica el costo.",
  },
  {
    id: "P03",
    titulo: "Hallazgos de accesibilidad como ítems ordenados",
    rol: "PO",
    elemento: "Product Backlog",
    puntoInsercion: "Product Backlog",
    tipo: "mixta",
    queSeHace:
      "Cada hallazgo de accesibilidad que no se resuelve dentro del Sprint (de herramienta, revisión manual o auditoría externa) se registra como ítem del Product Backlog con la etiqueta C5 y el criterio WCAG fallado. El PO lo ordena junto con el resto.",
    criterio:
      "Evidencia observable: ningún hallazgo conocido sin ítem; cada ítem indica el criterio WCAG fallado. Si el criterio no tiene Estado “ficha” en la Parte 4, se describe el problema y se marca “por verificar”.",
    evidencia: "Filtro “accesibilidad” del tablero de Jira, con orden visible.",
    respaldo:
      "Mixta. Parte con ficha: Ortiz et al. (2024), p. 356 (gestión y priorización de incidentes reportados por clientes); Scrum Guide 2020, p. 10 (lista “emergent, ordered”). Parte de diseño: que el PO ordene los hallazgos, la etiqueta C5 y el registro de cada hallazgo.",
    anclaSG: "Sí (lugar)",
    fuerza: "Indirecta",
    alerta: "Quién ordena es diseño",
    alternativa:
      "Llevar los hallazgos en la herramienta de defectos del equipo, sin pasar por el Backlog.",
    contraargumento:
      "Si el PO prioriza funcionalidades, el Backlog acumula deuda de accesibilidad que nunca se ordena arriba.",
  },
  {
    id: "P04",
    titulo: "Verificación de preparación en Sprint Planning",
    rol: "PO",
    elemento: "Sprint Planning",
    puntoInsercion: "Sprint Planning",
    tipo: "c",
    queSeHace:
      "Antes de seleccionar un ítem con interfaz, el PO usa la checklist de Planning (C3) para confirmar que el ítem trae criterios de P02. Si faltan, se completan en la propia Planning o el ítem queda para otro Sprint por acuerdo del equipo.",
    criterio:
      "Evidencia observable: todos los ítems seleccionados con interfaz tienen criterios de aceptación de accesibilidad.",
    evidencia:
      "Checklist de Planning (C3) registrada en el ticket o página del Sprint.",
    respaldo:
      "(c) PROPUESTA DE DISEÑO (sin respaldo en fuentes). Contexto (D03): Roll (2025), p. 62. La Scrum Guide 2020, p. 8, solo define la Planning.",
    anclaSG: "Parcial",
    fuerza: "Sin ficha",
    alerta: "Roll = contexto (D03)",
    alternativa: "Hacer esta verificación en el refinamiento y no en la Planning.",
    contraargumento:
      "Una checklist adicional alarga la Planning; el equipo puede marcarla sin revisarla.",
  },
  {
    id: "P05",
    titulo: "Tareas de accesibilidad en el Sprint Backlog",
    rol: "Developers",
    elemento: "Sprint Backlog",
    puntoInsercion: "Sprint Backlog (generado en Sprint Planning)",
    tipo: "mixta",
    queSeHace:
      "Para cada ítem seleccionado, los Developers crean tareas de implementación y de verificación de accesibilidad (P07 y P08) enlazadas a los criterios de P02.",
    criterio:
      "Evidencia observable: cada ítem con interfaz tiene al menos una subtarea de verificación con el criterio WCAG enlazado.",
    evidencia: "Subtareas en Jira.",
    respaldo:
      "Mixta (el contenido sale de combinar dos fichas; es inferencia). Parte con ficha: Scrum Guide 2020, pp. 8 y 11; Ortiz et al. (2024), p. 356 y Figura 1 (la DoD incluye “Verification WCAG”). Parte de diseño: crear subtareas explícitas. Contexto (D03): Roll (2025), p. 62.",
    anclaSG: "Sí (lugar)",
    fuerza: "Indirecta",
    alerta: "Combina dos fichas (inferencia); Roll = contexto (D03)",
    alternativa: "No crear tareas y verificar con la DoD (P14).",
    contraargumento:
      "Las tareas duplican lo que ya dice la DoD y recargan el tablero.",
  },
  {
    id: "P06",
    titulo: "Anotaciones de accesibilidad en el diseño",
    rol: "Developers",
    elemento: "Sprint Backlog",
    puntoInsercion: "Sprint Backlog (trabajo de diseño dentro del Sprint)",
    tipo: "mixta",
    queSeHace:
      "Quien diseña un ítem entrega el diseño con anotaciones de accesibilidad (orden de foco, nombre accesible de controles, contraste, mensajes de error). Otra persona del equipo las revisa antes de implementar. Los diseñadores se consideran Developers (ver D6).",
    criterio:
      "Evidencia observable: el diseño tiene capa de anotaciones. Indicador: porcentaje de prototipos con anotaciones (Ortiz et al., Tabla 1, p. 358).",
    evidencia: "Archivo de diseño con anotaciones, enlazado al ítem.",
    respaldo:
      "Mixta. Parte con ficha: Ortiz et al. (2024), p. 356 (revisión y anotaciones de accesibilidad en la etapa de diseño) y Tabla 1, p. 358. Parte de diseño: que los diseñadores sean Developers y que el responsable sea ese rol.",
    anclaSG: "No",
    fuerza: "Directa",
    alerta: "Supone diseñadores como Developers (D6)",
    alternativa:
      "Una checklist de accesibilidad para diseñadores en lugar de anotaciones por ítem.",
    contraargumento:
      "Si el equipo no tiene diseñador, la práctica no aplica; las anotaciones se desactualizan.",
  },
  {
    id: "P07",
    titulo: "Verificación automatizada por ítem",
    rol: "Developers",
    elemento: "Sprint Backlog",
    puntoInsercion: "Sprint Backlog (construcción)",
    tipo: "mixta",
    queSeHace:
      "Antes de pasar un ítem a revisión, quien lo implementó ejecuta la herramienta automática de análisis WCAG que eligió el equipo sobre las páginas o componentes del ítem. Corrige o registra cada hallazgo (P03).",
    criterio:
      "Informe de la herramienta sin errores abiertos o con cada hallazgo registrado. Criterios de la Parte 4 que la herramienta cubra. La herramienta cubre solo un subconjunto de criterios.",
    evidencia: "Informe adjunto al ítem (C4).",
    respaldo:
      "Mixta. Parte con ficha: Nacheva (2025), p. 237; Ortiz et al. (2024), p. 356 (punto de control “Manual and automated testing”). Límite: Fuglerud et al. (2024), p. 455 (los verificadores difieren entre sí y cubren subconjuntos distintos). Parte de diseño: la corrida por ítem y el responsable.",
    anclaSG: "No",
    fuerza: "Indirecta",
    alerta: "Muestra no representativa (Nacheva)",
    alternativa:
      "Ejecutar la herramienta solo antes del Review, contra el principio de shift left.",
    contraargumento:
      "Un informe limpio puede dar falsa seguridad, porque las herramientas difieren y no cubren todo.",
  },
  {
    id: "P08",
    titulo: "Revisión manual por ítem",
    rol: "Developers",
    elemento: "Sprint Backlog",
    puntoInsercion: "Sprint Backlog (verificación)",
    tipo: "mixta",
    queSeHace:
      "Una persona distinta de quien implementó el ítem lo revisa con teclado y un lector de pantalla, contra los criterios de aceptación (P02) y los criterios manuales de la Parte 4. Registra aprobado o hallazgos.",
    criterio:
      "Criterios de la Parte 4 marcados para revisión manual. Evidencia observable: registro con revisor, herramienta usada y resultado.",
    evidencia: "Registro de verificación C4.",
    respaldo:
      "Mixta. Parte con ficha: Ortiz et al. (2024), p. 356 (“Manual and automated testing.”); Fuglerud et al. (2024), p. 459 (“human verification of the algorithm results is still advisable.”). Parte de diseño: el uso de teclado y lector de pantalla, que sea otra persona y que el responsable sean los Developers. Contexto (D03): Roll (2025), p. 36.",
    anclaSG: "No",
    fuerza: "Indirecta",
    alerta: "Roll = contexto (D03)",
    alternativa: "Auditoría manual externa periódica en lugar de revisión por ítem.",
    contraargumento:
      "Exige conocimiento que el equipo puede no tener (Ortiz, p. 356) y consume tiempo del Sprint.",
  },
  {
    id: "P09",
    titulo: "Verificación automatizada continua",
    rol: "Developers",
    elemento: "Incremento",
    puntoInsercion: "Incremento (integración)",
    tipo: "b",
    queSeHace:
      "La verificación automática de P07 se ejecuta en cada integración al repositorio principal y avisa si aparecen errores nuevos.",
    criterio:
      "Evidencia observable: ejecución registrada en cada integración. Criterios de la Parte 4 que la herramienta cubra.",
    evidencia: "Registro de ejecuciones del pipeline.",
    respaldo:
      "(b) HUECO DE EVIDENCIA: falta una fuente empírica sobre pruebas de accesibilidad continuas en equipos ágiles. Candidatas pendientes de aprobación: Campoverde-Molina et al. (2021); Stray et al. (2019).",
    anclaSG: "No",
    fuerza: "Sin ficha",
    alerta: "Candidatas pendientes: Campoverde-Molina, Stray",
    alternativa: "Ejecutar P07 a mano, una vez por Sprint, antes del Review.",
    contraargumento:
      "Hipótesis del arquitecto: configurar el pipeline puede exceder la capacidad técnica del equipo piloto, y las alertas ruidosas pueden ser ignoradas.",
  },
  {
    id: "P10",
    titulo: "Estado de accesibilidad en el Daily Scrum",
    rol: "Developers",
    elemento: "Daily Scrum",
    puntoInsercion: "Daily Scrum",
    tipo: "c",
    queSeHace:
      "En el Daily, los Developers mencionan solo los hallazgos de accesibilidad abiertos que bloquean un ítem y los ajustes necesarios al Sprint Backlog. El tablero muestra con la etiqueta C5 los ítems con hallazgo abierto.",
    criterio:
      "Evidencia observable: cada bloqueo declarado tiene una tarea nueva o actualizada en el Sprint Backlog.",
    evidencia: "Tablero de Jira con etiquetas y tareas.",
    respaldo:
      "(c) PROPUESTA DE DISEÑO (sin respaldo en fuentes). La Scrum Guide 2020, p. 9, solo respalda el propósito del evento. La fila Daily Scrum de la matriz está vacía.",
    anclaSG: "Parcial",
    fuerza: "Sin ficha",
    alerta: "",
    alternativa:
      "No agregar nada al Daily; los hallazgos se gestionan en P07, P08 y P03.",
    contraargumento:
      "Convertir la accesibilidad en tema fijo del Daily lo aparta del Sprint Goal.",
  },
  {
    id: "P11",
    titulo: "Revisión humana de lo producido por un agente de IA",
    rol: "Developers",
    elemento: "Sprint Backlog",
    puntoInsercion: "Sprint Backlog (construcción y verificación)",
    tipo: "mixta",
    queSeHace:
      "Todo texto alternativo, etiqueta, código o resultado de verificación propuesto por un agente de IA lo revisa y aprueba una persona antes de marcar el ítem como Done. La conformidad se decide con herramientas y revisión manual, no con el agente.",
    criterio:
      "Evidencia observable: en C4, campos “revisado por” y “propuesta del agente: aceptada, modificada o rechazada”. Caso típico: 1.1.1 (descriptividad del texto alternativo).",
    evidencia: "Registro de verificación C4.",
    respaldo:
      "Mixta. Parte con ficha: Fuglerud et al. (2024), p. 459 (“human verification of the algorithm results is still advisable.”). Parte de diseño: extender la regla a cualquier agente de IA, ubicarla antes de Done y asignarla a los Developers (extrapolación).",
    anclaSG: "No",
    fuerza: "Directa",
    alerta: "Extrapola de prototipos a cualquier agente",
    alternativa:
      "Limitar los agentes a redactar borradores y no permitirles proponer código ni resultados de verificación.",
    contraargumento:
      "Hipótesis del arquitecto: la revisión puede volverse aprobación mecánica; ninguna ficha mide ese riesgo.",
  },
  {
    id: "P12",
    titulo: "Verificación del Incremento sobre una muestra de flujos",
    rol: "Developers",
    elemento: "Incremento",
    puntoInsercion: "Incremento",
    tipo: "mixta",
    queSeHace:
      "Antes del Review, los Developers verifican el Incremento integrado, no solo los ítems nuevos, sobre una muestra definida de páginas y flujos críticos. Usan herramienta y revisión manual y registran el resultado.",
    criterio:
      "Criterios de la Parte 4 sobre la muestra. Evidencia observable: lista de la muestra y resultado por página.",
    evidencia: "Registro C4 del Incremento.",
    respaldo:
      "Mixta. Parte con ficha: Scrum Guide 2020, p. 11; Ortiz et al. (2024), p. 356 (“Evaluation according to normative criteria.”). Parte de diseño: la muestra por Sprint, el momento (antes del Review) y el responsable. Contexto (D03): Roll (2025), pp. 34 y 36.",
    anclaSG: "Sí (lugar)",
    fuerza: "Indirecta",
    alerta: "Roll = contexto (D03)",
    alternativa: "Muestra rotativa, distinta en cada Sprint.",
    contraargumento:
      "Definir la muestra cuesta tiempo; una muestra pequeña puede no detectar regresiones.",
  },
  {
    id: "P13",
    titulo: "Criterios de accesibilidad en la DoD",
    rol: "SM",
    elemento: "Definition of Done",
    puntoInsercion:
      "Definition of Done (se acuerda antes del primer Sprint y se revisa en la Sprint Planning)",
    tipo: "a",
    queSeHace:
      "El SM facilita que el equipo Scrum agregue a su DoD, como mínimo: los criterios WCAG aplicables (Parte 4; mientras WCAG 2.2 no esté aprobada, los de Estado “ficha”), la verificación automatizada sin errores abiertos (P07), la revisión manual registrada (P08) y la revisión humana de las salidas de IA (P11). Si la organización ya tiene una DoD, estos ítems se suman.",
    criterio:
      "Evidencia observable: DoD publicada y versionada con esos ítems. Criterios WCAG de la Parte 4 con Estado “ficha”.",
    evidencia: "DoD versionada (C1).",
    respaldo:
      "(a) Ortiz et al. (2024), p. 356 y Figura 1 (etapa “Evaluation - DoD” con el punto de control “Verification WCAG”); Scrum Guide 2020, p. 12. Fuerza directa para la ubicación; el plan de Ortiz no está aplicado y su arbitraje no está verificado. Alerta: la Scrum Guide asigna la DoD al Scrum Team; que la facilite el SM es diseño (D5).",
    anclaSG: "Sí (lugar)",
    fuerza: "Directa",
    alerta: "Ortiz: plan no aplicado; responsable SM es diseño (D5)",
    alternativa:
      "Dejar la DoD sin cambios y exigir los criterios solo por ítem (P02).",
    contraargumento:
      "Una DoD con muchos criterios puede dejar casi ningún ítem terminado y empujar al equipo a relajarla.",
  },
  {
    id: "P14",
    titulo: "Cumplir la DoD accesible",
    rol: "Developers",
    elemento: "Definition of Done",
    puntoInsercion: "Definition of Done",
    tipo: "a",
    queSeHace:
      "Ningún ítem se marca como Done sin enlace a la evidencia que exige la DoD (informe automático, registro manual y, si aplica, revisión de la salida de IA).",
    criterio:
      "Evidencia observable: todos los ítems Done con interfaz tienen los enlaces.",
    evidencia: "Enlaces a C4 en el ítem de Jira.",
    respaldo:
      "(a) Scrum Guide 2020, p. 12 (“The Developers are required to conform to the Definition of Done.”); Ortiz et al. (2024), p. 356 y Figura 1 (la etapa “Evaluation - DoD” incluye “Verification WCAG”). Contexto (D03): Roll (2025), p. 63. Fuerza directa (el plan de Ortiz no está aplicado).",
    anclaSG: "Sí (lugar)",
    fuerza: "Directa",
    alerta: "Roll = contexto (D03)",
    alternativa: "Que el PO valide la evidencia antes de aceptar el ítem.",
    contraargumento:
      "El enlace puede ponerse sin contenido útil; el requisito se vuelve papeleo.",
  },
  {
    id: "P15",
    titulo: "Checklists por evento",
    rol: "SM",
    elemento: "Todos los eventos (apoyo)",
    puntoInsercion:
      "Todos los eventos del Sprint (apoyo; se preparan antes del primer Sprint)",
    tipo: "c",
    queSeHace:
      "El SM mantiene una checklist corta por evento (C3) y la revisa tras cada Retrospectiva. No es un evento nuevo: la lista se usa dentro de Planning, Daily, Review y Retrospectiva.",
    criterio:
      "Evidencia observable: versiones fechadas de la checklist y marca de uso en cada evento.",
    evidencia: "Checklists versionadas (C3).",
    respaldo:
      "(c) PROPUESTA DE DISEÑO (sin respaldo en fuentes). Contexto (D03): Roll (2025), pp. 63 y 77.",
    anclaSG: "No",
    fuerza: "Sin ficha",
    alerta: "Roll = contexto (D03)",
    alternativa: "Una sola checklist dentro de la DoD, sin listas por evento.",
    contraargumento:
      "Cuatro checklists pueden burocratizar los eventos y recortar su tiempo útil.",
  },
  {
    id: "P16",
    titulo: "Review solo con ítems con evidencia de la DoD",
    rol: "SM",
    elemento: "Sprint Review",
    puntoInsercion: "Sprint Review",
    tipo: "a",
    queSeHace:
      "Antes del Review, el SM usa la checklist de Review (C3) para confirmar que cada ítem a presentar tiene la evidencia de P14. Los que no la tienen no se presentan y vuelven al Product Backlog. En el Review se muestra el estado de verificación: criterios verificados con herramientas automatizadas y revisión manual, y hallazgos pendientes. El SM no juzga la conformidad; solo comprueba que exista la evidencia.",
    criterio:
      "Evidencia observable: cero ítems presentados sin evidencia; checklist de Review completa.",
    evidencia:
      "Checklist de Review (C3) y lista de ítems devueltos al Backlog.",
    respaldo:
      "(a) Scrum Guide 2020, p. 12 (un ítem que no cumple la DoD no se presenta en el Review y vuelve al Product Backlog); Ortiz et al. (2024), p. 356 y Figura 1. Contexto (D03): Roll (2025), p. 63. Alerta: que la compruebe el SM es diseño (D5).",
    anclaSG: "Sí (lugar)",
    fuerza: "Directa",
    alerta: "Roll = contexto (D03); responsable SM es diseño (D5)",
    alternativa: "Que el PO acepte o rechace cada ítem como responsable.",
    contraargumento:
      "Convertir al SM en filtro choca con su papel de facilitador (Scrum Guide 2020, p. 6).",
  },
  {
    id: "P17",
    titulo: "Retrospectiva: inspección de indicadores de accesibilidad",
    rol: "SM",
    elemento: "Retrospectiva",
    puntoInsercion: "Retrospectiva",
    tipo: "mixta",
    queSeHace:
      "En cada Retrospectiva, el SM presenta cuatro indicadores del Sprint tomados del tablero de Jira (con la etiqueta C5) y el equipo los usa para inspeccionar el proceso y la DoD. Indicadores: hallazgos resueltos por Sprint, puntos de historia asignados a hallazgos de accesibilidad, hallazgos por criterio WCAG y porcentaje de prototipos con anotaciones.",
    criterio:
      "Evidencia observable: los cuatro indicadores están en la minuta de la Retrospectiva. Los hallazgos se agrupan por criterio WCAG.",
    evidencia: "Minuta de la Retrospectiva con indicadores.",
    respaldo:
      "Mixta. Parte con ficha: Ortiz et al. (2024), p. 357 y Tabla 1, p. 358 (indicadores); Scrum Guide 2020, p. 10. Fuerza indirecta; el plan de Ortiz no está aplicado y no ata los indicadores a la Retrospectiva. Parte de diseño: usar esos indicadores en la Retrospectiva y que los presente el SM.",
    anclaSG: "Sí (lugar)",
    fuerza: "Indirecta",
    alerta: "Ortiz no menciona la Retrospectiva",
    alternativa:
      "Medir los indicadores cada trimestre, fuera del ritmo del Sprint.",
    contraargumento:
      "En un piloto de pocos Sprints los indicadores serán ruidosos y no sirven para concluir sobre efectividad.",
  },
  {
    id: "P18",
    titulo: "Retrospectiva: una acción de mejora con seguimiento",
    rol: "SM",
    elemento: "Retrospectiva",
    puntoInsercion: "Retrospectiva",
    tipo: "b",
    queSeHace:
      "Cada Retrospectiva termina con una acción de mejora de accesibilidad como máximo, con dueño y criterio de éxito. La acción entra al Sprint Backlog y se revisa en la siguiente Retrospectiva (cumplida, no cumplida y por qué).",
    criterio:
      "Evidencia observable: acción registrada con dueño y criterio; su estado aparece en la minuta de la Retrospectiva siguiente.",
    evidencia: "Minuta e ítem de Jira enlazado.",
    respaldo:
      "(b) HUECO DE EVIDENCIA: falta una fuente empírica o una guía sobre cómo cerrar el ciclo de mejora de accesibilidad en equipos ágiles. Candidata pendiente de aprobación: W3C WAI, Planning and Managing Web Accessibility. La Scrum Guide 2020, p. 10, respalda el propósito del evento, no el efecto de esta práctica.",
    anclaSG: "Sí (lugar)",
    fuerza: "Sin ficha",
    alerta: "Candidata pendiente: W3C Planning and Managing",
    alternativa:
      "Repetir cada pocos Sprints el diagnóstico C7 y decidir acciones a partir de la diferencia.",
    contraargumento:
      "Las acciones se acumulan sin cumplirse y la accesibilidad compite con otros temas de la Retrospectiva.",
  },
  {
    id: "P19",
    titulo: "Capacitación breve e impedimentos de accesibilidad",
    rol: "SM",
    elemento: "Sprint Planning",
    puntoInsercion:
      "Sprint Planning (la capacitación se planea antes del primer Sprint y al inicio de cada Sprint; los impedimentos se atienden durante el Sprint)",
    tipo: "mixta",
    queSeHace:
      "El SM detecta en la Planning las brechas de conocimiento o de herramienta que afectan a los ítems seleccionados y organiza una capacitación breve antes de que el Sprint avance. Durante el Sprint registra como impedimento cada bloqueo de accesibilidad y gestiona su remoción. Lo resuelto se informa en la Retrospectiva.",
    criterio:
      "Evidencia observable: lista de impedimentos con estado; capacitaciones con fecha y tema.",
    evidencia: "Lista de impedimentos y registro de capacitaciones.",
    respaldo:
      "Mixta. Parte con ficha: Scrum Guide 2020, p. 6 (remoción de impedimentos); Ortiz et al. (2024), p. 356 (el Product Team depende del equipo de accesibilidad por conocimiento insuficiente). Fuerza indirecta. Parte de diseño: la capacitación como respuesta, su ubicación en la Planning y que la haga el SM.",
    anclaSG: "Parcial",
    fuerza: "Indirecta",
    alerta: "Capacitar como respuesta es diseño",
    alternativa:
      "Capacitación formal organizada por la empresa, fuera de la gestión del Sprint.",
    contraargumento:
      "Un SM sin conocimiento de accesibilidad puede no saber qué impedimentos detectar; la capacitación consume tiempo del Sprint.",
  },
]
