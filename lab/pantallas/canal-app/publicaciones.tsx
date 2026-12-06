/*
 * Publicaciones de los agentes para las tres versiones del canal, sobre ActivityFeed (pieza propia, Librería (propios)).
 */
import { useState } from "react"
import { ArrowRight, MessageChatCircle } from "@untitledui/icons"
import { Badge, BadgeWithDot } from "@/components/ui/untitled/badge"
import { Button } from "@/components/ui/untitled/button"
import { Input } from "@/components/ui/untitled/input"
import { ActivityFeed, type ActivityItem } from "@/components/ui/untitled/propios/activity-feed"
import { PRACTICAS } from "@/data/practicas"
import { iniciales, nombreAutores, puedeDecidir, type Publicacion } from "../canal/datos"
import { useCanal } from "./contexto"

const Estado = ({ p, mio }: { p: Publicacion; mio: boolean }) => {
  if (p.estado === "ok") return <BadgeWithDot size="sm" color="success">Aprobado</BadgeWithDot>
  if (p.estado === "camb") return <BadgeWithDot size="sm" color="warning">Cambios pedidos</BadgeWithDot>
  return mio ? <BadgeWithDot size="sm" color="brand">Pendiente de ti</BadgeWithDot> : <BadgeWithDot size="sm" color="gray">Borrador</BadgeWithDot>
}

const Cuerpo = ({ p }: { p: Publicacion }) => {
  const { persona, abrirPractica } = useCanal()
  const mio = p.estado === "pend" && puedeDecidir(p, persona)
  return (
    <div className="flex min-w-0 flex-col gap-3 rounded-xl bg-(color:--color-bg-primary) p-4 shadow-xs ring-1 ring-secondary ring-inset">
      <div className="flex flex-wrap items-center gap-2">
        <Badge size="sm" color="gray">{p.momento}</Badge>
        <Estado p={p} mio={mio} />
      </div>
      <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-xs font-semibold text-tertiary">Recibió</dt>
          <dd className="text-secondary">{p.recibe}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold text-tertiary">Decide</dt>
          <dd className="text-secondary">{p.decide}</dd>
        </div>
      </dl>
      {p.casoTitulo && (
        <div className="rounded-lg bg-(color:--color-bg-secondary) p-3">
          <p className="text-xs font-semibold text-tertiary">Caso trabajado de ejemplo</p>
          <p className="mt-1 text-sm font-semibold text-(color:--color-text-primary)">{p.casoTitulo}</p>
          <ul className="mt-2 flex list-disc flex-col gap-1 pl-5 text-sm text-secondary">
            {p.lineas.map((l) => <li key={l}>{l}</li>)}
          </ul>
        </div>
      )}
      {p.practicas.length > 0 && (
        <ul aria-label="Prácticas del marco relacionadas" className="m-0 flex list-none flex-wrap gap-1.5 p-0">
          {p.practicas.map((id) => {
            const pr = PRACTICAS.find((x) => x.id === id)!
            return (
              <li key={id}>
                <Button size="xs" color="secondary" className="max-w-full text-left whitespace-normal" onPress={() => abrirPractica(id)}>
                  <b>{id}</b> {pr.titulo}
                </Button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

const Acciones = ({ p, enHilo }: { p: Publicacion; enHilo: boolean }) => {
  const { persona, cerrado, aprobar, pedirCambios, ir, sprintActual } = useCanal()
  const [responde, setResponde] = useState(false)
  const [texto, setTexto] = useState("")
  const decide = puedeDecidir(p, persona)
  const { responder } = useCanal()
  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {p.estado === "pend" && !cerrado && decide && (
          <>
            <Button size="sm" onPress={() => aprobar(p.id)}>Aprobar</Button>
            <Button size="sm" color="secondary" onPress={() => pedirCambios(p.id)}>Pedir cambios</Button>
          </>
        )}
        {p.estado === "pend" && !cerrado && !decide && (
          <span className="text-sm text-tertiary">{persona ? `Esperando a ${p.decide}` : "Elige un rol para decidir si es de tu rol"}</span>
        )}
        {p.estado === "ok" && <span className="text-sm text-tertiary">Aprobado por {p.por}</span>}
        {p.estado === "camb" && <span className="text-sm text-tertiary">Cambios pedidos por {p.por}; el agente prepara otro borrador</span>}
        <div className="ml-auto flex flex-wrap items-center gap-1">
          {persona && !cerrado && (
            <Button size="sm" color="tertiary" iconLeading={MessageChatCircle} aria-expanded={responde} onPress={() => setResponde((v) => !v)}>
              Responder{p.respuestas.length > 0 ? ` (${p.respuestas.length})` : ""}
              <span className="sr-only">: {p.titulo}</span>
            </Button>
          )}
          {!enHilo && (
            <Button size="sm" color="tertiary" iconTrailing={ArrowRight} onPress={() => ir({ vista: sprintActual, hilo: p.id })}>
              Abrir hilo<span className="sr-only">: {p.titulo}</span>
            </Button>
          )}
        </div>
      </div>
      {(p.respuestas.length > 0 || responde) && (
        <div className="flex flex-col gap-2 border-l-2 border-secondary pl-3">
          {p.respuestas.length > 0 && (
            <ul aria-label="Respuestas en el hilo" className="m-0 flex list-none flex-col gap-2 p-0">
              {p.respuestas.map((r, i) => (
                <li key={i} className="text-sm text-secondary">
                  <b className="font-semibold text-(color:--color-text-primary)">{r.quien}</b> <span className="text-xs text-tertiary">{r.rol}</span>
                  <p className="m-0">{r.texto}</p>
                </li>
              ))}
            </ul>
          )}
          {responde && persona && (
            <form
              className="flex items-end gap-2"
              onSubmit={(e) => {
                e.preventDefault()
                if (!texto.trim()) return
                responder(p.id, texto.trim())
                setTexto("")
              }}
            >
              <Input className="flex-1" size="sm" aria-label={`Responder en el hilo: ${p.titulo}`} placeholder="Responder en el hilo…" value={texto} onChange={setTexto} />
              <Button size="sm" color="secondary" type="submit">Enviar</Button>
            </form>
          )}
        </div>
      )}
    </div>
  )
}

export const aItems = (ps: Publicacion[], enHilo = false): ActivityItem[] =>
  ps.map((p) => ({
    id: p.id,
    actor: nombreAutores(p),
    avatar: { initials: iniciales(p) },
    action: "propuso",
    object: p.titulo,
    time: `paso ${p.paso} del flujo`,
    content: <Cuerpo p={p} />,
    actions: <Acciones p={p} enHilo={enHilo} />,
  }))

export const FeedPublicaciones = ({ ps, label, enHilo }: { ps: Publicacion[]; label: string; enHilo?: boolean }) => (
  <ActivityFeed items={aItems(ps, enHilo)} variant="connected" size="sm" label={label} />
)
