// Contenido tomado de marco/roles/product_owner.md, developers.md y scrum_master.md (repo de la tesis).
// El texto entre ** ** se muestra en negritas.

export interface Momento {
  momento: string
  queHaces: string
  comoSabes: string
}

export interface GuiaRol {
  slug: string
  nombre: string
  corto: string
  leyendaExtra: string
  responsabilidad: string
  contexto: string
  momentos: Momento[]
  checklist: string[]
  ejemplo: { titulo: string; parrafos: string[]; antes: string[]; despues: string[]; nota?: string }
  errores: string[]
  saberMas: string
}

const LEYENDA =
  "Leyenda de respaldo: (a) hay ficha para el contenido y el lugar en Scrum; mixta = parte con ficha y parte de diseño; (b) hueco de evidencia; (c) propuesta de diseño sin respaldo. Ninguna práctica mide todavía su efecto sobre la conformidad WCAG en un equipo Scrum."

export const LEYENDA_ROLES = LEYENDA

export const GUIAS: GuiaRol[] = [
  {
    slug: "product-owner",
    nombre: "Product Owner",
    corto: "PO",
    leyendaExtra: "",
    responsabilidad:
      "Que cada historia con pantalla llegue a la Planning diciendo qué barreras podría tener y con criterios de aceptación de accesibilidad que se puedan comprobar, y que los problemas encontrados entren al Product Backlog y se ordenen como cualquier otro trabajo.",
    contexto:
      "Accesibilidad web significa que personas con discapacidad visual, auditiva, motriz o cognitiva puedan usar el producto. WCAG 2.2 AA es la lista de requisitos técnicos contra la que se mide (definiciones sin cita: pendiente de fuente aprobada). La cumplan o no la deciden herramientas y revisión humana, no tú ni el agente de IA que te ayuda.",
    momentos: [
      {
        momento: "Refinamiento del backlog",
        queHaces:
          "**P01 (b).** Al refinar un ítem que cambia la interfaz, completas la línea “Necesidad de accesibilidad”: qué podría impedir usarlo a alguien que no ve la pantalla, no usa ratón, etc. Es una descripción en la historia, sin reclutar a nadie. **P02 (b).** Añades criterios de aceptación de accesibilidad agrupados en Perceptible, Operable, Comprensible y Robusto, cada uno con su número WCAG.",
        comoSabes:
          "Antes de la Planning, el ítem en Jira tiene la línea de necesidad completa y al menos un criterio de accesibilidad con número WCAG.",
      },
      {
        momento: "Refinamiento del backlog (hallazgos)",
        queHaces:
          "**P03 (mixta).** Cada hallazgo que no se resuelve en el Sprint entra como ítem con la etiqueta “accesibilidad” y el criterio WCAG fallado. Tú lo ordenas con el resto.",
        comoSabes:
          "Ningún hallazgo conocido sin ítem. El filtro “accesibilidad” del tablero muestra los ítems con su orden.",
      },
      {
        momento: "Sprint Planning",
        queHaces:
          "**P04 (c).** Antes de seleccionar un ítem con interfaz, usas la checklist de Planning y confirmas que trae los criterios de P02. Si faltan, se completan ahí mismo o el ítem espera al próximo Sprint, por acuerdo del equipo.",
        comoSabes:
          "Todos los ítems seleccionados con interfaz traen criterios. La checklist queda registrada en el ticket o página del Sprint.",
      },
      {
        momento: "Daily",
        queHaces: "El marco v0.1 no te asigna una práctica aquí (P10 es de los Developers).",
        comoSabes: "No aplica.",
      },
      {
        momento: "Sprint Review",
        queHaces: "El marco v0.1 no te asigna una práctica aquí (P16 es del Scrum Master).",
        comoSabes: "No aplica.",
      },
      {
        momento: "Retrospectiva",
        queHaces:
          "El marco v0.1 no te asigna una práctica aquí (P17 y P18 son del Scrum Master).",
        comoSabes: "No aplica.",
      },
    ],
    checklist: [
      "¿El ítem cambia la interfaz? Entonces tiene “Necesidad de accesibilidad” (P01).",
      "Tiene al menos un criterio de aceptación de accesibilidad, redactado de forma que alguien pueda decir “sí” o “no” (P02).",
      "Cada criterio cita su número WCAG de la lista del marco (P02). Si el número no está en la lista, escribe “por verificar”.",
      "Los hallazgos sin resolver tienen ítem con etiqueta “accesibilidad” (P03).",
      "En la Planning pasaste la checklist antes de elegir ítems (P04).",
    ],
    ejemplo: {
      titulo: "Historia: “Como cliente, quiero subir una foto de mi perfil, para que otros me reconozcan.”",
      parrafos: [],
      antes: ["Criterio de aceptación: “La foto se sube y se muestra.” Nada sobre accesibilidad."],
      nota: "Ejemplo ilustrativo; el criterio WCAG 1.1.1 tiene ficha, pero redacta tu texto final con el equipo.",
      despues: [
        "Necesidad de accesibilidad (P01): una persona ciega con lector de pantalla no sabe qué hace el botón de subir ni qué muestra la foto; una persona que solo usa teclado no puede llegar al botón.",
        "Perceptible: la foto mostrada tiene texto alternativo que dice algo útil, como “Foto de perfil de la usuaria”. [WCAG 1.1.1]",
        "Robusto: el botón “Subir foto” tiene un nombre que el lector de pantalla anuncia. [WCAG 4.1.2; nivel pendiente de verificar contra WCAG 2.2]",
        "Operable (teclado, Tab y Enter para subir la foto): requiere el criterio 2.1.1, pendiente de verificar contra WCAG 2.2. Hasta aprobar el texto de WCAG 2.2, anótalo como “por verificar”.",
      ],
    },
    errores: [
      "Copiar los mismos criterios en todas las historias sin pensar en el ítem (contraargumento de P02 en el marco).",
      "Escribir la necesidad como trámite: sin participantes con discapacidad, la descripción refleja supuestos del equipo (P01).",
      "Dejar los hallazgos en una herramienta aparte y que nunca se ordenen arriba del backlog (P03).",
      "Aceptar un ítem “con accesibilidad pendiente” sin crear el ítem de hallazgo.",
      "Creer que si el agente de IA propuso un criterio, el ítem ya cumple WCAG. No es así: lo determinan herramientas y revisión manual.",
    ],
    saberMas:
      "Fichas del repositorio de la tesis: ortiz-2024-adoption-plan (brecha “the absence of defined accessibility acceptance criteria”, p. 356); schwaber-2020-scrum-guide (Product Backlog, p. 10; Planning, p. 8). No hay fuentes web aprobadas todavía.",
  },
  {
    slug: "developers",
    nombre: "Developers",
    corto: "Developers",
    leyendaExtra:
      "P14 (a) se apoya en un plan de Ortiz et al. (2024) que no se ha aplicado.",
    responsabilidad:
      "Construir cada ítem de modo que se pueda comprobar que es accesible, y no marcar nada como Done sin la evidencia que exige la DoD: informe de herramienta automática, revisión manual hecha por otra persona y, si un agente de IA propuso algo, revisión humana de esa propuesta.",
    contexto:
      "Una herramienta automática (por ejemplo axe-core o pa11y) detecta solo una parte de los problemas, y distintas herramientas dan resultados distintos (Fuglerud et al., 2024, p. 455). Por eso hacen falta ambas: herramienta y revisión humana. Ningún agente de IA declara conformidad.",
    momentos: [
      {
        momento: "Sprint Planning",
        queHaces:
          "**P05 (mixta; inferencia de dos fichas).** Por cada ítem seleccionado, creas tareas de implementación y de verificación (automática y manual) enlazadas a los criterios de accesibilidad del ítem.",
        comoSabes:
          "Cada ítem con interfaz tiene al menos una subtarea de verificación con el criterio WCAG enlazado, en Jira.",
      },
      {
        momento: "Durante el Sprint: diseño",
        queHaces:
          "**P06 (mixta; supone que quien diseña es Developer, decisión D6 abierta).** Si diseñas, entregas el diseño con anotaciones: orden de foco, nombre accesible de los controles, contraste, mensajes de error. Otra persona las revisa antes de implementar.",
        comoSabes: "El archivo de diseño tiene una capa de anotaciones, enlazada al ítem.",
      },
      {
        momento: "Durante el Sprint: construcción",
        queHaces:
          "**P07 (mixta).** Antes de pasar el ítem a revisión, ejecutas la herramienta automática que eligió el equipo sobre las páginas o componentes del ítem. Corriges cada hallazgo o lo registras como ítem (P03). **P09 (b).** Si el equipo lo adopta, la misma herramienta corre en cada integración al repositorio.",
        comoSabes:
          "Informe adjunto al ítem, sin errores abiertos o con cada hallazgo registrado.",
      },
      {
        momento: "Durante el Sprint: verificación",
        queHaces:
          "**P08 (mixta).** Una persona distinta de quien implementó prueba el ítem solo con teclado y con un lector de pantalla, contra los criterios de aceptación (el uso de teclado y lector de pantalla es práctica de revisión manual; los criterios de teclado, 2.1.1 y 2.4.7, están pendientes de verificar contra WCAG 2.2). **P11 (mixta).** Todo texto alternativo, etiqueta, código o resultado propuesto por un agente de IA lo revisa y aprueba una persona antes de Done.",
        comoSabes:
          "Registro de verificación con revisor, herramienta, resultado y, para lo propuesto por IA, “aceptada, modificada o rechazada”.",
      },
      {
        momento: "Daily",
        queHaces:
          "**P10 (c).** Mencionas solo los hallazgos de accesibilidad abiertos que bloquean un ítem y los ajustes al Sprint Backlog.",
        comoSabes:
          "Cada bloqueo declarado tiene una tarea nueva o actualizada. El tablero muestra la etiqueta “accesibilidad”.",
      },
      {
        momento: "Antes del Review",
        queHaces:
          "**P12 (mixta).** Verificas el Incremento ya integrado, no solo lo nuevo, sobre una muestra definida de páginas y flujos críticos. **P14 (a).** Ningún ítem pasa a Done sin enlace a su evidencia.",
        comoSabes:
          "Lista de la muestra con resultado por página. Todos los ítems Done con interfaz tienen sus enlaces.",
      },
      {
        momento: "Sprint Review",
        queHaces:
          "El marco v0.1 no te asigna una práctica propia; la checklist de Review la usa el Scrum Master (P16). Aportas los registros de verificación; el SM muestra el estado en el Review (P16).",
        comoSabes: "Sin evidencia, el ítem no se presenta.",
      },
      {
        momento: "Retrospectiva",
        queHaces:
          "El marco v0.1 no te asigna una práctica propia (P17 y P18 son del Scrum Master). Participas con los indicadores.",
        comoSabes: "No aplica.",
      },
      {
        momento: "Refinamiento del backlog",
        queHaces: "El marco v0.1 no te asigna una práctica aquí.",
        comoSabes: "No aplica.",
      },
    ],
    checklist: [
      "Hay subtarea de verificación por ítem con interfaz (P05).",
      "El diseño trae anotaciones y alguien más las revisó (P06).",
      "Corrí la herramienta automática y adjunté el informe (P07).",
      "Otra persona revisó con teclado y lector de pantalla (P08).",
      "Todo lo que propuso un agente de IA lo aprobó una persona y quedó registrado (P11).",
      "Los bloqueos de accesibilidad se dijeron en el Daily y tienen tarea (P10).",
      "Verifiqué la muestra del Incremento antes del Review (P12).",
      "El ítem Done enlaza su evidencia (P14).",
    ],
    ejemplo: {
      titulo: "Ítem: formulario de contacto con campo “Correo” y botón “Enviar”.",
      parrafos: [],
      antes: [
        "El campo tiene solo un texto gris dentro (“Correo”); el botón es un ícono de sobre sin texto. La herramienta automática no se ejecutó; se marcó Done porque “se ve bien”.",
      ],
      despues: [
        "P05: subtareas “Ejecutar herramienta automática” y “Revisión manual con teclado y lector de pantalla”.",
        "P07: el informe señala el ícono sin nombre (criterio 4.1.2, número y nombre con ficha; nivel pendiente de verificar contra WCAG 2.2). Se corrige.",
        "P08: otra persona navega con Tab, y comprueba que el lector anuncia “Correo” y “Enviar”. Registra el resultado.",
        "P11: si un agente sugirió la etiqueta, la persona la aprueba y se anota “aceptada”.",
        "P14: el ítem Done enlaza informe y registro.",
      ],
    },
    errores: [
      "Creer que un informe limpio significa que cumple WCAG: las herramientas no cubren todo (P07).",
      "Que quien implementa también haga la revisión manual (P08 pide otra persona).",
      "Aprobar sin leer lo que propuso el agente de IA (P11). Ejemplo típico: texto alternativo genérico como “imagen”.",
      "Dejar la verificación para el día antes del Review.",
      "Convertir la accesibilidad en el tema fijo del Daily y apartarse del Sprint Goal (P10).",
    ],
    saberMas:
      "Fichas del repositorio de la tesis: fuglerud-2024-ai-testing (pp. 455 y 459); ortiz-2024-adoption-plan (p. 356, punto de control “Manual and automated testing”; Tabla 1, p. 358); nacheva-2025-maturity-models (p. 237); schwaber-2020-scrum-guide (Definition of Done, p. 12). Sin fuentes web aprobadas.",
  },
  {
    slug: "scrum-master",
    nombre: "Scrum Master",
    corto: "SM",
    leyendaExtra:
      "P13 y P16 (a) se apoyan en parte en un plan de Ortiz et al. (2024) que no se ha aplicado.",
    responsabilidad:
      "Que la accesibilidad quede escrita en la Definition of Done (la DoD, la lista de lo que significa “terminado”), que los eventos tengan un recordatorio corto, que se retiren los impedimentos y que cada Retrospectiva use datos para decidir una mejora.",
    contexto:
      "Aviso de diseño del marco (D5): la Scrum Guide asigna la DoD al Scrum Team y su cumplimiento a los Developers. Que tú facilites P13 y compruebes P16 es una decisión de diseño, aún no confirmada por la autora.",
    momentos: [
      {
        momento: "Antes del primer Sprint",
        queHaces:
          "**P13 (a).** Facilitas que el equipo agregue a su DoD, como mínimo: los criterios WCAG aplicables, verificación automática sin errores abiertos, revisión manual registrada y revisión humana de lo que proponga un agente de IA. **P15 (c).** Preparas una checklist corta por evento.",
        comoSabes:
          "DoD publicada y versionada con esos ítems. Checklists versionadas con fecha.",
      },
      {
        momento: "Sprint Planning",
        queHaces:
          "**P19 (mixta).** Detectas qué conocimiento o herramienta les falta para los ítems elegidos y organizas una capacitación breve antes de que el Sprint avance. Revisas la DoD. (La checklist de Planning la usa el PO, P04.)",
        comoSabes: "Capacitaciones con fecha y tema. DoD revisada.",
      },
      {
        momento: "Daily",
        queHaces:
          "Sin práctica propia en v0.1. Durante el Sprint registras como impedimento cada bloqueo de accesibilidad y gestionas su remoción (P19).",
        comoSabes: "Lista de impedimentos con estado.",
      },
      {
        momento: "Sprint Review",
        queHaces:
          "**P16 (a).** Antes del Review confirmas con la checklist que cada ítem a presentar trae la evidencia de la DoD. Los que no la tienen no se presentan y vuelven al Product Backlog. En el Review se muestra qué criterios se verificaron con herramientas y revisión manual, sin hallazgos pendientes, y qué hallazgos siguen abiertos (lo determinan las herramientas y la auditoría humana, no el agente).",
        comoSabes:
          "Cero ítems presentados sin evidencia. Lista de ítems devueltos al Backlog.",
      },
      {
        momento: "Retrospectiva",
        queHaces:
          "**P17 (mixta).** Presentas cuatro indicadores del Sprint tomados de Jira: hallazgos resueltos, puntos de historia asignados a hallazgos, hallazgos por criterio WCAG y porcentaje de prototipos con anotaciones. **P18 (b).** Cierras con una sola acción de mejora, con dueño y criterio de éxito, que entra al Sprint Backlog y se revisa en la siguiente Retrospectiva.",
        comoSabes:
          "Minuta con los cuatro indicadores. Acción registrada con dueño y criterio; la siguiente minuta dice si se cumplió y por qué.",
      },
      {
        momento: "Refinamiento del backlog",
        queHaces: "Sin práctica propia en v0.1.",
        comoSabes: "No aplica.",
      },
    ],
    checklist: [
      "La DoD incluye los ítems de accesibilidad y está versionada (P13).",
      "Hay una checklist por evento y se revisa tras cada Retrospectiva (P15).",
      "Detecté brechas de conocimiento y planeé capacitación breve (P19).",
      "Los bloqueos de accesibilidad son impedimentos con estado (P19).",
      "Todo ítem presentado en el Review tiene evidencia (P16).",
      "La Retrospectiva revisó los cuatro indicadores y la acción anterior (P17, P18).",
      "Hay una acción nueva con dueño y criterio de éxito (P18).",
    ],
    ejemplo: {
      titulo:
        "Situación: en el Review, el equipo quiere mostrar la pantalla de pago. Nadie ejecutó pruebas de accesibilidad; “el diseño se ve bien”.",
      parrafos: [],
      antes: [
        "Se presenta igual; el Incremento sale con problemas que luego nadie ordena.",
      ],
      despues: [
        "P16: con la checklist ves que el ítem no tiene enlace a informe ni registro manual. Vuelve al Product Backlog y se presenta el ítem siguiente.",
        "P17: en la Retrospectiva el indicador “hallazgos por criterio WCAG” muestra que el criterio 1.1.1 concentra los fallos.",
        "P18: la acción única: “Revisar el texto alternativo en pareja antes de pasar a revisión; dueño: una persona Developer; éxito: cero hallazgos 1.1.1 en el próximo Sprint”.",
      ],
    },
    errores: [
      "Convertirte en filtro y no en facilitador: el marco lo señala como contraargumento de P16.",
      "Una DoD con demasiados criterios que deja casi todo sin terminar y empuja a relajarla (P13).",
      "Llenar las checklists sin mirarlas, o que alarguen los eventos (P15).",
      "Sacar conclusiones de los indicadores con pocos Sprints: serán ruidosos (P17).",
      "Acumular acciones de mejora sin cumplirlas; el marco pide una por Retrospectiva (P18).",
    ],
    saberMas:
      "Fichas del repositorio de la tesis: schwaber-2020-scrum-guide (impedimentos, p. 6; Retrospectiva, p. 10; DoD y Review, p. 12); ortiz-2024-adoption-plan (Tabla 1, p. 358; DoD, p. 356). Sin fuentes web aprobadas.",
  },
]
