/*
 * Canal · versión B: riel de íconos (Canal, Marco, Agentes, Ajustes) y segundo nivel con Sprints e hilos.
 * Mismos parámetros de URL que la versión A. La agrupación por momentos es organización propia pendiente de validar en la tesis.
 */
import { BarraB } from "./barras"
import { ContenidoCanal } from "./contenido"
import { MarcoCanal } from "./marco"

export default function CanalB() {
  return (
    <MarcoCanal>
      <BarraB />
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <ContenidoCanal />
      </div>
    </MarcoCanal>
  )
}
