# Fase 2: verificacion de tokens y marca #E85002 (corrida final, vuelta 1)

Evidencia de la Fase 2 de MIGRACION.md. No se edita ni se borra una vez guardada. Una prueba automatica no establece conformidad con WCAG; falta revision manual (ver informes/accesibilidad_automatizada.md).

- Fecha: 2026-12-05
- Rama y commit: `fase-2-base`, bc83ac8 ("Fase 2, vuelta 1: tokens de marca con contraste suficiente en claro y oscuro"). Codigo sin cambios al correr (solo estaba modificado informes/accesibilidad_automatizada.md).
- Hubo una medicion previa sobre d1ee8cc con hallazgos de contraste en tokens de marca que motivaron la vuelta 1; no se guarda. Este paquete la reemplaza.
- Entorno: macOS (Darwin 25.5.0), Node 26.13.1, npm 11.20.0, Google Chrome 158.0.8127.108 con chromedriver 158.0.8127.108 (para axe CLI), Chrome for Testing de puppeteer.
- Herramientas: @axe-core/cli 4.14.1 (axe-core 4.14.1), pa11y 10.0.0 (HTML_CodeSniffer + axe-core), puppeteer 25.19.0, Storybook 11.0.2, @storybook/addon-a11y 11.0.2, vitest 5.1.2, @vitest/browser-playwright 5.1.2, playwright 1.65.2.
- Sitio servido en el puerto 4174 (no 4173), detenido al terminar.

## Comandos exactos (desde la raiz del repo)

```bash
npm run build
npx vite preview --port 4174 --strictPort &
# 1. Contrastes (tokens resueltos por el navegador, formula WCAG 2.x)
node medir_contrastes.mjs http://localhost:4174      # lee src/styles/theme.css para tokens no emitidos; copia en este paquete
node foco.mjs ; node foco2.mjs                       # contorno de foco real al tabular
# 2. Storybook (equivale a npm run test-storybook mas reporte JSON), dos corridas
npx vitest run --project=storybook --reporter=default --reporter=json --outputFile.json=storybook/storybook-resultado.json
npx vitest run --project=storybook --reporter=default --reporter=json --outputFile.json=storybook/storybook-repeticion2.json
node storybook/comparar_storybook.mjs informes/crudo/2026-12-05_storybook_base/resultado.json storybook/storybook-resultado.json
# 3. Sitio completo, ambos temas (10 rutas)
CHROMEDRIVER=<ruta>/chromedriver scripts/a11y.sh sitio http://localhost:4174
node scripts/reflow.mjs http://localhost:4174 > sitio/reflow-320.txt
node resumir.mjs sitio
```

## Contenido

- `contrastes.md` / `contrastes.json` / `salida_contrastes.txt`: contrastes por par y tema (176 filas). `medir_contrastes.mjs` es el script usado.
- `contrastes_extra_hover.txt`: hover del boton shadcn por defecto (calculo con mezcla alfa, no medido en navegador). Copiado de la medicion previa: `button.tsx` y `--primary` no cambiaron en la vuelta 1.
- `foco_real.txt`: contorno de foco al tabular (`foco.mjs` captura el boton de tema durante su transicion; `foco2.mjs` confirma el contorno final).
- `storybook/`: corrida 1 (comparada) y repeticion 2, con comparacion contra la linea base.
- `sitio/`: axe-claro/oscuro (.json y .txt), pa11y por ruta y tema (.json y .err), reflow-320.txt, resumen_sitio_nuevo.tsv, resumen_previa.tsv (de informes/crudo/como-se-usa/), sitio_log.txt.

## Notas de metodo

- Tailwind 4 solo emite en el CSS del build las variables usadas. Para tokens no emitidos (p. ej. `--color-icon-fg-brand_on-brand`, `--color-utility-brand-*` en claro) el script resuelve la cadena `var()` leyendo `src/styles/theme.css`; esas filas llevan "token no emitido en el build".
- Fondo oscuro real: `--background` y `bg-primary` resuelven a neutral-950 = #0A0A0A.
- Foreground translucido se compone sobre el fondo; el fondo debe ser opaco.
