/*
 * Área principal del canal, común a las tres versiones: encabezado de página, filtros con Tabs, publicaciones de los agentes
 * (ActivityFeed), estado vacío y las vistas de referencia (marco, agentes, reglas, ajustes).
 * Los textos del marco vienen de src/data/ y de ../canal/datos.ts; aquí solo hay textos de interfaz.
 */
import { useId, type ReactNode } from "react"
import { Archive, CheckCircle, ChevronDown, CheckDone01, Send01 } from "@untitledui/icons"
import { Badge, BadgeWithDot } from "@/components/ui/untitled/badge"
import { Button } from "@/components/ui/untitled/button"
import { Dropdown } from "@/components/ui/untitled/dropdown"
import { EmptyState } from "@/components/ui/untitled/empty-state"
import { Input } from "@/components/ui/untitled/input"
import { ProgressBar } from "@/components/ui/untitled/progress-indicators"
import { Tabs } from "@/components/ui/untitled/tabs"
import { Alert } from "@/components/ui/untitled/propios/alert"
import { BadgeGroup } from "@/components/ui/untitled/propios/badge-group"
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/untitled/propios/breadcrumbs"
import { MetricCard } from "@/components/ui/untitled/propios/metric-card"
import { ActivityFeed } from "@/components/ui/untitled/propios/activity-feed"
import { AGENTES, REGLAS_COMUNES } from "@/data/agentes"
import { ELEMENTOS, PRACTICAS, ROLES } from "@/data/practicas"
import { Avatar } from "@/components/ui/untitled/avatar"
import { NOMBRE_AGENTE, NOMBRE_ROL, INICIALES_ROL, agruparPorMomento } from "../canal/datos"
import type { Filtro } from "../canal/tipos"
import { useCanal } from "./contexto"
import { SelectorRol } from "./controles"
import { FeedPublicaciones } from "./publicaciones"
import { useState } from "react"
import { useBreakpoint } from "@/lib/use-breakpoint"

const FILTROS: { id: Filtro; label: string }[] = [
  { id: "todo", label: "Todo" },
  { id: "rol", label: "Mi rol" },
  { id: "pendiente", label: "Pendiente de mí" },
]

/** Raíz de las pestañas de filtro. En C la pone la barra superior; en A y B, el propio contenido. */
export const TabsFiltro = ({ children, className }: { children: ReactNode; className?: string }) => {
  const { filtro, setFiltro, persona } = useCanal()
  return (
    <Tabs selectedKey={filtro} onSelectionChange={(k) => setFiltro(String(k) as Filtro)} disabledKeys={persona ? [] : ["rol", "pendiente"]} className={className}>
      {children}
    </Tabs>
  )
}

export const ListaFiltros = ({ className }: { className?: string }) => {
  const { pendientes } = useCanal()
  const items = FILTROS.map((f) => (f.id === "pendiente" && pendientes > 0 ? { ...f, badge: pendientes } : f))
  return (
    <Tabs.List type="underline" size="sm" items={items} aria-label="Filtrar publicaciones" className={className}>
      {(t) => <Tabs.Item {...t} />}
    </Tabs.List>
  )
}

export const esLista = (vista: string, hilo: unknown) => (vista === "s4" || vista === "s3") && !hilo

const MenuIr = () => {
  const { ir } = useCanal()
  return (
    <Dropdown.Root>
      <Button size="sm" color="secondary" iconTrailing={ChevronDown}>Ir a</Button>
      <Dropdown.Popover className="w-56">
        <Dropdown.Menu aria-label="Ir a">
          <Dropdown.Item id="s3" icon={Archive} onAction={() => ir({ vista: "s3" })}>Sprint 3 (cerrado)</Dropdown.Item>
          <Dropdown.Item id="marco" onAction={() => ir({ vista: "marco" })}>El marco</Dropdown.Item>
          <Dropdown.Item id="agentes" onAction={() => ir({ vista: "agentes" })}>Los agentes</Dropdown.Item>
          <Dropdown.Item id="reglas" onAction={() => ir({ vista: "reglas" })}>Reglas</Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown.Root>
  )
}

/** Salta a un hilo desde un menú (lo usa C, que no tiene lista de hilos en la barra). */
export const MenuHilos = () => {
  const { sprints, ir } = useCanal()
  return (
    <Dropdown.Root>
      <Button size="sm" color="secondary" iconTrailing={ChevronDown}>Ir a un hilo</Button>
      <Dropdown.Popover className="w-80 max-h-96">
        <Dropdown.Menu aria-label="Hilos del Sprint 4">
          {agruparPorMomento(sprints.s4).map((g) => (
            <Dropdown.Section key={g.momento}>
              <Dropdown.SectionHeader className="px-4 pt-2 pb-1 text-xs font-semibold text-tertiary">{g.momento}</Dropdown.SectionHeader>
              {g.items.map((p) => (
                <Dropdown.Item key={p.id} id={p.id} onAction={() => ir({ vista: "s4", hilo: p.id })}>{p.titulo}</Dropdown.Item>
              ))}
            </Dropdown.Section>
          ))}
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown.Root>
  )
}

const Resumen = () => {
  const { sprints, pendientes, persona, ir } = useCanal()
  const total = sprints.s4.length
  const ok = sprints.s4.filter((p) => p.estado === "ok").length
  const camb = sprints.s4.filter((p) => p.estado === "camb").length
  return (
    <>
      <div className="xl:hidden">
        <ProgressBar aria-label="Publicaciones decididas en el Sprint 4" value={ok} max={total} labelPosition="right" valueFormatter={(v) => `${v} de ${total} decididas`} />
      </div>
      <section aria-label="Resumen del Sprint 4" className="hidden flex-col gap-4 xl:flex">
        {/* MetricCard (pieza propia): resumen del Sprint con cifras de ejemplo derivadas de las publicaciones simuladas. */}
        <MetricCard
          title="Publicaciones decididas"
          value={`${ok} de ${total}`}
          description="en el Sprint 4"
          action={<ProgressBar aria-label="Publicaciones decididas en el Sprint 4" value={ok} max={total} />}
        />
        {persona && (
          <MetricCard
            title="Pendiente de ti"
            value={String(pendientes)}
            icon={CheckDone01}
            action={<Button size="sm" color="link-color" onPress={() => ir({ vista: "s4", filtro: "pendiente" })}>Ver pendientes</Button>}
          />
        )}
        <MetricCard title="Cambios pedidos" value={String(camb)} description="el agente prepara otro borrador" />
      </section>
    </>
  )
}

const Redactar = () => {
  const { persona, enviar } = useCanal()
  const [m, setM] = useState("")
  const ancho = useBreakpoint("sm")
  if (!persona) return null
  return (
    <form
      className="flex shrink-0 items-start gap-2 border-t border-secondary bg-(color:--color-bg-primary) px-4 py-3 md:px-8"
      onSubmit={(e) => {
        e.preventDefault()
        if (!m.trim()) return
        enviar(m.trim())
        setM("")
      }}
    >
      <Input id="mensaje-agente" className="flex-1" aria-label="Mensaje para tu agente" placeholder={`Escríbele al ${NOMBRE_AGENTE[persona.rol]}…`} value={m} onChange={setM} hint={ancho ? "El agente propone; decide la persona del rol. Las respuestas son simuladas." : undefined} />
      <Button type="submit" iconLeading={Send01} isDisabled={!m.trim()}>Enviar</Button>
    </form>
  )
}

const CuerpoLista = () => {
  const c = useCanal()
  const { publicaciones, filtro, persona, cerrado, chat, setFiltro, pendientes, ir } = c
  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_18rem]">
      <div className="flex min-w-0 flex-col gap-6">
        {!persona && (
          <Alert color="brand" title="Estás viendo una demo">
            Demo de un Sprint con los casos de ejemplo de la tesis. Para filtrar por tu rol y decidir, elige un rol en el selector.
          </Alert>
        )}
        {cerrado && <Alert color="gray" title="Sprint cerrado">Historial de solo lectura.</Alert>}
        {persona && !cerrado && pendientes > 0 && filtro === "todo" && (
          <div>
            <BadgeGroup addon="Pendiente de ti" onPress={() => setFiltro("pendiente")}>
              {pendientes} {pendientes === 1 ? "publicación espera" : "publicaciones esperan"} tu decisión
            </BadgeGroup>
          </div>
        )}
        <div className="xl:hidden"><Resumen /></div>
        {publicaciones.length === 0 ? (
          <div className="overflow-hidden py-8"><EmptyState size="md">
            <EmptyState.Header pattern="circle">
              <EmptyState.FeaturedIcon color="gray" theme="modern" icon={CheckCircle} />
            </EmptyState.Header>
            <EmptyState.Content>
              <EmptyState.Title>{filtro === "pendiente" ? "Nada pendiente de ti" : "No hay publicaciones de tu rol"}</EmptyState.Title>
              <EmptyState.Description>
                {filtro === "pendiente"
                  ? "Cuando un agente publique un borrador que te toque decidir, aparecerá aquí."
                  : "En este Sprint los agentes de tu rol todavía no publican nada."}
              </EmptyState.Description>
            </EmptyState.Content>
            <EmptyState.Footer>
              <Button color="secondary" onPress={() => setFiltro("todo")}>Ver todo el Sprint</Button>
            </EmptyState.Footer>
          </EmptyState></div>
        ) : (
          agruparPorMomento(publicaciones).map((g) => (
            <section key={g.momento} aria-labelledby={`m-${g.momento}`} className="flex flex-col gap-4">
              <h2 id={`m-${g.momento}`} className="text-sm font-semibold text-tertiary">{g.momento}</h2>
              <FeedPublicaciones ps={g.items} label={`Publicaciones: ${g.momento}`} />
            </section>
          ))
        )}
        {!cerrado && chat.length > 0 && persona && (
          <ActivityFeed
            label="Mensajes con tu agente"
            size="sm"
            items={chat.map((m) => ({
              id: String(m.id),
              actor: m.de === "persona" ? persona.nombre : NOMBRE_AGENTE[persona.rol],
              avatar: { initials: m.de === "persona" ? persona.nombre.slice(0, 1) : INICIALES_ROL[persona.rol] },
              action: m.de === "persona" ? "escribió" : "respondió (simulado)",
              time: "ahora",
              content: <p className="m-0 text-sm text-secondary">{m.texto}</p>,
            }))}
          />
        )}
        {filtro !== "todo" && publicaciones.length > 0 && (
          <div><Button color="link-color" size="sm" onPress={() => ir({ vista: c.sprintActual })}>Ver todo el Sprint</Button></div>
        )}
      </div>
      <aside aria-label="Resumen" className="hidden xl:block"><Resumen /></aside>
    </div>
  )
}

const CuerpoMarco = () => {
  const { abrirPractica, elemento } = useCanal()
  const elementos = ELEMENTOS.filter((e) => PRACTICAS.some((p) => p.elemento === e.id) && (!elemento || e.id === elemento))
  return (
    <div className="flex max-w-4xl flex-col gap-6">
      {elementos.map((e) => (
        <section key={e.id} aria-labelledby={`e-${e.id}`} className="overflow-hidden rounded-xl bg-(color:--color-bg-primary) shadow-xs ring-1 ring-secondary ring-inset">
          <div className="flex items-center justify-between gap-3 border-b border-secondary px-5 py-4">
            <h2 id={`e-${e.id}`} className="text-md font-semibold text-(color:--color-text-primary)">{e.id}</h2>
            <Badge size="sm" color="gray">{e.clase}</Badge>
          </div>
          <ul className="m-0 flex list-none flex-col divide-y divide-(--color-border-secondary) p-0">
            {PRACTICAS.filter((p) => p.elemento === e.id).map((p) => (
              <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 px-3 py-1.5">
                <Button size="sm" color="tertiary" className="min-w-0 flex-1 justify-start text-left whitespace-normal" onPress={() => abrirPractica(p.id)}>
                  <b>{p.id}</b> {p.titulo}
                </Button>
                <Badge size="sm" color="gray">{NOMBRE_ROL[p.rol]}</Badge>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

const CuerpoAgentes = () => (
  <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-2 xl:grid-cols-3">
    {AGENTES.map((a) => {
      const rol = ROLES.find((r) => NOMBRE_AGENTE[r.id] === a.nombre)!
      return (
        <li key={a.id} className="flex gap-4 rounded-xl bg-(color:--color-bg-primary) p-5 shadow-xs ring-1 ring-secondary ring-inset">
          <span aria-hidden="true" className="shrink-0"><Avatar size="md" initials={INICIALES_ROL[rol.id]} /></span>
          <div className="flex min-w-0 flex-col gap-1">
            <h2 className="text-md font-semibold text-(color:--color-text-primary)">{a.nombre}</h2>
            <p className="m-0 text-sm text-secondary">{a.proposito}</p>
          </div>
        </li>
      )
    })}
  </ul>
)

const CuerpoReglas = () => (
  <ol className="m-0 flex max-w-3xl list-decimal flex-col gap-3 rounded-xl bg-(color:--color-bg-primary) py-5 pr-5 pl-10 text-sm text-secondary shadow-xs ring-1 ring-secondary ring-inset">
    {REGLAS_COMUNES.map((r) => <li key={r}>{r}</li>)}
  </ol>
)

const CuerpoAjustes = () => {
  const { persona } = useCanal()
  return (
    <section aria-label="Cuenta simulada" className="flex max-w-xl flex-col gap-4 rounded-xl bg-(color:--color-bg-primary) p-5 shadow-xs ring-1 ring-secondary ring-inset">
      <p className="m-0 text-sm text-secondary">
        {persona ? `Estás como ${persona.nombre}, ${NOMBRE_ROL[persona.rol]}.` : "Estás viendo la demo sin cuenta."} Nada se guarda: el nombre es inventado.
      </p>
      <div className="w-64"><SelectorRol /></div>
    </section>
  )
}

export const ContenidoCanal = ({ filtrosEn = "pagina", rolEnCabecera = true, conMenuHilos = false }: { filtrosEn?: "pagina" | "externo"; rolEnCabecera?: boolean; conMenuHilos?: boolean }) => {
  const c = useCanal()
  const { vista, hilo, hiloId, sprintActual, cerrado, persona, tituloRef, href, filtro } = c
  const lista = esLista(vista, hiloId)
  const nombreSprint = cerrado ? "Sprint 3" : "Sprint 4"
  const idDesc = useId()

  let titulo = nombreSprint
  let desc = ""
  let migas: BreadcrumbItem[] = []
  const insignia: ReactNode = vista === "s4" && !hilo ? <BadgeWithDot size="md" color="success">En curso</BadgeWithDot> : vista === "s3" && !hilo ? <Badge size="md" color="gray">Cerrado</Badge> : null
  const sprintHref = href({ vista: sprintActual })
  if (hilo) {
    titulo = hilo.titulo
    desc = hilo.item ? hilo.item : `Publicado por ${hilo.autores.length === 3 ? "los tres agentes" : hilo.autores.map((r) => NOMBRE_AGENTE[r]).join(" y ")}`
    migas = [{ id: "c", label: "Canal", href: sprintHref }, { id: "s", label: nombreSprint, href: sprintHref }, { id: "m", label: hilo.momento }, { id: "h", label: hilo.titulo }]
  } else if (vista === "s4" || vista === "s3") {
    desc = cerrado ? "Sprint cerrado: historial de lo que los agentes propusieron y el equipo decidió" : "Canal del equipo: los agentes publican sus borradores; cada rol decide lo suyo"
    migas = [{ id: "c", label: "Canal", href: href({ vista: "s4" }) }, { id: "s", label: nombreSprint }]
  } else {
    const t = { marco: ["El marco", "Las prácticas del marco por elemento de Scrum"], agentes: ["Los agentes", "Un agente por rol, para Claude Code"], reglas: ["Reglas", "Lo que todos los agentes respetan"], ajustes: ["Ajustes", "Cuenta simulada de esta demo"] }[vista]!
    titulo = t[0]
    desc = t[1]
    migas = [{ id: "r", label: vista === "ajustes" ? "Ajustes" : "Referencia" }, ...(vista === "ajustes" ? [] : [{ id: "v", label: t[0] }])]
    if (vista === "ajustes") migas = [{ id: "r", label: "Ajustes" }]
  }

  const cabecera = (
    <header className="border-b border-secondary bg-(color:--color-bg-primary) px-4 pt-5 md:px-8 md:pt-6">
      {migas.length > 1 && <Breadcrumbs items={migas} label="Ruta del canal" className="mb-3" />}
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
        <div className="min-w-0 flex-1 basis-72">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h1 ref={tituloRef} tabIndex={-1} aria-describedby={idDesc} className="text-display-xs font-semibold text-(color:--color-text-primary) outline-none">{titulo}</h1>
            {insignia}
          </div>
          <p id={idDesc} className="mt-1 mb-0 text-md text-tertiary">{desc}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {rolEnCabecera && <SelectorRol className="w-52" />}
          {conMenuHilos ? null : lista || hilo ? <MenuIr /> : null}
          {vista === "s4" && !hilo && persona && (
            <Button size="sm" iconLeading={Send01} onPress={() => document.getElementById("mensaje-agente")?.focus()}>Escribirle al agente</Button>
          )}
        </div>
      </div>
      {hilo && (
        <div className="mt-3"><Button size="sm" color="link-color" onPress={() => c.ir({ vista: sprintActual })}>Volver al {nombreSprint}</Button></div>
      )}
      {lista && filtrosEn === "pagina" ? <ListaFiltros className="mt-5 -mb-px" /> : <div className="pb-5" />}
    </header>
  )

  const cuerpo = hilo ? (
    <div className="max-w-3xl"><FeedPublicaciones ps={[hilo]} label="Publicación del hilo" enHilo /></div>
  ) : lista ? (
    <Tabs.Panel id={filtro} className="outline-none">
      <CuerpoLista />
    </Tabs.Panel>
  ) : vista === "marco" ? (
    <CuerpoMarco />
  ) : vista === "agentes" ? (
    <CuerpoAgentes />
  ) : vista === "reglas" ? (
    <CuerpoReglas />
  ) : (
    <CuerpoAjustes />
  )

  const interior = (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto bg-(color:--color-bg-secondary)">
        {cabecera}
        <div className="px-4 py-6 md:px-8">{cuerpo}</div>
      </div>
      {vista === "s4" && !hilo && <Redactar />}
    </div>
  )
  return lista && filtrosEn === "pagina" ? <TabsFiltro className="min-h-0 flex-1">{interior}</TabsFiltro> : interior
}

