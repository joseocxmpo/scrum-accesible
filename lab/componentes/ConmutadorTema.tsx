import { ButtonGroup, ButtonGroupItem } from '@/components/ui/untitled/button-group'
import { useTema, type Tema } from '@/lib/tema'

const OPCIONES: { id: Tema; nombre: string }[] = [
  { id: 'claro', nombre: 'Claro' },
  { id: 'oscuro', nombre: 'Oscuro' },
  { id: 'sistema', nombre: 'Sistema' },
]

/** Conmutador de tema del lab (Untitled ButtonGroup). Usa la misma lógica de src/lib/tema.tsx. */
export function ConmutadorTema() {
  const { tema, setTema } = useTema()
  return (
    <ButtonGroup
      aria-label="Tema de color"
      size="sm"
      selectedKeys={[tema]}
      disallowEmptySelection
      onSelectionChange={(k) => {
        const [nuevo] = [...k]
        if (nuevo) setTema(nuevo as Tema)
      }}
    >
      {OPCIONES.map((o) => (
        <ButtonGroupItem key={o.id} id={o.id}>
          {o.nombre}
        </ButtonGroupItem>
      ))}
    </ButtonGroup>
  )
}
