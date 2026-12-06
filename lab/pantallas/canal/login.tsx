import { useState } from "react"
import { Heading } from "react-aria-components"
import { Button } from "@/components/ui/untitled/button"
import { ButtonGroup, ButtonGroupItem } from "@/components/ui/untitled/button-group"
import { Input } from "@/components/ui/untitled/input"
import { Dialog, Modal, ModalOverlay } from "@/components/ui/untitled/modal"
import { ROLES, type Rol } from "@/data/practicas"
import type { Persona } from "./tipos"

interface Props {
  abierto: boolean
  onCerrar: () => void
  onEntrar: (p: Persona) => void
}

/** Entrada simulada: no hay cuenta ni se guarda nada. */
export const LoginSimulado = ({ abierto, onCerrar, onEntrar }: Props) => {
  const [nombre, setNombre] = useState("")
  const [rol, setRol] = useState<Rol>("PO")
  return (
    <ModalOverlay isOpen={abierto} onOpenChange={(o) => !o && onCerrar()} isDismissable>
      <Modal className="max-w-md">
        <Dialog>
          {({ close }) => (
            <form
              className="flex flex-col gap-4 p-6"
              onSubmit={(e) => {
                e.preventDefault()
                onEntrar({ nombre: nombre.trim() || "Persona de ejemplo", rol })
                close()
              }}
            >
              <Heading slot="title" className="text-lg font-semibold text-(color:--color-text-primary)">Entrar al canal del equipo</Heading>
              <p className="text-sm text-tertiary">Es una simulación: no hay cuenta y no se guarda nada. Usa un nombre inventado.</p>
              <Input label="Tu nombre (inventado)" placeholder="Ej. Persona de ejemplo" value={nombre} onChange={setNombre} autoFocus />
              <div className="flex flex-col gap-1.5">
                <span id="etiqueta-rol" className="text-sm font-medium text-secondary">Tu rol en el equipo</span>
                <ButtonGroup
                  aria-labelledby="etiqueta-rol"
                  size="sm"
                  className="max-w-full flex-wrap"
                  selectedKeys={[rol]}
                  disallowEmptySelection
                  onSelectionChange={(k) => { const v = [...k][0]; if (v) setRol(v as Rol) }}
                >
                  {ROLES.map((r) => (
                    <ButtonGroupItem key={r.id} id={r.id}>{r.nombre}</ButtonGroupItem>
                  ))}
                </ButtonGroup>
              </div>
              <div className="flex justify-end gap-2">
                <Button color="secondary" onPress={close}>Cancelar</Button>
                <Button type="submit">Entrar</Button>
              </div>
            </form>
          )}
        </Dialog>
      </Modal>
    </ModalOverlay>
  )
}
