import { Fragment, type ReactNode } from "react"

/** Muestra texto con **negritas** (formato de los archivos fuente). */
export function TextoRico({ texto }: { texto: string }) {
  const partes = texto.split(/(\*\*[^*]+\*\*)/g)
  return (
    <>
      {partes.map((p, i) =>
        p.startsWith("**") && p.endsWith("**") ? (
          <strong key={i}>{p.slice(2, -2)}</strong>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  )
}

/** Contenedor desplazable para tablas: la página no tiene scroll horizontal; solo la tabla, si hace falta. */
export function RegionTabla({ etiqueta, children }: { etiqueta: string; children: ReactNode }) {
  return (
    <div
      role="region"
      aria-label={etiqueta}
      tabIndex={0}
      className="relative my-4 max-w-full overflow-x-auto rounded-lg border"
    >
      {children}
    </div>
  )
}

export function Bloque({ children }: { children: string }) {
  return (
    <pre className="my-3 rounded-lg border bg-muted p-3 font-mono text-sm leading-relaxed text-foreground">
      <code>{children}</code>
    </pre>
  )
}
