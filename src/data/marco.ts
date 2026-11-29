// Contenido tomado de marco/marco_v0.1.md (repo de la tesis).

export const COMPONENTES = [
  { id: "C1", nombre: "DoD accesible", contenido: "Ítems de accesibilidad añadidos a la DoD del equipo (ver P13)", practicas: "P13, P14, P16" },
  { id: "C2", nombre: "Plantilla de historia con criterios POUR", contenido: "Necesidad de accesibilidad y criterios de aceptación agrupados por Perceptible, Operable, Comprensible y Robusto", practicas: "P01, P02" },
  { id: "C3", nombre: "Checklists por evento", contenido: "Una lista corta por evento", practicas: "P04, P10, P15, P16, P17, P18" },
  { id: "C4", nombre: "Registro de verificación por ítem", contenido: "Herramienta y fecha, criterios WCAG revisados, resultado, revisor humano, propuesta de IA aceptada, modificada o rechazada", practicas: "P07, P08, P11, P12, P14" },
  { id: "C5", nombre: "Etiqueta de Jira “accesibilidad”", contenido: "Para hallazgos, ítems y tareas; permite filtrar y calcular indicadores", practicas: "P03, P10, P17" },
  { id: "C6", nombre: "Regla “el agente propone, el rol decide”", contenido: "Los agentes redactan; una persona aprueba; la conformidad no la decide un agente", practicas: "P11 y todos los agentes" },
  { id: "C7", nombre: "Línea base de diagnóstico (opcional, ver D9)", contenido: "Una medición inicial y otra final con herramienta automatizada sobre una muestra más revisión manual. No es un modelo de madurez propio", practicas: "Instrumento de la investigación, no práctica de Scrum" },
]

export const PLANTILLA_C2 = `Como <rol>, quiero <acción>, para <beneficio>.
Necesidad de accesibilidad: <barreras posibles de usuarios finales con discapacidad en este ítem> (P01)
Criterios de aceptación de accesibilidad (WCAG 2.2 AA) (P02):
- Perceptible: <criterio verificable> [WCAG n.n.n]
- Operable:    <criterio verificable> [WCAG n.n.n]
- Comprensible:<criterio verificable> [WCAG n.n.n]
- Robusto:     <criterio verificable> [WCAG n.n.n]`

export const CHECKLISTS_C3 = [
  { evento: "Planning", preguntas: "¿El ítem trae criterios de P02? ¿Hay tareas de verificación en el Sprint Backlog (P05)? ¿El diseño trae anotaciones (P06)?" },
  { evento: "Daily", preguntas: "¿Hay ítems con hallazgo abierto que bloquean el avance? (P10)" },
  { evento: "Review", preguntas: "¿Cada ítem a presentar tiene la evidencia de la DoD? ¿Se muestra el estado de verificación? (P16)" },
  { evento: "Retrospectiva", preguntas: "¿Se revisaron los indicadores? ¿Se revisó la acción anterior? ¿Hay una acción nueva con dueño? (P17, P18)" },
]

export const ANCLAS = [
  { elemento: "Sprint", ancla: "Sin cita en la ficha (ver H9)" },
  { elemento: "Sprint Planning", ancla: "“Sprint Planning initiates the Sprint by laying out the work to be performed for the Sprint.” (p. 8)" },
  { elemento: "Daily Scrum", ancla: "“...inspect progress toward the Sprint Goal and adapt the Sprint Backlog as necessary...” (p. 9)" },
  { elemento: "Sprint Review", ancla: "“The purpose of the Sprint Review is to inspect the outcome of the Sprint and determine future adaptations.” (p. 9)" },
  { elemento: "Retrospectiva", ancla: "“The purpose of the Sprint Retrospective is to plan ways to increase quality and effectiveness.” (p. 10)" },
  { elemento: "Product Backlog", ancla: "“The Product Backlog is an emergent, ordered list of what is needed to improve the product.” (p. 10)" },
  { elemento: "Sprint Backlog", ancla: "“...an actionable plan for delivering the Increment (how).” (p. 11)" },
  { elemento: "Incremento", ancla: "“Each Increment is additive to all prior Increments and thoroughly verified...” (p. 11)" },
  { elemento: "Definition of Done", ancla: "“The Definition of Done is a formal description of the state of the Increment when it meets the quality measures required for the product.” (p. 12)" },
  { elemento: "Todos los eventos (apoyo)", ancla: "No aplica" },
]

export const RESPONSABILIDADES = [
  { rol: "Product Owner", ancla: "“The Product Owner is accountable for maximizing the value of the product resulting from the work of the Scrum Team.” (p. 5)", practicas: "P01, P02, P03, P04", total: 4 },
  { rol: "Scrum Master", ancla: "“Helping the Scrum Team focus on creating high-value Increments that meet the Definition of Done;” y “Causing the removal of impediments to the Scrum Team's progress;” (p. 6)", practicas: "P13, P15, P16, P17, P18, P19", total: 6 },
  { rol: "Developers", ancla: "“Instilling quality by adhering to a Definition of Done;” (p. 5)", practicas: "P05, P06, P07, P08, P09, P10, P11, P12, P14", total: 9 },
]

export const CRITERIOS = [
  { criterio: "1.1.1 Contenido no textual", nivel: "A", estado: "Ficha (número, nombre y nivel)", respaldo: "fuglerud-2024-ai-testing, p. 456; los verificadores tradicionales no lo prueban de forma confiable (p. 455, §3). Herramienta más revisión humana" },
  { criterio: "1.4.5 Imágenes de texto", nivel: "AA", estado: "Ficha (número, nombre y nivel)", respaldo: "fuglerud-2024-ai-testing, p. 456. Igual que 1.1.1" },
  { criterio: "3.1.1 Idioma de la página", nivel: "A", estado: "Ficha (número, nombre y nivel)", respaldo: "fuglerud-2024-ai-testing, p. 456; el atributo lang figura entre los problemas frecuentes de Lighthouse (nacheva-2025-maturity-models, p. 235). Herramienta; revisión humana recomendable (p. 459)" },
  { criterio: "3.1.2 Idioma de las partes", nivel: "AA", estado: "Ficha (número, nombre y nivel)", respaldo: "fuglerud-2024-ai-testing, p. 456. Igual que 3.1.1" },
  { criterio: "1.3.1 Información y relaciones", nivel: "A", estado: "Ficha (número y nombre); nivel pendiente de verificar contra WCAG 2.2", respaldo: "ortiz-2024-adoption-plan, p. 356, §5.1: el audit de 2023 reporta fallos en este criterio. Verificación por definir según la herramienta" },
  { criterio: "4.1.2 Nombre, función, valor", nivel: "A", estado: "Ficha (número y nombre); nivel pendiente de verificar contra WCAG 2.2", respaldo: "ortiz-2024-adoption-plan, p. 356, §5.1. Verificación por definir según la herramienta" },
  { criterio: "1.4.3 Contraste (mínimo)", nivel: "AA", estado: "Pendiente de verificar contra WCAG 2.2 (número, nombre y nivel)", respaldo: "La ficha solo respalda el problema: nacheva-2025-maturity-models, p. 235. Herramienta" },
  { criterio: "2.1.1 Teclado; 2.4.7 Foco visible", nivel: "A; AA", estado: "Pendiente de verificar contra WCAG 2.2", respaldo: "(b) HUECO: texto normativo de WCAG 2.2. Revisión manual con teclado (P08)" },
  { criterio: "2.4.11 Foco no oculto (mínimo); 2.5.7 Movimientos de arrastre; 2.5.8 Tamaño del objetivo (mínimo); 3.3.8 Autenticación accesible (mínimo)", nivel: "AA; nuevos en 2.2", estado: "Pendiente de verificar contra WCAG 2.2 (número, nombre, nivel y “nuevo en 2.2”)", respaldo: "(b) HUECO: texto normativo de WCAG 2.2. Verificación por definir" },
  { criterio: "3.2.6 Ayuda consistente; 3.3.7 Entrada redundante", nivel: "A; nuevos en 2.2", estado: "Pendiente de verificar contra WCAG 2.2 (número, nombre, nivel y “nuevo en 2.2”)", respaldo: "(b) HUECO: texto normativo de WCAG 2.2. Verificación por definir" },
]
