import { lazy } from 'react'
import type { ComponentType, LazyExoticComponent } from 'react'

export interface Pantalla {
  /** Ruta relativa, sin barra inicial. Ej.: 'canal'. */
  ruta: string
  titulo: string
  /** Una frase: qué se está explorando en esta pantalla. */
  descripcion: string
  componente: LazyExoticComponent<ComponentType>
}

/*
 * CÓMO SE AGREGA UNA PANTALLA
 * 1. Crea el archivo en lab/pantallas/, por ejemplo lab/pantallas/Canal.tsx,
 *    con `export default function Canal() { ... }`. Usa solo componentes de
 *    src/components/ui/ y los tokens (nada de estilos sueltos). No pongas
 *    <main>: el lab ya lo trae.
 * 2. Agrega una entrada a este arreglo:
 *      {
 *        ruta: 'canal',
 *        titulo: 'Canal del equipo',
 *        descripcion: 'Conversación del equipo por hilos.',
 *        componente: lazy(() => import('./pantallas/Canal')),
 *      },
 *    (importa `lazy` de 'react'). La tarjeta de inicio y la ruta se generan solas.
 * 3. Lo aprobado aquí NO se copia al sitio: dev lo replica en limpio en src/pages.
 */
export const pantallas: Pantalla[] = [
  {
    ruta: 'canal-a',
    titulo: 'Canal · versión A',
    descripcion: 'Barra lateral con secciones y subtítulos: Sprint actual con hilos por momento, Pendiente de ti y tarjeta de cuenta. Rol y escenario por URL (?rol=po|dev|sm, ?escenario=pendiente|hilo|panel|sprint-cerrado|vacio).',
    componente: lazy(() => import('./pantallas/canal-app/pantalla-canal-a')),
  },
  {
    ruta: 'canal-b',
    titulo: 'Canal · versión B',
    descripcion: 'Riel de íconos (Canal, Marco, Agentes, Ajustes) y segundo nivel con Sprints e hilos. Mismos parámetros de URL que la versión A.',
    componente: lazy(() => import('./pantallas/canal-app/pantalla-canal-b')),
  },
  {
    ruta: 'canal-c',
    titulo: 'Canal · versión C',
    descripcion: 'Riel delgado y encabezado superior con selector de Sprint, rol y pestañas Todo / Mi rol / Pendiente de mí. Mismos parámetros de URL que la versión A.',
    componente: lazy(() => import('./pantallas/canal-app/pantalla-canal-c')),
  },
  {
    ruta: 'canal',
    titulo: 'Canal del equipo',
    descripcion: 'Canal con publicaciones de los agentes. Elige rol y escenario (?rol=po|dev|sm, ?escenario=pendiente|hilo|panel|sprint-cerrado|login|menu).',
    componente: lazy(() => import('./pantallas/canal/pantalla-canal')),
  },
  {
    ruta: 'canal-entrar',
    titulo: 'Canal del equipo: entrar',
    descripcion: 'Inicio de sesión simulado con nombre inventado y rol; al entrar se ve el canal.',
    componente: lazy(() => import('./pantallas/canal/pantalla-entrar')),
  },
]
