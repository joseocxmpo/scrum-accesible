/*
 * Canal del equipo en formato de listado (back-office): barra lateral fija, encabezado de página, métricas, pestañas y tabla.
 * Rol simulado por URL: ?rol=po|dev|sm (sin parámetro: po). Tema: ?tema=claro|oscuro. Sección: ?seccion=pendientes|publicaciones|sprints|marco|agentes.
 * Todo es simulado: personas inventadas, nada se guarda.
 * La agrupación por momentos del Sprint es organización propia de la exploración, pendiente de validar en la tesis.
 */
import { Notification, NotificationRegion } from "@/components/ui/untitled/propios/notification"
import { BarraLateral } from "./barra-lateral"
import { PanelDetalle } from "./detalle"
import { CanalProvider, useCanal } from "./estado"
import { Lista } from "./lista"
import { Agentes, Marco, Sprints } from "./secciones"

const Principal = () => {
  const { seccion } = useCanal()
  return (
    <div className="min-h-0 min-w-0 flex-1 overflow-y-auto bg-(color:--color-bg-primary)">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 md:px-8">
        {/* La clave reinicia pestañas y filtros al cambiar de sección. */}
        {(seccion === "pendientes" || seccion === "publicaciones") && <Lista key={seccion} seccion={seccion} />}
        {seccion === "sprints" && <Sprints />}
        {seccion === "marco" && <Marco />}
        {seccion === "agentes" && <Agentes />}
      </div>
    </div>
  )
}

const Avisos = () => {
  const { avisos, quitarAviso } = useCanal()
  return (
    <NotificationRegion label="Notificaciones">
      {avisos.map((a) => (
        <Notification key={a.id} color={a.color} title={a.titulo} onClose={() => quitarAviso(a.id)} />
      ))}
    </NotificationRegion>
  )
}

export default function CanalListado() {
  return (
    <CanalProvider>
      <div className="relative ml-[calc(50%-50vw)] flex h-[calc(100dvh-6rem)] min-h-144 w-screen flex-col overflow-hidden border-y border-secondary bg-(color:--color-bg-primary) text-(color:--color-text-primary) lg:flex-row">
        <BarraLateral />
        <Principal />
      </div>
      <PanelDetalle />
      <Avisos />
    </CanalProvider>
  )
}
