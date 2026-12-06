/*
 * Barra lateral plana, armada con las piezas de la librería: LogoSitio, NavList, NavAccountCard y MobileNavigationHeader.
 * En escritorio es fija a la izquierda (272 px); en móvil se vuelve un menú que se abre desde el encabezado.
 * La tarjeta de cuenta cambia el rol simulado (una cuenta por rol) y el tema (acciones Claro, Oscuro y Sistema).
 */
import { BookOpen01, CheckDone01, MessageSquare01, Monitor01, Moon01, Rocket01, Sun, Users01 } from "@untitledui/icons"
import { LogoSitio } from "@/components/ui/untitled/logo-sitio"
import { MobileNavigationHeader } from "@/components/ui/untitled/mobile-header"
import { NavAccountCard, type NavAccountAction, type NavAccountType } from "@/components/ui/untitled/nav-account-card"
import type { NavItemType } from "@/components/ui/untitled/nav-config"
import { NavList } from "@/components/ui/untitled/nav-list"
import { useTema } from "@/lib/tema"
import { NOMBRE_ROL } from "./datos"
import { PERSONAS, useCanal, type RolUrl } from "./estado"

const INICIALES: Record<RolUrl, string> = { po: "ME", dev: "TE", sm: "LE" }

const cuentas: NavAccountType[] = (Object.keys(PERSONAS) as RolUrl[]).map((id) => ({
  id,
  nombre: PERSONAS[id].nombre,
  detalle: NOMBRE_ROL[PERSONAS[id].rol],
  iniciales: INICIALES[id],
  estado: "online",
}))

const Contenido = () => {
  const { seccion, hrefSeccion, pendientesDeMi, rolId, setRol } = useCanal()
  const { setTema } = useTema()
  const items: NavItemType[] = [
    { label: "Pendientes", href: hrefSeccion("pendientes"), icon: CheckDone01, badge: pendientesDeMi > 0 ? pendientesDeMi : undefined },
    { label: "Publicaciones", href: hrefSeccion("publicaciones"), icon: MessageSquare01 },
    { label: "Sprints", href: hrefSeccion("sprints"), icon: Rocket01 },
    { label: "Marco", href: hrefSeccion("marco"), icon: BookOpen01 },
    { label: "Agentes", href: hrefSeccion("agentes"), icon: Users01 },
  ]
  const acciones: NavAccountAction[] = [
    { id: "claro", label: "Tema claro", icon: Sun, onAction: () => setTema("claro") },
    { id: "oscuro", label: "Tema oscuro", icon: Moon01, onAction: () => setTema("oscuro") },
    { id: "sistema", label: "Tema del sistema", icon: Monitor01, onAction: () => setTema("sistema") },
  ]
  return (
    <aside aria-label="Barra lateral" className="flex h-full w-full max-w-full flex-col overflow-y-auto bg-(color:--color-bg-primary) pt-5 lg:w-68">
      <div className="px-5">
        <LogoSitio className="h-6" />
      </div>
      <nav aria-label="Secciones" className="flex-1">
        <NavList activeUrl={hrefSeccion(seccion)} items={items} />
      </nav>
      <div className="px-4 py-4 lg:py-5">
        <NavAccountCard items={cuentas} selectedId={rolId} onSelect={(id) => setRol(id as RolUrl)} acciones={acciones} />
      </div>
    </aside>
  )
}

export const BarraLateral = () => {
  const { seccion } = useCanal()
  return (
    <>
      <MobileNavigationHeader key={seccion}>
        <Contenido />
      </MobileNavigationHeader>
      <div className="hidden shrink-0 border-r border-secondary lg:flex">
        <Contenido />
      </div>
    </>
  )
}
