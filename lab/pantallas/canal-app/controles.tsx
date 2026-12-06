import { Users01 } from "@untitledui/icons"
import { Select } from "@/components/ui/untitled/select"
import { ROLES_URL, useCanal } from "./contexto"

/** Cambia el rol simulado: queda en la URL (?rol=). Se usa en la cabecera de cada versión. */
export const SelectorRol = ({ className }: { className?: string }) => {
  const { rolId, setRol } = useCanal()
  return (
    <Select
      size="sm"
      aria-label="Rol simulado"
      icon={Users01}
      className={className}
      items={ROLES_URL}
      selectedKey={rolId}
      onSelectionChange={(k) => k && setRol(String(k))}
    >
      {(item) => <Select.Item {...item} />}
    </Select>
  )
}
