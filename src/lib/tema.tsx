import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

export type Tema = "sistema" | "claro" | "oscuro"

const ContextoTema = createContext<{ tema: Tema; setTema: (t: Tema) => void }>({
  tema: "sistema",
  setTema: () => {},
})

function leerTema(): Tema {
  const q = new URLSearchParams(window.location.search).get("tema")
  if (q === "claro" || q === "oscuro") return q
  try {
    const t = localStorage.getItem("tema")
    if (t === "claro" || t === "oscuro" || t === "sistema") return t
  } catch {
    /* sin almacenamiento disponible */
  }
  return "sistema"
}

function aplicar(tema: Tema) {
  const oscuro =
    tema === "oscuro" ||
    (tema === "sistema" && window.matchMedia("(prefers-color-scheme: dark)").matches)
  document.documentElement.classList.toggle("dark", oscuro)
  document.documentElement.style.colorScheme = oscuro ? "dark" : "light"
}

export function ProveedorTema({ children }: { children: ReactNode }) {
  const [tema, setTemaEstado] = useState<Tema>(leerTema)

  useEffect(() => {
    aplicar(tema)
    if (tema !== "sistema") return
    const mq = window.matchMedia("(prefers-color-scheme: dark)")
    const alCambiar = () => aplicar("sistema")
    mq.addEventListener("change", alCambiar)
    return () => mq.removeEventListener("change", alCambiar)
  }, [tema])

  const setTema = (t: Tema) => {
    try {
      localStorage.setItem("tema", t)
    } catch {
      /* sin almacenamiento disponible */
    }
    setTemaEstado(t)
  }

  return <ContextoTema.Provider value={{ tema, setTema }}>{children}</ContextoTema.Provider>
}

// oxlint-disable-next-line react/only-export-components
export function useTema() {
  return useContext(ContextoTema)
}
