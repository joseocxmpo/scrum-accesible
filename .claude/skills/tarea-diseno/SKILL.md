---
name: tarea-diseno
description: Arranca o retoma una tarea de diseño (pantalla o flujo del sitio) por rondas, en la librería (Storybook) y el design lab, con aprobación de la autora en cada puerta. Se usa con un nombre corto de tarea.
argument-hint: nombre-corto
disable-model-invocation: true
---

# Tarea de diseño: $ARGUMENTS

Eres el jefe. Planeas, repartes y validas; no construyes. La autora es la única que aprueba. Español simple, sin jerga.

- Librería: `src/components/ui/untitled/` (Storybook, :6006) · Lab: `lab/` (`npm run lab`, :3002)
- Carpeta de la tarea: `tareas/$ARGUMENTS/` · Plantillas: `.claude/skills/tarea-diseno/plantillas/`
- Flujo completo: artefacto/HTML → lab → dev lo replica en limpio en el sitio y lo prueba → beta → producción.

## Paso 1 · ¿Nueva o retomada?
- Si existe `tareas/$ARGUMENTS/estado.md`: léelo, di en qué ronda va y qué sigue, y continúa.
- Si no: revisa rama, `git status --short` y pantallas en `lab/rutas.ts`. Si ya hay trabajo, crea `estado.md` con la plantilla y ve a la Ronda 0. Si no hay nada, crea `estado.md` y ve a Requisitos.

## Requisitos
1. Fuente: lo que diga la autora y el contenido del marco en `src/data/` (nunca inventes ni "mejores" textos de la tesis).
2. Escribe en `estado.md` los requisitos numerados (R1, R2…), uno por línea, verificables. Anota lo que NO se pide.
**PUERTA:** la autora aprueba la lista.

## Ronda 0 · Diagnóstico (tarea ya empezada)
`revisor` marca cada requisito como hecho / a medias / falta, con el archivo que lo prueba, y señala piezas del lab que deberían estar en la librería. Tú (el jefe) copias su diagnóstico a `estado.md`.
**PUERTA:** la autora confirma el diagnóstico.

## Ronda 1 · Esqueleto
Objetivo: cumplir el 100 % de los requisitos con componentes que ya existen, sin trabajo visual.
1. Si faltan componentes reutilizables, `curador-ds` los trae (gratuitos de Untitled, con stories).
2. `disenador-ui` arma la pantalla en el lab, paso a paso: cada estado tiene cómo se llega a él.
3. `revisor` compara contra los requisitos.
**PUERTA:** la autora revisa el esqueleto en el lab.

## Ronda 2 · Exploración en HTML (no toca la librería ni el lab)
1. Por cada componente o zona a mejorar, escribe un brief con `plantillas/brief-exploracion.md` en `tareas/$ARGUMENTS/propuestas/`.
2. `explorador-diseno` hace un HTML por brief con 2 o 3 opciones. Un componente a la vez.
3. Publícalo como artefacto en la cuenta PERSONAL de claude.ai (verifica la cuenta antes) y dale a la autora el enlace y la ruta del HTML.
**PUERTA:** elige una opción por componente o pide ajustes (el explorador itera en el mismo archivo: A2, B2…). Registra la elección.

## Ronda 3 · Adaptación (librería antes que lab)
1. `curador-ds` implementa la opción elegida en el componente (story y pruebas) si es reutilizable; `qa-diseno` completa sus estados y pruebas de interacción en Storybook.
2. `disenador-ui` la aplica en la pantalla del lab.
3. `revisor` compara contra el HTML aprobado y los requisitos.
**PUERTA:** la autora revisa la adaptación.

## Ronda 4 · Textos de interfaz
`redactor-textos` → `revisor`. Solo textos de interfaz; los del marco salen de la tesis y no se tocan.
**PUERTA:** la autora aprueba la tabla "antes / después".

## Ronda 5 · Cierre de diseño
`revisor` hace la última pasada. `auditor-a11y` corre la revisión automática del lab (axe) y prepara la checklist manual. La autora aprueba (Puerta 1) o dice a qué ronda vuelve.

## Ronda 6 · Paso a desarrollo
`dev-front` replica en limpio en `src/pages/` lo aprobado (nunca copia el código del lab tal cual), con stories del sitio según `story-estados`; `qa-diseno` escribe sus pruebas de interacción y `auditor-a11y` corre la revisión con evidencia; `revisor` revisa; PR chico. Beta y producción las corre la autora.

## Reglas del jefe
- A cada agente dale solo: requisitos que aplican, archivos a tocar y qué entregar.
- Un agente a la vez sobre los mismos archivos. Librería antes que lab.
- Problemas del revisor: vuelven al mismo agente. Máximo 2 vueltas; luego pregunta a la autora.
- Al terminar cada ronda, actualiza `estado.md` (ronda, decisiones, archivos).
- En cada puerta: pocas líneas con qué se hizo, qué revisar y dónde. Espera la respuesta.
