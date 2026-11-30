import { COLUMNAS, DiagramaUso, MODELO } from "@/components/DiagramaUso"
import { FLUJO } from "@/data/agentes"
import { useTituloPagina } from "@/lib/titulo"

export default function ComoSeUsa() {
  useTituloPagina("Cómo se usa")
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Cómo se usa</h1>
      <p className="mt-3">
        Cada rol de Scrum trabaja con su agente durante todo el Sprint, no solo al final. Contenido
        tomado del diseño de agentes v0.1 (marco/agentes/diseno_agentes_v0.1.md: "Reglas comunes" y
        "Flujo de un Sprint completo") y de las skills propuestas (propuestas_skills/). Es una
        propuesta pendiente de revisión y de la autora.
      </p>

      <nav aria-label="Cómo se usa" className="mt-6 rounded-lg border p-4">
        <h2 className="mb-2 text-base font-semibold">En esta página</h2>
        <ul className="grid gap-1 sm:grid-cols-2">
          <li><a href="#diagrama" className="inline-flex min-h-8 items-center underline hover:no-underline">Diagrama: roles, agentes y skills</a></li>
          <li><a href="#descripcion" className="inline-flex min-h-8 items-center underline hover:no-underline">Descripción del diagrama</a></li>
          <li><a href="#pasos" className="inline-flex min-h-8 items-center underline hover:no-underline">Paso a paso (pasos 0 a 11)</a></li>
          <li><a href="#reglas-clave" className="inline-flex min-h-8 items-center underline hover:no-underline">Reglas clave</a></li>
        </ul>
      </nav>

      <section aria-labelledby="diagrama" className="mt-12">
        <h2 id="diagrama" className="scroll-mt-4 text-2xl font-semibold">Diagrama: roles, agentes y skills</h2>
        <div className="mt-4">
          <DiagramaUso />
        </div>
      </section>

      <section aria-labelledby="descripcion" className="mt-10">
        <h2 id="descripcion" className="scroll-mt-4 text-2xl font-semibold">Descripción del diagrama</h2>
        <p className="mt-2">El diagrama se lee por columnas, de arriba hacia abajo:</p>
        <ol className="mt-3 list-decimal space-y-3 pl-6">
          {COLUMNAS.map((c) => (
            <li key={c.rol}>
              <strong>{c.rol}</strong> ({c.persona}) → <strong>{c.agente}</strong> (modelo: {MODELO})
              → skill <code>{c.skill}</code> → salida: {c.salidaTexto}.
            </li>
          ))}
          <li>
            Traspasos entre agentes: el Agente PO pasa la historia al Agente Developers; el Agente
            Developers pasa los registros C4 al Agente SM.
          </li>
          <li>Retorno: en el siguiente Sprint, la acción de mejora vuelve al Product Owner.</li>
          <li>
            Franja inferior, común a los tres: registro del piloto. Cada agente anota decisiones y
            minutos (costo de adopción) con la skill <code>registro-piloto</code>, solo con el visto
            bueno de la persona.
          </li>
        </ol>
      </section>

      <section aria-labelledby="pasos" className="mt-12">
        <h2 id="pasos" className="scroll-mt-4 text-2xl font-semibold">Paso a paso: un Sprint completo</h2>
        <p className="mt-2">
          Pasos 0 a 11 del diseño de agentes v0.1. "Quién decide" siempre es una persona o el
          Scrum Team, nunca el agente.
        </p>
        <ol className="mt-4 grid gap-3 lg:grid-cols-2">
          {FLUJO.map((f) => (
            <li key={f.paso} className="rounded-lg border p-4">
              <h3 className="font-semibold">
                Paso {f.paso}. {f.momento}
              </h3>
              <dl className="mt-2 grid gap-x-4 gap-y-1 text-sm sm:grid-cols-[auto_1fr]">
                <dt className="font-medium text-muted-foreground">Agente</dt>
                <dd>{f.agente}</dd>
                <dt className="font-medium text-muted-foreground">Recibe</dt>
                <dd>{f.recibe}</dd>
                <dt className="font-medium text-muted-foreground">Entrega</dt>
                <dd>{f.entrega}</dd>
                <dt className="font-medium text-muted-foreground">Quién decide</dt>
                <dd>{f.decide}</dd>
              </dl>
            </li>
          ))}
        </ol>
      </section>

      <aside aria-labelledby="reglas-clave" className="mt-12 rounded-lg border-2 border-foreground bg-secondary p-4 text-secondary-foreground">
        <h2 id="reglas-clave" className="scroll-mt-4 text-xl font-semibold">Reglas clave</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6">
          <li>
            <strong>El agente propone, el rol decide.</strong> Toda salida es un borrador con la
            marca "Borrador de agente: pendiente de aprobación de &lt;rol&gt;".
          </li>
          <li>
            <strong>Ningún agente declara conformidad WCAG.</strong> La determinan las herramientas
            automatizadas y la auditoría manual humana.
          </li>
          <li>
            <strong>Sin sincronización con Jira.</strong> Cada salida es texto en Markdown listo
            para copiar y pegar; el agente no lee ni escribe en Jira.
          </li>
          <li>
            <strong>Modelo propuesto: Sonnet para los tres agentes</strong> — pendiente de decisión
            de la autora.
          </li>
        </ul>
      </aside>
    </article>
  )
}
