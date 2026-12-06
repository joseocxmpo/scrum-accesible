/*
 * Canal · versión C: riel delgado y encabezado superior con selector de Sprint, salto a un hilo, rol simulado y
 * pestañas Todo / Mi rol / Pendiente de mí. Mismos parámetros de URL que la versión A.
 * La agrupación por momentos es organización propia pendiente de validar en la tesis.
 */
import { Select } from "@/components/ui/untitled/select"
import { BarraC } from "./barras"
import { useCanal } from "./contexto"
import { ContenidoCanal, ListaFiltros, MenuHilos, TabsFiltro, esLista } from "./contenido"
import { SelectorRol } from "./controles"
import { MarcoCanal } from "./marco"

const SPRINTS = [
  { id: "s4", label: "Sprint 4 · en curso" },
  { id: "s3", label: "Sprint 3 · cerrado" },
]

const EncabezadoSuperior = () => {
  const { vista, hiloId, ir } = useCanal()
  const sprint = vista === "s4" || vista === "s3" ? vista : null
  return (
    <div className="shrink-0 bg-(color:--color-bg-primary)">
      <div className="flex min-h-16 flex-wrap items-center gap-x-3 gap-y-2 border-b border-secondary px-4 py-3 md:px-8">
        <Select size="sm" aria-label="Sprint" placeholder="Elige un Sprint" className="w-52" items={SPRINTS} selectedKey={sprint} onSelectionChange={(k) => k && ir({ vista: String(k) as "s4" | "s3" })}>
          {(item) => <Select.Item {...item} />}
        </Select>
        <MenuHilos />
        <SelectorRol className="ml-auto w-52" />
      </div>
      {esLista(vista, hiloId) && (
        <div className="border-b border-secondary px-4 pt-3 md:px-8">
          <ListaFiltros className="-mb-px before:hidden" />
        </div>
      )}
    </div>
  )
}

export default function CanalC() {
  return (
    <MarcoCanal>
      <BarraC />
      <TabsFiltro className="min-h-0 min-w-0 flex-1">
        <EncabezadoSuperior />
        <ContenidoCanal filtrosEn="externo" rolEnCabecera={false} conMenuHilos />
      </TabsFiltro>
    </MarcoCanal>
  )
}
