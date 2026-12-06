import { Heading } from "react-aria-components"
import { Badge } from "@/components/ui/untitled/badge"
import { Button } from "@/components/ui/untitled/button"
import { SlideoutMenu } from "@/components/ui/untitled/slideout-menu"
import { PRACTICAS, ROLES, TIPOS } from "@/data/practicas"

interface Props {
  abierto: boolean
  practicaId: string | null
  onCerrar: () => void
  onVerMarco: () => void
}

/** Panel del marco: se abre al pulsar un chip de práctica. Esc lo cierra y el foco vuelve al chip. */
export const PanelDelMarco = ({ abierto, practicaId, onCerrar, onVerMarco }: Props) => {
  const p = PRACTICAS.find((x) => x.id === practicaId)
  const tipo = TIPOS.find((t) => t.id === p?.tipo)
  const rol = ROLES.find((r) => r.id === p?.rol)
  return (
    <SlideoutMenu isOpen={abierto && !!p} onOpenChange={(o) => !o && onCerrar()} isDismissable aria-label={p ? `Práctica ${p.id} del marco` : "Práctica del marco"}>
      {({ close }) =>
        p && tipo && rol ? (
          <>
            <SlideoutMenu.Header onClose={close}>
              <p className="text-xs font-semibold text-tertiary">Del marco · {p.id}</p>
              <Heading slot="title" className="mt-1 pr-10 text-lg font-semibold text-(color:--color-text-primary)">
                {p.titulo}
              </Heading>
            </SlideoutMenu.Header>
            <SlideoutMenu.Content role="region" aria-label={`Detalle de ${p.id}`} tabIndex={0}>
              <div className="flex flex-wrap gap-1.5">
                <Badge color="gray">{rol.nombre}</Badge>
                <Badge color="gray">{p.elemento}</Badge>
                <Badge color={p.tipo === "b" ? "warning" : "brand"}>{tipo.etiqueta}</Badge>
              </div>
              {p.tipo === "b" && (
                <div className="rounded-lg border border-secondary bg-(color:--color-bg-secondary) p-3 text-sm text-secondary">
                  <p className="font-semibold text-(color:--color-text-primary)">Hueco de evidencia</p>
                  <p className="mt-1">{tipo.descripcion}</p>
                </div>
              )}
              <dl className="flex flex-col gap-4 text-sm">
                {[
                  ["Qué se hace", p.queSeHace],
                  ["Criterio", p.criterio],
                  ["Evidencia", p.evidencia],
                ].map(([t, d]) => (
                  <div key={t}>
                    <dt className="font-semibold text-(color:--color-text-primary)">{t}</dt>
                    <dd className="mt-1 text-secondary">{d}</dd>
                  </div>
                ))}
              </dl>
            </SlideoutMenu.Content>
            <SlideoutMenu.Footer className="flex justify-end">
              <Button color="secondary" onPress={() => { close(); onVerMarco() }}>Ver en el marco completo</Button>
            </SlideoutMenu.Footer>
          </>
        ) : null
      }
    </SlideoutMenu>
  )
}
