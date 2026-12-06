/* Piezas que se repiten en todas las secciones: encabezado de página, insignias de estado y diálogo "Escribirle al agente". */
import { useState, type ReactNode } from "react"
import { MessageChatCircle } from "@untitledui/icons"
import { Badge, BadgeWithDot } from "@/components/ui/untitled/badge"
import { Button } from "@/components/ui/untitled/button"
import { Dialog, DialogTrigger, Modal, ModalOverlay } from "@/components/ui/untitled/modal"
import { Select } from "@/components/ui/untitled/select"
import { TextArea } from "@/components/ui/untitled/textarea"
import { ROLES, type Rol } from "@/data/practicas"
import { NOMBRE_AGENTE, type Estado } from "./datos"
import { useCanal } from "./estado"

export const ETIQUETA_ESTADO: Record<Estado, string> = { pend: "Pendiente", ok: "Aprobada", camb: "Cambios pedidos" }
const COLOR_ESTADO = { pend: "warning", ok: "success", camb: "error" } as const

export const EstadoBadge = ({ estado }: { estado: Estado }) => (
  <BadgeWithDot size="sm" type="pill-color" color={COLOR_ESTADO[estado]}>
    {ETIQUETA_ESTADO[estado]}
  </BadgeWithDot>
)

export const MomentoBadge = ({ children }: { children: ReactNode }) => (
  <Badge size="sm" color="gray">
    {children}
  </Badge>
)

const DialogoAgente = () => {
  const { avisar, persona } = useCanal()
  const [agente, setAgente] = useState<Rol>(persona.rol)
  const [texto, setTexto] = useState("")
  return (
    <DialogTrigger>
      <Button size="md" iconLeading={MessageChatCircle}>
        Escribirle al agente
      </Button>
      <ModalOverlay isDismissable>
        <Modal className="max-w-md">
          <Dialog aria-label="Escribirle al agente">
            {({ close }) => (
              <form
                className="flex flex-col gap-5 p-6"
                onSubmit={(e) => {
                  e.preventDefault()
                  avisar(`Mensaje enviado al ${NOMBRE_AGENTE[agente]} (simulado)`)
                  setTexto("")
                  close()
                }}
              >
                <div>
                  <h2 className="text-lg font-semibold text-(color:--color-text-primary)">Escribirle al agente</h2>
                  <p className="mt-1 text-sm text-tertiary">El agente responde con un borrador. La decisión sigue siendo tuya.</p>
                </div>
                <Select
                  label="Agente"
                  items={ROLES.map((r) => ({ id: r.id, label: NOMBRE_AGENTE[r.id] }))}
                  selectedKey={agente}
                  onSelectionChange={(k) => k && setAgente(String(k) as Rol)}
                >
                  {(item) => <Select.Item {...item} />}
                </Select>
                <TextArea label="Mensaje" placeholder="Cuéntale qué necesitas" rows={4} value={texto} onChange={setTexto} isRequired />
                <div className="flex justify-end gap-3">
                  <Button color="secondary" onPress={close}>
                    Cancelar
                  </Button>
                  <Button type="submit">Enviar</Button>
                </div>
              </form>
            )}
          </Dialog>
        </Modal>
      </ModalOverlay>
    </DialogTrigger>
  )
}

/** Encabezado de página: título (h1), una línea de descripción, una acción primaria y, si hace falta, una secundaria. */
export const Encabezado = ({ titulo, descripcion, secundaria }: { titulo: string; descripcion: string; secundaria?: ReactNode }) => {
  const { tituloRef } = useCanal()
  return (
    <header className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
      <div className="min-w-0">
        <h1 ref={tituloRef} tabIndex={-1} className="text-display-xs font-semibold text-(color:--color-text-primary) outline-none md:text-display-sm">
          {titulo}
        </h1>
        <p className="mt-1 text-md text-tertiary">{descripcion}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {secundaria}
        <DialogoAgente />
      </div>
    </header>
  )
}
