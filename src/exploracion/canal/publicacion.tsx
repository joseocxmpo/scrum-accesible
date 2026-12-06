import { useState } from "react"
import { Avatar } from "@/components/ui/untitled/avatar"
import { Badge, BadgeWithDot } from "@/components/ui/untitled/badge"
import { Button } from "@/components/ui/untitled/button"
import { Input } from "@/components/ui/untitled/input"
import { PRACTICAS } from "@/data/practicas"
import { iniciales, nombreAutores, puedeDecidir, type Publicacion } from "./datos"
import type { Persona } from "./tipos"

/** Avatar con iniciales: el texto accesible lo da el nombre al lado, no las iniciales. */
export const AvatarIniciales = ({ texto, size = "sm" }: { texto: string; size?: "xs" | "sm" | "md" }) => (
  <span aria-hidden="true" className="shrink-0">
    <Avatar size={size} initials={texto} />
  </span>
)

interface Props {
  p: Publicacion
  cerrado: boolean
  persona: Persona | null
  onAprobar: (id: string) => void
  onCambios: (id: string) => void
  onResponder: (id: string, texto: string) => void
  onAbrirPractica: (id: string) => void
}

export const PublicacionAgente = ({ p, cerrado, persona, onAprobar, onCambios, onResponder, onAbrirPractica }: Props) => {
  const [texto, setTexto] = useState("")
  const decide = puedeDecidir(p, persona)
  return (
    <article aria-label={`${nombreAutores(p)}, ${p.momento}: ${p.titulo}`} className="flex gap-3 px-4 py-3">
      <AvatarIniciales texto={iniciales(p)} />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <strong className="text-sm font-semibold text-(color:--color-text-primary)">{nombreAutores(p)}</strong>
          <Badge size="sm" color="gray">{p.momento}</Badge>
          <span className="text-xs text-tertiary">paso {p.paso} del flujo</span>
        </div>
        <p className="text-sm text-secondary">
          Recibió <strong className="font-semibold text-(color:--color-text-primary)">{p.recibe}</strong> → propone{" "}
          <strong className="font-semibold text-(color:--color-text-primary)">{p.entrega}</strong>
        </p>

        {p.casoTitulo && (
          <div className="rounded-lg border border-secondary bg-(color:--color-bg-secondary) p-3">
            <p className="text-xs font-semibold text-tertiary">Caso trabajado de ejemplo</p>
            <p className="mt-1 line-clamp-3 text-sm font-semibold text-(color:--color-text-primary)">{p.casoTitulo}</p>
            <ul className="mt-2 flex list-disc flex-col gap-1 pl-5 text-sm text-secondary">
              {p.lineas.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        )}

        {p.practicas.length > 0 && (
          <ul aria-label="Prácticas del marco relacionadas" className="flex flex-wrap gap-1.5">
            {p.practicas.map((id) => {
              const pr = PRACTICAS.find((x) => x.id === id)!
              return (
                <li key={id}>
                  <Button size="xs" color="secondary" className="max-w-full text-left whitespace-normal" onPress={() => onAbrirPractica(id)}>
                    <b>{id}</b> {pr.titulo}
                  </Button>
                </li>
              )
            })}
          </ul>
        )}

        <div className="flex flex-wrap items-center gap-2">
          {p.estado === "ok" && (
            <>
              <Badge size="md" color="success">Aprobado</Badge>
              <span className="text-xs text-tertiary">por {p.por}</span>
            </>
          )}
          {p.estado === "camb" && (
            <>
              <Badge size="md" color="warning">Cambios pedidos</Badge>
              <span className="text-xs text-tertiary">por {p.por}; el agente prepara otro borrador</span>
            </>
          )}
          {p.estado === "pend" && (
            <>
              <BadgeWithDot size="md" color="warning">Borrador · decide {p.decide}</BadgeWithDot>
              {!cerrado && decide && (
                <>
                  <Button size="sm" onPress={() => onAprobar(p.id)}>Aprobar</Button>
                  <Button size="sm" color="secondary" onPress={() => onCambios(p.id)}>Pedir cambios</Button>
                </>
              )}
              {!cerrado && !decide && (
                <span className="text-xs text-tertiary">{persona ? `Esperando a ${p.decide}` : "Entra para decidir si es de tu rol"}</span>
              )}
            </>
          )}
        </div>

        {(p.respuestas.length > 0 || (persona && !cerrado)) && (
          <div className="flex flex-col gap-2 border-l-2 border-secondary pl-3">
            {p.respuestas.length > 0 && (
              <ul aria-label="Respuestas en el hilo" className="flex flex-col gap-2">
                {p.respuestas.map((r, i) => (
                  <li key={i} className="text-sm text-secondary">
                    <b className="font-semibold text-(color:--color-text-primary)">{r.quien}</b> <span className="text-xs text-tertiary">{r.rol}</span>
                    <p>{r.texto}</p>
                  </li>
                ))}
              </ul>
            )}
            {persona && !cerrado && (
              <form
                className="flex items-end gap-2"
                onSubmit={(e) => {
                  e.preventDefault()
                  if (!texto.trim()) return
                  onResponder(p.id, texto.trim())
                  setTexto("")
                }}
              >
                <Input size="sm" aria-label={`Responder en el hilo: ${p.titulo}`} placeholder="Responder en el hilo…" value={texto} onChange={setTexto} />
                <Button size="sm" color="secondary" type="submit">Responder</Button>
              </form>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
