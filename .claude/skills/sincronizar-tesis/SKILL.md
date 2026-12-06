---
name: sincronizar-tesis
description: Pasos para llevar una versión congelada del repo de la tesis al sitio. Úsala cuando la autora pida sincronizar con la tesis.
---

1. Confirma con la autora la versión: etiqueta o commit de la tesis
   (por ejemplo `marco-v0.2`). Si no la dio, pregúntala.
2. En la tesis, lee solo estas fuentes, en esa versión:
   - marco/marco_vX.Y.md → src/data/marco.ts y src/data/practicas.ts
   - marco/roles/*.md → src/data/roles.ts
   - marco/agentes/diseno_agentes_vX.Y.md y propuestas_skills/ → src/data/agentes.ts
   - propuestas_skills/<skill>/SKILL.md y agentes_piloto/ → public/descargas/
3. Compara (diff) lo que hay en el sitio contra la fuente y lista los cambios.
4. Aplica solo esos cambios. Actualiza el comentario de cabecera de cada
   archivo de src/data/ con la versión fuente.
5. Agrega una fila a FUENTE_TESIS.md: fecha, versión, archivos fuente, qué cambió.
6. Lo que no cuadre (un dato que falta, un texto contradictorio) va a
   pendientes_para_tesis.md. No lo corrijas aquí.
7. Corre `npm run build` para confirmar que nada se rompió.
