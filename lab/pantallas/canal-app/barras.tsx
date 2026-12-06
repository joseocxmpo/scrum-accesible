/*
 * Barras laterales de las tres versiones, armadas con las piezas de la librería (NavItemBase, NavButton, NavAccountCard,
 * LogoSitio, MobileNavigationHeader). Se arman aquí y no con las composiciones completas porque estas no admiten
 * (1) la persona simulada en la tarjeta de cuenta (A y C), ni (2) un segundo nivel que no dependa de pasar el puntero (B):
 * pedir al curador props para eso y volver a las composiciones. Los enlaces son "?…" de la misma pantalla.
 */
import type { ReactNode } from "react"
import { AriaDialogTrigger, AriaPopover, AriaButton } from "./aria"
import { Archive, BookOpen01, CheckDone01, CheckSquare, MessageChatCircle, Settings01, Users01 } from "@untitledui/icons"
import { Avatar } from "@/components/ui/untitled/avatar"
import { Badge } from "@/components/ui/untitled/badge"
import { LogoSitio, LogoSitioMinimo } from "@/components/ui/untitled/logo-sitio"
import { MobileNavigationHeader } from "@/components/ui/untitled/mobile-header"
import { NavAccountCard, NavAccountMenu, type NavAccountType } from "@/components/ui/untitled/nav-account-card"
import { NavButton } from "@/components/ui/untitled/nav-button"
import { NavItemBase } from "@/components/ui/untitled/nav-item"
import { ELEMENTOS, PRACTICAS } from "@/data/practicas"
import { NOMBRE_ROL, agruparPorMomento } from "../canal/datos"
import { useCanal } from "./contexto"

const Grupo = ({ etiqueta, children }: { etiqueta: string; children: ReactNode }) => (
  <li>
    <div className="px-5 pb-1">
      <h2 className="text-xs font-bold text-quaternary uppercase">{etiqueta}</h2>
    </div>
    <ul className="m-0 list-none px-4 pb-5">{children}</ul>
  </li>
)

const Fila = ({ href, actual, icon, badge, children }: { href: string; actual: boolean; icon?: typeof Users01; badge?: ReactNode; children: ReactNode }) => (
  <li className="py-0.25">
    <NavItemBase type="link" href={href} current={actual} icon={icon} badge={badge}>
      {children}
    </NavItemBase>
  </li>
)

/** Sprint actual (con sus hilos por momento) y Sprint cerrado. Es la lista de A y el segundo nivel de B. */
const GruposCanal = () => {
  const c = useCanal()
  const { href, hrefActual, persona, pendientes } = c
  const momentos = agruparPorMomento(c.sprints.s4)
  return (
    <>
      <Grupo etiqueta="Sprint 4 · en curso">
        <Fila href={href({ vista: "s4" })} actual={hrefActual === href({ vista: "s4" })} icon={MessageChatCircle}>Todo el Sprint</Fila>
        {persona && (
          <Fila
            href={href({ vista: "s4", filtro: "pendiente" })}
            actual={hrefActual === href({ vista: "s4", filtro: "pendiente" })}
            icon={CheckDone01}
            badge={pendientes > 0 ? <Badge className="ml-3" size="sm" color="brand">{pendientes}</Badge> : undefined}
          >
            Pendiente de ti
          </Fila>
        )}
      </Grupo>
      {/* Los momentos son organización propia de la exploración, pendiente de validar en la tesis. */}
      {momentos.map((g) => (
        <Grupo key={g.momento} etiqueta={g.momento}>
          {g.items.map((p) => {
            const h = href({ vista: "s4", hilo: p.id })
            return <Fila key={p.id} href={h} actual={hrefActual === h}>{p.titulo}</Fila>
          })}
        </Grupo>
      ))}
      <Grupo etiqueta="Sprints anteriores">
        <Fila href={href({ vista: "s3" })} actual={hrefActual === href({ vista: "s3" })} icon={Archive} badge={<Badge className="ml-3" size="sm" color="gray">Cerrado</Badge>}>
          Sprint 3
        </Fila>
      </Grupo>
    </>
  )
}

const GruposReferencia = () => {
  const { href, hrefActual } = useCanal()
  const fila = (vista: "marco" | "agentes" | "reglas", texto: string, icono: typeof Users01) => (
    <Fila key={vista} href={href({ vista })} actual={hrefActual === href({ vista })} icon={icono}>{texto}</Fila>
  )
  return (
    <Grupo etiqueta="Referencia">
      {fila("marco", "El marco", BookOpen01)}
      {fila("agentes", "Los agentes", Users01)}
      {fila("reglas", "Reglas", CheckSquare)}
    </Grupo>
  )
}

export const cuentaDe = (persona: ReturnType<typeof useCanal>["persona"]): NavAccountType[] => [
  persona
    ? { id: "yo", name: persona.nombre, email: NOMBRE_ROL[persona.rol], initials: persona.nombre.slice(0, 1) + "E", status: "online" }
    : { id: "yo", name: "Visitante", email: "Demo sin cuenta", initials: "VI", status: "offline" },
]

const TarjetaCuenta = () => {
  const { persona } = useCanal()
  return <NavAccountCard selectedAccountId="yo" items={cuentaDe(persona)} />
}

/* ---------- A: secciones con subtítulos ---------- */
const AsideA = ({ movil }: { movil?: boolean }) => (
  <aside
    aria-label="Barra lateral"
    className={`flex h-full w-full flex-col bg-(color:--color-bg-primary) pt-4 ${movil ? "max-w-full overflow-auto" : "lg:w-69 lg:rounded-xl lg:shadow-xs lg:ring-1 lg:ring-secondary lg:ring-inset"}`}
  >
    <div className="px-4 lg:pl-5">
      <LogoSitio className="h-6" />
    </div>
    <nav aria-label="Canal del equipo" className="mt-6 min-h-0 flex-1 overflow-y-auto md:mt-5">
      <ul className="m-0 list-none p-0">
        <GruposCanal />
        <GruposReferencia />
      </ul>
    </nav>
    <div className="px-2 py-4 lg:px-4">
      <TarjetaCuenta />
    </div>
  </aside>
)

export const BarraA = () => {
  const { hrefActual } = useCanal()
  return (
    <>
      <MobileNavigationHeader key={hrefActual}><AsideA movil /></MobileNavigationHeader>
      <div className="hidden shrink-0 lg:flex lg:py-1 lg:pl-1"><AsideA /></div>
    </>
  )
}

/* ---------- B: riel de íconos + segundo nivel ---------- */
type Seccion = "canal" | "marco" | "agentes" | "ajustes"
const seccionDe = (v: string): Seccion => (v === "s4" || v === "s3" ? "canal" : v === "marco" ? "marco" : v === "ajustes" ? "ajustes" : "agentes")

const SegundoNivel = ({ seccion }: { seccion: Seccion }) => {
  const { href, hrefActual, elemento } = useCanal()
  if (seccion === "canal") return <ul className="m-0 list-none p-0 pt-2"><GruposCanal /></ul>
  if (seccion === "marco") {
    const elementos = ELEMENTOS.filter((e) => PRACTICAS.some((p) => p.elemento === e.id))
    return (
      <ul className="m-0 list-none p-0 px-4 pt-2">
        <Fila href={href({ vista: "marco" })} actual={hrefActual === href({ vista: "marco" })}>Todos los elementos</Fila>
        {elementos.map((e) => (
          <Fila key={e.id} href={href({ vista: "marco", elemento: e.id })} actual={elemento === e.id}>{e.id}</Fila>
        ))}
      </ul>
    )
  }
  if (seccion === "agentes")
    return (
      <ul className="m-0 list-none p-0 px-4 pt-2">
        <Fila href={href({ vista: "agentes" })} actual={hrefActual === href({ vista: "agentes" })}>Un agente por rol</Fila>
        <Fila href={href({ vista: "reglas" })} actual={hrefActual === href({ vista: "reglas" })}>Reglas que todos respetan</Fila>
      </ul>
    )
  return (
    <ul className="m-0 list-none p-0 px-4 pt-2">
      <Fila href={href({ vista: "ajustes" })} actual={hrefActual === href({ vista: "ajustes" })}>Cuenta simulada</Fila>
    </ul>
  )
}
const TITULO_SECCION: Record<Seccion, string> = { canal: "Canal", marco: "Marco", agentes: "Agentes", ajustes: "Ajustes" }

export const BarraB = () => {
  const { vista, href, hrefActual } = useCanal()
  const seccion = seccionDe(vista)
  const riel = (id: Seccion, icon: typeof Users01, destino: Parameters<typeof href>[0]) => (
    <li key={id}>
      <NavButton current={seccion === id} href={href(destino)} label={TITULO_SECCION[id]} icon={icon} />
    </li>
  )
  return (
    <>
      <MobileNavigationHeader key={hrefActual}>
        <aside aria-label="Barra lateral" className="flex h-full w-full max-w-full flex-col overflow-auto bg-(color:--color-bg-primary) pt-4">
          <div className="px-4"><LogoSitio className="h-6" /></div>
          <nav aria-label="Canal del equipo" className="mt-5 flex-1">
            <ul className="m-0 list-none p-0">
              <GruposCanal />
              <GruposReferencia />
            </ul>
          </nav>
          <div className="px-2 py-4"><TarjetaCuenta /></div>
        </aside>
      </MobileNavigationHeader>
      <div className="hidden shrink-0 border-r border-secondary bg-(color:--color-bg-primary) lg:flex">
        <aside aria-label="Secciones" className="flex w-17 flex-col items-center border-r border-secondary py-5">
          <LogoSitioMinimo className="size-8" />
          <nav aria-label="Secciones de la aplicación" className="mt-6 flex min-h-0 flex-1 flex-col">
            <ul className="m-0 flex h-full list-none flex-col gap-0.5 p-0">
              {riel("canal", MessageChatCircle, { vista: "s4" })}
              {riel("marco", BookOpen01, { vista: "marco" })}
              {riel("agentes", Users01, { vista: "agentes" })}
              <li className="mt-auto">
                <NavButton current={seccion === "ajustes"} href={href({ vista: "ajustes" })} label="Ajustes" icon={Settings01} />
              </li>
            </ul>
          </nav>
        </aside>
        <aside aria-label={`Segundo nivel: ${TITULO_SECCION[seccion]}`} className="flex w-68 flex-col pt-5">
          <h2 className="px-5 text-md font-semibold text-(color:--color-text-primary)">{TITULO_SECCION[seccion]}</h2>
          <nav aria-label={`${TITULO_SECCION[seccion]}: destinos`} className="min-h-0 flex-1 overflow-y-auto">
            <SegundoNivel seccion={seccion} />
          </nav>
          <div className="px-4 py-4"><TarjetaCuenta /></div>
        </aside>
      </div>
    </>
  )
}

/* ---------- C: riel delgado ---------- */
export const BarraC = () => {
  const { vista, href, hrefActual, persona } = useCanal()
  const item = (v: "s4" | "marco" | "agentes" | "reglas", label: string, icon: typeof Users01, actual: boolean) => (
    <li key={v}>
      <NavButton current={actual} href={href({ vista: v })} label={label} icon={icon} />
    </li>
  )
  return (
    <>
      <MobileNavigationHeader key={hrefActual}>
        <aside aria-label="Barra lateral" className="flex h-full w-full max-w-full flex-col overflow-auto bg-(color:--color-bg-primary) pt-4">
          <div className="px-4"><LogoSitio className="h-6" /></div>
          <nav aria-label="Canal del equipo" className="mt-5 flex-1">
            <ul className="m-0 list-none p-0">
              <GruposCanal />
              <GruposReferencia />
            </ul>
          </nav>
          <div className="px-2 py-4"><TarjetaCuenta /></div>
        </aside>
      </MobileNavigationHeader>
      <div className="hidden shrink-0 lg:flex lg:py-1 lg:pl-1">
        <aside aria-label="Barra lateral" className="flex w-16 flex-col items-center rounded-xl bg-(color:--color-bg-primary) py-5 shadow-xs ring-1 ring-secondary ring-inset">
          <LogoSitioMinimo className="size-8" />
          <nav aria-label="Secciones de la aplicación" className="mt-6 flex-1">
            <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
              {item("s4", "Canal", MessageChatCircle, vista === "s4" || vista === "s3" || vista === "ajustes")}
              {item("marco", "Marco", BookOpen01, vista === "marco")}
              {item("agentes", "Agentes", Users01, vista === "agentes")}
              {item("reglas", "Reglas", CheckSquare, vista === "reglas")}
            </ul>
          </nav>
          <AriaDialogTrigger>
            <AriaButton aria-label={`Menú de la cuenta: ${persona?.nombre ?? "visitante"}`} className="rounded-full outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2">
              <Avatar border status={persona ? "online" : "offline"} size="md" alt="" />
            </AriaButton>
            <AriaPopover placement="right bottom" offset={8}>
              <NavAccountMenu selectedAccountId="yo" accounts={cuentaDe(persona)} />
            </AriaPopover>
          </AriaDialogTrigger>
        </aside>
      </div>
    </>
  )
}
