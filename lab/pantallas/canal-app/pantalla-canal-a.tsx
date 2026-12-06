/*
 * Canal · versión A: barra lateral con secciones y subtítulos (Sprint actual con sus hilos por momento), contador de
 * "Pendiente de ti" en la barra y tarjeta de cuenta abajo. Rol por URL (?rol=po|dev|sm) y en el selector de la cabecera.
 * Escenarios: ?escenario=pendiente|hilo|panel|sprint-cerrado|vacio. Todo es simulado.
 * La agrupación por momentos del Sprint es organización propia de la exploración, pendiente de validar en la tesis.
 */
import { BarraA } from "./barras"
import { ContenidoCanal } from "./contenido"
import { MarcoCanal } from "./marco"

export default function CanalA() {
  return (
    <MarcoCanal>
      <BarraA />
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <ContenidoCanal />
      </div>
    </MarcoCanal>
  )
}
