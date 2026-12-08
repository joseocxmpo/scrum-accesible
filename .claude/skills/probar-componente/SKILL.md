---
name: probar-componente
description: Pone (o quita) componentes de la librería Untitled del repo en una pantalla del design lab para verlos en alta. Úsala cuando la autora quiera probar, poner o quitar un componente en una pantalla.
---

# Probar un componente de la librería en una pantalla del lab

Habla en español simple, una pregunta a la vez (AskUserQuestion, con opciones). La librería vive en este mismo repo (`src/components/ui/untitled/`): no hay que conectar nada.

## 1. ¿En qué pantalla?
Opciones: "Crear una pantalla nueva" (sigue `/nueva-pantalla-lab` y vuelve aquí) y las 3 más recientes de `lab/rutas.ts` (las demás con "Other").
Si pide limpiar o quitar, ve a "Limpiar".

## 2. ¿Qué componente?
Opciones: "Ver la lista" o "Lo escribo yo".
- Lista: lee en ese momento `src/components/ui/untitled/` (nunca una lista fija) y muéstralos agrupados en simple (Botones, Formularios, Etiquetas y avatares, Navegación, Avisos y ventanas, Otros). Sin tipos ni utilidades.
- Si el que pide no existe: díselo y ofrece pedírselo al curador-ds (gratuitos de Untitled; nunca PRO). No lo hagas dentro del lab.

## 3. Ponerlo
1. Lee sus props y su story (`*.stories.tsx`) para valores de ejemplo realistas. Datos inventados, nunca de personas reales.
2. Agrégalo en la pantalla dentro de una sección con un `h2` con su nombre. Muestra sus variantes principales y estados (normal, deshabilitado, error si aplica, texto largo).
3. El tema se cambia con el conmutador del lab o `?tema=oscuro`: no envuelvas en otro proveedor de tema.

## 4. Revisar
`npm run build-lab`. Dile dónde verlo (`http://localhost:3002/<ruta>`) y que pruebe claro, oscuro y la ventana angosta (320 px).

## Limpiar
Pregunta qué componentes quitar de la pantalla (o todos). Quita sus secciones e imports sin usar y corre `npm run build-lab`.
