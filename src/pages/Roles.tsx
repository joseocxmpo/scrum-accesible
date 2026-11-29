import { Link, Navigate, NavLink, useParams } from "react-router-dom"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { TextoRico } from "@/components/Texto"
import { GUIAS, LEYENDA_ROLES } from "@/data/roles"
import { useTituloPagina } from "@/lib/titulo"
import { cn } from "@/lib/utils"

function SubNav() {
  return (
    <nav aria-label="Roles" className="mt-6">
      <ul className="flex flex-wrap gap-2">
        {GUIAS.map((g) => (
          <li key={g.slug}>
            <NavLink
              to={`/roles/${g.slug}`}
              className={({ isActive }) =>
                cn(
                  "inline-flex min-h-10 items-center rounded-md border px-3 py-2 text-sm font-medium",
                  isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                )
              }
            >
              {g.nombre}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function RolesIndice() {
  useTituloPagina("Guía por rol")
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Guía por rol</h1>
      <p className="mt-3">
        Material por rol de Scrum derivado del marco v0.1 (marco/roles/). Cada guía dice qué hace el
        rol en cada momento del Sprint y cómo sabe que quedó bien.
      </p>
      <p className="mt-3 text-sm text-muted-foreground">{LEYENDA_ROLES}</p>
      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {GUIAS.map((g) => (
          <li key={g.slug}>
            <Card className="h-full">
              <CardHeader>
                <h2 className="text-lg font-semibold">
                  <Link to={`/roles/${g.slug}`} className="inline-block py-1 underline hover:no-underline">
                    {g.nombre}
                  </Link>
                </h2>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{g.responsabilidad}</p>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </article>
  )
}

export function RolGuia() {
  const { slug } = useParams()
  const g = GUIAS.find((x) => x.slug === slug)
  useTituloPagina(g ? `Guía para ${g.nombre}` : "Guía por rol")
  if (!g) return <Navigate to="/roles" replace />

  return (
    <article>
      <p className="text-sm">
        <Link to="/roles" className="inline-block py-1 underline hover:no-underline">
          Guía por rol
        </Link>
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">Accesibilidad para {g.nombre}</h1>
      <SubNav />
      <p className="mt-6 text-sm text-muted-foreground">
        {LEYENDA_ROLES} {g.leyendaExtra}
      </p>

      <section aria-labelledby="resp" className="mt-8">
        <h2 id="resp" className="text-2xl font-semibold">Tu responsabilidad en una frase</h2>
        <p className="mt-3 text-lg">{g.responsabilidad}</p>
        <p className="mt-3">{g.contexto}</p>
      </section>

      <section aria-labelledby="momentos" className="mt-10">
        <h2 id="momentos" className="text-2xl font-semibold">Qué haces en cada momento del Sprint</h2>
        <ul className="mt-4 space-y-4">
          {g.momentos.map((m) => (
            <li key={m.momento} className="rounded-lg border p-4">
              <h3 className="text-lg font-semibold">{m.momento}</h3>
              <dl className="mt-2 space-y-2">
                <div>
                  <dt className="font-medium text-muted-foreground">Qué haces</dt>
                  <dd>
                    <TextoRico texto={m.queHaces} />
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-muted-foreground">Cómo sabes que quedó bien</dt>
                  <dd>{m.comoSabes}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="check" className="mt-10">
        <h2 id="check" className="text-2xl font-semibold">Checklist rápida</h2>
        <ul className="mt-3 list-disc space-y-1 pl-6">
          {g.checklist.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="ejemplo" className="mt-10">
        <h2 id="ejemplo" className="text-2xl font-semibold">Ejemplo</h2>
        <p className="mt-3 font-medium">{g.ejemplo.titulo}</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border p-4">
            <h3 className="font-semibold">Antes</h3>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              {g.ejemplo.antes.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border p-4">
            <h3 className="font-semibold">Después</h3>
            {g.ejemplo.nota && <p className="mt-2 text-sm text-muted-foreground">{g.ejemplo.nota}</p>}
            <ul className="mt-2 list-disc space-y-1 pl-6">
              {g.ejemplo.despues.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="errores" className="mt-10">
        <h2 id="errores" className="text-2xl font-semibold">Errores comunes</h2>
        <ul className="mt-3 list-disc space-y-1 pl-6">
          {g.errores.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="mas" className="mt-10">
        <h2 id="mas" className="text-2xl font-semibold">Para saber más</h2>
        <p className="mt-3">{g.saberMas}</p>
      </section>
    </article>
  )
}
