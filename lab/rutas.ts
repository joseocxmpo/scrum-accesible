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
export const pantallas: Pantalla[] = []
