/*
 * Detalle de una publicación: panel lateral (SlideoutMenu) con qué recibió el agente, qué propone, el caso trabajado,
 * los elementos del marco, el hilo de la conversación y la decisión en el pie. Al cerrar, el foco vuelve a la fila.
 */
import { Avatar } from "@/components/ui/untitled/avatar"
import { Badge } from "@/components/ui/untitled/badge"
import { Button } from "@/components/ui/untitled/button"
import { ActivityFeed, type ActivityItem } from "@/components/ui/untitled/propios/activity-feed"
import { SlideoutMenu } from "@/components/ui/untitled/slideout-menu"
import { useState } from "react"
import { PRACTICAS } from "@/data/practicas"
import { NOMBRE_ROL, iniciales, nombreAutores, puedeDecidir, type Publicacion } from "./datos"
import { EstadoBadge, MomentoBadge } from "./compartidos"
import { useCanal } from "./estado"

const codigo = (p: Publicacion) => `P${String(p.paso).padStart(2, "0")}`
const inicialesDe = (nombre: string) =>
  nombre
    .split(" ")
    .map((x) => x[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

const hilo = (p: Publicacion): ActivityItem[] => {
  const items: ActivityItem[] = [
    { id: "pub", actor: nombreAutores(p), avatar: { initials: iniciales(p) }, action: "publicó la propuesta", time: "hace 2 días", dateTime: "2026-03-02T09:00" },
  ]
  p.respuestas.forEach((r, i) =>
    items.push({
      id: `r${i}`,
      actor: r.quien,
      avatar: { initials: inicialesDe(r.quien) },
      action: `(${r.rol}) respondió`,
      time: "hace 1 día",
      dateTime: "2026-03-03T10:30",
      content: <p className="m-0 rounded-lg bg-(color:--color-bg-secondary) p-3 text-sm text-secondary">{r.texto}</p>,
    }),
  )
  if (p.estado !== "pend" && p.por)
    items.push({
      id: "decision",
      actor: p.por,
      avatar: { initials: inicialesDe(p.por) },
      action: p.estado === "ok" ? "aprobó la propuesta" : "pidió cambios",
      time: "hace unos minutos",
      dateTime: "2026-03-04T08:00",
    })
  return items
}

const Titulo = ({ children }: { children: string }) => <h3 className="m-0 text-sm font-semibold text-(color:--color-text-primary)">{children}</h3>

const Detalle = ({ p, cerrar }: { p: Publicacion; cerrar: () => void }) => {
  const { persona, aprobar, pedirCambios } = useCanal()
  const puede = p.estado === "pend" && puedeDecidir(p, persona)
  const practicas = p.practicas.map((id) => PRACTICAS.find((x) => x.id === id)).filter((x) => !!x)
  const [principales, otras] = [practicas.slice(0, 2), practicas.slice(2)]
  return (
    <>
      <SlideoutMenu.Header onClose={cerrar}>
        <p className="m-0 text-xs font-semibold text-tertiary">Paso {codigo(p)}</p>
        <h2 className="mt-1 pr-10 text-lg font-semibold text-(color:--color-text-primary)">{p.titulo}</h2>
        <div className="mt-3 flex items-center gap-2 text-sm text-tertiary">
          <Avatar size="xs" initials={iniciales(p)} alt="" />
          {nombreAutores(p)}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <MomentoBadge>{p.momento}</MomentoBadge>
          <EstadoBadge estado={p.estado} />
        </div>
      </SlideoutMenu.Header>
      <SlideoutMenu.Content role="region" aria-label="Contenido de la publicación" tabIndex={0}>
        <section className="flex flex-col gap-3">
          <Titulo>Qué recibió y qué propone</Titulo>
          <dl className="m-0 flex flex-col gap-3 text-sm">
            <div>
              <dt className="text-xs font-medium text-tertiary">Recibió</dt>
              <dd className="m-0 mt-0.5 text-secondary">{p.recibe}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-tertiary">Propone</dt>
              <dd className="m-0 mt-0.5 text-secondary">{p.entrega}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-tertiary">Decide</dt>
              <dd className="m-0 mt-0.5 text-secondary">{p.decide}</dd>
            </div>
          </dl>
        </section>
        {p.casoTitulo && (
          <section className="flex flex-col gap-3">
            <Titulo>Caso trabajado</Titulo>
            <div className="rounded-lg border border-secondary p-3 text-sm">
              <p className="m-0 font-medium text-(color:--color-text-primary)">{p.casoTitulo}</p>
              <ul className="m-0 mt-2 flex list-disc flex-col gap-1 pl-5 text-secondary">
                {p.lineas.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </section>
        )}
        {practicas.length > 0 && (
          <section className="flex flex-col gap-3">
            <Titulo>Del marco</Titulo>
            {principales.map((x) => (
              <div key={x.id} className="rounded-lg border border-secondary p-3 text-sm">
                <p className="m-0 flex flex-wrap items-center gap-2 font-medium text-(color:--color-text-primary)">
                  <Badge size="sm" color="brand">
                    {x.id}
                  </Badge>
                  {x.titulo}
                </p>
                <p className="m-0 mt-2 text-secondary">{x.queSeHace}</p>
              </div>
            ))}
            {otras.length > 0 && (
              <p className="m-0 flex flex-wrap items-center gap-2 text-sm text-tertiary">
                También aplica:
                {otras.map((x) => (
                  <Badge key={x.id} size="sm" color="gray">
                    {x.id}
                  </Badge>
                ))}
              </p>
            )}
          </section>
        )}
        <section className="flex flex-col gap-4">
          <Titulo>Conversación</Titulo>
          <ActivityFeed items={hilo(p)} size="sm" label="Conversación de la publicación" />
        </section>
      </SlideoutMenu.Content>
      <SlideoutMenu.Footer className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="m-0 text-sm text-tertiary">
          {puede ? "Te toca decidir." : p.estado !== "pend" ? "Ya tiene decisión." : `Decide: ${p.decidenRoles.map((r) => NOMBRE_ROL[r]).join(", ")}.`}
        </p>
        <div className="flex gap-3">
          <Button color="secondary" isDisabled={!puede} onPress={() => (pedirCambios(p.id), cerrar())}>
            Pedir cambios
          </Button>
          <Button isDisabled={!puede} onPress={() => (aprobar(p.id), cerrar())}>
            Aprobar
          </Button>
        </div>
      </SlideoutMenu.Footer>
    </>
  )
}

export const PanelDetalle = () => {
  const { publicaciones, abiertaId, cerrar } = useCanal()
  const actual = publicaciones.find((x) => x.id === abiertaId) ?? null
  // Se recuerda la última publicación para que el panel no quede vacío mientras se desliza al cerrar.
  const [ultima, setUltima] = useState(actual)
  if (actual && actual !== ultima) setUltima(actual)
  const p = actual ?? ultima
  const alCerrar = () => {
    const id = abiertaId
    cerrar()
    // Cuando la fila ya no es el elemento que recuerda el panel (por ejemplo, si se abrió desde el menú), el foco vuelve a ella.
    setTimeout(() => document.querySelector<HTMLElement>(`tr[data-key="${id}"]`)?.focus(), 650)
  }
  return (
    <SlideoutMenu isOpen={!!actual} onOpenChange={(o) => !o && alCerrar()} isDismissable aria-label={p ? `Detalle: ${p.titulo}` : "Detalle"}>
      {() => (p ? <Detalle p={p} cerrar={alCerrar} /> : null)}
    </SlideoutMenu>
  )
}
