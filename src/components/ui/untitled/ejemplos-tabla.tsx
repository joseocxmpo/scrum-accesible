/*
 * Tabla de ejemplo (datos inventados) que arman las stories de Table y de Referencias (Untitled)/Tablas.
 * La estructura imita table.demo.tsx de Untitled UI React (MIT, commit bff7606f3ce705f0ba5984f383f11f865024e1f7).
 */
import { useMemo, useState } from "react";
import { Edit01, Trash01 } from "@untitledui/icons";
import type { SortDescriptor } from "react-aria-components";
import { Avatar } from "./avatar";
import { Badge, BadgeWithDot } from "./badge";
import { ButtonUtility } from "./button-utility";
import { DropdownIconSimple } from "./dropdown-icon-simple";
import { Table, TableCard } from "./table";
import { miembros } from "./datos-tabla-ejemplo";

export type Variante = 'linea' | 'alternada'

export const TablaEquipo = ({ variante = 'linea', seleccion = 'multiple', size = 'md', filas = miembros }: { variante?: Variante; seleccion?: 'none' | 'multiple'; size?: 'sm' | 'md'; filas?: typeof miembros }) => {
  const [orden, setOrden] = useState<SortDescriptor>({ column: 'nombre', direction: 'ascending' })
  const ordenadas = useMemo(
    () =>
      [...filas].sort((a, b) => {
        const x = String(a[orden.column as keyof typeof a])
        const y = String(b[orden.column as keyof typeof b])
        return orden.direction === 'descending' ? y.localeCompare(x) : x.localeCompare(y)
      }),
    [orden, filas],
  )
  return (
    <TableCard.Root size={size}>
      <TableCard.Header
        title="Integrantes del equipo"
        badge={`${filas.length} personas`}
        contentTrailing={<div className="absolute top-5 right-4 md:right-6"><DropdownIconSimple /></div>}
      />
      <Table aria-label="Integrantes del equipo" selectionMode={seleccion} sortDescriptor={orden} onSortChange={setOrden}>
        <Table.Header className={variante === 'alternada' ? 'bg-(color:--color-bg-primary)' : undefined}>
          <Table.Head id="nombre" label="Nombre" isRowHeader allowsSorting className="w-full max-w-1/4" />
          <Table.Head id="estado" label="Estado" allowsSorting />
          <Table.Head id="rol" label="Rol" allowsSorting tooltip="Rol de la persona en el equipo Scrum" />
          <Table.Head id="correo" label="Correo" allowsSorting className="md:hidden xl:table-cell" />
          <Table.Head id="equipos" label="Equipos" />
          <Table.Head id="acciones" label="Acciones" className="[&_span]:sr-only" />
        </Table.Header>
        <Table.Body items={ordenadas}>
          {(m) => (
            <Table.Row id={m.id} className={variante === 'alternada' ? 'odd:bg-(color:--color-bg-secondary)' : undefined}>
              <Table.Cell>
                <div className="flex items-center gap-3">
                  <Avatar initials={m.nombre.split(' ').map((p) => p[0]).join('')} alt="" size="md" />
                  <div className="whitespace-nowrap">
                    <p className="text-sm font-medium text-(color:--color-text-primary)">{m.nombre}</p>
                    <p className="text-sm text-tertiary">{m.usuario}</p>
                  </div>
                </div>
              </Table.Cell>
              <Table.Cell>
                <BadgeWithDot size="sm" color={m.estado === 'activo' ? 'success' : 'gray'} type="modern">
                  {m.estado === 'activo' ? 'Activo' : 'Inactivo'}
                </BadgeWithDot>
              </Table.Cell>
              <Table.Cell className="whitespace-nowrap">{m.rol}</Table.Cell>
              <Table.Cell className="whitespace-nowrap md:hidden xl:table-cell">{m.correo}</Table.Cell>
              <Table.Cell>
                <div className="flex gap-1">
                  {m.equipos.slice(0, 3).map((e) => (
                    <Badge key={e.nombre} color={e.color} size="sm">{e.nombre}</Badge>
                  ))}
                  {m.equipos.length > 3 && <Badge color="gray" size="sm">+{m.equipos.length - 3}</Badge>}
                </div>
              </Table.Cell>
              <Table.Cell className="px-4">
                <div className="flex justify-end gap-0.5">
                  <ButtonUtility size="xs" color="tertiary" tooltip={`Eliminar a ${m.nombre}`} icon={Trash01} />
                  <ButtonUtility size="xs" color="tertiary" tooltip={`Editar a ${m.nombre}`} icon={Edit01} />
                </div>
              </Table.Cell>
            </Table.Row>
          )}
        </Table.Body>
      </Table>
    </TableCard.Root>
  )
}

