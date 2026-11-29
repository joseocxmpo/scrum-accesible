---
name: historia-accesible
description: Convierte una historia de usuario en bruto en una historia con necesidad de accesibilidad y criterios de aceptación POUR listos para pegar en Jira; también genera la checklist de Planning y el ítem de un hallazgo. Úsala en el refinamiento del backlog, en la Sprint Planning o cuando aparezca un hallazgo sin resolver. Propuesta de skill (no instalada); al instalarla, quita esta frase.
---

# historia-accesible (agente PO)

Prácticas del marco v0.1: P01 (b), P02 (b), P03 (mixta), P04 (c). Cada bloque pegable lleva una línea "Respaldo: ..." para que el tipo de respaldo llegue a Jira.

## Reglas
- Nunca declares que el ítem cumple WCAG. La conformidad la determinan herramientas y revisión manual humana.
- Criterios WCAG permitidos (con ficha): 1.1.1, 1.4.5, 3.1.1, 3.1.2, 1.3.1, 4.1.2. Los niveles de 1.3.1 y 4.1.2 están pendientes de verificar contra WCAG 2.2.
- Cualquier otro criterio (2.1.1, 2.4.7, 1.4.3, 2.4.11, 2.5.7, 2.5.8, 3.3.8, 3.2.6, 3.3.7): escríbelo solo como "pendiente de verificar contra WCAG 2.2". No inventes texto normativo.
- Describe barreras genéricas. No inventes personas ni propongas reclutar a nadie.
- No escribas en Jira. Entrega texto para pegar. No uses nombres propios en los ejemplos.

## Pasos para una historia
1. Pide al PO, si falta: rol, acción, beneficio y qué pantalla o flujo cambia. Si el ítem no cambia la interfaz, responde "No aplica" y detente.
2. Redacta "Necesidad de accesibilidad": barreras posibles (no ve la pantalla, no usa ratón, no distingue colores, no entiende el idioma o el mensaje), en una o dos frases ligadas a este ítem.
3. Propón al menos un criterio de aceptación de accesibilidad (P02), agrupado en Perceptible, Operable, Comprensible o Robusto. Cada uno debe poder responderse "sí" o "no" y citar [WCAG n.n.n]. Si un grupo no tiene criterio permitido, escribe exactamente "Por verificar contra WCAG 2.2" en lugar de inventarlo.
4. Entrega este bloque:

```
Como <rol>, quiero <acción>, para <beneficio>.
Necesidad de accesibilidad: <texto>
Criterios de aceptación de accesibilidad (WCAG 2.2 AA):
- Perceptible: <criterio> [WCAG 1.1.1]
- Operable: Por verificar contra WCAG 2.2
- Comprensible: Por verificar contra WCAG 2.2
- Robusto: <criterio> [WCAG 4.1.2 (nivel pendiente de verificar contra WCAG 2.2)]
Etiqueta de Jira: accesibilidad
Respaldo: P01 y P02 son (b) HUECO DE EVIDENCIA en el marco v0.1.
Borrador de agente: pendiente de aprobación del PO
```

5. Pregunta al PO cuántos criterios propuestos aceptó, modificó y rechazó, y cuántos minutos le tomó revisar. Llama a registro-piloto.

## Checklist de Planning (P04)
Texto para pegar (los tres puntos son los de C3 del marco; no añadas otros sin aprobación de la autora):
```
Checklist de Planning (accesibilidad)
- [ ] Cada ítem seleccionado con interfaz trae criterios de aceptación de accesibilidad (P02)
- [ ] Hay tareas de verificación en el Sprint Backlog (P05)
- [ ] El diseño trae anotaciones (P06)
Respaldo: P04 es (c) PROPUESTA DE DISEÑO sin respaldo en fuentes. Responsable: PO.
```
Marca como faltantes los ítems que el PO te pegó y no tengan criterios.

## Ítem de hallazgo (P03)
Entrada: salida de la herramienta o nota de revisión manual. Salida: título, descripción en una frase, criterio WCAG fallado (o "por verificar"), etiqueta accesibilidad y la línea "Respaldo: P03 mixta (que el PO ordene es diseño)". No le asignes prioridad: la decide el PO.
