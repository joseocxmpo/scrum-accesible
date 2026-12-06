/*
 * EXPLORACIÓN (no es una página del sitio): estado compartido de las tres versiones del canal.
 * Todo viaja por la URL (?rol, ?vista, ?hilo, ?filtro, ?elemento) para que cada estado tenga un camino de llegada.
 * Atajos de escenario: ?escenario=pendiente|hilo|panel|sprint-cerrado|vacio (solo fijan valores iniciales).
 * Personas, respuestas y mensajes son inventados y no se guardan.
 * La agrupación por momentos del Sprint es organización propia de la exploración, pendiente de validar en la tesis (ver ../canal/datos.ts).
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from "react"
import { useLocation, useNavigate, useSearchParams } from "react-router-dom"
import { NOMBRE_ROL, puedeDecidir, sprintsIniciales, type Publicacion, type SprintId } from "../canal/datos"
import type { Filtro, Persona } from "../canal/tipos"
import { PanelDelMarco } from "../canal/panel-marco"

export type VistaApp = "s4" | "s3" | "marco" | "agentes" | "reglas" | "ajustes"
export interface Destino {
  vista: VistaApp
  hilo?: string | null
  filtro?: Filtro
  elemento?: string | null
}

export const PERSONAS: Record<string, Persona> = {
  po: { nombre: "Marisol Ejemplo", rol: "PO" },
  dev: { nombre: "Tomás Ejemplo", rol: "Developers" },
  sm: { nombre: "Lucía Ejemplo", rol: "SM" },
}
export const ROLES_URL = [
  { id: "ninguno", label: "Sin cuenta (demo)" },
  { id: "po", label: "Product Owner" },
  { id: "dev", label: "Developers" },
  { id: "sm", label: "Scrum Master" },
]

interface Mensaje { id: number; de: "persona" | "agente"; texto: string }

interface Ctx {
  rolId: string
  persona: Persona | null
  vista: VistaApp
  hiloId: string | null
  filtro: Filtro
  elemento: string | null
  sprints: Record<SprintId, Publicacion[]>
  sprintActual: SprintId
  cerrado: boolean
  hilo: Publicacion | null
  publicaciones: Publicacion[]
  pendientes: number
  href: (d: Destino) => string
  hrefActual: string
  ir: (d: Destino) => void
  setRol: (id: string) => void
  setFiltro: (f: Filtro) => void
  aprobar: (id: string) => void
  pedirCambios: (id: string) => void
  responder: (id: string, texto: string) => void
  abrirPractica: (id: string) => void
  chat: Mensaje[]
  enviar: (texto: string) => void
  tituloRef: React.RefObject<HTMLHeadingElement | null>
  anunciar: (t: string) => void
}

const Contexto = createContext<Ctx | null>(null)
export const useCanal = () => {
  const c = useContext(Contexto)
  if (!c) throw new Error("useCanal fuera de CanalProvider")
  return c
}

const VISTAS: VistaApp[] = ["s4", "s3", "marco", "agentes", "reglas", "ajustes"]

export const CanalProvider = ({ children }: { children: ReactNode }) => {
  const [params] = useSearchParams()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const esc = params.get("escenario")
  const rolParam = params.get("rol") ?? "ninguno"
  const rolId = ROLES_URL.some((r) => r.id === rolParam) ? rolParam : "ninguno"
  const persona = PERSONAS[rolId] ?? null
  const vistaParam = params.get("vista") as VistaApp | null
  const vista: VistaApp = vistaParam && VISTAS.includes(vistaParam) ? vistaParam : esc === "sprint-cerrado" ? "s3" : "s4"
  const hiloParam = params.get("hilo") ?? (esc === "hilo" ? "s4" : null)
  const filtroParam = (params.get("filtro") ?? (esc === "pendiente" || esc === "vacio" ? "pendiente" : "todo")) as Filtro
  const filtro: Filtro = persona && ["rol", "pendiente"].includes(filtroParam) ? filtroParam : "todo"
  const elemento = params.get("elemento")

  const [sprints, setSprints] = useState(() => {
    const s = sprintsIniciales()
    // Escenario "vacio": todo lo que le toca decidir a la persona ya está aprobado, para ver el estado vacío.
    if (esc === "vacio" && persona) s.s4 = s.s4.map((p) => (puedeDecidir(p, persona) ? { ...p, estado: "ok" as const, por: persona.nombre } : p))
    return s
  })
  const [practicaId, setPracticaId] = useState<string | null>(params.get("practica") ?? (esc === "panel" ? "P01" : null))
  const [panel, setPanel] = useState(!!practicaId)
  const [chat, setChat] = useState<Mensaje[]>([])
  const [anuncio, setAnuncio] = useState("")
  const tituloRef = useRef<HTMLHeadingElement>(null)
  const [navegaciones, setNavegaciones] = useState(0)

  const anunciar = useCallback((t: string) => {
    setAnuncio("")
    setTimeout(() => setAnuncio(t), 30)
  }, [])

  const href = useCallback(
    (d: Destino) => {
      const q = new URLSearchParams()
      if (rolId !== "ninguno") q.set("rol", rolId)
      q.set("vista", d.vista)
      if (d.hilo) q.set("hilo", d.hilo)
      if (d.filtro && d.filtro !== "todo") q.set("filtro", d.filtro)
      if (d.elemento) q.set("elemento", d.elemento)
      return `${pathname}?${q.toString()}`
    },
    [pathname, rolId],
  )
  const sprintActual: SprintId = vista === "s3" ? "s3" : "s4"
  const cerrado = vista === "s3"
  const hrefActual = href({ vista, hilo: hiloParam, filtro, elemento })

  // WCAG 2.4.3: tras elegir un destino el foco termina en el título de la página. Si hay un diálogo que se cierra
  // (menú móvil, panel), se espera a que desaparezca para que nadie pise el foco.
  useEffect(() => {
    if (!navegaciones) return
    let cancelado = false
    let intentos = 0
    const intentar = () => {
      if (cancelado) return
      if (document.querySelector('[role="dialog"]') && intentos++ < 40) return void setTimeout(intentar, 50)
      requestAnimationFrame(() => requestAnimationFrame(() => tituloRef.current?.focus()))
    }
    intentar()
    return () => { cancelado = true }
  }, [navegaciones])

  const irHref = useCallback(
    (h: string, reemplazar = false) => {
      navigate(h, { replace: reemplazar })
      if (!reemplazar) setNavegaciones((n) => n + 1)
    },
    [navigate],
  )

  const hilo = (vista === "s4" || vista === "s3") && hiloParam ? sprints[sprintActual].find((p) => p.id === hiloParam) ?? null : null
  let publicaciones = sprints[sprintActual]
  if (!cerrado && persona && filtro === "rol") publicaciones = publicaciones.filter((p) => p.autores.includes(persona.rol))
  if (!cerrado && persona && filtro === "pendiente") publicaciones = publicaciones.filter((p) => p.estado === "pend" && puedeDecidir(p, persona))
  const pendientes = sprints.s4.filter((p) => p.estado === "pend" && puedeDecidir(p, persona)).length

  const actualizar = (id: string, cambios: Partial<Publicacion>) => setSprints((s) => ({ ...s, s4: s.s4.map((p) => (p.id === id ? { ...p, ...cambios } : p)) }))

  const valor: Ctx = {
    rolId, persona, vista, hiloId: hiloParam, filtro, elemento, sprints, sprintActual, cerrado, hilo, publicaciones, pendientes,
    href, hrefActual,
    ir: (d) => irHref(href(d)),
    setRol: (id) => {
      const q = new URLSearchParams(params)
      if (id === "ninguno") q.delete("rol")
      else q.set("rol", id)
      q.delete("escenario")
      irHref(`${pathname}?${q.toString()}`, true)
      anunciar(id === "ninguno" ? "Sin cuenta: demo" : `Rol simulado: ${ROLES_URL.find((r) => r.id === id)?.label}`)
    },
    setFiltro: (f) => irHref(href({ vista, hilo: null, filtro: f, elemento }), true),
    aprobar: (id) => { actualizar(id, { estado: "ok", por: `${persona?.nombre} (${NOMBRE_ROL[persona!.rol]})` }); anunciar("Aprobado") },
    pedirCambios: (id) => { actualizar(id, { estado: "camb", por: persona?.nombre ?? null }); anunciar("Pediste cambios") },
    responder: (id, texto) => {
      setSprints((s) => ({ ...s, s4: s.s4.map((x) => (x.id === id ? { ...x, respuestas: [...x.respuestas, { quien: persona!.nombre, rol: NOMBRE_ROL[persona!.rol], texto }] } : x)) }))
      anunciar("Respuesta publicada")
    },
    abrirPractica: (id) => { setPracticaId(id); setPanel(true) },
    chat,
    enviar: (texto) => {
      if (!persona) return
      setChat((c) => [...c, { id: c.length, de: "persona", texto }, { id: c.length + 1, de: "agente", texto: "Aquí respondería el agente desde Claude Code con un borrador para tu decisión." }])
      anunciar("Mensaje enviado")
    },
    tituloRef,
    anunciar,
  }

  // Los enlaces de las barras apuntan a "?…" de esta misma pantalla: se navega sin recargar para no perder el estado simulado.
  const alClic = useMemo(
    () => (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as HTMLElement).closest?.("a[href]")
      const h = a?.getAttribute("href")
      if (!a || !h || !h.startsWith(pathname + "?") || a.getAttribute("target") === "_blank") return
      e.preventDefault()
      irHref(h)
    },
    [pathname, irHref],
  )

  return (
    <Contexto.Provider value={valor}>
      <div onClickCapture={alClic} className="contents">
        {children}
      </div>
      <PanelDelMarco abierto={panel} practicaId={practicaId} onCerrar={() => setPanel(false)} onVerMarco={() => { setPanel(false); valor.ir({ vista: "marco" }) }} />
      <div role="status" className="sr-only">{anuncio}</div>
    </Contexto.Provider>
  )
}
