---
name: migrar-componente
description: Pasos para reemplazar un componente de shadcn/ui por su equivalente gratuito de Untitled UI sin romper el sitio. Úsala en la Fase 3 de MIGRACION.md.
---

1. Busca todos los usos del componente actual (Grep en src/).
2. Encuentra el equivalente en Untitled UI con su MCP. Confirma que es
   gratuito; si solo existe en PRO, detente y avísale al jefe.
3. Tráelo con `npx untitledui@latest add <componente>` y adáptalo a los tokens.
4. Escribe una tabla: prop actual → prop nueva, y qué cambia de comportamiento
   (teclado, foco, ARIA).
5. Escribe sus stories con la skill story-estados.
6. Cambia los usos uno por uno y corre `npm run build`.
7. Borra el componente viejo solo cuando ya no tenga usos.
8. Un PR por componente.
