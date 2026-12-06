---
name: revision-a11y
description: Procedimiento de verificación de accesibilidad del sitio con evidencia guardada. Úsala antes de cada puerta y al cerrar la migración.
---

1. Pruebas de Storybook (incluyen accesibilidad en modo error): anota cuántas
   stories pasan y cuáles fallan.
2. Sitio completo:
   - `npm run build && npx vite preview --port 4173 --strictPort &`
   - `CHROMEDRIVER=/ruta/al/chromedriver scripts/a11y.sh informes/crudo/AAAA-MM-DD_<tema>`
   - `node scripts/reflow.mjs`
   Usa los comandos de informes/comandos_verificados.md; si alguno falla,
   anótalo ahí con fecha.
3. Resume en informes/accesibilidad_automatizada.md: herramienta y versión,
   rutas y temas, resultados, comparación con la corrida anterior y qué NO
   se analizó.
4. Prepara la checklist manual para una persona:
   - Recorrido completo solo con teclado y foco visible
   - Lector de pantalla en Inicio, Marco (filtros) e Instalación
   - Zoom al 200% y 320 px
   - Contraste en tema oscuro
   - Estados que las herramientas no ven (menús abiertos, detalles, filtros)
5. Nunca concluyas que el sitio "cumple" WCAG.
