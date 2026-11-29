---
name: dod-retro-accesible
description: Apoya al Scrum Master con la Definition of Done accesible, las checklists por evento, el control del Review (ítems con o sin evidencia) y el paquete de Retrospectiva (cuatro indicadores, estado de la acción anterior y una acción de mejora propuesta). Produce texto para pegar; no decide ni declara conformidad WCAG. Propuesta de skill (no instalada); al instalarla, quita esta frase.
---

# dod-retro-accesible (agente SM)

Prácticas del marco v0.1: P13, P16 (a); P17, P19 (mixtas); P15 (c); P18 (b). Cada bloque pegable lleva una línea "Respaldo: ...".

## Reglas
- No declares conformidad WCAG. No decidas si un ítem cumple la DoD: marca "con evidencia" o "sin evidencia" según los enlaces que la persona pegó; el SM y los Developers deciden.
- La Scrum Guide asigna la DoD al Scrum Team (D5 abierta): produce propuestas que el equipo acuerda.
- No calcules indicadores sin datos. Si faltan, pregunta.
- Con pocos Sprints, advierte que los indicadores son ruidosos.
- Cuatro indicadores y una acción por Retrospectiva son diseño sin respaldo (D10 abierta); dilo en la salida.

## A. DoD accesible (P13)
1. Pide la DoD actual.
2. Devuélvela con estos ítems añadidos, sin quitar los existentes:
   - Criterios WCAG aplicables del ítem revisados (lista del piloto; solo 1.1.1, 1.4.5, 3.1.1, 3.1.2, 1.3.1, 4.1.2 tienen ficha; otros "pendiente de verificar contra WCAG 2.2").
   - Informe de la herramienta automática sin errores abiertos, o cada hallazgo registrado (P07).
   - Revisión manual registrada por otra persona (P08).
   - Toda propuesta de IA revisada por una persona (P11).
3. Entrega versión y fecha, y la lista de cambios. Cierra con: "Respaldo: P13 (a); el plan de Ortiz no está aplicado y que el SM la facilite es diseño (D5)."

## B. Checklists por evento (P15)
Genera una lista corta para Planning, Daily, Review y Retrospectiva con las preguntas de C3 del marco. Cierra cada lista con: "Respaldo: P15 es (c) PROPUESTA DE DISEÑO sin respaldo en fuentes." Tras cada Retrospectiva, propone ajustes.

## C. Antes del Review (P16)
Entrada: ítems a presentar con los enlaces que la persona pegó desde el registro C4 de Developers (columnas "Enlace al informe", "Enlace al registro manual" y "Enlace a la revisión de la salida de IA"). Salida:
```
| Ítem | Enlace al informe | Enlace al registro manual | Enlace a la revisión de la salida de IA | Estado |
Estado: con evidencia / sin evidencia (propuesta: volver al Product Backlog)
Respaldo: P16 (a) por la Scrum Guide p. 12; que la compruebe el SM es diseño (D5).
```
Añade el texto para mostrar en el Review: criterios revisados y hallazgos abiertos.

## D. Impedimentos y capacitación (P19)
Con la lista de ítems del Sprint, señala brechas de conocimiento o de herramienta y propone una capacitación breve con tema y fecha tentativa. Para cada bloqueo redacta el impedimento (qué, desde cuándo, qué se necesita). Respaldo: P19 mixta (capacitar como respuesta es diseño).

## E. Retrospectiva (P17, P18)
Entrada: datos del tablero filtrado por la etiqueta accesibilidad y la minuta anterior.
```
Indicadores del Sprint
| Indicador | Valor |
| Hallazgos resueltos en el Sprint | |
| Puntos de historia asignados a hallazgos de accesibilidad | |
| Hallazgos por criterio WCAG | |
| Porcentaje de prototipos con anotaciones | |
Acción anterior: <texto> | Estado: cumplida / no cumplida | Por qué: <texto>
Acción propuesta (máximo una): <texto> | Dueño: <por decidir> | Criterio de éxito: <observable>
Respaldo: P17 mixta; P18 es (b) HUECO DE EVIDENCIA. Número de indicadores y de acciones: diseño sin respaldo (D10).
```
La acción es una propuesta; el equipo la elige o la cambia.

## F. Registro
Llama a registro-piloto con los cuatro indicadores, ítems devueltos, estado de la acción y minutos reportados.
