/*
 * EXPLORACIÓN del "canal del equipo" (parte con cuenta del sitio). Vive en el design lab (lab/pantallas/canal/); no es una página del sitio.
 * Todo es simulado: la persona, las respuestas del agente y los mensajes son inventados y no se guardan.
 */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { Heading } from "react-aria-components"
import { ArrowLeft, Hash02, Menu01, Send01 } from "@untitledui/icons"
import { Badge } from "@/components/ui/untitled/badge"
import { Button } from "@/components/ui/untitled/button"
import { ButtonGroup, ButtonGroupItem } from "@/components/ui/untitled/button-group"
import { SlideoutMenu } from "@/components/ui/untitled/slideout-menu"
import { TextArea } from "@/components/ui/untitled/textarea"
import { AGENTES, REGLAS_COMUNES } from "@/data/agentes"
import { ELEMENTOS, PRACTICAS, ROLES } from "@/data/practicas"
import { BarraLateral } from "./barra-lateral"
import { NOMBRE_AGENTE, NOMBRE_ROL, INICIALES_ROL, agruparPorMomento, puedeDecidir, sprintsIniciales, type SprintId } from "./datos"
import { LoginSimulado } from "./login"
import { PanelDelMarco } from "./panel-marco"
import { AvatarIniciales, PublicacionAgente } from "./publicacion"
import type { Filtro, Persona, Vista } from "./tipos"

const ANCHO_COMPACTO = 768

export interface CanalProps {
  personaInicial?: Persona | null
  vistaInicial?: Vista
  hiloInicial?: string | null
  filtroInicial?: Filtro
  practicaInicial?: string | null
  loginInicial?: boolean
  menuInicial?: boolean
  /** Alto del contenedor en la pantalla del lab. */
  className?: string
}

interface Mensaje {
  id: number
  de: "persona" | "agente"
  texto: string
}

export const CanalDelEquipo = ({
  personaInicial = null,
  vistaInicial = "s4",
  hiloInicial = null,
  filtroInicial = "todo",
  practicaInicial = null,
  loginInicial = false,
  menuInicial = false,
  className = "h-[46rem]",
}: CanalProps) => {
  const raiz = useRef<HTMLDivElement>(null)
  const titulo = useRef<HTMLHeadingElement>(null)
  const enfocarTitulo = useRef(false)
  const [compacto, setCompacto] = useState(false)
  const [persona, setPersona] = useState<Persona | null>(personaInicial)
  const [vista, setVista] = useState<Vista>(vistaInicial)
  const [hiloId, setHiloId] = useState<string | null>(hiloInicial)
  const [filtro, setFiltro] = useState<Filtro>(filtroInicial)
  const [sprints, setSprints] = useState(sprintsIniciales)
  const [practicaId, setPracticaId] = useState<string | null>(practicaInicial)
  const [panel, setPanel] = useState(!!practicaInicial)
  const [login, setLogin] = useState(loginInicial)
  const [menu, setMenu] = useState(menuInicial)
  const [chat, setChat] = useState<Mensaje[]>([])
  const [mensaje, setMensaje] = useState("")
  const [anuncio, setAnuncio] = useState("")

  // El diseño responde al ancho del contenedor (no de la ventana), así se prueba a 320 px achicando la ventana del lab.
  useLayoutEffect(() => {
    const el = raiz.current
    if (!el) return
    const medir = () => setCompacto(el.clientWidth < ANCHO_COMPACTO)
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // WCAG 2.4.3: al elegir un destino, el foco debe terminar en el título. Si había un panel o menú que se cierra
  // (React Aria restaura el foco al desmontarlo, tras su animación de salida), se espera a que ya no haya
  // ningún diálogo y entonces se enfoca el título, para que nadie lo pise.
  useEffect(() => {
    if (!enfocarTitulo.current) return
    let cancelado = false
    let intentos = 0
    const intentar = () => {
      if (cancelado) return
      if (document.querySelector('[role="dialog"]') && intentos++ < 40) {
        setTimeout(intentar, 50)
        return
      }
      enfocarTitulo.current = false
      // Un cuadro más tarde: la restauración de foco de React Aria corre al desmontar.
      requestAnimationFrame(() => requestAnimationFrame(() => titulo.current?.focus()))
    }
    intentar()
    return () => { cancelado = true }
  }, [vista, hiloId, menu, login, panel])

  const anunciar = (t: string) => {
    setAnuncio("")
    setTimeout(() => setAnuncio(t), 30)
  }

  const ir = useCallback((v: Vista, h: string | null = null) => {
    setVista(v)
    setHiloId(h)
    setMenu(false)
    enfocarTitulo.current = true
  }, [])

  const actualizar = (id: string, cambios: Partial<(typeof sprints.s4)[number]>) =>
    setSprints((s) => ({ ...s, s4: s.s4.map((p) => (p.id === id ? { ...p, ...cambios } : p)) }))

  const abrirPractica = (id: string) => {
    setPracticaId(id)
    setPanel(true)
  }

  const esSprint = vista === "s4" || vista === "s3"
  const cerrado = vista === "s3"
  const sprintId: SprintId = cerrado ? "s3" : "s4"
  const hilo = esSprint && hiloId ? sprints[sprintId].find((p) => p.id === hiloId) ?? null : null

  let publicaciones = sprints[sprintId]
  if (!cerrado && persona && filtro === "rol") publicaciones = publicaciones.filter((p) => p.autores.includes(persona.rol))
  if (!cerrado && persona && filtro === "pendiente") publicaciones = publicaciones.filter((p) => p.estado === "pend" && puedeDecidir(p, persona))

  const tarjeta = (p: (typeof publicaciones)[number]) => (
    <PublicacionAgente
      key={p.id}
      p={p}
      cerrado={cerrado}
      persona={persona}
      onAbrirPractica={abrirPractica}
      onAprobar={(id) => { actualizar(id, { estado: "ok", por: `${persona?.nombre} (${NOMBRE_ROL[persona!.rol]})` }); anunciar("Aprobado") }}
      onCambios={(id) => { actualizar(id, { estado: "camb", por: persona?.nombre ?? null }); anunciar("Pediste cambios") }}
      onResponder={(id, texto) => {
        setSprints((s) => ({ ...s, s4: s.s4.map((x) => (x.id === id ? { ...x, respuestas: [...x.respuestas, { quien: persona!.nombre, rol: NOMBRE_ROL[persona!.rol], texto }] } : x)) }))
        anunciar("Respuesta publicada")
      }}
    />
  )

  const separador = (m: string) => (
    <div key={"sep-" + m} role="separator" aria-label={m} className="flex items-center gap-3 px-4 pt-4 text-xs font-semibold text-tertiary">
      <span aria-hidden="true">{m}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-(color:--color-border-secondary)" />
    </div>
  )

  const enviar = () => {
    const t = mensaje.trim()
    if (!t || !persona) return
    const n = chat.length
    setChat((c) => [
      ...c,
      { id: n, de: "persona", texto: t },
      { id: n + 1, de: "agente", texto: "Aquí respondería el agente desde Claude Code con un borrador para tu decisión." },
    ])
    setMensaje("")
    anunciar("Mensaje enviado")
  }

  const cabecera = () => {
    const nombreSprint = cerrado ? "Sprint 3" : "Sprint 4"
    const txt = hilo ? `${nombreSprint} › ${hilo.momento}` : esSprint ? nombreSprint : vista === "marco" ? "El marco" : vista === "agentes" ? "Los agentes" : "Reglas"
    const desc = hilo
      ? hilo.titulo + (hilo.item ? " · " + hilo.item : "")
      : cerrado
        ? "Sprint cerrado: historial de lo que los agentes propusieron y el equipo decidió"
        : vista === "s4"
          ? "Canal del equipo: los agentes publican sus borradores; cada rol decide lo suyo"
          : vista === "marco"
            ? "Las prácticas del marco por elemento de Scrum"
            : vista === "agentes"
              ? "Un agente por rol, para Claude Code"
              : "Lo que todos los agentes respetan"
    return (
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-secondary px-4 py-3">
        {compacto && <Button size="sm" color="secondary" iconLeading={Menu01} aria-label="Abrir navegación" onPress={() => setMenu(true)} />}
        <div className="min-w-0 flex-1 basis-48">
          <h1 ref={titulo} tabIndex={-1} className="flex items-center gap-1.5 text-lg font-semibold text-(color:--color-text-primary) outline-none">
            {esSprint && <Hash02 aria-hidden="true" className="size-5 shrink-0 text-fg-quaternary" />}
            {txt}
          </h1>
          <p className="line-clamp-2 text-sm text-tertiary">{desc}</p>
        </div>
        {esSprint && !cerrado && !hilo && (
          <ButtonGroup
            aria-label="Filtrar publicaciones"
            size="sm"
            className="max-w-full overflow-x-auto"
            selectedKeys={[filtro]}
            disallowEmptySelection
            onSelectionChange={(k) => { const v = [...k][0]; if (v) setFiltro(v as Filtro) }}
          >
            <ButtonGroupItem id="todo">Todo</ButtonGroupItem>
            <ButtonGroupItem id="rol" isDisabled={!persona}>Mi rol</ButtonGroupItem>
            <ButtonGroupItem id="pendiente" isDisabled={!persona}>Pendiente de mí</ButtonGroupItem>
          </ButtonGroup>
        )}
      </header>
    )
  }

  const cuerpo = () => {
    if (vista === "marco")
      return (
        <div className="flex flex-col gap-5 p-4">
          {ELEMENTOS.filter((e) => PRACTICAS.some((p) => p.elemento === e.id)).map((e) => (
            <section key={e.id} aria-label={e.id}>
              <h2 className="text-sm font-semibold text-tertiary">{e.id}</h2>
              <ul className="mt-2 flex flex-col gap-1.5">
                {PRACTICAS.filter((p) => p.elemento === e.id).map((p) => (
                  <li key={p.id}>
                    <Button size="sm" color="secondary" className="w-full justify-start text-left whitespace-normal" onPress={() => abrirPractica(p.id)}>
                      <b>{p.id}</b> {p.titulo} · {NOMBRE_ROL[p.rol]}
                    </Button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )
    if (vista === "agentes")
      return (
        <ul className="flex flex-col gap-3 p-4">
          {AGENTES.map((a) => {
            const rol = ROLES.find((r) => NOMBRE_AGENTE[r.id] === a.nombre)!
            return (
              <li key={a.id} className="flex gap-3 rounded-lg border border-secondary p-4">
                <AvatarIniciales texto={INICIALES_ROL[rol.id]} />
                <div className="flex flex-col gap-2 text-sm text-secondary">
                  <h2 className="text-md font-semibold text-(color:--color-text-primary)">{a.nombre}</h2>
                  <p>{a.proposito}</p>
                </div>
              </li>
            )
          })}
        </ul>
      )
    if (vista === "reglas")
      return (
        <ol className="flex list-decimal flex-col gap-3 p-4 pl-9 text-sm text-secondary">
          {REGLAS_COMUNES.map((r) => <li key={r}>{r}</li>)}
        </ol>
      )

    if (hilo)
      return (
        <div className="pb-4">
          <div className="px-4 pt-3">
            <Button size="sm" color="tertiary" iconLeading={ArrowLeft} onPress={() => ir(sprintId, null)}>Ver todo el canal</Button>
          </div>
          {separador(hilo.momento)}
          {tarjeta(hilo)}
        </div>
      )

    return (
      <div className="pb-4">
        {!persona && (
          <div className="m-4 mb-0 flex flex-wrap items-center gap-3 rounded-lg border border-secondary bg-(color:--color-bg-secondary) p-3 text-sm text-secondary">
            <p className="min-w-0 flex-1 basis-48">Demo de un Sprint con los casos de ejemplo de la tesis. Para filtrar por tu rol y decidir, entra con un nombre inventado.</p>
            <Button size="sm" onPress={() => setLogin(true)}>Entrar para participar</Button>
          </div>
        )}
        {persona && cerrado && (
          <p className="m-4 mb-0 rounded-lg border border-secondary bg-(color:--color-bg-secondary) p-3 text-sm text-secondary">Sprint cerrado: solo lectura.</p>
        )}
        {persona && !cerrado && (
          <p className="m-4 mb-0 text-sm text-tertiary">
            Como {NOMBRE_ROL[persona.rol]} puedes decidir {sprints.s4.filter((p) => p.decidenRoles.includes(persona.rol)).length} de las {sprints.s4.length} publicaciones.
          </p>
        )}
        {publicaciones.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-tertiary">
            {filtro === "pendiente" ? "Nada pendiente de ti en este Sprint." : "No hay publicaciones de tu rol en este Sprint."}
          </p>
        )}
        {agruparPorMomento(publicaciones).map((g) => (
          <div key={g.momento}>
            {separador(g.momento)}
            {g.items.map(tarjeta)}
          </div>
        ))}
        {!cerrado &&
          chat.map((m) => (
            <div key={m.id} className="flex gap-3 px-4 py-3">
              <AvatarIniciales texto={m.de === "persona" ? persona!.nombre.slice(0, 1).toUpperCase() : INICIALES_ROL[persona!.rol]} />
              <div className="flex flex-col gap-1 text-sm">
                <div className="flex items-center gap-2">
                  <strong className="font-semibold text-(color:--color-text-primary)">{m.de === "persona" ? persona!.nombre : NOMBRE_AGENTE[persona!.rol]}</strong>
                  {m.de === "agente" && <Badge size="sm" color="gray">Respuesta simulada</Badge>}
                </div>
                <p className="text-secondary">{m.texto}</p>
              </div>
            </div>
          ))}
      </div>
    )
  }

  const redactar = esSprint && !cerrado && !hilo

  return (
    <div ref={raiz} className={`relative flex min-h-0 w-full overflow-hidden border border-secondary bg-(color:--color-bg-primary) text-(color:--color-text-primary) ${className}`}>
      {!compacto && (
        <div className="w-72 shrink-0 border-r border-secondary">
          <BarraLateral vista={vista} hiloId={hiloId} sprints={sprints} persona={persona} onIr={ir} onEntrar={() => setLogin(true)} onSalir={() => { setPersona(null); setFiltro("todo"); anunciar("Saliste") }} />
        </div>
      )}

      <section aria-label="Contenido del canal" className="flex min-w-0 flex-1 flex-col">
        {cabecera()}
        <div role="region" aria-label="Publicaciones" tabIndex={0} className="min-h-0 flex-1 overflow-y-auto">
          {cuerpo()}
        </div>
        {redactar && (
          <form
            className="flex flex-col gap-2 border-t border-secondary p-3"
            onSubmit={(e) => { e.preventDefault(); enviar() }}
          >
            <div className="flex items-end gap-2">
              <TextArea
                aria-label="Mensaje para tu agente"
                className="flex-1"
                rows={2}
                isDisabled={!persona}
                value={mensaje}
                onChange={setMensaje}
                placeholder={persona ? `Escríbele al ${NOMBRE_AGENTE[persona.rol]}…` : "Entra para escribirle a tu agente"}
              />
              <Button type="submit" iconLeading={Send01} isDisabled={!persona || !mensaje.trim()}>Enviar</Button>
            </div>
            <p className="text-xs text-tertiary">El agente propone; decide la persona del rol. Las respuestas de esta demo son simuladas.</p>
          </form>
        )}
      </section>

      {compacto && (
        <SlideoutMenu isOpen={menu} onOpenChange={setMenu} isDismissable aria-label="Navegación del canal">
          {({ close }) => (
            <>
              <SlideoutMenu.Header onClose={close}>
                <Heading slot="title" className="text-lg font-semibold text-(color:--color-text-primary)">Canal del equipo</Heading>
              </SlideoutMenu.Header>
              <div className="min-h-0 w-full flex-1">
                <BarraLateral vista={vista} hiloId={hiloId} sprints={sprints} persona={persona} onIr={ir} onEntrar={() => { close(); setLogin(true) }} onSalir={() => { setPersona(null); setFiltro("todo"); anunciar("Saliste") }} />
              </div>
            </>
          )}
        </SlideoutMenu>
      )}

      <PanelDelMarco abierto={panel} practicaId={practicaId} onCerrar={() => setPanel(false)} onVerMarco={() => ir("marco")} />
      <LoginSimulado
        abierto={login}
        onCerrar={() => setLogin(false)}
        onEntrar={(p) => { setPersona(p); setFiltro("todo"); ir("s4"); anunciar(`Entraste como ${NOMBRE_ROL[p.rol]}`) }}
      />
      <div role="status" className="sr-only">{anuncio}</div>
    </div>
  )
}
