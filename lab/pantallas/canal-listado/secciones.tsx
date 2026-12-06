/* Sprints, Marco y Agentes: encabezado y un listado simple del mismo estilo, con contenido de ./datos.ts y src/data. */
import { Badge } from "@/components/ui/untitled/badge"
import { Avatar } from "@/components/ui/untitled/avatar"
import { ProgressBarBase } from "@/components/ui/untitled/progress-indicators"
import { Table, TableCard } from "@/components/ui/untitled/table"
import { AGENTES } from "@/data/agentes"
import { PRACTICAS, type Rol } from "@/data/practicas"
import { NOMBRE_ROL, sprintsIniciales } from "./datos"
import { Encabezado, MomentoBadge } from "./compartidos"
import { useCanal } from "./estado"

export const Sprints = () => {
  const { publicaciones } = useCanal()
  const total = publicaciones.length
  const decididas = publicaciones.filter((p) => p.estado !== "pend").length
  const filas = [
    { id: "s4", nombre: "Sprint 4", estado: "En curso", decididas, total },
    { id: "s3", nombre: "Sprint 3", estado: "Cerrado", decididas: sprintsIniciales().s3.length, total: sprintsIniciales().s3.length },
  ]
  return (
    <>
      <Encabezado titulo="Sprints" descripcion="El Sprint en curso y los que ya cerraron." />
      <TableCard.Root>
        <TableCard.Header title="Sprints del equipo" badge={`${filas.length}`} />
        <Table aria-label="Sprints del equipo">
          <Table.Header>
            <Table.Head id="nombre" label="Sprint" isRowHeader className="w-full" />
            <Table.Head id="estado" label="Estado" />
            <Table.Head id="decididas" label="Decididas" />
          </Table.Header>
          <Table.Body items={filas}>
            {(f) => (
              <Table.Row id={f.id}>
                <Table.Cell className="font-medium text-(color:--color-text-primary)">{f.nombre}</Table.Cell>
                <Table.Cell>
                  <Badge size="sm" color={f.estado === "En curso" ? "brand" : "gray"}>
                    {f.estado}
                  </Badge>
                </Table.Cell>
                <Table.Cell className="min-w-48">
                  <div className="flex items-center gap-3">
                    <ProgressBarBase value={f.decididas} max={f.total} aria-label={`${f.nombre}: ${f.decididas} de ${f.total} decididas`} className="w-28" />
                    <span className="whitespace-nowrap">{f.decididas} de {f.total}</span>
                  </div>
                </Table.Cell>
              </Table.Row>
            )}
          </Table.Body>
        </Table>
      </TableCard.Root>
    </>
  )
}

export const Marco = () => (
  <>
    <Encabezado titulo="Marco" descripcion="Los elementos del marco de accesibilidad en Scrum, tal como están en la tesis." />
    <TableCard.Root>
      <TableCard.Header title="Elementos del marco" badge={`${PRACTICAS.length}`} />
      <Table aria-label="Elementos del marco">
        <Table.Header>
          <Table.Head id="id" label="Elemento" isRowHeader />
          <Table.Head id="titulo" label="Título" className="w-full" />
          <Table.Head id="rol" label="Rol" className="hidden md:table-cell" />
          <Table.Head id="momento" label="Evento o artefacto" className="hidden lg:table-cell" />
        </Table.Header>
        <Table.Body items={PRACTICAS}>
          {(x) => (
            <Table.Row id={x.id}>
              <Table.Cell>
                <Badge size="sm" color="brand">
                  {x.id}
                </Badge>
              </Table.Cell>
              <Table.Cell className="min-w-56 font-medium text-(color:--color-text-primary)">{x.titulo}</Table.Cell>
              <Table.Cell className="hidden whitespace-nowrap md:table-cell">{NOMBRE_ROL[x.rol]}</Table.Cell>
              <Table.Cell className="hidden whitespace-nowrap lg:table-cell">
                <MomentoBadge>{x.elemento}</MomentoBadge>
              </Table.Cell>
            </Table.Row>
          )}
        </Table.Body>
      </Table>
    </TableCard.Root>
  </>
)

const ROL_AGENTE: Record<string, Rol> = { po: "PO", developers: "Developers", sm: "SM" }
const INICIALES_AGENTE: Record<string, string> = { po: "PO", developers: "DV", sm: "SM" }

export const Agentes = () => (
  <>
    <Encabezado titulo="Agentes" descripcion="Un agente por rol. Proponen; la decisión es de cada persona." />
    <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-3 md:gap-6">
      {AGENTES.map((a) => (
        <li key={a.id} className="flex min-w-0 flex-col gap-4 rounded-xl bg-(color:--color-bg-primary) p-5 shadow-xs ring-1 ring-secondary ring-inset">
          <div className="flex items-center gap-3">
            <Avatar size="lg" initials={INICIALES_AGENTE[a.id] ?? a.nombre.slice(0, 2)} alt="" />
            <div className="min-w-0">
              <h2 className="m-0 text-md font-semibold text-(color:--color-text-primary)">{a.nombre}</h2>
              <p className="m-0 text-sm text-tertiary">{NOMBRE_ROL[ROL_AGENTE[a.id] ?? "PO"]}</p>
            </div>
          </div>
          <p className="m-0 text-sm text-secondary">{a.proposito}</p>
          <p className="m-0 flex flex-wrap items-center gap-2 text-sm text-tertiary">
            Prácticas:
            {a.practicas.match(/P\d\d/g)?.map((id) => (
              <Badge key={id} size="sm" color="gray">
                {id}
              </Badge>
            ))}
          </p>
        </li>
      ))}
    </ul>
  </>
)
