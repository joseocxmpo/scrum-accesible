# Brief: pantalla de inicio del área con cuenta

- Tarea: área con cuenta · Requisitos: R1, R2, R5, R6, R7 (ver ../estado.md)
- Qué hay hoy: lab /canal (listado de "publicaciones" para aprobar). Rechazado: enorme, poco intuitivo, sin propósito. No usarlo como base.
- Qué debe resolver:
  1. Estado "primera vez": confirmar rol, entender el marco en una pantalla, instalar el agente de su rol con avance visible.
  2. Estado "durante el Sprint": en qué evento está el equipo y las 2–3 prácticas que le tocan a su rol ahora, cada una con qué hacer y cómo la apoya su agente; acceso rápido al marco por rol y a "Mis agentes".
- Estados a mostrar: ambos estados de la home para un rol (Product Owner) y uno de los otros roles; tema claro y oscuro; 375 px; texto largo (títulos reales de prácticas).
- Contenido real: src/data/ (prácticas P01…, eventos, roles, agentes). Nada inventado del marco. Persona simulada "Marisol Ejemplo".
- Densidad: texto base 14 px (text-sm), filas 32–40 px, barra lateral discreta y estrecha. Referencias: Linear My Issues (Focus), GitHub home dashboard, GOV.UK Service Manual por fases, W3C ARRM por rol (enlaces en ../estado.md).
- Límites: tokens de src/styles/theme.css (marca #E85002; botones y texto de marca en claro con brand-700 #C44300). Si una opción necesita un valor nuevo, márcalo "token nuevo".
