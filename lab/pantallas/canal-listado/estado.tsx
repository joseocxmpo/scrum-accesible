/*
 * EXPLORACIÓN (no es una página del sitio): estado compartido de la pantalla "Canal" en formato de listado.
 * Todo lo que cambia el estado viaja por la URL cuando conviene (?rol=po|dev|sm, ?seccion=…, ?tema=claro|oscuro)
 * para que cada vista tenga un camino de llegada. Personas, respuestas y fechas son inventados y no se guardan.
 * La agrupación por momentos del Sprint es organización propia de la exploración, pendiente de validar en la tesis
 * (ver ./datos.ts).
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from "react"
import { useLocation, useNavigate, useSearchParams } from "react-router-dom"
import { NOMBRE_ROL, puedeDecidir, sprintsIniciales, type Publicacion } from "./datos"
import type { Persona } from "./tipos"

export type Seccion = "pendientes" | "publicaciones" | "sprints" | "marco" | "agentes"
export const SECCIONES: Seccion[] = ["pendientes", "publicaciones", "sprints", "marco", "agentes"]
export type RolUrl = "po" | "dev" | "sm"

export const PERSONAS: Record<RolUrl, Persona> = {
  po: { nombre: "Marisol Ejemplo", rol: "PO" },
  dev: { nombre: "Tomás Ejemplo", rol: "Developers" },
  sm: { nombre: "Lucía Ejemplo", rol: "SM" },
}

export interface Aviso {
  id: number
  titulo: string
  color: "success" | "warning" | "gray"
}

interface Ctx {
  rolId: RolUrl
  persona: Persona
  seccion: Seccion
  publicaciones: Publicacion[]
  pendientesDeMi: number
  abiertaId: string | null
  abrir: (id: string) => void
  cerrar: () => void
  aprobar: (id: string) => void
  pedirCambios: (id: string) => void
  avisos: Aviso[]
  avisar: (titulo: string, color?: Aviso["color"]) => void
  quitarAviso: (id: number) => void
  hrefSeccion: (s: Seccion) => string
  setRol: (r: RolUrl) => void
  tituloRef: React.RefObject<HTMLHeadingElement | null>
}

const Contexto = createContext<Ctx | null>(null)
export const useCanal = () => {
  const c = useContext(Contexto)
  if (!c) throw new Error("useCanal fuera de CanalProvider")
  return c
}

/** Datos inventados: tres pasos ya decididos para que la tabla no empiece con todo igual. */
function publicacionesIniciales(): Publicacion[] {
  const base = sprintsIniciales().s4
  return base.map((p) => {
    if (p.paso === 0 || p.paso === 1) return { ...p, estado: "ok", por: "Equipo" }
    if (p.paso === 7) return { ...p, estado: "ok", por: "Tomás Ejemplo (Developers)" }
    if (p.paso === 2)
      return {
        ...p,
        estado: "camb",
        por: "Marisol Ejemplo (Product Owner)",
        respuestas: [{ quien: "Marisol Ejemplo", rol: "Product Owner", texto: "Falta indicar qué pantalla afecta cada ítem. ¿Puedes ajustarlo?" }],
      }
    return p
  })
}

export const CanalProvider = ({ children }: { children: ReactNode }) => {
  const [params] = useSearchParams()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const rolParam = params.get("rol")
  const rolId: RolUrl = rolParam === "dev" || rolParam === "sm" ? rolParam : "po"
  const persona = PERSONAS[rolId]
  const seccionParam = params.get("seccion") as Seccion | null
  const seccion: Seccion = seccionParam && SECCIONES.includes(seccionParam) ? seccionParam : "publicaciones"

  const [publicaciones, setPublicaciones] = useState(publicacionesIniciales)
  const [abiertaId, setAbiertaId] = useState<string | null>(params.get("publicacion"))
  const [avisos, setAvisos] = useState<Aviso[]>([])
  const tituloRef = useRef<HTMLHeadingElement>(null)
  const [navegaciones, setNavegaciones] = useState(0)

  const pendientesDeMi = publicaciones.filter((p) => p.estado === "pend" && puedeDecidir(p, persona)).length

  const avisar = useCallback((titulo: string, color: Aviso["color"] = "success") => {
    setAvisos((a) => [...a.slice(-1), { id: Date.now() + Math.random(), titulo, color }])
  }, [])
  const quitarAviso = useCallback((id: number) => setAvisos((a) => a.filter((x) => x.id !== id)), [])

  const hrefDe = useCallback(
    (cambios: Record<string, string | null>) => {
      const q = new URLSearchParams(params)
      q.delete("publicacion")
      for (const [k, v] of Object.entries(cambios)) {
        if (v === null) q.delete(k)
        else q.set(k, v)
      }
      return `${pathname}?${q.toString()}`
    },
    [params, pathname],
  )
  const hrefSeccion = useCallback((s: Seccion) => hrefDe({ seccion: s }), [hrefDe])

  // Tras elegir una sección, el foco termina en el título de la página (espera a que se cierre el menú móvil).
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
    return () => {
      cancelado = true
    }
  }, [navegaciones])

  const cambiar = (id: string, cambios: Partial<Publicacion>) => setPublicaciones((ps) => ps.map((p) => (p.id === id ? { ...p, ...cambios } : p)))
  const quien = `${persona.nombre} (${NOMBRE_ROL[persona.rol]})`
  const titulo = (id: string) => publicaciones.find((p) => p.id === id)?.titulo ?? ""

  const valor: Ctx = {
    rolId,
    persona,
    seccion,
    publicaciones,
    pendientesDeMi,
    abiertaId,
    abrir: setAbiertaId,
    cerrar: () => setAbiertaId(null),
    aprobar: (id) => {
      cambiar(id, { estado: "ok", por: quien })
      avisar(`Aprobaste «${titulo(id)}»`)
    },
    pedirCambios: (id) => {
      cambiar(id, { estado: "camb", por: quien })
      avisar(`Pediste cambios en «${titulo(id)}»`, "warning")
    },
    avisos,
    avisar,
    quitarAviso,
    hrefSeccion,
    setRol: (r) => navigate(hrefDe({ rol: r }), { replace: true }),
    tituloRef,
  }

  // Los enlaces de la barra apuntan a "?…" de esta misma pantalla: se navega sin recargar para no perder el estado simulado.
  const alClic = useMemo(
    () => (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as HTMLElement).closest?.("a[href]")
      const h = a?.getAttribute("href")
      if (!a || !h || !h.startsWith(pathname + "?")) return
      e.preventDefault()
      navigate(h)
      setNavegaciones((n) => n + 1)
    },
    [pathname, navigate],
  )

  return (
    <Contexto.Provider value={valor}>
      <div onClickCapture={alClic} className="contents">
        {children}
      </div>
    </Contexto.Provider>
  )
}
