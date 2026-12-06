# Línea base de accesibilidad de Storybook (antes de migrar a Untitled UI)

Evidencia de la Fase 1 de MIGRACION.md. No se edita ni se borra.

- Fecha: 2026-12-05
- Rama y commit: `migracion-untitled`, 566b192 (árbol limpio al correr)
- Comando exacto:
  `npx vitest run --project=storybook --reporter=default --reporter=json --outputFile.json=informes/crudo/2026-12-05_storybook_base/resultado.json`
  (equivale a `npm run test-storybook` más el reporter JSON)
- Herramientas: Storybook 11.0.2, @storybook/addon-a11y 11.0.2, axe-core 4.14.1, vitest 5.1.2, @vitest/browser-playwright 5.1.2, playwright 1.65.2 (Chromium de Playwright; versión exacta del binario no registrada), Node 26.13.1, macOS.
- Configuración: `.storybook/preview.tsx` con `a11y: { test: 'error' }`.
- Archivos: `resultado.json` (reporte vitest, 2,7 MB), `salida.txt` (salida de texto; contiene códigos de color ANSI; la última línea `exit=1` la añadió la corrida, vitest sale con 1 si hay fallas).
- Resultado: 11 archivos de stories, 79 stories; 63 pasan, 16 fallan (todas por axe).
- Una prueba automática no establece conformidad con WCAG; ver la revisión manual pendiente en informes/accesibilidad_automatizada.md.
