import { useEffect } from "react"

/** Fija el título del documento para cada página. */
export function useTituloPagina(titulo: string) {
  useEffect(() => {
    document.title = `${titulo} · Scrum Accesible`
  }, [titulo])
}

export const base = import.meta.env.BASE_URL
