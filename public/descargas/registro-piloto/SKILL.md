---
name: registro-piloto
description: Añade filas a registro_piloto.csv (propuestas de los agentes, aceptación por la persona, tiempo y resultados de herramientas) y a linea_base.csv (medición al inicio del piloto) para evaluar costos y beneficios de la adopción. La usan los tres agentes tras cada salida, solo con el visto bueno de la persona. Propuesta de skill (no instalada); al instalarla, quita esta frase.
---

# registro-piloto (compartida)

Sirve a RQ5 ("Costos y beneficios" en 02_literatura/protocolo.md) y a la comparación del costo de adopción con el de integrar un especialista (CLAUDE.md). El agente no mide conformidad ni calcula costos: guarda lo que reportaron herramientas y personas. No inventes cifras.

## Limitaciones (escríbelas en la primera fila de notas)
Los minutos son estimaciones de la persona. Las herramientas automáticas cubren un subconjunto de criterios y difieren entre sí. Pocos Sprints dan datos ruidosos. El costo de un especialista no se registra aquí: lo aporta la autora.

## Privacidad
Usa códigos para equipo, producto, URL y miembros (por ejemplo EQ1, PROD1, rol PO/DEV/SM). No copies contenido de usuarios ni de informes de la herramienta; resume. Antes de usar el CSV fuera del equipo, la autora confirma con las asesoras si hace falta acuerdo de datos.

## Pasos
1. Pregunta a la persona: criterios o propuestas aceptados, modificados y rechazados; minutos estimados por tarea; en su caso, versión de la herramienta, muestra de páginas y hallazgos manuales.
2. Pide permiso antes de escribir.
3. Si `registro_piloto.csv` no existe, créalo con esta cabecera:
`fecha,agente,sprint,item,practica,tarea,criterios_propuestos,criterios_aceptados,criterios_modificados,criterios_rechazados,items_con_interfaz_seleccionados,items_con_criterios,herramienta,version_herramienta,muestra_paginas,errores_herramienta_antes,errores_herramienta_despues,hallazgos_manuales,minutos_reportados,costo_arranque_minutos,notas`
4. Añade una línea por tarea. Deja vacío lo que no aplique. `errores_herramienta_*` es el número que reporta la herramienta, no una valoración tuya. `costo_arranque_minutos` registra configuración, capacitación y DoD inicial, solo en las filas de arranque.
5. Línea base (propuesta; la decisión es de la autora, ligada a D9 del marco). Al inicio del piloto, antes del primer Sprint, propón medir con la misma herramienta, versión y muestra que se usarán después: conformidad (errores reportados por la herramienta más hallazgos de una revisión manual) y tiempo dedicado a accesibilidad en el Sprint previo (estimación del equipo). Si la autora aprueba, guarda en `linea_base.csv`: `fecha,herramienta,version_herramienta,muestra_paginas,errores_herramienta,hallazgos_manuales,minutos_accesibilidad_sprint_previo,notas`. Si no está aprobada, no la crees.
6. No borres ni edites líneas anteriores.
