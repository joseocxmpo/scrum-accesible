import { useId, type ReactNode } from "react"

// Contenido tomado de marco/agentes/diseno_agentes_v0.1.md ("Reglas comunes" y "Flujo de un
// Sprint completo") y de propuestas_skills/ (repo de la tesis). El modelo "Sonnet" es una
// propuesta pendiente de decisión de la autora.

type TipoCaja = "persona" | "agente" | "skill" | "salida"

interface Columna {
  rol: string
  persona: string
  agente: string
  skill: string
  salida: string[]
  salidaTexto: string
}

export const COLUMNAS: Columna[] = [
  {
    rol: "Product Owner",
    persona: "pide y aprueba",
    agente: "Agente PO",
    skill: "historia-accesible",
    salida: ["Historia accesible", "que se pega en Jira"],
    salidaTexto: "historia accesible que se pega en Jira",
  },
  {
    rol: "Developers",
    persona: "construyen y verifican",
    agente: "Agente Developers",
    skill: "verificacion-accesibilidad",
    salida: ["Registro de verificación", "con herramienta y", "revisión humana"],
    salidaTexto: "registro de verificación con herramienta y revisión humana",
  },
  {
    rol: "Scrum Master",
    persona: "facilita la mejora",
    agente: "Agente SM",
    skill: "dod-retro-accesible",
    salida: ["Acción de mejora que", "decide el Scrum Team"],
    salidaTexto: "acción de mejora que decide el Scrum Team",
  },
]

export const MODELO = "Sonnet (propuesta)"
const TRASPASOS = [["historia"], ["registros", "C4"]]
const RETORNO = "Siguiente Sprint: la acción de mejora vuelve al PO"
const FRANJA = "Registro del piloto: cada agente anota decisiones y minutos (costo de adopción)"

export const ETIQUETA_TIPO: Record<TipoCaja, string> = {
  persona: "Persona",
  agente: "Agente",
  skill: "Skill",
  salida: "Salida",
}

/** Líneas de cada caja: la primera es siempre el tipo, para no depender del color. */
function lineas(c: Columna, tipo: TipoCaja): string[] {
  switch (tipo) {
    case "persona":
      return [c.rol, c.persona]
    case "agente":
      return [c.agente, MODELO]
    case "skill":
      return [c.skill]
    case "salida":
      return c.salida
  }
}

const FONDO: Record<TipoCaja, string> = {
  persona: "bg-secondary",
  agente: "bg-primary",
  skill: "bg-background",
  salida: "bg-muted",
}

const TIPOS: TipoCaja[] = ["persona", "agente", "skill", "salida"]
const ALTO_LINEA = 20
const altoCaja = (n: number) => 16 + ALTO_LINEA * (n + 1)
// Alto por fila: el máximo de las tres columnas.
const ALTOS = TIPOS.map((t) => altoCaja(Math.max(...COLUMNAS.map((c) => lineas(c, t).length))))

/**
 * Texto en HTML dentro del SVG (foreignObject) con fondo explícito: así las herramientas
 * automatizadas pueden calcular el contraste, que con texto SVG sobre un rect no pueden.
 */
function Etiqueta({ x, y, ancho, alto, fondo, className, children }: { x: number; y: number; ancho: number; alto: number; fondo: string; className?: string; children: ReactNode }) {
  return (
    <foreignObject x={x} y={y} width={ancho} height={alto}>
      <div className={`flex h-full w-full flex-col items-center justify-center text-center leading-[20px] ${fondo} ${className ?? ""}`}>
        {children}
      </div>
    </foreignObject>
  )
}

function Caja({ x, y, ancho, alto, tipo, texto }: { x: number; y: number; ancho: number; alto: number; tipo: TipoCaja; texto: string[] }) {
  const colorTexto = tipo === "agente" ? "text-primary-foreground" : "text-foreground"
  return (
    <g>
      {tipo === "persona" && (
        <rect x={x} y={y} width={ancho} height={alto} rx={18} className="fill-secondary stroke-foreground" strokeWidth={1.5} />
      )}
      {tipo === "agente" && (
        <rect x={x} y={y} width={ancho} height={alto} rx={4} className="fill-primary stroke-foreground" strokeWidth={2} />
      )}
      {tipo === "skill" && (
        <rect x={x} y={y} width={ancho} height={alto} rx={4} className="fill-background stroke-foreground" strokeWidth={1.5} strokeDasharray="7 4" />
      )}
      {tipo === "salida" && (
        <>
          <rect x={x} y={y} width={ancho} height={alto} className="fill-muted stroke-foreground" strokeWidth={1.5} />
          <rect x={x + 4} y={y + 4} width={ancho - 8} height={alto - 8} className="fill-none stroke-foreground" strokeWidth={1} />
        </>
      )}
      <Etiqueta x={x + 6} y={y + 6} ancho={ancho - 12} alto={alto - 12} fondo={FONDO[tipo]} className={colorTexto}>
        <span className="text-[12px] font-semibold tracking-[0.06em] uppercase">{ETIQUETA_TIPO[tipo]}</span>
        {texto.map((l, i) => (
          <span
            key={l}
            className={`${tipo === "skill" ? "font-mono text-[14px]" : "text-[15px]"} ${i === 0 && (tipo === "persona" || tipo === "agente") ? "font-bold" : ""}`}
          >
            {l}
          </span>
        ))}
      </Etiqueta>
    </g>
  )
}

function Flecha({ d, marcador, discontinua }: { d: string; marcador: string; discontinua?: boolean }) {
  return (
    <path d={d} className="fill-none stroke-foreground" strokeWidth={2} strokeDasharray={discontinua ? "6 4" : undefined} markerEnd={`url(#${marcador})`} />
  )
}

function Marcador({ id }: { id: string }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX={9} refY={5} markerWidth={8} markerHeight={8} orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" className="fill-foreground" />
    </marker>
  )
}

const TITULO = "Cómo se usan los tres agentes en un Sprint"
const DESC =
  "Tres columnas, una por rol. Product Owner: la persona pide y aprueba; el Agente PO (modelo propuesto: Sonnet) usa la skill historia-accesible y entrega una historia accesible que se pega en Jira. " +
  "Developers: las personas construyen y verifican; el Agente Developers (Sonnet, propuesta) usa la skill verificacion-accesibilidad y entrega un registro de verificación con herramienta y revisión humana. " +
  "Scrum Master: la persona facilita la mejora; el Agente SM (Sonnet, propuesta) usa la skill dod-retro-accesible y entrega una acción de mejora que decide el Scrum Team. " +
  "Traspasos: la historia pasa del Agente PO al Agente Developers; los registros C4 pasan del Agente Developers al Agente SM. " +
  "Retorno: en el siguiente Sprint la acción de mejora vuelve al Product Owner. " +
  "Franja inferior: registro del piloto, cada agente anota decisiones y minutos (costo de adopción)."

/** Versión horizontal: tres columnas lado a lado (pantallas anchas). */
function DiagramaHorizontal() {
  const uid = useId().replace(/:/g, "")
  const m = `flecha-h-${uid}`
  const ANCHO = 260
  const HUECO = 70
  const X0 = 34
  const GAP_V = 40
  const xs = COLUMNAS.map((_, i) => X0 + i * (ANCHO + HUECO))
  const ys: number[] = []
  let y = 20
  for (const a of ALTOS) {
    ys.push(y)
    y += a + GAP_V
  }
  const finSalida = ys[3] + ALTOS[3]
  const yRetorno = finSalida + 32
  const yFranja = yRetorno + 44
  const altoTotal = yFranja + 52 + 16
  const anchoTotal = X0 + 3 * ANCHO + 2 * HUECO + 16
  const yAgente = ys[1] + ALTOS[1] / 2 + 10
  const xSM = xs[2] + ANCHO / 2
  const yPersonaPO = ys[0] + ALTOS[0] / 2

  return (
    <svg
      role="img"
      aria-labelledby={`t-h-${uid} d-h-${uid}`}
      viewBox={`0 0 ${anchoTotal} ${altoTotal}`}
      className="h-auto w-full"
      fontFamily="inherit"
    >
      <title id={`t-h-${uid}`}>{TITULO}</title>
      <desc id={`d-h-${uid}`}>{DESC}</desc>
      <defs>
        <Marcador id={m} />
      </defs>
      {COLUMNAS.map((c, i) =>
        TIPOS.map((t, r) => (
          <Caja key={`${c.rol}-${t}`} x={xs[i]} y={ys[r]} ancho={ANCHO} alto={ALTOS[r]} tipo={t} texto={lineas(c, t)} />
        )),
      )}
      {/* Flechas verticales dentro de cada columna */}
      {COLUMNAS.map((c, i) =>
        [0, 1, 2].map((r) => (
          <Flecha key={`${c.rol}-v${r}`} marcador={m} d={`M${xs[i] + ANCHO / 2},${ys[r] + ALTOS[r]} V${ys[r + 1] - 2}`} />
        )),
      )}
      {/* Traspasos entre agentes */}
      {[0, 1].map((i) => {
        const x1 = xs[i] + ANCHO
        const x2 = xs[i + 1]
        const et = TRASPASOS[i]
        return (
          <g key={`tr-${i}`}>
            <Flecha marcador={m} d={`M${x1},${yAgente} H${x2 - 2}`} />
            <Etiqueta x={x1 + 3} y={yAgente - 12 - et.length * 16} ancho={x2 - x1 - 6} alto={et.length * 16 + 4} fondo="bg-background" className="text-[13px] leading-[16px] font-semibold text-foreground">
              {et.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </Etiqueta>
          </g>
        )
      })}
      {/* Retorno: de la salida del SM al Product Owner */}
      <Flecha
        discontinua
        marcador={m}
        d={`M${xSM},${finSalida} V${yRetorno} H14 V${yPersonaPO} H${xs[0] - 2}`}
      />
      <Etiqueta x={X0} y={yRetorno + 6} ancho={anchoTotal - X0 - 16} alto={24} fondo="bg-background" className="text-[14px] font-semibold text-foreground">
        {RETORNO}
      </Etiqueta>
      {/* Franja inferior */}
      <rect x={X0} y={yFranja} width={anchoTotal - X0 - 16} height={52} rx={6} className="fill-secondary stroke-foreground" strokeWidth={1} />
      <Etiqueta x={X0 + 4} y={yFranja + 4} ancho={anchoTotal - X0 - 24} alto={44} fondo="bg-secondary" className="text-[15px] text-secondary-foreground">
        {FRANJA}
      </Etiqueta>
    </svg>
  )
}

/** Versión vertical: las tres columnas apiladas (pantallas angostas). */
function DiagramaVertical() {
  const uid = useId().replace(/:/g, "")
  const m = `flecha-v-${uid}`
  const ANCHO_TOTAL = 340
  const X = 40
  const ANCHO = 240
  const GAP_V = 28
  const GAP_COL = 56
  const cx = X + ANCHO / 2
  const pos: number[][] = []
  let y = 16
  COLUMNAS.forEach((_, i) => {
    const fila: number[] = []
    ALTOS.forEach((a) => {
      fila.push(y)
      y += a + GAP_V
    })
    pos.push(fila)
    y += i < COLUMNAS.length - 1 ? GAP_COL - GAP_V : 0
  })
  const finSalida = pos[2][3] + ALTOS[3]
  const yRetorno = finSalida + 24
  const retornoLineas = ["Siguiente Sprint: la acción", "de mejora vuelve al PO"]
  const franjaLineas = ["Registro del piloto: cada agente", "anota decisiones y minutos", "(costo de adopción)"]
  const yFranja = yRetorno + 60
  const altoFranja = 20 + franjaLineas.length * 20
  const altoTotal = yFranja + altoFranja + 12
  const xCarril = 312

  return (
    <svg
      role="img"
      aria-labelledby={`t-v-${uid} d-v-${uid}`}
      viewBox={`0 0 ${ANCHO_TOTAL} ${altoTotal}`}
      className="mx-auto h-auto w-full max-w-md"
      fontFamily="inherit"
    >
      <title id={`t-v-${uid}`}>{TITULO}</title>
      <desc id={`d-v-${uid}`}>{DESC}</desc>
      <defs>
        <Marcador id={m} />
      </defs>
      {COLUMNAS.map((c, i) =>
        TIPOS.map((t, r) => (
          <Caja key={`${c.rol}-${t}`} x={X} y={pos[i][r]} ancho={ANCHO} alto={ALTOS[r]} tipo={t} texto={lineas(c, t)} />
        )),
      )}
      {COLUMNAS.map((c, i) =>
        [0, 1, 2].map((r) => (
          <Flecha key={`${c.rol}-v${r}`} marcador={m} d={`M${cx},${pos[i][r] + ALTOS[r]} V${pos[i][r + 1] - 2}`} />
        )),
      )}
      {/* Traspasos por el carril derecho */}
      {[0, 1].map((i) => {
        const y1 = pos[i][1] + ALTOS[1] / 2
        const y2 = pos[i + 1][1] + ALTOS[1] / 2
        const yEt = pos[i][3] + ALTOS[3] + (GAP_COL + 4) / 2
        return (
          <g key={`tr-${i}`}>
            <Flecha marcador={m} d={`M${X + ANCHO},${y1} H${xCarril} V${y2} H${X + ANCHO + 2}`} />
            <Etiqueta x={X} y={yEt - 15} ancho={xCarril - 8 - X} alto={20} fondo="bg-background" className="items-end! text-[13px] font-semibold text-foreground">
              {`traspaso: ${TRASPASOS[i].join(" ")}`}
            </Etiqueta>
          </g>
        )
      })}
      {/* Retorno por el carril izquierdo */}
      <Flecha
        discontinua
        marcador={m}
        d={`M${cx},${finSalida} V${yRetorno} H14 V${pos[0][0] + ALTOS[0] / 2} H${X - 2}`}
      />
      <Etiqueta x={X} y={yRetorno + 6} ancho={ANCHO} alto={42} fondo="bg-background" className="text-[14px] font-semibold text-foreground">
        {retornoLineas.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </Etiqueta>
      <rect x={X} y={yFranja} width={ANCHO} height={altoFranja} rx={6} className="fill-secondary stroke-foreground" strokeWidth={1} />
      <Etiqueta x={X + 4} y={yFranja + 4} ancho={ANCHO - 8} alto={altoFranja - 8} fondo="bg-secondary" className="text-[14px] text-secondary-foreground">
        {franjaLineas.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </Etiqueta>
    </svg>
  )
}

/** Muestra de cada tipo de caja para la leyenda (decorativa: el texto de la leyenda la explica). */
function Muestra({ tipo }: { tipo: TipoCaja }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 44 28" className="h-7 w-11 shrink-0">
      {tipo === "persona" && <rect x={1} y={1} width={42} height={26} rx={10} className="fill-secondary stroke-foreground" strokeWidth={1.5} />}
      {tipo === "agente" && <rect x={1} y={1} width={42} height={26} rx={3} className="fill-primary stroke-foreground" strokeWidth={2} />}
      {tipo === "skill" && <rect x={1} y={1} width={42} height={26} rx={3} className="fill-background stroke-foreground" strokeWidth={1.5} strokeDasharray="5 3" />}
      {tipo === "salida" && (
        <>
          <rect x={1} y={1} width={42} height={26} className="fill-muted stroke-foreground" strokeWidth={1.5} />
          <rect x={4} y={4} width={36} height={20} className="fill-none stroke-foreground" strokeWidth={1} />
        </>
      )}
    </svg>
  )
}

const LEYENDA: { tipo: TipoCaja; texto: string }[] = [
  { tipo: "persona", texto: "Persona (rol de Scrum): esquinas muy redondeadas, borde continuo." },
  { tipo: "agente", texto: "Agente de Claude Code: caja rellena, borde grueso." },
  { tipo: "skill", texto: "Skill que usa el agente: borde discontinuo, nombre en letra monoespaciada." },
  { tipo: "salida", texto: "Salida (texto para pegar o registrar): doble borde." },
]

export function DiagramaUso() {
  return (
    <figure aria-labelledby="diagrama-pie">
      {/* Una sola versión visible a la vez; la oculta no llega a los lectores de pantalla. */}
      <div className="hidden lg:block">
        <DiagramaHorizontal />
      </div>
      <div className="lg:hidden">
        <DiagramaVertical />
      </div>
      <figcaption id="diagrama-pie" className="mt-3 text-sm">
        Figura. Tres roles, tres agentes y sus traspasos en un Sprint. Cada caja dice su tipo en
        la primera línea; la leyenda y la descripción larga están debajo.
      </figcaption>
      <h3 className="mt-6 text-lg font-semibold">Leyenda</h3>
      <ul className="mt-2 space-y-2">
        {LEYENDA.map((l) => (
          <li key={l.tipo} className="flex items-center gap-3">
            <Muestra tipo={l.tipo} />
            <span>{l.texto}</span>
          </li>
        ))}
        <li className="flex items-center gap-3">
          <svg aria-hidden="true" focusable="false" viewBox="0 0 44 28" className="h-7 w-11 shrink-0">
            <path d="M2,14 H40" className="stroke-foreground" strokeWidth={2} />
          </svg>
          <span>Flecha continua: paso o traspaso dentro del mismo Sprint.</span>
        </li>
        <li className="flex items-center gap-3">
          <svg aria-hidden="true" focusable="false" viewBox="0 0 44 28" className="h-7 w-11 shrink-0">
            <path d="M2,14 H40" className="stroke-foreground" strokeWidth={2} strokeDasharray="6 4" />
          </svg>
          <span>Flecha discontinua: retorno al siguiente Sprint.</span>
        </li>
      </ul>
    </figure>
  )
}
