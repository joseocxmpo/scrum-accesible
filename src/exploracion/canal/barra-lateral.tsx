import { useState } from "react"
import { BookOpen01, CheckSquare, ChevronDown, ChevronRight, Hash02, MessageChatCircle } from "@untitledui/icons"
import { Badge } from "@/components/ui/untitled/badge"
import { Button } from "@/components/ui/untitled/button"
import { NOMBRE_ROL, agruparPorMomento, iniciales, puedeDecidir, type Publicacion, type SprintId } from "./datos"
import { AvatarIniciales } from "./publicacion"
import type { Persona, Vista } from "./tipos"

interface Props {
  vista: Vista
  hiloId: string | null
  sprints: Record<SprintId, Publicacion[]>
  persona: Persona | null
  /** Se llama al elegir cualquier destino; la página decide qué hacer con el foco. */
  onIr: (vista: Vista, hiloId?: string | null) => void
  onEntrar: () => void
  onSalir: () => void
}

const SELECCIONADO = "bg-(color:--color-bg-secondary)"
const FILA = "w-full justify-start text-left whitespace-normal"

export const BarraLateral = ({ vista, hiloId, sprints, persona, onIr, onEntrar, onSalir }: Props) => {
  const [abiertos, setAbiertos] = useState<Set<SprintId>>(new Set(["s4"]))
  const alternar = (id: SprintId) =>
    setAbiertos((a) => {
      const n = new Set(a)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })
  const pendientes = sprints.s4.filter((p) => p.estado === "pend" && puedeDecidir(p, persona)).length

  const sprint = (id: SprintId, nombre: string, estado: string) => {
    const abierto = abiertos.has(id)
    const actual = vista === id && !hiloId
    return (
      <li key={id}>
        <div className="flex items-center gap-1">
          <Button
            size="xs"
            color="tertiary"
            aria-expanded={abierto}
            aria-label={`${abierto ? "Ocultar" : "Mostrar"} hilos de ${nombre}`}
            iconLeading={abierto ? ChevronDown : ChevronRight}
            onPress={() => alternar(id)}
          />
          <Button
            size="sm"
            color="tertiary"
            className={`min-w-0 flex-1 justify-start ${actual ? SELECCIONADO : ""}`}
            iconLeading={Hash02}
            onPress={() => {
              setAbiertos((a) => new Set(a).add(id))
              onIr(id, null)
            }}
          >
            {nombre}
            {actual && <span className="sr-only"> (vista actual)</span>}
          </Button>
          <Badge size="sm" color={id === "s4" ? "brand" : "gray"}>{estado}</Badge>
        </div>
        {id === "s4" && pendientes > 0 && (
          <p className="mt-1 ml-10">
            <Badge size="sm" color="warning">{pendientes}<span className="sr-only"> pendientes de ti</span><span aria-hidden="true"> pendientes de ti</span></Badge>
          </p>
        )}
        {abierto && (
          <ul aria-label={`Hilos de ${nombre}`} className="mt-1 ml-3 flex flex-col gap-2 border-l border-secondary pl-2">
            {agruparPorMomento(sprints[id]).map((g) => (
              <li key={g.momento}>
                <p className="px-2 py-1 text-xs font-semibold text-tertiary">{g.momento}</p>
                <ul className="flex flex-col gap-0.5">
                  {g.items.map((p) => {
                    const mio = id === "s4" && p.estado === "pend" && puedeDecidir(p, persona)
                    const actualHilo = vista === id && hiloId === p.id
                    return (
                      <li key={p.id}>
                        <Button size="xs" color="tertiary" className={`${FILA} items-start ${actualHilo ? SELECCIONADO : ""}`} onPress={() => onIr(id, p.id)}>
                          <span className="flex items-start gap-2">
                            <AvatarIniciales texto={iniciales(p)} size="xs" />
                            <span className="flex flex-col items-start gap-1">
                              <span>
                                {p.titulo}
                                {actualHilo && <span className="sr-only"> (hilo actual)</span>}
                                {p.estado === "ok" && <span className="sr-only"> (aprobado)</span>}
                              </span>
                              {mio && <Badge size="sm" color="warning">Pendiente de ti</Badge>}
                            </span>
                          </span>
                        </Button>
                      </li>
                    )
                  })}
                </ul>
              </li>
            ))}
          </ul>
        )}
      </li>
    )
  }

  const ref = (id: Vista, texto: string, icono: typeof BookOpen01) => (
    <li key={id}>
      <Button size="sm" color="tertiary" className={`${FILA} ${vista === id ? SELECCIONADO : ""}`} iconLeading={icono} onPress={() => onIr(id, null)}>
        {texto}
        {vista === id && <span className="sr-only"> (vista actual)</span>}
      </Button>
    </li>
  )

  return (
    <div className="flex h-full min-h-0 w-full flex-col bg-(color:--color-bg-primary)">
      <nav aria-label="Canal del equipo" className="flex-1 overflow-y-auto p-3">
        <h2 className="px-2 pb-1 text-xs font-semibold tracking-wide text-tertiary uppercase">Sprints</h2>
        <ul className="flex flex-col gap-2">
          {sprint("s4", "Sprint 4", "En curso")}
          {sprint("s3", "Sprint 3", "Cerrado")}
        </ul>
        <h2 className="mt-5 px-2 pb-1 text-xs font-semibold tracking-wide text-tertiary uppercase">Referencia</h2>
        <ul className="flex flex-col gap-0.5">
          {ref("marco", "El marco", BookOpen01)}
          {ref("agentes", "Los agentes", MessageChatCircle)}
          {ref("reglas", "Reglas", CheckSquare)}
        </ul>
      </nav>
      <div className="flex items-center gap-3 border-t border-secondary p-3">
        {persona ? (
          <>
            <AvatarIniciales texto={persona.nombre.slice(0, 1).toUpperCase()} />
            <div className="min-w-0 flex-1 text-sm">
              <p className="truncate font-semibold text-(color:--color-text-primary)">{persona.nombre}</p>
              <p className="text-xs text-tertiary">{NOMBRE_ROL[persona.rol]}</p>
            </div>
            <Button size="sm" color="secondary" onPress={onSalir}>Salir</Button>
          </>
        ) : (
          <>
            <div className="min-w-0 flex-1 text-sm">
              <p className="font-semibold text-(color:--color-text-primary)">Estás viendo una demo</p>
              <p className="text-xs text-tertiary">Entra para aprobar y escribirle a tu agente</p>
            </div>
            <Button size="sm" onPress={onEntrar}>Entrar</Button>
          </>
        )}
      </div>
    </div>
  )
}
