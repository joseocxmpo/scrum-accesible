import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Bloque } from "@/components/Texto"
import { TipoBadge } from "@/components/TipoBadge"
import { AGENTES, DEPENDENCIAS, FLUJO, REGLAS_COMUNES } from "@/data/agentes"
import { useTituloPagina } from "@/lib/titulo"

export default function Agentes() {
  useTituloPagina("Los 3 agentes")
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Los 3 agentes del prototipo</h1>
      <p className="mt-3">
        Diseño v0.1 (marco/agentes/diseno_agentes_v0.1.md): propuesta pendiente de revisión y de la
        autora. Los agentes son por rol (PO, Developers, SM) y acompañan a su rol durante todo el
        Sprint. Preparan borradores y listas; el responsable de cada práctica es el rol humano.
        Las funciones que dependen de prácticas (b) o (c) llevan la marca [DEP b/c].
      </p>

      <nav aria-label="Agentes" className="mt-6 rounded-lg border p-4">
        <h2 className="mb-2 text-base font-semibold">En esta página</h2>
        <ul className="grid gap-1 sm:grid-cols-2">
          <li><a href="#reglas" className="inline-flex min-h-8 items-center underline hover:no-underline">Reglas comunes</a></li>
          {AGENTES.map((a) => (
            <li key={a.id}>
              <a href={`#agente-${a.id}`} className="inline-flex min-h-8 items-center underline hover:no-underline">{a.nombre}</a>
            </li>
          ))}
          <li><a href="#flujo" className="inline-flex min-h-8 items-center underline hover:no-underline">Flujo de un Sprint</a></li>
          <li><a href="#dependencias" className="inline-flex min-h-8 items-center underline hover:no-underline">Dependencias de prácticas (b) o (c)</a></li>
        </ul>
      </nav>

      <section aria-labelledby="reglas" className="mt-10">
        <h2 id="reglas" className="scroll-mt-4 text-2xl font-semibold">Reglas comunes a los tres agentes</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6">
          {REGLAS_COMUNES.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ol>
      </section>

      {AGENTES.map((a) => (
        <section key={a.id} aria-labelledby={`agente-${a.id}`} className="mt-12">
          <h2 id={`agente-${a.id}`} className="scroll-mt-4 text-2xl font-semibold">
            {a.nombre}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Acompaña a: {a.rol}. Archivo del piloto: <code>{a.archivo}</code>
          </p>
          <dl className="mt-4 space-y-3">
            <div>
              <dt className="font-semibold">Propósito</dt>
              <dd>{a.proposito}</dd>
            </div>
            <div>
              <dt className="font-semibold">Momentos</dt>
              <dd>{a.momentos}</dd>
            </div>
            <div>
              <dt className="font-semibold">Prácticas que implementa</dt>
              <dd>{a.practicas}</dd>
            </div>
            <div>
              <dt className="font-semibold">Función principal del prototipo</dt>
              <dd>{a.funcion}</dd>
            </div>
            <div>
              <dt className="font-semibold">Skills que usa</dt>
              <dd>{a.skills}</dd>
            </div>
          </dl>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold">Entradas</h3>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-1 pl-6">
                  {a.entradas.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold">Límites (qué NO hace)</h3>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-1 pl-6">
                  {a.limites.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <h3 className="mt-6 text-lg font-semibold">Salidas, con ejemplos del diseño</h3>
          <ol className="mt-2 list-decimal space-y-3 pl-6">
            {a.salidas.map((s) => (
              <li key={s.titulo}>
                <p>{s.titulo}</p>
                {s.ejemplo && <Bloque>{s.ejemplo}</Bloque>}
              </li>
            ))}
          </ol>

          <h3 className="mt-6 text-lg font-semibold">Datos que registra (RQ5)</h3>
          <p className="mt-2">{a.datos}</p>
        </section>
      ))}

      <section aria-labelledby="flujo" className="mt-12">
        <h2 id="flujo" className="scroll-mt-4 text-2xl font-semibold">Flujo de un Sprint completo</h2>
        <p className="mt-2">
          Traspasos: PO a Developers (la historia en Markdown); Developers a SM (tabla de registros
          C4 con los enlaces al informe, al registro manual y a la revisión de la salida de IA); SM a
          PO (acción de mejora que cambie la plantilla de historia).
        </p>
        <ol className="mt-4 space-y-3">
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

      <section aria-labelledby="dependencias" className="mt-12">
        <h2 id="dependencias" className="scroll-mt-4 text-2xl font-semibold">
          Dependencias de prácticas (b) o (c)
        </h2>
        <ul className="mt-4 space-y-2">
          {DEPENDENCIAS.map((d) => (
            <li key={d.funcion} className="flex flex-wrap items-center gap-2">
              <TipoBadge tipo={d.tipo} />
              <span>
                {d.funcion} ({d.practicas})
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4">
          La función principal del PO depende de prácticas (b) (P01, P02). La del SM combina
          prácticas (a) (DoD, P13; Review, P16) con una acción de mejora (b) (P18). La del
          Developers descansa en prácticas mixtas (P05, P07, P08, P11, P12) y en P14 (a); P09 y P10
          son opcionales.
        </p>
      </section>
    </article>
  )
}
