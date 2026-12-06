/*
 * Listado de publicaciones de los agentes: métricas que filtran, pestañas, tabla con buscador y filtros, estado vacío.
 * La agrupación por momentos del Sprint es organización propia de la exploración, pendiente de validar en la tesis
 * (ver ./datos.ts).
 */
import { useMemo, useState } from "react"
import { ArrowRight, BookOpen01, CheckCircle, DotsVertical, FlipBackward, SearchLg } from "@untitledui/icons"
import type { SortDescriptor } from "react-aria-components"
import { Avatar } from "@/components/ui/untitled/avatar"
import { BadgeWithButton } from "@/components/ui/untitled/badge"
import { Button } from "@/components/ui/untitled/button"
import { ButtonUtility } from "@/components/ui/untitled/button-utility"
import { Dropdown } from "@/components/ui/untitled/dropdown"
import { EmptyState } from "@/components/ui/untitled/empty-state"
import { Input } from "@/components/ui/untitled/input"
import { ProgressBarBase } from "@/components/ui/untitled/progress-indicators"
import { MetricCard } from "@/components/ui/untitled/propios/metric-card"
import { Select } from "@/components/ui/untitled/select"
import { Table, TableCard } from "@/components/ui/untitled/table"
import { Tabs } from "@/components/ui/untitled/tabs"
import { ROLES, type Rol } from "@/data/practicas"
import { NOMBRE_AGENTE, NOMBRE_ROL, iniciales, nombreAutores, puedeDecidir, type Estado, type Publicacion } from "./datos"
import { ETIQUETA_ESTADO, Encabezado, EstadoBadge, MomentoBadge } from "./compartidos"
import { useCanal, type Seccion } from "./estado"

type Pestana = "todas" | "pendientes" | "decididas"
const TODOS = "todos"

const decide = (p: Publicacion) => (p.decidenRoles.length === 3 ? "Todo el equipo" : p.decidenRoles.map((r) => NOMBRE_ROL[r]).join(" y "))

const TEXTOS: Record<"pendientes" | "publicaciones", { titulo: string; descripcion: string }> = {
  pendientes: { titulo: "Pendientes", descripcion: "Lo que los agentes propusieron y espera tu decisión." },
  publicaciones: { titulo: "Publicaciones", descripcion: "Lo que proponen los agentes en este Sprint y qué se decidió." },
}

export const Lista = ({ seccion }: { seccion: Extract<Seccion, "pendientes" | "publicaciones"> }) => {
  const { publicaciones, persona, abrir, aprobar, pedirCambios, hrefSeccion } = useCanal()
  const [pestana, setPestana] = useState<Pestana>(seccion === "pendientes" ? "pendientes" : "todas")
  const [q, setQ] = useState("")
  const [momento, setMomento] = useState(TODOS)
  const [agente, setAgente] = useState(TODOS)
  const [estado, setEstado] = useState<Estado | null>(null)
  const [orden, setOrden] = useState<SortDescriptor>({ column: "paso", direction: "ascending" })

  const esMia = (p: Publicacion) => p.estado === "pend" && puedeDecidir(p, persona)
  const total = publicaciones.length
  const nPend = publicaciones.filter(esMia).length
  const nDecididas = publicaciones.filter((p) => p.estado !== "pend").length
  const nCambios = publicaciones.filter((p) => p.estado === "camb").length
  const nPendTotal = publicaciones.filter((p) => p.estado === "pend").length

  const momentos = useMemo(() => [...new Set(publicaciones.map((p) => p.momento))], [publicaciones])

  const filas = useMemo(() => {
    const texto = q.trim().toLowerCase()
    const lista = publicaciones.filter((p) => {
      if (pestana === "pendientes" && !esMia(p)) return false
      if (pestana === "decididas" && p.estado === "pend") return false
      if (estado && p.estado !== estado) return false
      if (momento !== TODOS && p.momento !== momento) return false
      if (agente !== TODOS && !p.autores.includes(agente as Rol)) return false
      if (texto && !`${p.titulo} ${nombreAutores(p)} ${p.momento} P${String(p.paso).padStart(2, "0")}`.toLowerCase().includes(texto)) return false
      return true
    })
    const dir = orden.direction === "descending" ? -1 : 1
    const clave = (p: Publicacion): string | number =>
      orden.column === "titulo" ? p.titulo : orden.column === "estado" ? ETIQUETA_ESTADO[p.estado] : p.paso
    return [...lista].sort((a, b) => {
      const x = clave(a)
      const y = clave(b)
      return (typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y))) * dir
    })
    // esMia depende de persona y publicaciones, que ya están en las dependencias.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [publicaciones, persona, pestana, q, momento, agente, estado, orden])

  const hayFiltros = q !== "" || momento !== TODOS || agente !== TODOS || estado !== null
  const limpiar = () => {
    setQ("")
    setMomento(TODOS)
    setAgente(TODOS)
    setEstado(null)
    setPestana("todas")
  }
  const verPestana = (p: Pestana, e: Estado | null = null) => {
    setPestana(p)
    setEstado(e)
  }
  const t = TEXTOS[seccion]

  const tabla = (
    <TableCard.Root>
      <TableCard.Header
        title="Publicaciones del Sprint 4"
        badge={`${filas.length} de ${total}`}
        className="md:flex-col xl:flex-row xl:items-center"
        contentTrailing={
          <div className="flex w-full flex-col gap-3 md:flex-row md:flex-wrap md:items-center xl:w-auto">
            <Input size="sm" icon={SearchLg} placeholder="Buscar publicaciones" aria-label="Buscar publicaciones" value={q} onChange={setQ} className="w-full md:w-80" />
            <Select
              size="sm"
              aria-label="Momento del Sprint"
              className="w-full md:w-48"
              items={[{ id: TODOS, label: "Todos los momentos" }, ...momentos.map((m) => ({ id: m, label: m }))]}
              selectedKey={momento}
              onSelectionChange={(k) => k && setMomento(String(k))}
            >
              {(item) => <Select.Item {...item} />}
            </Select>
            <Select
              size="sm"
              aria-label="Agente"
              className="w-full md:w-44"
              items={[{ id: TODOS, label: "Todos los agentes" }, ...ROLES.map((r) => ({ id: r.id, label: NOMBRE_AGENTE[r.id] }))]}
              selectedKey={agente}
              onSelectionChange={(k) => k && setAgente(String(k))}
            >
              {(item) => <Select.Item {...item} />}
            </Select>
          </div>
        }
      />
      {estado && (
        <div className="flex items-center gap-2 border-b border-secondary px-4 py-3 text-sm text-tertiary md:px-6">
          Filtro:
          <BadgeWithButton size="md" color="gray" buttonLabel="Quitar filtro de estado" onButtonClick={() => setEstado(null)}>
            {ETIQUETA_ESTADO[estado]}
          </BadgeWithButton>
        </div>
      )}
      {filas.length === 0 ? (
        <EmptyState size="md" className="px-6 py-12">
          <EmptyState.Header pattern="circle">
            <EmptyState.FeaturedIcon color="gray" theme="modern" icon={SearchLg} />
          </EmptyState.Header>
          <EmptyState.Content>
            <EmptyState.Title>No encontramos publicaciones</EmptyState.Title>
            <EmptyState.Description>
              {hayFiltros ? "Prueba con otra palabra o quita algún filtro." : "Cuando haya algo que decidir, aparecerá aquí."}
            </EmptyState.Description>
          </EmptyState.Content>
          {(hayFiltros || pestana !== "todas") && (
            <EmptyState.Footer>
              <Button color="secondary" onPress={limpiar}>
                Limpiar filtros
              </Button>
            </EmptyState.Footer>
          )}
        </EmptyState>
      ) : (
        <Table aria-label="Publicaciones de los agentes" sortDescriptor={orden} onSortChange={setOrden}>
          <Table.Header>
            <Table.Head id="titulo" label="Publicación" isRowHeader allowsSorting className="w-full max-md:px-4" />
            <Table.Head id="momento" label="Momento" className="hidden lg:table-cell" />
            <Table.Head id="paso" label="Paso" allowsSorting className="hidden md:table-cell" />
            <Table.Head id="decide" label="Decide" className="hidden lg:table-cell" />
            <Table.Head id="estado" label="Estado" allowsSorting className="max-md:px-2" />
            <Table.Head id="acciones" label="Acciones" className="w-16 max-md:w-10 max-md:px-2 [&_span]:sr-only" />
          </Table.Header>
          <Table.Body items={filas}>
            {(p) => {
              const puede = esMia(p)
              return (
                <Table.Row id={p.id} onAction={() => abrir(p.id)} className="cursor-pointer" textValue={p.titulo}>
                  <Table.Cell className="max-w-0 min-w-36 max-md:px-4 md:min-w-56">
                    <p className="m-0 truncate text-sm font-medium text-(color:--color-text-primary)">{p.titulo}</p>
                    <div className="mt-1 flex items-center gap-1.5 text-sm text-tertiary">
                      <Avatar size="xs" initials={iniciales(p)} alt="" />
                      <span className="truncate">{nombreAutores(p)}</span>
                    </div>
                  </Table.Cell>
                  <Table.Cell className="hidden whitespace-nowrap lg:table-cell">
                    <MomentoBadge>{p.momento}</MomentoBadge>
                  </Table.Cell>
                  <Table.Cell className="hidden whitespace-nowrap md:table-cell">{`P${String(p.paso).padStart(2, "0")}`}</Table.Cell>
                  <Table.Cell className="hidden whitespace-nowrap lg:table-cell">{decide(p)}</Table.Cell>
                  <Table.Cell className="whitespace-nowrap max-md:px-2">
                    <EstadoBadge estado={p.estado} />
                  </Table.Cell>
                  <Table.Cell className="pl-0 max-md:px-1">
                    <Dropdown.Root>
                      <ButtonUtility size="sm" color="tertiary" icon={DotsVertical} aria-label={`Acciones de «${p.titulo}»`} />
                      <Dropdown.Popover className="w-52">
                        <Dropdown.Menu>
                          <Dropdown.Item id="aprobar" label="Aprobar" icon={CheckCircle} isDisabled={!puede} onAction={() => aprobar(p.id)} />
                          <Dropdown.Item id="cambios" label="Pedir cambios" icon={FlipBackward} isDisabled={!puede} onAction={() => pedirCambios(p.id)} />
                          <Dropdown.Item id="abrir" label="Abrir" icon={ArrowRight} onAction={() => abrir(p.id)} />
                        </Dropdown.Menu>
                      </Dropdown.Popover>
                    </Dropdown.Root>
                  </Table.Cell>
                </Table.Row>
              )
            }}
          </Table.Body>
        </Table>
      )}
    </TableCard.Root>
  )

  return (
    <>
      <Encabezado
        titulo={t.titulo}
        descripcion={t.descripcion}
        secundaria={
          <Button size="md" color="secondary" iconLeading={BookOpen01} href={hrefSeccion("marco")}>
            Ver el marco
          </Button>
        }
      />

      <section aria-label="Resumen del Sprint" className="grid gap-4 md:grid-cols-3 md:gap-6">
        <MetricCard
          className="[&>div:last-child]:mt-auto"
          title="Pendientes de tu decisión"
          value={String(nPend)}
          description={`de ${nPendTotal} pendientes en total`}
          action={
            <Button size="sm" color="link-color" onPress={() => verPestana("pendientes")}>
              Ver en la tabla
            </Button>
          }
        />
        <MetricCard
          className="[&>div:last-child]:mt-auto"
          title="Decididas en el Sprint"
          value={`${nDecididas} de ${total}`}
          action={
            <div className="flex flex-col gap-3">
              <ProgressBarBase value={nDecididas} max={total} aria-label={`${nDecididas} de ${total} decididas`} />
              <Button size="sm" color="link-color" className="self-start" onPress={() => verPestana("decididas")}>
                Ver en la tabla
              </Button>
            </div>
          }
        />
        <MetricCard
          className="[&>div:last-child]:mt-auto"
          title="Cambios pedidos"
          value={String(nCambios)}
          description="esperan una nueva propuesta"
          action={
            <Button size="sm" color="link-color" onPress={() => verPestana("todas", "camb")}>
              Ver en la tabla
            </Button>
          }
        />
      </section>

      <Tabs selectedKey={pestana} onSelectionChange={(k) => setPestana(String(k) as Pestana)} className="gap-6">
        <Tabs.List type="underline" size="md" aria-label="Filtrar publicaciones">
          <Tabs.Item id="todas" label="Todas" badge={total} />
          <Tabs.Item id="pendientes" label="Pendientes de mí" badge={nPend} />
          <Tabs.Item id="decididas" label="Decididas" badge={nDecididas} />
        </Tabs.List>
        <Tabs.Panel id="todas">{tabla}</Tabs.Panel>
        <Tabs.Panel id="pendientes">{tabla}</Tabs.Panel>
        <Tabs.Panel id="decididas">{tabla}</Tabs.Panel>
      </Tabs>
    </>
  )
}
