import { useId, useMemo, useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Bloque, RegionTabla } from "@/components/Texto"
import { TipoBadge } from "@/components/TipoBadge"
import {
  ANCLAS,
  CHECKLISTS_C3,
  COMPONENTES,
  CRITERIOS,
  PLANTILLA_C2,
  RESPONSABILIDADES,
} from "@/data/marco"
import {
  ELEMENTOS,
  PRACTICAS,
  ROLES,
  TIPOS,
  type Elemento,
  type Rol,
  type Tipo,
} from "@/data/practicas"
import { useTituloPagina } from "@/lib/titulo"

const nombreRol = (r: Rol) => ROLES.find((x) => x.id === r)!.nombre

function Encabezado2({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="mt-12 mb-4 scroll-mt-4 text-2xl font-semibold">
      {children}
    </h2>
  )
}

function MatrizInsercion() {
  return (
    <RegionTabla etiqueta="Tabla: puntos de inserción por rol">
      <table className="w-full min-w-[36rem] text-sm">
        <caption className="p-3 text-left text-muted-foreground">
          Prácticas por elemento de Scrum (filas) y rol responsable (columnas). Cada práctica lleva
          su tipo de respaldo.
        </caption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col" className="whitespace-normal">Elemento de Scrum</TableHead>
            {ROLES.map((r) => (
              <TableHead key={r.id} scope="col">
                {r.nombre}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {ELEMENTOS.map((el) => (
            <TableRow key={el.id}>
              <TableHead scope="row" className="align-top whitespace-normal">
                {el.id}
                <span className="block text-xs font-normal text-muted-foreground">{el.clase}</span>
              </TableHead>
              {ROLES.map((r) => {
                const ps = PRACTICAS.filter((p) => p.elemento === el.id && p.rol === r.id)
                return (
                  <TableCell key={r.id} className="align-top whitespace-normal">
                    {ps.length === 0 ? (
                      <span className="text-muted-foreground">—<span className="sr-only">Ninguna</span></span>
                    ) : (
                      <ul className="space-y-1.5">
                        {ps.map((p) => (
                          <li key={p.id} className="flex flex-wrap items-center gap-1.5">
                            <span className="font-semibold">{p.id}</span>
                            <TipoBadge tipo={p.tipo} className="text-xs" />
                          </li>
                        ))}
                      </ul>
                    )}
                  </TableCell>
                )
              })}
            </TableRow>
          ))}
        </TableBody>
      </table>
    </RegionTabla>
  )
}

function Practicas() {
  const [rol, setRol] = useState<"" | Rol>("")
  const [elemento, setElemento] = useState<"" | Elemento>("")
  const [tipo, setTipo] = useState<"" | Tipo>("")
  const idRol = useId()
  const idEl = useId()
  const idTipo = useId()

  const lista = useMemo(
    () =>
      PRACTICAS.filter(
        (p) =>
          (!rol || p.rol === rol) && (!elemento || p.elemento === elemento) && (!tipo || p.tipo === tipo),
      ),
    [rol, elemento, tipo],
  )

  const etiquetaCampo = "block text-sm font-medium mb-1"
  const claseSelect = "w-full [&_select]:h-10 [&_select]:text-base"

  return (
    <>
      <div
        role="search"
        aria-label="Filtrar prácticas"
        className="grid gap-4 rounded-lg border p-4 sm:grid-cols-3"
      >
        <div>
          <label htmlFor={idRol} className={etiquetaCampo}>
            Rol responsable
          </label>
          <NativeSelect id={idRol} value={rol} onChange={(e) => setRol(e.target.value as Rol | "")} className={claseSelect}>
            <NativeSelectOption value="">Todos los roles</NativeSelectOption>
            {ROLES.map((r) => (
              <NativeSelectOption key={r.id} value={r.id}>
                {r.nombre}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <div>
          <label htmlFor={idEl} className={etiquetaCampo}>
            Evento o artefacto
          </label>
          <NativeSelect
            id={idEl}
            value={elemento}
            onChange={(e) => setElemento(e.target.value as Elemento | "")}
            className={claseSelect}
          >
            <NativeSelectOption value="">Todos</NativeSelectOption>
            {ELEMENTOS.map((el) => (
              <NativeSelectOption key={el.id} value={el.id}>
                {el.id}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <div>
          <label htmlFor={idTipo} className={etiquetaCampo}>
            Tipo de respaldo
          </label>
          <NativeSelect id={idTipo} value={tipo} onChange={(e) => setTipo(e.target.value as Tipo | "")} className={claseSelect}>
            <NativeSelectOption value="">Todos los tipos</NativeSelectOption>
            {TIPOS.map((t) => (
              <NativeSelectOption key={t.id} value={t.id}>
                {t.etiqueta}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:col-span-3">
          <p aria-live="polite" className="text-sm font-medium">
            {lista.length === 1 ? "1 práctica" : `${lista.length} prácticas`} de 19
          </p>
          {(rol || elemento || tipo) && (
            <Button
              type="button"
              variant="outline"
              className="h-10"
              onClick={() => {
                setRol("")
                setElemento("")
                setTipo("")
              }}
            >
              Quitar filtros
            </Button>
          )}
        </div>
      </div>

      {lista.length === 0 ? (
        <p className="mt-6">Ninguna práctica coincide con estos filtros.</p>
      ) : (
        <ul className="mt-6 space-y-4">
          {lista.map((p) => (
            <li key={p.id}>
              <Card>
                <CardHeader className="gap-2">
                  <h4 className="text-lg font-semibold">
                    {p.id} {p.titulo}
                  </h4>
                  <div className="flex flex-wrap gap-2 text-sm">
                    <TipoBadge tipo={p.tipo} />
                    <span className="rounded-md border px-2 py-0.5">Rol: {nombreRol(p.rol)}</span>
                    <span className="rounded-md border px-2 py-0.5">{p.puntoInsercion}</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p>{p.queSeHace}</p>
                  <details className="group rounded-md border">
                    <summary className="flex min-h-10 cursor-pointer items-center px-3 py-2 font-medium">
                      Criterio, evidencia y respaldo de {p.id}
                    </summary>
                    <dl className="space-y-3 px-3 pb-3 text-sm">
                      <div>
                        <dt className="font-semibold">Criterio de verificación</dt>
                        <dd>{p.criterio}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold">Evidencia que queda</dt>
                        <dd>{p.evidencia}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold">Respaldo</dt>
                        <dd>{p.respaldo}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold">Fuerza · Ancla en la Scrum Guide</dt>
                        <dd>
                          {p.fuerza} · {p.anclaSG}
                        </dd>
                      </div>
                      {p.alerta && (
                        <div>
                          <dt className="font-semibold">Alerta</dt>
                          <dd>{p.alerta}</dd>
                        </div>
                      )}
                      <div>
                        <dt className="font-semibold">Alternativa</dt>
                        <dd>{p.alternativa}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold">Contraargumento</dt>
                        <dd>{p.contraargumento}</dd>
                      </div>
                    </dl>
                  </details>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default function Marco() {
  useTituloPagina("El marco")
  const conteo = (t: Tipo) => PRACTICAS.filter((p) => p.tipo === t).length
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">El marco (v0.1)</h1>
      <p className="mt-3 text-muted-foreground">
        Fuente: marco/marco_v0.1.md, aprobado por el revisor en la vuelta 2 y pendiente de las
        decisiones de la autora.
      </p>

      <nav aria-label="En esta página" className="mt-6 rounded-lg border p-4">
        <h2 className="mb-2 text-base font-semibold">En esta página</h2>
        <ul className="grid gap-1 sm:grid-cols-2">
          {[
            ["#tipos", "Tipos de respaldo"],
            ["#parte1", "Parte 1. Componentes"],
            ["#parte2", "Parte 2. Puntos de inserción"],
            ["#parte3", "Parte 3. Responsabilidades"],
            ["#parte4", "Parte 4. Criterios de verificación"],
            ["#parte5", "Parte 5. Mecanismo de mejora"],
            ["#practicas", "Las 19 prácticas"],
          ].map(([h, t]) => (
            <li key={h}>
              <a href={h} className="inline-flex min-h-8 items-center underline hover:no-underline">
                {t}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Encabezado2 id="tipos">Tipos de respaldo</Encabezado2>
      <p>
        Cada práctica declara su respaldo. Nunca se presenta (b), (c) o mixta como si fuera (a).
        Roll (2025) es literatura gris y solo cuenta como contexto (D03).
      </p>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        {TIPOS.map((t) => (
          <div key={t.id} className="rounded-lg border p-3">
            <dt className="flex flex-wrap items-center gap-2">
              <TipoBadge tipo={t.id} />
              <span className="text-sm text-muted-foreground">
                {conteo(t.id)} prácticas
              </span>
            </dt>
            <dd className="mt-2 text-sm">{t.descripcion}</dd>
          </div>
        ))}
      </dl>

      <Encabezado2 id="parte1">Parte 1. Componentes</Encabezado2>
      <RegionTabla etiqueta="Tabla: componentes del marco">
        <table className="w-full min-w-[36rem] text-sm">
          <caption className="p-3 text-left text-muted-foreground">
            Componentes C1 a C7 y prácticas que los usan.
          </caption>
          <TableHeader>
            <TableRow>
              <TableHead scope="col">ID</TableHead>
              <TableHead scope="col">Componente</TableHead>
              <TableHead scope="col">Contenido mínimo</TableHead>
              <TableHead scope="col">Prácticas que lo usan</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {COMPONENTES.map((c) => (
              <TableRow key={c.id}>
                <TableHead scope="row">{c.id}</TableHead>
                <TableCell className="whitespace-normal">{c.nombre}</TableCell>
                <TableCell className="whitespace-normal">{c.contenido}</TableCell>
                <TableCell className="whitespace-normal">{c.practicas}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </table>
      </RegionTabla>
      <h3 className="mt-6 text-xl font-semibold">C2. Plantilla de historia (borrador)</h3>
      <p className="mt-2">
        Los criterios WCAG se eligen de la Parte 4 (mientras WCAG 2.2 no esté aprobada, solo los de
        Estado “ficha”).
      </p>
      <Bloque>{PLANTILLA_C2}</Bloque>
      <h3 className="mt-6 text-xl font-semibold">C3. Checklists por evento (borrador)</h3>
      <dl className="mt-2 space-y-2">
        {CHECKLISTS_C3.map((c) => (
          <div key={c.evento}>
            <dt className="font-semibold">{c.evento}</dt>
            <dd>{c.preguntas}</dd>
          </div>
        ))}
      </dl>

      <Encabezado2 id="parte2">Parte 2. Puntos de inserción</Encabezado2>
      <p>
        Dónde entra cada práctica en los eventos y artefactos de Scrum, y qué rol la tiene a su
        cargo. El Sprint no tiene prácticas propias (sin cita en la ficha, H9).
      </p>
      <MatrizInsercion />
      <h3 className="mt-6 text-xl font-semibold">Ancla en la Scrum Guide 2020</h3>
      <p className="mt-2">
        Las anclas salen solo de la Scrum Guide; ninguna respalda contenido de accesibilidad. La
        fila Definition of Done es la única con ficha de accesibilidad (Ortiz et al., 2024).
      </p>
      <ul className="mt-3 space-y-2">
        {ANCLAS.map((a) => (
          <li key={a.elemento} lang={a.ancla.startsWith("“") ? "en" : undefined}>
            <strong lang="es">{a.elemento}:</strong> {a.ancla}
          </li>
        ))}
      </ul>

      <Encabezado2 id="parte3">Parte 3. Responsabilidades</Encabezado2>
      <p>
        Cada práctica tiene un solo responsable. Los agentes acompañan al rol, pero no lo
        sustituyen. Ninguna ficha asigna responsabilidades de accesibilidad a estos tres roles:
        toda la tabla es decisión de diseño (H1 y D5).
      </p>
      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {RESPONSABILIDADES.map((r) => (
          <li key={r.rol} className="rounded-lg border p-4">
            <h3 className="text-lg font-semibold">{r.rol}</h3>
            <p className="mt-1 text-sm">
              {r.total} prácticas: {r.practicas}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Ancla en la Scrum Guide: <span lang="en">{r.ancla}</span>
            </p>
          </li>
        ))}
      </ul>

      <Encabezado2 id="parte4">Parte 4. Criterios de verificación (WCAG 2.2 AA)</Encabezado2>
      <p>
        Lista inicial de 15 criterios; la autora decide cuántos entran al piloto (D7). La
        conformidad se determina con herramientas y revisión manual. “Pendiente de verificar contra
        WCAG 2.2” significa que el dato no está en ninguna ficha ni en fuentes aprobadas.
      </p>
      <RegionTabla etiqueta="Tabla: criterios de verificación WCAG">
        <table className="w-full min-w-[40rem] text-sm">
          <caption className="p-3 text-left text-muted-foreground">
            Criterios WCAG del marco v0.1 con su estado de verificación en las fuentes.
          </caption>
          <TableHeader>
            <TableRow>
              <TableHead scope="col">Criterio</TableHead>
              <TableHead scope="col">Nivel</TableHead>
              <TableHead scope="col">Estado</TableHead>
              <TableHead scope="col">Respaldo y verificación</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {CRITERIOS.map((c) => (
              <TableRow key={c.criterio}>
                <TableHead scope="row" className="align-top whitespace-normal">{c.criterio}</TableHead>
                <TableCell className="align-top whitespace-normal">{c.nivel}</TableCell>
                <TableCell className="align-top whitespace-normal">{c.estado}</TableCell>
                <TableCell className="align-top whitespace-normal">{c.respaldo}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </table>
      </RegionTabla>
      <p className="text-sm text-muted-foreground">
        Candidatas pendientes de aprobación para cerrar el hueco: W3C, WCAG 2.2; W3C, Understanding
        WCAG 2.2.
      </p>

      <Encabezado2 id="parte5">Parte 5. Mecanismo de mejora (Retrospectiva)</Encabezado2>
      <ol className="list-decimal space-y-1 pl-6">
        <li>Medir: indicadores del Sprint (P17).</li>
        <li>Inspeccionar y decidir: Retrospectiva (P18).</li>
        <li>Cambiar: DoD y checklists (P13 y P15).</li>
        <li>Volver a medir en el Sprint siguiente.</li>
      </ol>
      <p className="mt-3">
        La Retrospectiva no tiene respaldo en ninguna ficha como mecanismo de mejora de
        accesibilidad. Los modelos de madurez solo aportan contexto y, con C7, un instrumento de
        diagnóstico. La Scrum Guide respalda el propósito del evento, pero no trata accesibilidad.
      </p>

      <Encabezado2 id="practicas">Las 19 prácticas</Encabezado2>
      <p className="mb-4">
        Filtra por rol, por evento o artefacto y por tipo de respaldo. Conteo: (a) 3, mixta 9, (b)
        4, (c) 3. Por agente: PO 4, Developers 9, SM 6.
      </p>
      <h3 className="sr-only">Filtros y resultados</h3>
      <Practicas />
    </article>
  )
}
