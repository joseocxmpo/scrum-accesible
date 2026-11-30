import { useEffect, useRef } from "react"
import { NavLink, Outlet, useLocation } from "react-router-dom"
import { SelectorTema } from "@/components/SelectorTema"
import { cn } from "@/lib/utils"

const ENLACES = [
  { a: "/", texto: "Inicio", fin: true },
  { a: "/marco", texto: "El marco" },
  { a: "/roles", texto: "Guía por rol" },
  { a: "/agentes", texto: "Los 3 agentes" },
  { a: "/como-se-usa", texto: "Cómo se usa" },
  { a: "/instalacion", texto: "Instalación" },
]

export function Layout() {
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const primera = useRef(true)

  // Al cambiar de página: subir al inicio y mover el foco al contenido principal.
  useEffect(() => {
    if (primera.current) {
      primera.current = false
      return
    }
    window.scrollTo(0, 0)
    mainRef.current?.focus()
  }, [pathname])

  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#contenido"
        className="sr-only z-50 rounded-md bg-primary px-4 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:px-4 focus:py-3"
      >
        Saltar al contenido
      </a>
      <header className="border-b">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <NavLink to="/" className="rounded-md py-2 text-lg font-bold">
            Scrum Accesible
          </NavLink>
          <SelectorTema />
        </div>
        <nav aria-label="Principal" className="mx-auto max-w-5xl px-4 pb-3">
          <ul className="flex flex-wrap gap-2">
            {ENLACES.map((e) => (
              <li key={e.a}>
                <NavLink
                  to={e.a}
                  end={e.fin}
                  className={({ isActive }) =>
                    cn(
                      "inline-flex min-h-10 items-center rounded-md px-3 py-2 text-sm font-medium underline-offset-4 hover:underline",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground",
                    )
                  }
                >
                  {e.texto}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="border-t bg-[var(--tipo-b-bg)] text-[var(--tipo-b-fg)]">
          <p className="mx-auto max-w-5xl px-4 py-2 text-sm font-semibold">
            Borrador v0.1 — en revisión, no es una guía final.
          </p>
        </div>
      </header>
      <main id="contenido" ref={mainRef} tabIndex={-1} className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <footer className="border-t">
        <div className="mx-auto max-w-5xl space-y-2 px-4 py-6 text-sm text-muted-foreground">
          <p>
            Prototipo de una tesis de maestría. Contenido tomado del marco v0.1, del material por rol
            y del diseño de agentes v0.1; las decisiones de la autora aún no están registradas.
          </p>
          <p>
            Este sitio intenta seguir WCAG 2.2 AA, pero su conformidad no está determinada: las
            herramientas automatizadas no la determinan y falta la revisión manual.
          </p>
        </div>
      </footer>
    </div>
  )
}
