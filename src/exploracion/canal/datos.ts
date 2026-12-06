/*
 * EXPLORACIÓN (no es una página del sitio). Arma las publicaciones del canal a partir de src/data/.
 * No se copia ni se reescribe ningún texto de la tesis: solo se combinan FLUJO, GUIAS y PRACTICAS.
 * Los nombres de personas y las respuestas simuladas son inventados.
 */
import { FLUJO } from "@/data/agentes"
import { GUIAS } from "@/data/roles"
import { PRACTICAS, ROLES, type Rol } from "@/data/practicas"

export type Estado = "pend" | "ok" | "camb"
export type SprintId = "s4" | "s3"

export interface Respuesta {
  quien: string
  rol: string
  texto: string
}

export interface Publicacion {
  id: string
  paso: number
  titulo: string
  item: string | null
  momento: string
  autor: Rol
  autores: Rol[]
  recibe: string
  entrega: string
  decide: string
  decidenRoles: Rol[]
  casoTitulo: string | null
  lineas: string[]
  practicas: string[]
  estado: Estado
  por: string | null
  respuestas: Respuesta[]
}

export const NOMBRE_ROL: Record<Rol, string> = Object.fromEntries(ROLES.map((r) => [r.id, r.nombre])) as Record<Rol, string>
export const INICIALES_ROL: Record<Rol, string> = { PO: "PO", Developers: "DV", SM: "SM" }
export const NOMBRE_AGENTE: Record<Rol, string> = { PO: "Agente PO", Developers: "Agente Developers", SM: "Agente SM" }

const SLUG_ROL: Record<string, Rol> = { "product-owner": "PO", developers: "Developers", "scrum-master": "SM" }
const CASO = Object.fromEntries(GUIAS.map((g) => [SLUG_ROL[g.slug], g.ejemplo])) as Record<Rol, (typeof GUIAS)[number]["ejemplo"]>

// ORGANIZACIÓN DE LA EXPLORACIÓN, NO ES CONTENIDO DEL MARCO: en qué momento del Sprint cae cada paso del FLUJO,
// qué elementos de Scrum le corresponden y qué líneas del caso trabajado se muestran en cada publicación.
// Es el mismo mapeo que usó el prototipo HTML; la autora debe aprobarlo o corregirlo. Los textos sí vienen de src/data/.
const MOMENTO = ["Antes del primer Sprint", "Refinamiento", "Refinamiento", "Sprint Planning", "Sprint Planning", "Construcción", "Verificación", "Daily", "Antes del Review", "Sprint Review", "Retrospectiva", "Siguiente Sprint"]
const ELEM = [["Definition of Done"], ["Product Backlog"], ["Product Backlog"], ["Sprint Planning"], ["Sprint Planning", "Sprint Backlog"], ["Sprint Backlog"], ["Incremento"], ["Daily Scrum"], ["Definition of Done"], ["Sprint Review"], ["Retrospectiva"], []]
const CASOPASO: Record<number, [Rol, number[]]> = { 1: ["PO", [0, 1, 2, 3]], 4: ["Developers", [0]], 5: ["Developers", [1, 3]], 6: ["Developers", [2]], 8: ["Developers", [4]], 9: ["SM", [0]], 10: ["SM", [1, 2]] }

function rolesDe(txt: string): Rol[] {
  if (/Todos|Equipo|equipo|Scrum Team/.test(txt)) return ["PO", "Developers", "SM"]
  const r: Rol[] = []
  if (/\bPO\b/.test(txt)) r.push("PO")
  if (/Developers/.test(txt)) r.push("Developers")
  if (/\bSM\b/.test(txt)) r.push("SM")
  return r
}

export function iniciales(p: Publicacion) {
  if (p.autores.length === 3) return "EQ"
  if (p.autores.length > 1) return p.autores.map((r) => INICIALES_ROL[r][0]).join("")
  return INICIALES_ROL[p.autor]
}

export function nombreAutores(p: Publicacion) {
  if (p.autores.length === 3) return "Los tres agentes"
  return p.autores.map((r) => NOMBRE_AGENTE[r]).join(" y ")
}

export function armarPublicaciones(): Publicacion[] {
  return FLUJO.map((f, i) => {
    const autores = rolesDe(f.agente)
    const autor = autores[0] ?? "SM"
    const cp = CASOPASO[i]
    const caso = cp ? CASO[cp[0]] : null
    const lineas = cp && caso ? cp[1].map((k) => caso.despues[k]).filter(Boolean) : []
    const ids = new Set<string>()
    lineas.join(" ").replace(/P\d\d/g, (m) => (ids.add(m), m))
    PRACTICAS.filter((p) => ELEM[i].includes(p.elemento) && autores.includes(p.rol)).forEach((p) => ids.add(p.id))
    const decidenRoles = rolesDe(f.decide)
    return {
      id: "s" + i,
      paso: f.paso,
      titulo: f.entrega,
      item: caso ? caso.titulo : null,
      momento: MOMENTO[i],
      autor,
      autores,
      recibe: f.recibe,
      entrega: f.entrega,
      decide: f.decide,
      decidenRoles: decidenRoles.length ? decidenRoles : autores,
      casoTitulo: caso ? caso.titulo : null,
      lineas,
      practicas: [...ids].filter((x) => PRACTICAS.some((p) => p.id === x)).sort(),
      estado: "pend" as Estado,
      por: null,
      respuestas: [],
    }
  })
}

export const sprintsIniciales = (): Record<SprintId, Publicacion[]> => ({
  s4: armarPublicaciones(),
  s3: armarPublicaciones().map((p) => ({ ...p, estado: "ok" as Estado, por: "Equipo (Sprint cerrado)" })),
})

/** Agrupa publicaciones consecutivas por momento del Sprint. */
export function agruparPorMomento(ps: Publicacion[]) {
  const grupos: { momento: string; items: Publicacion[] }[] = []
  for (const p of ps) {
    const ult = grupos[grupos.length - 1]
    if (ult && ult.momento === p.momento) ult.items.push(p)
    else grupos.push({ momento: p.momento, items: [p] })
  }
  return grupos
}

export const puedeDecidir = (p: Publicacion, persona: { rol: Rol } | null) => !!persona && p.decidenRoles.includes(persona.rol)
