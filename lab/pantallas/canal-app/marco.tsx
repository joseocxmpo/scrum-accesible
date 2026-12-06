import type { ReactNode } from "react"
import { CanalProvider } from "./contexto"

/**
 * Marco de aplicación dentro del lab: ocupa todo el ancho de la ventana y el alto bajo la cabecera del lab.
 * No hay elementos con position: fixed, así que la barra lateral vive dentro del marco sin trucos.
 */
export const MarcoCanal = ({ children }: { children: ReactNode }) => (
  <CanalProvider>
    <div
      style={{ marginLeft: "calc(50% - 50vw)" }}
      className="relative flex h-[calc(100dvh-6rem)] min-h-[36rem] w-screen flex-col overflow-hidden border-y border-secondary bg-(color:--color-bg-primary) text-(color:--color-text-primary) lg:flex-row"
    >
      {children}
    </div>
  </CanalProvider>
)
