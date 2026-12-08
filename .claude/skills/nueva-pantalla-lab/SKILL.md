---
name: nueva-pantalla-lab
description: Crea una pantalla nueva en el design lab (lab/) con su tarjeta en la portada, lista para poner componentes de la librería. Úsala cuando la autora quiera probar una pantalla, flujo o componente en alta.
---

# Crear una pantalla en el design lab

Habla en español simple, una pregunta a la vez (AskUserQuestion, con opciones).

## 0. Rama
`git branch --show-current`. Si es `main`, detente: propone una rama (`lab/<tema-corto>`) y créala solo si la autora dice que sí.

## 1. Nombre
Pide el nombre en español, como le salga ("tarjetas de prácticas"). Arma tú por dentro:
- ruta en minúsculas con guiones (`tarjetas-practicas`)
- carpeta `lab/pantallas/<ruta>/` y archivo `pantalla-<ruta>.tsx` (nunca un nombre que solo cambie en mayúsculas: macOS no los distingue)
Revisa que no exista ya en `lab/rutas.ts` ni en `lab/pantallas/`. No le muestres carpetas ni archivos.

## 2. Descripción
Pide una frase corta para la tarjeta de la portada.

## 3. Crear
1. `lab/pantallas/<ruta>/pantalla-<ruta>.tsx` con `export default function ...`, un `h1` con el nombre y un párrafo vacío de "Aquí va la prueba". Sin `<main>` (lo pone `lab/App.tsx`).
2. Entrada en `lab/rutas.ts` con `lazy(() => import(...))`, título y descripción.
3. Solo componentes de `src/components/ui/untitled/` y clases de tokens. Nada de shadcn, colores o estilos sueltos.

## 4. Revisar
`npm run build-lab`. Si falla, arréglalo antes de seguir. Dile la dirección para verla: `http://localhost:3002/<ruta>` (si el lab no está abierto: `npm run lab`). Sugiere `/probar-componente` para poner componentes.
