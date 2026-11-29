# Scrum Accesible (nombre provisional)

Prototipo web de una tesis de maestría: un marco metodológico para integrar accesibilidad web (WCAG 2.2 AA) en Scrum, con una herramienta de apoyo de tres agentes (PO, Developers y SM).

**Borrador v0.1 — en revisión, no es una guía final.** El contenido sale solo de estos archivos del repositorio de la tesis: `marco/marco_v0.1.md`, `marco/roles/`, `marco/agentes/diseno_agentes_v0.1.md` y `propuestas_skills/`. Si cambian, hay que actualizar `src/data/` y `public/descargas/`.

## Páginas

| Ruta | Contenido |
| --- | --- |
| `/` | Qué es el marco, para quién es y el aviso de borrador |
| `/marco` | Las 5 partes, la tabla de puntos de inserción por rol y las 19 prácticas filtrables |
| `/roles`, `/roles/product-owner`, `/roles/developers`, `/roles/scrum-master` | Guía por rol |
| `/agentes` | Los 3 agentes: entradas, salidas, límites y flujo de un Sprint |
| `/instalacion` | Cómo copiar skills y agentes a `.claude/`, con descargas |

## Stack

Vite, React, TypeScript, Tailwind CSS 4, shadcn/ui (tema neutral; modo claro, oscuro o del sistema) y React Router (`BrowserRouter` con `basename` y `404.html` para GitHub Pages).

## Cómo correrlo

```bash
npm install
npm run dev          # desarrollo en http://localhost:5173
npm run build        # compila en dist/ y crea dist/404.html
npm run preview      # sirve el build en http://localhost:4173
```

Requiere Node 20.19 o posterior.

## Verificación de accesibilidad

```bash
npm run build && npx vite preview --port 4173 --strictPort &
CHROMEDRIVER=/ruta/al/chromedriver scripts/a11y.sh informes/crudo/despues
node scripts/reflow.mjs
```

`scripts/a11y.sh` corre axe-core y pa11y en cada ruta y en ambos temas (`?tema=claro` y `?tema=oscuro`). `scripts/reflow.mjs` revisa a 320 px el scroll horizontal y los objetivos de menos de 24 px. Resultados y lista de revisión manual pendiente: `informes/accesibilidad_automatizada.md`. Comandos que funcionaron: `informes/comandos_verificados.md`.

Las herramientas automatizadas no determinan conformidad; falta revisión manual.

## Publicar en GitHub Pages

El workflow `.github/workflows/deploy-pages.yml` está listo, pero **no está activado**: no tiene disparador automático.

1. Crea el repositorio en GitHub con el nombre `scrum-accesible` y sube la rama `main`.
2. En GitHub: Settings > Pages > Build and deployment > Source: **GitHub Actions**.
3. Para publicar a mano: pestaña Actions > "Publicar en GitHub Pages" > Run workflow. Para publicar en cada push a `main`, descomenta el bloque `push` del workflow.
4. El sitio queda en `https://<usuario>.github.io/scrum-accesible/`.

El workflow compila con `BASE_PATH=/scrum-accesible/`. Si el repositorio tiene otro nombre, cambia esa variable. Para probar la base en local: `BASE_PATH=/scrum-accesible/ npm run build`.
