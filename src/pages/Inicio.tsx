import { Link } from "react-router-dom"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useTituloPagina } from "@/lib/titulo"
import { TriangleAlert } from "lucide-react"

export default function Inicio() {
  useTituloPagina("Inicio")
  return (
    <article className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Scrum Accesible</h1>
        <p className="text-lg text-muted-foreground">
          Marco metodológico para integrar accesibilidad web (WCAG 2.2 AA) en Scrum, con una
          herramienta de apoyo de tres agentes.
        </p>
      </header>

      <Alert className="border-2 border-[var(--tipo-b-fg)]">
        <TriangleAlert aria-hidden="true" />
        <AlertTitle className="text-base">Borrador v0.1 — en revisión, no es una guía final.</AlertTitle>
        <AlertDescription className="text-foreground">
          El marco fue aprobado por el revisor en la vuelta 2, pero está pendiente de las decisiones
          de la autora. Ninguna práctica mide todavía su efecto sobre la conformidad WCAG en un
          equipo Scrum. La conformidad la determinan herramientas automatizadas y auditoría manual,
          no un agente de IA.
        </AlertDescription>
      </Alert>

      <section aria-labelledby="que-es" className="space-y-3">
        <h2 id="que-es" className="text-2xl font-semibold">Qué es el marco</h2>
        <p>
          Es una propuesta para llevar la accesibilidad a los eventos, artefactos y roles que ya
          define la Scrum Guide 2020, sin crear roles ni eventos nuevos. Tiene cinco partes:
          componentes, puntos de inserción, responsabilidades, criterios de verificación (WCAG 2.2
          AA) y un mecanismo de mejora en la Retrospectiva. Las 19 prácticas (P01 a P19) indican su
          tipo de respaldo: (a) ficha, mixta, (b) hueco de evidencia o (c) propuesta de diseño.
        </p>
        <p>
          Principio de diseño: <strong>shift left</strong>. Llevar la accesibilidad a todo el ciclo y
          no dejarla para el final. 15 de las 19 prácticas ocurren antes del Review, y P13, P15 y
          P19 se preparan antes del primer Sprint.
        </p>
        <p>
          Regla central: <strong>el agente propone, el rol decide</strong>. Los agentes redactan
          borradores; una persona aprueba.
        </p>
      </section>

      <section aria-labelledby="para-quien" className="space-y-3">
        <h2 id="para-quien" className="text-2xl font-semibold">Para quién es</h2>
        <p>
          Equipos Scrum de 5 a 10 personas que desarrollan productos web y usan Jira. El marco se
          probará con dos o más equipos piloto. Quedan fuera de alcance SAFe, Kanban, móvil, la
          sincronización total con Jira, un modelo de madurez propio y la participación de personas
          con discapacidad en la evaluación.
        </p>
      </section>

      <section aria-labelledby="secciones">
        <h2 id="secciones" className="mb-4 text-2xl font-semibold">Secciones del sitio</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {[
            { a: "/marco", t: "El marco", d: "Las cinco partes, los puntos de inserción por rol y las 19 prácticas filtrables." },
            { a: "/roles", t: "Guía por rol", d: "Qué hace el Product Owner, los Developers y el Scrum Master en cada momento del Sprint." },
            { a: "/agentes", t: "Los 3 agentes", d: "Entradas, salidas, límites y el flujo de un Sprint con los agentes PO, Developers y SM." },
            { a: "/instalacion", t: "Instalación", d: "Cómo copiar las skills y los agentes del piloto a .claude/ en el proyecto del equipo." },
          ].map((s) => (
            <li key={s.a}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>
                    <h3 className="text-lg">
                      <Link to={s.a} className="inline-block py-1 underline hover:no-underline">
                        {s.t}
                      </Link>
                    </h3>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{s.d}</p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}
