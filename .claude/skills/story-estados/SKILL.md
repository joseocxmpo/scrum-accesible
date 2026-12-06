---
name: story-estados
description: Lista mínima de estados que cada componente o página debe tener como story en Storybook. Úsala al crear o revisar stories.
---

Componentes de la librería (src/components/ui/):
- Default y cada variante y tamaño
- Hover, focus visible, activo, deshabilitado
- Error o inválido (si aplica) y cargando (si aplica)
- Texto largo (desborde) y sin texto opcional
- Tema claro y tema oscuro

Páginas y componentes del sitio:
- Estado normal con datos reales de src/data/
- Tema oscuro
- Ancho de 320 px (reflow)
- Estados propios: filtros sin resultados, ruta inexistente, menú abierto

Reglas:
- Nombra las stories por estado ("Deshabilitado", "TemaOscuro", "Movil320").
- Cada story interactiva lleva una prueba de interacción (clic o teclado).
- Las pruebas de accesibilidad corren en todas las stories (modo error).
